import * as THREE from 'three';
import { SECTIONS, WEDGES, TIERS, OBSTACLES, STAGE, at, rowAt, random } from './plan.js';
import { Mesher, instances, lit, merge } from './gfx.js';

const CONCRETE = [0.13, 0.13, 0.14];
const DARK = [0.05, 0.05, 0.06];
const BLACK = [0.022, 0.022, 0.028];
const STEEL = [0.2, 0.2, 0.22];
export const ZONE_COLOR = { floor: '#ff4b1f', 0: '#ffb021', 1: '#2f6bff' };

const v = (p, y) => [p.x, y, p.z];

function stands() {
  const m = new Mesher();
  for (const s of SECTIONS) {
    if (s.zone === 'floor') continue;
    const { tier, wedge, id } = s;
    const n = wedge.run.center ? 6 : 2;
    for (let r = 0; r < tier.rows; r++) {
      const { d, y } = rowAt(tier, r);
      const low = r ? rowAt(tier, r - 1).y : tier.y0 - (s.zone ? 0.9 : 1.3);
      for (let i = 0; i < n; i++) {
        const a = at(wedge, i / n, d), b = at(wedge, (i + 1) / n, d);
        const c = at(wedge, (i + 1) / n, d + tier.depth), e = at(wedge, i / n, d + tier.depth);
        m.quad(v(a, low), v(a, y), v(b, y), v(b, low), DARK, id);
        m.quad(v(a, y), v(e, y), v(c, y), v(b, y), CONCRETE, id);
      }
      // Peldaño intermedio del pasillo con su línea de luz.
      if (r) for (const f of [0, 1]) {
        const w = 0.58 / (wedge.run.center ? (Math.PI / 4) * (9 + d) : 12);
        const f0 = f ? 1 - w : 0, f1 = f ? 1 : w, h = (y + low) / 2;
        const a = at(wedge, f0, d - 0.42), b = at(wedge, f1, d - 0.42);
        const c = at(wedge, f1, d), e = at(wedge, f0, d);
        m.quad(v(a, low), v(a, h), v(b, h), v(b, low), DARK, id);
        m.quad(v(a, h - 0.05), v(a, h), v(b, h), v(b, h - 0.05), [1.9, 1.5, 1.2], id);
        m.quad(v(a, h), v(e, h), v(c, h), v(b, h), [0.24, 0.23, 0.22], id);
      }
    }
  }
  // Anillo de palcos entre las dos gradas y muro superior.
  const rnd = random(77);
  WEDGES.forEach((w, k) => {
    const n = w.run.center ? 6 : 4;
    const top = rowAt(TIERS[1], 13).y;
    const under = rowAt(TIERS[0], 17).y;
    for (let i = 0; i < n; i++) {
      const f = i / n, g = (i + 1) / n, P = (q, d) => at(w, q, d);
      const warm = rnd() < 0.8 && k < 15 ? 1 : 0.1;
      const lamp = warm * (0.35 + rnd() * 0.65);
      const glass = [1 + 0.5 * lamp, 1 + 0.23 * lamp, 1 + 0.07 * lamp].map((q) => (warm < 0.5 ? q - 0.95 : q));
      m.quad(v(P(f, 17.9), under - 0.1), v(P(f, 17.9), under + 1), v(P(g, 17.9), under + 1), v(P(g, 17.9), under - 0.1), BLACK);
      m.quad(v(P(f, 17.9), under + 0.02), v(P(f, 20.4), under + 0.02), v(P(g, 20.4), under + 0.02), v(P(g, 17.9), under + 0.02), [0.1, 0.07, 0.05]);
      m.quad(v(P(f, 20.4), under), v(P(f, 20.4), 12.6), v(P(g, 20.4), 12.6), v(P(g, 20.4), under), BLACK);
      const a = f + 0.06 / n, b = g - 0.06 / n;
      m.quad(v(P(a, 20.3), under + 0.5), v(P(a, 20.3), 11.4), v(P(b, 20.3), 11.4), v(P(b, 20.3), under + 0.5), glass);
      m.quad(v(P(f, 19.2), 12.5), v(P(g, 19.2), 12.5), v(P(g, 20.4), 12.5), v(P(f, 20.4), 12.5), [0.12, 0.1, 0.09]);
      m.quad(v(P(f, 31.5), top), v(P(f, 31.5), 29.4), v(P(g, 31.5), 29.4), v(P(g, 31.5), top), BLACK);
      m.quad(v(P(a, 31.4), top + 1.5), v(P(a, 31.4), top + 3.2), v(P(b, 31.4), top + 3.2), v(P(b, 31.4), top + 1.5), warm > 0.5 && i % 2 ? [1.3, 1.13, 1.04] : [0.03, 0.04, 0.06]);
    }
  });
  return m.geometry();
}

