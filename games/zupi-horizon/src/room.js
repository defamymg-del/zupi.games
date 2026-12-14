import { cars } from './physics.js';
import { events, roads } from './world.js';
export const LIMIT = 8;
const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789',
  prefix = 'zupi-hz7-';
const now = () => performance.now();
export function code(n = 6) {
  return Array.from(crypto.getRandomValues(new Uint8Array(n)), (x) => alphabet[x & 31]).join('');
}
export const validCode = (v) => typeof v === 'string' && /^[A-HJ-NP-Z2-9]{6}$/.test(v);
const seat = (i) => Number.isInteger(i) && i >= 1 && i <= LIMIT;
const range = (x, a, b) => Number.isFinite(x) && x >= a && x <= b;
const quant = (n) => Math.round(n * 1000) / 1000;
const carIds = cars.map((v) => v.id);
export function pose(c, color, lights) {
  return [
    c.spec.id,
    color,
    ...[c.x, c.y, c.z, c.yaw, c.pitch, c.roll, c.steer, c.speed].map(quant),
    +!!c.braking,
    +!!lights,
  ];
}
export function validPose(a) {
  return (
    Array.isArray(a) &&
    a.length === 12 &&
    carIds.includes(a[0]) &&
    typeof a[1] === 'string' &&
    /^#[a-f0-9]{6}$/i.test(a[1]) &&
    range(a[2], -1830, 1830) &&
    range(a[3], -8, 260) &&
    range(a[4], -1830, 1830) &&
    range(a[5], -1e6, 1e6) &&
    a.slice(6, 9).every((x) => range(x, -4, 4)) &&
    range(a[9], 0, 160) &&
    a.slice(10).every((x) => x === 1 || x === 0)
  );
}
export function checkpoints(e) {
  const points = roads[e.route].pts,
    route = points.filter((_, i) => i % 5 === 0);
  if (route.at(-1) !== points.at(-1)) route.push(points.at(-1));
  return route;
}
// The host computes checkpoint order and elapsed time. No client can send
// a lap time, credit balance, unlocked vehicles or a saved game.
export function score(entry, a, route, elapsed) {
  if (entry.finish != null || elapsed < 0 || !validPose(a)) return;
  const [x, z] = route[entry.at] || [];
  if (Math.hypot(x - a[2], z - a[4]) < 20) {
    if (++entry.at === route.length) entry.finish = quant(elapsed);
  }
}
export function ranking(rows) {
  return [...rows].sort(
    (a, b) => (a.finish ?? Infinity) - (b.finish ?? Infinity) || b.at - a.at || a.id - b.id,
  );
}
export function validRoster(rows) {
  return (
    Array.isArray(rows) &&
    rows.length > 0 &&
    rows.length <= LIMIT &&
    rows.every(
      (p) =>
        p &&
        seat(p.id) &&
        validPose(p.a) &&
        Number.isInteger(p.at) &&
        range(p.at, 1, 1000) &&
        (p.finish === null || range(p.finish, 0, 1e7)),
    ) &&
    new Set(rows.map((p) => p.id)).size === rows.length
  );
}
const send = (c, msg) => {
  if (!c?.open) return;
  try {
    c.send(msg);
  } catch {
    c.close();
  }
};
const control = (c, reason) => {
  send(c, { t: 'bye', reason });
  setTimeout(() => c.close(), 190);
};
const messages = {
  full: 'Sala completa.',
  closed: 'El anfitrión ha cerrado la sala.',
  busy: 'La sala está en carrera.',
  denied: 'El anfitrión ha rechazado tu solicitud.',
  kick: 'El anfitrión ha cerrado tu conexión.',
  timeout: 'La sala no responde. Vuelve a intentarlo.',
};
export class Room {
  constructor(hooks) {
    this.h = hooks;
    this.waiting = new Map();
    this.links = new Map();
    this.pending = new Map();
    this.members = new Map();
    this.board = [];
    this.phase = 'idle';
    this.message = '';
    this.pin = '';
    this.serial = 0;
    this.lastPin = '';
  }
  get active() {
    return this.phase === 'live';
  }
  get host() {
    return this.id === 1;
  }
  get total() {
    return this.board.length;
  }
  notify() {
    this.h.refresh();
  }
  leave(message = '') {
    const live = this.active,
      peer = this.peer;
    this.peer = null;
    this.phase = 'idle';
    clearInterval(this.interval);
    clearTimeout(this.deadline);
    clearTimeout(this.recovery);
    for (const timer of this.waiting.values()) clearTimeout(timer);
    this.waiting.clear();
    for (const conn of [...this.links.keys(), ...this.pending.keys()]) {
      send(conn, { t: 'bye', reason: 'closed' });
    }
    send(this.up, { t: 'bye' });
    this.links.clear();
    this.pending.clear();
    this.members.clear();
    this.board = [];
    this.up = null;
    this.event = null;
    this.id = 0;
    this.ping = null;
    this.pin = '';
    this.message = message;
    this.weather = null;
    if (peer) setTimeout(() => peer.destroy(), 180);
    if (live) this.h.exit(message);
    this.notify();
  }
  async connect(pin) {
    if (this.phase !== 'idle') return;
    const hosting = pin === undefined;
    if (!hosting && !validCode(pin)) {
      this.message = 'Escribe los seis caracteres del código.';
      this.notify();
      return;
    }
    this.lastPin = hosting ? '' : pin;
    this.pin = hosting ? code() : pin;
    this.tag = code(4);
    this.id = hosting ? 1 : 0;
    this.phase = 'connecting';
    this.message = 'Conectando…';
    this.notify();
    const id = hosting ? prefix + this.pin : prefix + 'car-' + this.tag + code(10);
    let peer;
    try {
      peer = this.h.create(id);
    } catch {
      return this.leave('No se pudo abrir la conexión WebRTC. Entra desde el catálogo de ZUPI.');
    }
    this.peer = peer;
    const current = () => this.peer === peer;
    this.deadline = setTimeout(() => {
      if (current()) this.leave(messages.timeout);
    }, 20000);
    peer.on('connection', (conn) => {
      if (
        !current() ||
        !hosting ||
        !this.active ||
        !/^zupi-hz7-car-[A-HJ-NP-Z2-9]{14}$/.test(conn.peer) ||
        conn.serialization !== 'json'
      ) {
        conn.close();
        return;
      }
      this.incoming(conn);
    });
    peer.on('call', (call) => call.close());
    peer.on('error', (e) => {
      if (!current()) return;
      if (e.type === 'network' && this.active) return;
      if (this.active && hosting && ['peer-unavailable', 'webrtc', 'connection-closed'].includes(e.type))
        return;
      this.leave(
        e.type === 'unavailable-id'
          ? 'Código ocupado. Vuelve a crear la sala.'
          : e.type === 'peer-unavailable'
            ? 'No encuentro esa sala. Revisa el código.'
            : 'Conexión interrumpida. Revisa tu red y vuelve a intentarlo.',
      );
    });
    peer.on('close', () => {
      if (current()) this.leave('Conexión cerrada.');
    });
    peer.on('disconnected', () => {
      if (!current()) return;
      clearTimeout(this.recovery);
      this.recovery = setTimeout(() => {
        if (current() && peer.disconnected) {
          try {
            peer.reconnect();
          } catch {
            this.leave(messages.timeout);
          }
        }
      }, 1600);
    });
    peer.on('open', () => {
      if (!current() || this.phase !== 'connecting') return;
      if (hosting) {
        this.live(1);
        return;
      }
      this.phase = 'asking';
      this.message = 'Buscando sala…';
      this.notify();
      const c = peer.connect(prefix + pin, { serialization: 'json', reliable: true });
      if (!c) return this.leave(messages.timeout);
      this.up = c;
      c.on('open', () => {
        if (!current()) return;
        this.message = 'Esperando la aceptación del anfitrión…';
        this.notify();
        clearTimeout(this.deadline);
        this.deadline = setTimeout(() => {
          if (current()) this.leave(messages.timeout);
        }, 50000);
        send(c, { t: 'hi', a: this.h.pose() });
      });
      c.on('data', (msg) => {
        if (current()) this.receive(msg);
      });
      const lost = () => {
        if (current()) this.leave('Has perdido la conexión. Puedes volver a solicitar acceso.');
      };
      c.on('close', lost);
      c.on('error', lost);
    });
  }
  incoming(conn) {
    const drop = () => {
      clearTimeout(this.waiting.get(conn));
      this.waiting.delete(conn);
      if (this.pending.delete(conn)) this.notify();
      const id = this.links.get(conn);
      if (!id) return;
      this.links.delete(conn);
      this.members.delete(id);
      this.tick();
      this.notify();
      this.h.toast('Piloto ' + id + ' ha salido');
    };
    conn.on('error', drop);
    conn.on('close', drop);
    let asked = false;
    const expire = setTimeout(() => {
      if (!this.links.has(conn)) {
        drop();
        control(conn, 'timeout');
      }
    }, 45000);
    this.waiting.set(conn, expire);
    let last = -100;
    conn.on('data', (msg) => {
      if (!this.active || !this.host || !msg || !conn.open) return;
      const id = this.links.get(conn);
      if (!id) {
        if (!this.waiting.has(conn) || asked || msg.t !== 'hi' || !validPose(msg.a)) return;
        asked = true;
        if (this.event || this.links.size + this.pending.size >= LIMIT - 1) {
          clearTimeout(expire);
          this.waiting.delete(conn);
          control(conn, this.event ? 'busy' : 'full');
          return;
        }
        this.pending.set(conn, {
          tag: conn.peer.slice((prefix + 'car-').length).slice(0, 4),
          a: msg.a,
          expire,
        });
        this.notify();
        this.h.toast('Solicitud de acceso · Abre Online');
        return;
      }
      const p = this.members.get(id);
      if (msg.t === 'bye') {
        drop();
        conn.close();
        return;
      }
      if (msg.t === 'frame' && now() - last > 22 && validPose(msg.a)) {
        last = now();
        p.seen = last;
        p.a = msg.a;
        if (range(msg.ping, 0, 1e12)) p.echo = msg.ping;
      }
    });
  }
  decide(conn, accept) {
    const ask = this.pending.get(conn);
    if (!ask || !this.active || !this.host) return;
    this.pending.delete(conn);
    clearTimeout(ask.expire);
    this.waiting.delete(conn);
    if (!accept || this.event || !conn.open || this.links.size >= LIMIT - 1) {
      control(conn, this.event ? 'busy' : 'denied');
      this.notify();
      return;
    }
    let id = 2;
    while (this.members.has(id)) id++;
    this.links.set(conn, id);
    this.members.set(id, { id, a: ask.a, seen: now(), at: 1, finish: null });
    send(conn, { t: 'ok', id });
    this.tick();
    this.notify();
    this.h.toast('Se ha unido el piloto ' + id);
  }
  kick(id) {
    for (const [conn, n] of this.links)
      if (n === id) {
        this.links.delete(conn);
        this.members.delete(id);
        control(conn, 'kick');
        this.tick();
        this.notify();
        return;
      }
  }
  live(id) {
    clearTimeout(this.deadline);
    this.id = id;
    this.phase = 'live';
    this.seen = now();
    this.message = '';
    this.event = null;
    this.round = 0;
    this.h.enter(id);
    const p = { id, at: 1, finish: null, a: this.h.pose() };
    this.board = [p];
    if (id === 1) this.members.set(id, p);
    this.interval = setInterval(() => this.tick(), 75);
    this.tick();
    this.notify();
  }
  launch(e) {
    if (!this.active || !this.host || this.pending.size || (e && this.links.size < 1)) return;
    this.round = ++this.serial;
    this.event = e;
    this.start = now() + 4000;
    this.route = e ? checkpoints(e) : null;
    for (const entry of this.members.values()) {
      entry.at = 1;
      entry.finish = null;
    }
    this.h.race(e, this.start);
    this.tick();
    this.notify();
  }
  tick() {
    if (!this.active) return;
    const t = now();
    if (!this.host) {
      if (t - this.seen > 20000) {
        this.leave(messages.timeout);
        return;
      }
      if (this.up?.dataChannel?.bufferedAmount > 32000) return;
      send(this.up, { t: 'frame', a: this.h.pose(), ping: t });
      return;
    }
    const local = this.members.get(1);
    local.a = this.h.pose();
    const elapsed = (t - this.start) / 1000;
    for (const [c, id] of this.links) {
      if (t - this.members.get(id).seen > 20000) {
        this.links.delete(c);
        this.members.delete(id);
        control(c, 'timeout');
        this.notify();
      }
    }
    if (this.event) for (const p of this.members.values()) score(p, p.a, this.route, elapsed);
    const board = Array.from(this.members.values(), ({ id, a, at, finish }) => ({ id, a, at, finish }));
    const climate = this.h.climate();
    for (const [c, id] of this.links) {
      if (c.dataChannel?.bufferedAmount > 48000) continue;
      send(c, {
        t: 'state',
        board,
        echo: this.members.get(id).echo,
        round: this.round,
        event: this.event?.id || '',
        elapsed: this.event ? elapsed : 0,
        climate,
      });
    }
    this.sync(board);
  }
  receive(msg) {
    if (!msg) return;
    if (msg.t === 'bye') {
      this.leave(Object.hasOwn(messages, msg.reason) ? messages[msg.reason] : 'Sala cerrada.');
      return;
    }
    if (this.phase === 'asking' && msg.t === 'ok' && seat(msg.id) && msg.id !== 1) {
      this.live(msg.id);
      return;
    }
    if (
      !this.active ||
      msg.t !== 'state' ||
      !validRoster(msg.board) ||
      !msg.board.some((e) => e.id === 1) ||
      !msg.board.some((e) => e.id === this.id)
    )
      return;
    const t = now();
    this.seen = t;
    if (range(msg.echo, t - 20000, t)) this.ping = Math.round(t - msg.echo);
    const weather = msg.climate;
    if (Array.isArray(weather) && range(weather[0], 0, 24) && ['clear', 'rain'].includes(weather[1]))
      this.weather = { hour: weather[0], weather: weather[1] };
    if (Number.isSafeInteger(msg.round) && msg.round > this.round && range(msg.elapsed, -5, 1e7)) {
      const e = events.find((e) => e.id === msg.event);
      if (!msg.event || e) {
        this.round = msg.round;
        this.event = e || null;
        this.start = t - msg.elapsed * 1000 - Math.min(this.ping || 0, 400) / 2;
        this.h.race(this.event, this.start);
      }
    }
    this.sync(msg.board);
  }
  sync(rows) {
    const changed =
      this.board.length !== rows.length ||
      rows.some((p) => !this.board.some((q) => q.id === p.id && q.finish === p.finish));
    this.board = rows;
    this.h.snap(rows);
    if (changed) this.notify();
  }
}
