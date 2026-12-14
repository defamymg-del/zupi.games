import test from 'node:test';
import assert from 'node:assert/strict';
import { createCar, step, DT, cars } from '../src/physics.js';
import { height, roads, surface, gps } from '../src/world.js';
import { defaults, load, save } from '../src/save.js';
test('conducción finita, frenado y recuperación de energía', () => {
  const c = createCar(cars[0], -100, 420);
  c.yaw = -Math.PI / 2;
  for (let i = 0; i < 720; i++) step(c, { gas: 1, brake: 0, steer: 0 }, DT);
  assert.ok(c.speed > 5);
  assert.ok(c.rpm >= 800);
  const v = c.speed;
  for (let i = 0; i < 400; i++) step(c, { gas: 0, brake: 1, steer: 0 }, DT);
  assert.ok(c.speed < v);
  assert.ok(Number.isFinite(c.x) && Number.isFinite(c.y));
});
test('carreteras sobre terreno, navegación conectada', () => {
  for (const r of roads)
    for (const p of r.pts) {
      assert.ok(Number.isFinite(height(...p)));
      assert.ok(['asphalt', 'dirt'].includes(surface(...p)));
    }
  assert.ok(gps({ x: -100, z: 420 }, { x: 310, z: -540 }).length > 10);
});
test('guardado independiente y respaldo no destructivo', () => {
  const mem = new Map([['zupi:g:forest-survival:save', 'UNCHANGED']]),
    store = { getItem: (k) => mem.get(k) || null, setItem: (k, v) => mem.set(k, v) };
  const d = defaults();
  d.credits = 700;
  assert.equal(save(d, store), true);
  assert.equal(load(store).credits, 700);
  d.credits = 900;
  save(d, store);
  assert.equal(JSON.parse(mem.get('zupi:g:zupi-horizon:local-driver:v1:backup')).credits, 700);
  assert.equal(mem.get('zupi:g:forest-survival:save'), 'UNCHANGED');
});
test('no sobrescribe versiones futuras', () => {
  const key = 'zupi:g:zupi-horizon:local-driver:v1',
    mem = new Map([[key, '{"v":99,"credits":555}']]),
    store = { getItem: (k) => mem.get(k) || null, setItem: (k, v) => mem.set(k, v) };
  assert.equal(save(defaults(), store), false);
  assert.equal(mem.get(key), '{"v":99,"credits":555}');
});
import { nearest, segments, rideHeight, obstacles } from '../src/world.js';
test('el índice espacial conserva el segmento más cercano', () => {
  for (let x = -763; x < 765; x += 71)
    for (let z = -690; z < 690; z += 59) {
      let brute = Infinity;
      for (const s of segments) {
        const dx = s.bx - s.ax,
          dz = s.bz - s.az,
          t = Math.max(0, Math.min(1, ((x - s.ax) * dx + (z - s.az) * dz) / s.len2));
        brute = Math.min(brute, Math.hypot(x - s.ax - t * dx, z - s.az - t * dz));
      }
      assert.ok(Math.abs(nearest(x, z).distance - brute) < 1e-8);
    }
});
test('la dirección sigue el sentido del volante en los tres coches', () => {
  for (const spec of cars)
    for (const steer of [-1, 1]) {
      const c = createCar(spec);
      c.yaw = 0;
      c.vz = -12;
      for (let i = 0; i < 65; i++) step(c, { gas: 0.33, steer }, DT);
      assert.ok(Math.sign(c.vx) === steer);
      assert.ok(Math.sign(c.steer) === -steer);
    }
});
test('salida bloqueada durante la cuenta atrás, marcha atrás voluntaria', () => {
  const c = createCar();
  let { x, z } = c;
  for (let i = 0; i < 360; i++) step(c, { brake: 1 }, DT, { locked: true });
  assert.equal(c.x, x);
  assert.equal(c.z, z);
  assert.equal(c.speed, 0);
  for (let i = 0; i < 70; i++) step(c, { brake: 1 }, DT);
  assert.ok(c.reverse && c.speed > 1);
});
test('lluvia y superficies sueltas alargan la frenada', () => {
  function braking(x, z, wet) {
    const c = createCar(cars[0], x, z);
    c.vx = 12;
    c.yaw = -Math.PI * 0.5;
    for (let i = 0; i < 600 && c.vx > 0.25; i++) step(c, { brake: 1 }, DT, { wet });
    return c.x - x;
  }
  const dry = braking(-100, 420, 0);
  assert.ok(braking(-100, 420, 1) > dry + 1);
  assert.ok(braking(-100, 300, 0) > dry + 2);
});
test('contacto de las cuatro ruedas, con pendiente y en llano', () => {
  for (const r of roads)
    for (let i = 0; i < r.pts.length - 1; i += 12) {
      let [x, z] = r.pts[i],
        [x2, z2] = r.pts[i + 1];
      const c = createCar(cars[0], x, z);
      c.yaw = Math.atan2(x - x2, z - z2);
      for (let j = 0; j < 90; j++) step(c, {}, DT, { locked: true });
      assert.ok(c.wheelOffsets.every(Number.isFinite));
      assert.ok(Math.abs(c.y - rideHeight(x, z) - 0.72) < 0.06);
      const a = Math.sin(c.yaw),
        b = Math.cos(c.yaw);
      for (let k = 0; k < 4; k++) {
        let side = (k < 2 ? -1 : 1) * 0.849,
          end = (k % 2 ? 1 : -1) * 1.38;
        const h = rideHeight(x + b * side + a * end, z - a * side + b * end);
        assert.ok(Math.abs(c.y + c.wheelOffsets[k] - 0.358 - h) < 0.03, 'contacto de neumático en ' + r.name);
      }
    }
});
test('colisión contra obstáculo con rebote y daños', () => {
  const c = createCar();
  c.yaw = -Math.PI * 0.5;
  c.vx = 15;
  obstacles.push({ x: c.x + 4, z: c.z, h: 4, y: c.y - 0.72, r: 0.35 });
  try {
    for (let i = 0; i < 22; i++) step(c, {}, DT);
    assert.ok(c.vx < 0 && c.damage > 0);
    assert.ok(c.x < -97.79);
  } finally {
    obstacles.pop();
  }
});
test('el juego sigue disponible si el navegador restringe el almacenamiento', () => {
  const denied = {
    getItem() {
      throw Error('disabled');
    },
  };
  assert.equal(load(denied).selected, 'vela');
  assert.equal(save(defaults(), denied), false);
});
import { mergeProgress, restoreProgress } from '../src/save.js';
import { POI, events, routes } from '../src/world.js';
const merge = (d, x) =>
  mergeProgress(
    d,
    JSON.stringify(x),
    cars.map((v) => v.id),
    events.map((e) => e.id),
    POI.map((p) => p.id),
  );