function floorAndStage() {
  const m = new Mesher();
  const c = [0, 0, 0];
  const ring = WEDGES.flatMap((w) => Array.from({ length: w.run.center ? 5 : 1 }, (_, i) => at(w, i / (w.run.center ? 5 : 1), 2.4)));
  ring.forEach((p, i) => m.tri(c, v(ring[(i + 1) % ring.length], 0), v(p, 0), [0.07, 0.07, 0.08]));
  const { front, back, half, height } = STAGE;
  m.box(0, height / 2, (front + back) / 2, half * 2, height, front - back, BLACK);
  m.box(0, height - 0.08, front + 0.03, half * 2, 0.1, 0.06, [1.75, 1.2, 1.02]);
  m.box(0, 0.5, front + 0.03, half * 2, 0.05, 0.06, [1.5, 1.13, 1.01]);
  // Pasarela y foso de seguridad.
  m.box(0, height / 2, front + 0.55, 6, height - 0.1, 1.1, BLACK);
  m.box(0, height - 0.16, front + 1.12, 6, 0.08, 0.05, [3.2, 1.75, 1.15]);
  for (let x = -12; x <= 12; x += 1.2) m.box(x, 0.55, -17.15, 1.12, 1.1, 0.06, [0.12, 0.12, 0.13]);
  m.box(0, 1.12, -17.13, 25.2, 0.07, 0.12, [0.75, 0.75, 0.8]);
  // Torres traseras y parrilla del escenario.
  const T = [0.16, 0.16, 0.18];
  for (const x of [-13.4, -11.2, 11.2, 13.4]) m.truss([x, 0, -31], [x, 17, -31], 0.7, 0.045, T, 1);
  for (const x of [-22, 22]) m.truss([x, 8, -25], [x, 17, -25], 0.7, 0.045, T, 1);
  for (const z of [-30.6, -25, -19.5]) m.truss([-15, 16.6, z], [15, 16.6, z], 0.6, 0.04, T, 0.9);
  for (const x of [-15, -5, 5, 15]) m.truss([x, 17, -31], [x, 17, -19], 0.6, 0.04, T, 0.9);
  // Monitores de escena, batería y teclados.
  for (const x of [-7, -4, 4, 7]) m.box(x, height + 0.2, front - 0.8, 0.8, 0.4, 0.5, BLACK, -9, x * 0.03);
  // Control de sonido en la pista.
  m.box(0, 0.3, 15, 8, 0.6, 4.6, BLACK);
  m.box(0, 1.15, 13.6, 7, 1.1, 0.9, [0.05, 0.05, 0.06]);
  for (let i = -3; i <= 3; i++) m.box(i * 0.95, 1.85, 13.8, 0.7, 0.42, 0.05, [1.06, 1.22, 1.5]);
  for (const x of [-4.2, 4.2]) for (const z of [12.8, 17.2]) m.truss([x, 0, z], [x, 4.2, z], 0.4, 0.03, T, 0.6);
  m.box(0, 4.3, 15, 9, 0.12, 5, BLACK);
  return m.geometry();
}

