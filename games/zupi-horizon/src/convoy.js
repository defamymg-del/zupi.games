import * as T from 'three';
import { vehicle } from './car.js';
import { cars } from './physics.js';
import { painted } from './materials.js';
import { ranking } from './room.js';
import { events } from './world.js';
export const nickname = (id) => 'Piloto ' + String(id).padStart(2, '0');

export function onlinePanel(room, p, { el, button, closeMenu, blocked }) {
  const heading = (s) => el('h2', s, p);
  const say = (s) => el('p', s, p);
  const line = () => el('div', null, p, 'roomLine');
  const join = (s, parent, fn, primary = false) => button(s, parent, fn, primary);
  el('small', 'HORIZON    /    ONLINE     •     2–8 PILOTOS', p, 'roomEyebrow');
  if (room.phase === 'idle') {
    heading('Conduce con amigos');
    if (blocked) {
      say('Termina la contrarreloj individual antes de entrar en una sala.');
      return;
    }
    if (!window.horizonPeer) {
      say('Las salas se abren desde el catálogo de ZUPI. Este archivo conserva el modo individual.');
      if (location.protocol !== 'file:')
        join('Abrir en ZUPI', p, () => location.assign('/play.html?play=zupi-horizon&start=1'), true);
      return;
    }
    say(
      'Conducción libre y cuatro carreras sin contacto. El anfitrión acepta a cada piloto y elige cuándo salir. Los resultados se quedan en la sala.',
    );
    const a = line();
    join('Crear sala privada', a, () => room.connect(), true).id = 'hostRoom';
    const b = line(),
      input = el('input', null, b, 'roomInput');
    input.type = 'text';
    input.placeholder = 'CÓDIGO';
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.maxLength = 6;
    input.value = room.lastPin;
    input.setAttribute('aria-label', 'Código de sala');
    input.oninput = () => {
      input.value = input.value
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, '')
        .slice(0, 6);
    };
    const request = () => room.connect(input.value.trim().toUpperCase());
    input.onkeydown = (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        request();
      }
    };
    join('Unirme', b, request).id = 'joinRoom';
    if (room.message) el('p', room.message, p, 'roomNotice').role = 'status';
    say(
      'Solo con personas de confianza. WebRTC y PeerJS usan datos de conexión como la IP. Sin chat, cámara ni micrófono. Tu partida individual se conserva aparte.',
    );
  } else if (!room.active) {
    heading(room.message);
    if (room.phase === 'asking') say('Dile al anfitrión tu identificador de solicitud · ' + room.tag);
    join('Cancelar', p, () => room.leave());
  } else {
    heading(room.host ? 'Tu sala privada' : 'Sala privada');
    const a = line();
    el('b', room.pin, a, 'roomPin').id = 'roomCode';
    const copy = join('Copiar código', a, async () => {
      try {
        await navigator.clipboard.writeText(room.pin);
        copy.textContent = 'Copiado';
      } catch {
        copy.textContent = 'Código · ' + room.pin;
      }
    });
    for (const [conn, q] of room.pending) {
      const b = line();
      el('strong', 'Solicitud · ' + q.tag, b);
      join('Aceptar', b, () => room.decide(conn, true), true).classList.add('allowDriver');
      join('Rechazar', b, () => room.decide(conn, false));
    }
    const route = room.event?.name || 'Conducción libre';
    say(route + '  ·  ' + room.total + '/8  ·  ' + nickname(room.id) + (room.host ? '  ·  Anfitrión' : ''));
    const roster = el('div', null, p, 'roomRoster');
    for (const [i, row] of ranking(room.board).entries()) {
      const item = el('div', null, roster, 'roomDriver');
      el('i', null, item).style.backgroundColor = row.a[1];
      el(
        'b',
        (room.event ? i + 1 + 'º  ' : '') + nickname(row.id) + (row.id === room.id ? ' · Tú' : ''),
        item,
      );
      el(
        'span',
        row.finish != null ? row.finish.toFixed(2) + ' s' : cars.find((v) => v.id === row.a[0]).name,
        item,
      );
      if (room.host && row.id !== 1) join('Expulsar', item, () => room.kick(row.id));
    }
    const drive = line();
    join('Conducir', drive, closeMenu, true).id = 'driveRoom';
    join(room.host ? 'Cerrar sala' : 'Salir de la sala', drive, () => room.leave()).id = 'leaveRoom';
    if (room.host) {
      if (room.event) join('Terminar carrera y volver al paseo', p, () => room.launch(null));
      else if (room.total > 1 && !room.pending.size) {
        const actions = line(),
          pick = el('select', null, actions);
        pick.setAttribute('aria-label', 'Recorrido online');
        for (const e of events) el('option', e.name, pick).value = e.id;
        join(
          'Iniciar carrera',
          actions,
          () => room.launch(events.find((e) => e.id === pick.value)),
          true,
        ).id = 'raceRoom';
      } else say('Comparte el código y acepta a tus amigos para iniciar una carrera.');
    } else say('El anfitrión controla el clima y la salida. El reloj sigue en marcha al abrir el menú.');
  }
}