test('el garaje admite la partida anterior y mantiene estilos por vehículo', () => {
  const old = defaults();
  delete old.custom;
  old.credits = 745;
  old.owned.push('bruma');
  old.selected = 'bruma';
  old.upgrades.vela = { engine: 2 };
  const next = merge(defaults(), old);
  assert.equal(next.selected, 'bruma');
  assert.equal(next.credits, 745);
  next.custom.vela = { vinyl: false, plate: 'AMBAR 07', finish: 'gloss', rims: '#dcb19b' };
  next.custom.bruma = { vinyl: true, plate: 'RALLY' };
  const copy = merge(defaults(), next);
  assert.deepEqual(copy.custom, next.custom);
  assert.equal(copy.upgrades.vela.engine, 2);
});
test('la importación conserva mejores marcas y es idempotente', () => {
  const a = defaults(),
    b = defaults();
  a.races.coast = { best: 102, count: 3 };
  b.races.coast = { best: 94, count: 1 };
  a.credits = 600;
  b.credits = 300;
  a.xp = 100;
  b.xp = 400;
  a.discovered = ['festival'];
  b.discovered = ['mirador', 'festival'];
  const d = merge(a, b);
  assert.equal(d.credits, 600);
  assert.equal(d.xp, 400);
  assert.equal(d.discovered.length, 2);
  assert.deepEqual(d.races.coast, { best: 94, count: 3 });
  assert.deepEqual(merge(d, b), d);
  const k = 'zupi:g:zupi-horizon:local-driver:v1',
    mem = new Map([[k, JSON.stringify(a)]]),
    store = { getItem: (k) => mem.get(k), setItem: (k, v) => mem.set(k, v) };
  assert.ok(restoreProgress(d, store));
  save(d, store);
  assert.deepEqual(JSON.parse(mem.get(k + ':before-import')), a);
});
test('rechaza copias incompatibles o alteradas antes de escribir', () => {
  for (let item of [
    { v: 2 },
    { distance: -1 },
    { selected: 'foo' },
    { upgrades: { vela: { engine: 23 } } },
    { custom: { vela: { plate: '<HTML>' } } },
    { paints: { vela: 42 } },
    { races: { coast: { best: '25' } } },
  ]) {
    assert.throws(() => merge(defaults(), { ...defaults(), ...item }));
  }
});
test('las ruedas y los bordes de calzada comparten rasante en los cruces', () => {
  for (const r of routes.slice(1))
    for (const [x, z] of [r.pts[0], r.pts.at(-1)]) {
      for (const [a, b] of [
        [7, 0],
        [-7, 0],
        [0, 7],
        [0, -7],
        [1.38, 0.85],
        [-1.38, -0.85],
      ])
        assert.ok(Math.abs(height(x, z) - height(x + a, z + b)) < 0.001);
    }
});