function rig() {
  const m = new Mesher();
  for (const o of OBSTACLES) {
    if (o.kind === 'spot') {
      // Torre de cañones de seguimiento, forrada de tela negra.
      m.box(o.x, (o.y0 + o.y1) / 2, o.z, o.w * 0.94, o.y1 - o.y0, o.d * 0.94, [0.05, 0.052, 0.06]);
      for (const k of [-0.5, -0.17, 0.17, 0.5]) for (const q of [-1, 1]) {
        m.box(o.x + q * 0.71, (o.y0 + o.y1) / 2, o.z + k, 0.05, o.y1 - o.y0, 0.12, [0.075, 0.077, 0.088]);
        m.box(o.x + k, (o.y0 + o.y1) / 2, o.z + q * 0.71, 0.12, o.y1 - o.y0, 0.05, [0.075, 0.077, 0.088]);
      }
      m.truss([o.x, o.y0, o.z], [o.x, o.y1, o.z], o.w, 0.045, [0.22, 0.22, 0.25], 1.5);
      for (const y of [16.2, 18.6]) {
        m.box(o.x, y, o.z, o.w + 0.12, 0.14, o.d + 0.12, [0.24, 0.24, 0.27]);
      }
      const s = Math.sign(o.x);
      m.box(o.x + s * 0.76, 17.4, o.z + 0.1, 0.05, 0.5, 0.42, [0.7, 0.62, 0.1]);
      m.box(o.x + s * 0.8, 15.4, o.z - 0.2, 0.22, 0.7, 0.4, [0.24, 0.25, 0.27]);
      m.bar([o.x + s * 0.76, 13, o.z + 0.5], [o.x + s * 0.76, 24, o.z + 0.5], 0.03, [0.03, 0.03, 0.03]);
    } else {
      const n = Math.round((o.y1 - o.y0) / 0.42);
      for (let i = 0; i < n; i++) {
        const y = o.y0 + 0.21 + i * 0.42;
        const bend = (1 - i / n) ** 2 * 0.5;
        m.box(o.x, y, o.z - bend * 0.5, o.w, 0.36, o.d * 0.8, [0.06, 0.06, 0.07]);
        m.box(o.x, y, o.z - bend * 0.5 + o.d * 0.41, o.w * 0.86, 0.26, 0.02, [0.11, 0.11, 0.12]);
      }
      m.bar([o.x, o.y1, o.z], [o.x, 27.5, o.z], 0.03, STEEL);
    }
  }
  return m.geometry();
}

// Techo visto desde dentro: solo caras hacia abajo, así desaparece al mirar desde arriba.
function ceiling() {
  const m = new Mesher();
  const ring = WEDGES.flatMap((w) => Array.from({ length: w.run.center ? 6 : 1 }, (_, i) => at(w, i / (w.run.center ? 6 : 1), 32)));
  ring.forEach((p, i) => m.tri([0, 29.6, 0], v(p, 29.4), v(ring[(i + 1) % ring.length], 29.4), [0.035, 0.036, 0.045]));
  return m.geometry();
}

function trusses() {
  const m = new Mesher();
  const C = [0.13, 0.13, 0.15];
  // Ocho cerchas transversales, como la estructura real.
  for (let z = -49; z <= 49; z += 14) {
    const half = Math.abs(z) > 40 ? 42 : 49;
    m.bar([-half, 26, z], [half, 26, z], 0.2, C);
    m.bar([-half, 29, z], [half, 29, z], 0.2, C);
    for (let x = -half; x < half; x += 7) {
      m.bar([x, 26, z], [x + 3.5, 29, z], 0.1, C);
      m.bar([x + 3.5, 29, z], [x + 7, 26, z], 0.1, C);
    }
  }
  for (const x of [-30, -10, 10, 30]) m.bar([x, 26, -52], [x, 26, 52], 0.12, C);
  for (let x = -40; x <= 40; x += 10) for (let z = -42; z <= 42; z += 14) m.box(x, 25.7, z, 0.7, 0.25, 0.7, [1.5, 1.45, 1.35]);
  return m.geometry();
}

const box = (w, h, d, x, y, z, rx = 0) => {
  const g = new THREE.BoxGeometry(w, h, d);
  g.rotateX(rx);
  g.translate(x, y, z);
  return g;
};

// Butaca mirando a -Z. La versión lejana conserva solo asiento y respaldo.
const seatFar = merge([
  [box(0.44, 0.08, 0.4, 0, 0.43, 0), [1, 1, 1]],
  [box(0.44, 0.46, 0.06, 0, 0.68, 0.22, 0.16), [1, 1, 1]],
]);
function seatNear() {
  const shape = (w, h, r) => {
    const s = new THREE.Shape();
    s.moveTo(-w / 2, 0);
    s.lineTo(w / 2, 0);
    s.lineTo(w / 2, h - r);
    s.quadraticCurveTo(w / 2, h, w / 2 - r, h);
    s.lineTo(-w / 2 + r, h);
    s.quadraticCurveTo(-w / 2, h, -w / 2, h - r);
    return s;
  };
  const opt = { depth: 0.05, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 1, curveSegments: 3 };
  const back = new THREE.ExtrudeGeometry(shape(0.42, 0.52, 0.12), opt);
  back.rotateX(0.16);
  back.translate(0, 0.44, 0.18);
  const pad = new THREE.ExtrudeGeometry(shape(0.42, 0.42, 0.08), opt);
  pad.rotateX(-Math.PI / 2 + 0.08);
  pad.translate(0, 0.4, 0.2);
  const k = [0.1, 0.1, 0.11];
  return merge([
    [back, [1, 1, 1]],
    [pad, [1, 1, 1]],
    [box(0.05, 0.22, 0.34, -0.25, 0.55, 0.02), k],
    [box(0.05, 0.22, 0.34, 0.25, 0.55, 0.02), k],
    [box(0.36, 0.4, 0.06, 0, 0.2, 0.2), k],
  ]);
}