// Interpolate received poses. Use the short arc across the yaw wrap and snap
// on recovery. Other drivers are ghost cars, never local physics obstacles.
export function convoy(scene) {
  const remotes = new Map();
  function remove(id) {
    const obj = remotes.get(id);
    if (!obj) return;
    scene.remove(obj.car.root);
    obj.label.material.map.dispose();
    obj.car.dispose();
    remotes.delete(id);
  }
  function sync(rows, local) {
    for (const id of remotes.keys()) if (!rows.some((p) => p.id === id)) remove(id);
    for (const { id, a } of rows) {
      if (id === local) continue;
      let r = remotes.get(id);
      if (!r) {
        const car = vehicle(
          cars.find((c) => c.id === a[0]),
          a[1],
          true,
        );
        const tex = painted(256, 56, (g, w, h) => {
          g.fillStyle = '#061322df';
          g.fillRect(0, 0, w, h);
          g.fillStyle = '#63e4ff';
          g.fillRect(0, 0, 9, h);
          g.fillStyle = 'white';
          g.font = '800 32px sans-serif';
          g.textAlign = 'center';
          g.fillText(nickname(id).toUpperCase(), 132, 40);
        });
        const label = new T.Sprite(
          new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false }),
        );
        label.position.y = 1.38;
        car.root.add(label);
        scene.add(car.root);
        car.root.name = 'online-' + id;
        remotes.set(id, (r = { car, label, actual: a.slice(), target: a }));
      }
      r.target = a;
    }
  }
  function update(dt, local) {
    for (const { car, label, actual: v, target: a } of remotes.values()) {
      const jump = Math.hypot(a[2] - v[2], a[4] - v[4]) > 14;
      const k = jump ? 1 : 1 - Math.exp(-16 * dt);
      for (let i = 2; i <= 9; i++) {
        const d = a[i] - v[i];
        v[i] += k * (i === 5 ? Math.atan2(Math.sin(d), Math.cos(d)) : d);
      }
      const dist = Math.hypot(v[2] - local.x, v[4] - local.z);
      car.root.visible = dist < 370 && dist > 1.8;
      if (!car.root.visible) continue;
      const size = Math.max(1.38, Math.min(7, dist * 0.115));
      label.scale.set(size, size * 0.219, 1);
      label.visible = dist < 145;
      car.update(
        {
          x: v[2],
          y: v[3],
          z: v[4],
          yaw: v[5],
          pitch: v[6],
          roll: v[7],
          steer: v[8],
          speed: v[9],
          braking: !!a[10],
        },
        dt,
        !!a[11],
      );
    }
  }
  function map(g, large, zoom) {
    for (const [id, { target: a }] of remotes) {
      g.fillStyle = '#56eaff';
      g.strokeStyle = '#082630';
      g.lineWidth = 2 / zoom;
      g.beginPath();
      g.arc(a[2], a[4], 5 / zoom, 0, 2 * Math.PI);
      g.fill();
      g.stroke();
      if (large) {
        g.font = 'bold ' + 15 / zoom + 'px Arial';
        g.fillText(nickname(id), a[2] + 8 / zoom, a[4] - 6 / zoom);
      }
    }
  }
  return {
    sync,
    update,
    map,
    clear() {
      for (const id of [...remotes.keys()]) remove(id);
    },
  };
}
