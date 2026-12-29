import * as THREE from 'three';
import { eyeOf, group, sectionById, viewFrom } from './plan.js';

// Recorrido guionizado con un cursor simulado: mismo flujo que haría una persona.
export function plan(arena) {
  const { app, director } = arena;
  const upper = sectionById(205);
  const pick = (test) => {
    let best = null;
    for (const row of upper.rows) for (const s of row.seats) {
      const g = group(upper, s, 2);
      if (!g) continue;
      const score = test(viewFrom(eyeOf(g)), s);
      if (!best || score > best.score) best = { score, g };
    }
    return best.g;
  };
  const bad = pick((v, s) => -Math.abs(v.blocked - 0.62) - Math.abs(s.row - 4) * 0.02);
  const good = pick((v, s) => -v.blocked * 4 - Math.abs(s.row - 5) * 0.03 - Math.abs(s.n - bad[0].n) * 0.01);
  const project = (p) => {
    const q = new THREE.Vector3(...p).project(director.camera);
    return [((q.x + 1) / 2) * innerWidth, ((1 - q.y) / 2) * innerHeight];
  };
  const mid = (id, k = 0.5) => {
    const s = sectionById(id);
    const r = s.rows[Math.floor(s.rows.length * k)].seats;
    const c = r[Math.floor(r.length / 2)];
    return () => project([c.x, c.y + 1.6, c.z]);
  };
  const at = (g) => () => project([(g[0].x + g[1].x) / 2, g[0].y + 0.5, (g[0].z + g[1].z) / 2]);
  const el = (id) => () => {
    const b = document.getElementById(id).getBoundingClientRect();
    return [b.left + b.width * 0.72, b.top + b.height * 0.6];
  };
  // Recorre el sector hasta dejar a la vista las dos parejas de butacas.
  const pan = () => {
    const f = (bad[0].n + good[0].n) / 2 / upper.rows[good[0].row].seats.length;
    director.look.yaw = Math.max(-0.5, Math.min(0.5, (f - 0.42) / 0.94));
  };
  // [segundo, acción, destino]
  return [
    [0, 'to', () => [innerWidth * 0.56, innerHeight * 0.72]],
    [1.3, 'run', () => app.overview(2.5)],
    [3.6, 'to', mid(106)],
    [4.5, 'to', mid(105)],
    [5.3, 'to', mid(205)],
    [6.2, 'click', mid(205)],
    [7.2, 'run', pan],
    [7.7, 'to', at(good)],
    [8.5, 'to', at(bad)],
    [9.3, 'click', at(bad)],
    [11.9, 'to', el('change')],
    [12.8, 'press', 'change'],
    [13.6, 'run', pan],
    [14.4, 'to', at(good)],
    [15.2, 'click', at(good)],
    [17.7, 'to', el('front')],
    [18.6, 'press', 'front'],
    [21.4, 'to', el('buy')],
    [22.3, 'press', 'buy'],
    [24.9, 'to', el('again')],
    [25.7, 'press', 'again'],
    [28.2, 'end'],
  ];
}

export function player(arena) {
  const script = plan(arena);
  const cursor = document.getElementById('cursor');
  cursor.removeAttribute('hidden');
  let t = 0, i = 0, goal = null, hot = null;
  let x = innerWidth * 0.7, y = innerHeight * 0.9;
  return (dt) => {
    t += dt;
    while (i < script.length && script[i][0] <= t) {
      const [, act, arg] = script[i++];
      if (act === 'to') goal = arg;
      if (act === 'run') arg();
      if (act === 'click') {
        [x, y] = arg();
        arena.app.press(x, y);
        goal = null;
      }
      if (act === 'press') {
        document.getElementById(arg).click();
        goal = null;
      }
      if (act === 'end') return false;
    }
    if (goal) {
      const [a, b] = goal();
      const k = 1 - Math.exp(-dt * 8.5);
      x += (a - x) * k;
      y += (b - y) * k;
    }
    cursor.style.transform = `translate(${x}px,${y}px)`;
    const over = document.elementFromPoint(x, y)?.closest?.('button') ?? null;
    if (hot !== over) {
      hot?.classList.remove('hot');
      over?.classList.add('hot');
      hot = over;
    }
    if (!over) arena.app.point(x, y);
    return true;
  };
}

export function runDemo(arena) {
  const tick = player(arena);
  let last = performance.now();
  const loop = (now) => {
    const go = tick(Math.min(0.05, (now - last) / 1000));
    last = now;
    if (go) requestAnimationFrame(loop);
    else document.getElementById('cursor').setAttribute('hidden', '');
  };
  requestAnimationFrame(loop);
}