const face = (s) => Math.atan2(s.nx, s.nz);
const SKIN = ['#8d5a3c', '#c68e6b', '#e0b08f', '#5f3b28', '#b57a56'];
const CLOTH = ['#d9d5cd', '#a63a24', '#2c3a5e', '#1d1d22', '#5b5f66', '#c9862f', '#30435a', '#7a2230', '#e8e3d8', '#26262c'];

function personFar(up) {
  const body = new THREE.CylinderGeometry(0.17, 0.23, 0.62, 5, 1);
  body.scale(1.15, 1, 0.75);
  body.translate(0, 0.3, 0);
  const head = new THREE.IcosahedronGeometry(0.125, 0);
  head.scale(0.9, 1.12, 1);
  head.translate(0, 0.78, 0);
  const parts = [[body, [1, 1, 1]], [head, [0.55, 0.4, 0.32]]];
  if (up) for (const s of up === 2 ? [-1, 1] : [1]) {
    const arm = new THREE.CylinderGeometry(0.035, 0.05, 0.62, 3, 1, true);
    arm.rotateZ(-0.25 * s);
    arm.translate(0.27 * s, 0.86, -0.06);
    parts.push([arm, [0.6, 0.45, 0.36]]);
  }
  return merge(parts);
}

function personNear(kind) {
  const M = new THREE.Matrix4();
  const torso = new THREE.CapsuleGeometry(0.2, 0.36, 4, 12);
  torso.scale(1.16, 1, 0.72);
  torso.translate(0, 0.28, 0);
  const neck = new THREE.CylinderGeometry(0.055, 0.07, 0.14, 8);
  neck.translate(0, 0.66, 0);
  const head = new THREE.SphereGeometry(0.115, 14, 12);
  head.scale(0.88, 1.16, 1);
  head.translate(0, 0.82, 0);
  const hair = new THREE.SphereGeometry(0.128, 14, 12);
  hair.scale(0.95, 1.1, 1.05);
  hair.translate(0, 0.845, 0.018);
  const H = [0.05, 0.035, 0.03];
  const parts = [[torso, [1, 1, 1]], [neck, [0.5, 0.34, 0.26]], [head, [0.55, 0.38, 0.3]], [hair, H]];
  const add = (g, c) => parts.push([g, c, M]);
  if (kind === 1) {
    const bun = new THREE.SphereGeometry(0.062, 10, 8);
    bun.translate(0, 0.99, 0.05);
    add(bun, H);
  }
  if (kind === 2) {
    const long = new THREE.CapsuleGeometry(0.115, 0.2, 4, 10);
    long.scale(1.05, 1, 0.6);
    long.translate(0, 0.7, 0.06);
    add(long, H);
  }
  if (kind === 3 || kind === 4) {
    for (const s of kind === 4 ? [-1, 1] : [1]) {
      const low = new THREE.CapsuleGeometry(0.045, 0.26, 3, 8);
      low.rotateZ(-0.55 * s);
      low.translate(0.3 * s, 0.68, -0.08);
      const high = new THREE.CapsuleGeometry(0.036, 0.26, 3, 8);
      high.rotateZ(0.2 * s);
      high.translate(0.36 * s, 0.98, -0.12);
      add(low, [1, 1, 1]);
      add(high, [0.55, 0.38, 0.3]);
      const hand = new THREE.SphereGeometry(0.05, 8, 6);
      hand.scale(0.8, 1.3, 0.6);
      hand.translate(0.32 * s, 1.19, -0.13);
      add(hand, [0.55, 0.38, 0.3]);
    }
    if (kind === 3) {
      add(box(0.09, 0.17, 0.012, 0.32, 1.25, -0.15), [0.03, 0.03, 0.03]);
      add(box(0.078, 0.15, 0.004, 0.32, 1.25, -0.142), [2.3, 1.55, 1.2]);
    }
  }
  return merge(parts);
}

export function buildBowl(scene, { density = 1 } = {}) {
  const rnd = random(4242);
  const add = (geo, mat) => {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.matrixAutoUpdate = false;
    scene.add(mesh);
    return mesh;
  };
  add(stands(), lit({ emit: true, side: THREE.DoubleSide }));
  add(floorAndStage(), lit({ gloss: 0.1, emit: true, side: THREE.DoubleSide }));
  const inner = [add(rig(), lit({ rim: 0.25 })), add(trusses(), lit({ emit: true, side: THREE.DoubleSide }))];
  add(ceiling(), lit());

  // Butacas de todo el recinto en versión ligera.
  const seats = [];
  for (const s of SECTIONS) for (const row of s.rows) for (const seat of row.seats) seats.push({ ...seat, sec: s.id });
  const far = instances(seatFar, lit({ hide: true }), seats, (s, o, c) => {
    o.position.set(s.x, s.y, s.z);
    o.rotation.y = face(s);
    c.setRGB(0.1, 0.1, 0.115);
  });
  scene.add(far);

  // Público: gradas a la venta más la pista de pie.
  const people = [];
  for (const s of SECTIONS) {
    if (!s.open) continue;
    for (const row of s.rows) for (const seat of row.seats) {
      if (rnd() > 0.93 * density) continue;
      people.push({ ...seat, x: seat.x + (rnd() - 0.5) * 0.1, sec: s.id, base: seat.y + (s.zone === 'floor' ? 0.85 : 0.42) });
    }
  }
  const standing = [];
  for (let z = -11.4; z < 32; z += 0.66) for (let x = -17.5; x < 17.5; x += 0.62) {
    const px = x + (rnd() - 0.5) * 0.45, pz = z + (rnd() - 0.5) * 0.45;
    if (rnd() > density || (Math.abs(px) < 5 && pz > 11.8 && pz < 18.2)) continue;
    if (Math.abs(px) > 9 && pz > 24 && Math.hypot(Math.abs(px) - 9, pz - 24) > 8.6) continue;
    standing.push({ x: px, y: 0, z: pz, nx: 0, nz: 1, base: 0.78 + rnd() * 0.18, sec: 1000 });
  }
  const all = [...people, ...standing];
  const kinds = [[], [], []];
  for (const p of all) {
    const q = rnd();
    kinds[p.sec === 1000 ? (q < 0.55 ? 0 : q < 0.8 ? 1 : 2) : q < 0.88 ? 0 : q < 0.96 ? 1 : 2].push(p);
  }
  const crowdMat = lit({ hide: true, near: true, rim: 0.55, jump: true });
  kinds.forEach((list, k) =>
    scene.add(instances(personFar(k), crowdMat, list, (p, o, c) => {
      o.position.set(p.x, p.base, p.z);
      o.rotation.y = face(p) + (rnd() - 0.5) * 0.5;
      o.scale.set(1, 0.92 + rnd() * 0.18, 1);
      c.set(CLOTH[Math.floor(rnd() * CLOTH.length)]).multiplyScalar(0.8);
    })),
  );

  // Vecinos detallados: se recolocan delante del asiento elegido.
  const near = new THREE.Group();
  scene.add(near);
  const nearMat = lit({ rim: 1.5 });
  const nearGeo = [0, 1, 2, 3, 4].map(personNear);
  const setEye = (eye, own) => {
    near.children.forEach((m) => {
      m.geometry.dispose();
      m.dispose();
    });
    near.clear();
    if (!eye) return;
    const pick = random(Math.round(eye.x * 91 + eye.z * 37 + 5000));
    const lists = [[], [], [], [], []];
    const mine = new Set(own.map((s) => s.row + ':' + s.n));
    for (const p of all) {
      const d = Math.hypot(p.x - eye.x, p.base + 0.8 - eye.y, p.z - eye.z);
      if (d > 8.5 || (own[0].row === p.row && mine.has(p.row + ':' + p.n) && d < 1.5)) continue;
      if (d < 0.75) continue;
      let q = pick();
      // Nadie levanta el brazo justo delante de los ojos.
      const side = Math.abs(Math.atan2(p.x - eye.x, eye.z - p.z) - Math.atan2(-eye.x, eye.z + 30));
      if (d < 5 && side < 0.5) q *= 0.7;
      const floor = p.base - p.y > 0.6;
      lists[q < (floor ? 0.3 : 0.4) ? 0 : q < 0.55 ? 1 : q < (floor ? 0.72 : 0.93) ? 2 : q < (floor ? 0.86 : 0.97) ? 3 : 4].push(p);
    }
    lists.forEach((list, k) => {
      if (!list.length) return;
      near.add(instances(nearGeo[k], nearMat, list, (p, o, c) => {
        o.position.set(p.x, p.base - 0.04, p.z);
        o.rotation.y = face(p) * 0.7 + Math.atan2(p.x, p.z + 26) * 0.3 + (pick() - 0.5) * 0.4;
        o.scale.setScalar(0.95 + pick() * 0.12);
        c.set(CLOTH[Math.floor(pick() * CLOTH.length)]).multiplyScalar(0.5);
      }));
    });
  };

  // Sector enfocado con butacas detalladas y color de disponibilidad.
  const nearSeat = seatNear();
  const seatMat = lit({ rim: 0.2 });
  let focus = null;
  const paint = (hover = [], chosen = []) => {
    if (!focus) return;
    const c = new THREE.Color();
    const on = new Set(hover), sel = new Set(chosen);
    focus.seats.forEach((s, i) => {
      if (sel.has(s) || on.has(s)) c.setRGB(1.75, 1.7, 1.6);
      else if (s.free) c.set(ZONE_COLOR[focus.section.zone]).multiplyScalar(1.5).addScalar(0.02);
      else c.setRGB(0.032, 0.032, 0.04);
      focus.mesh.setColorAt(i, c);
    });
    focus.mesh.instanceColor.needsUpdate = true;
  };
  const setFocus = (section) => {
    if (focus?.section === section) return;
    if (focus) {
      scene.remove(focus.mesh);
      focus.mesh.geometry.dispose();
      focus.mesh.dispose();
      focus = null;
    }
    if (!section) return;
    const list = section.rows.flatMap((r) => r.seats);
    const mesh = instances(nearSeat, seatMat, list.map((s) => ({ ...s, sec: section.id })), (s, o) => {
      o.position.set(s.x, s.y, s.z);
      o.rotation.y = face(s);
    });
    mesh.computeBoundingSphere();
    scene.add(mesh);
    focus = { section, seats: list, mesh };
    paint();
  };

  // Luces de móviles repartidas por el público.
  const phones = all.filter(() => rnd() < 0.09);
  const pg = new THREE.BufferGeometry();
  pg.setAttribute('position', new THREE.Float32BufferAttribute(phones.flatMap((p) => [p.x, p.base + 1, p.z]), 3));
  pg.setAttribute('aSec', new THREE.Float32BufferAttribute(phones.map((p) => p.sec), 1));

  return { inner, setEye, setFocus, paint, phones: pg, focus: () => focus, people: all.length, SKIN };
}

// Superficie de cada sector: sirve para señalarlo y para resaltarlo.
export function sectionSurface(section) {
  const pos = [], uv = [];
  if (section.zone === 'floor') {
    const P = [[-12.6, 0.12, -11.9], [12.6, 0.12, -11.9], [12.6, 0.12, -16.7], [-12.6, 0.12, -16.7]];
    const T = [[0, 1], [1, 1], [1, 0], [0, 0]];
    for (const i of [0, 1, 2, 0, 2, 3]) {
      pos.push(P[i][0], 1.9, P[i][2]);
      uv.push(...T[i]);
    }
  } else {
    const { tier, wedge } = section;
    const n = wedge.run.center ? 8 : 1;
    const a = rowAt(tier, 0), b = rowAt(tier, tier.rows - 1);
    const L = 8;
    const P = (i, j) => {
      const k = j / L, r = k * (tier.rows - 1), y = tier.y0 + tier.rise * r + (tier.grow * r * (r - 1)) / 2;
      const q = at(wedge, 0.02 + 0.96 * (i / n), a.d + (b.d + tier.depth - a.d) * k);
      return [[q.x, y + 1.6, q.z], [i / n, k]];
    };
    for (let i = 0; i < n; i++) for (let j = 0; j < L; j++) {
      const q = [P(i, j), P(i, j + 1), P(i + 1, j + 1), P(i + 1, j)];
      for (const t of [0, 1, 2, 0, 2, 3]) {
        pos.push(...q[t][0]);
        uv.push(...q[t][1]);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return g;
}
