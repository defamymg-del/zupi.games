import test from 'node:test';
import assert from 'node:assert/strict';
import { OBSTACLES, OPEN, SECTIONS, WEDGES, at, eyeOf, firstGroup, group, hits, lengthAt, sectionById, viewFrom } from '../src/plan.js';

const seatsOf = (s) => s.rows.flatMap((r) => r.seats);

test('el contorno es continuo y se cierra', () => {
  for (const d of [0, 10, 40]) WEDGES.forEach((w, i) => {
    const a = at(w, 1, d), b = at(WEDGES[(i + 1) % WEDGES.length], 0, d);
    assert.ok(Math.hypot(a.x - b.x, a.z - b.z) < 1e-9);
    assert.ok(lengthAt(w, d) > 0);
  });
});

test('las butacas de una fila no se pisan ni invaden el sector vecino', () => {
  for (const s of SECTIONS) for (const row of s.rows) for (let i = 1; i < row.seats.length; i++) {
    const a = row.seats[i - 1], b = row.seats[i];
    assert.ok(Math.hypot(a.x - b.x, a.z - b.z) > 0.5, `${s.id} ${row.name}${i}`);
  }
});

test('el contador de libres coincide con las butacas', () => {
  for (const s of SECTIONS) assert.equal(s.left, seatsOf(s).filter((q) => q.free).length);
});

test('un grupo siempre es contiguo, libre, del tamaño pedido e incluye la butaca', () => {
  for (const s of OPEN) for (const seat of seatsOf(s)) for (const n of [1, 2, 3, 4]) {
    const g = group(s, seat, n);
    if (!g) continue;
    assert.ok(seat.free && g.length === n && g.includes(seat));
    assert.ok(g.every((q, i) => q.free && (!i || q.n === g[i - 1].n + 1)));
  }
});

test('todos los sectores a la venta tienen pareja y la primera fila central está libre', () => {
  for (const s of OPEN) assert.ok(firstGroup(s, 2), s.label);
  assert.equal(group(sectionById(1), sectionById(1).rows[0].seats[20], 2).length, 2);
});

test('la caja corta solo los rayos que la atraviesan', () => {
  const box = { x: 0, z: 0, w: 2, d: 2, y0: 0, y1: 2 };
  assert.ok(hits({ x: -5, y: 1, z: 0 }, { x: 5, y: 1, z: 0 }, box));
  assert.ok(!hits({ x: -5, y: 3, z: 0 }, { x: 5, y: 3, z: 0 }, box));
  assert.ok(!hits({ x: -5, y: 1, z: 0 }, { x: -2, y: 1, z: 0 }, box));
});

test('la visibilidad refleja el montaje', () => {
  assert.equal(viewFrom(eyeOf([sectionById(1).rows[0].seats[20]])).blocked, 0);
  const worst = Math.max(...seatsOf(sectionById(205)).map((q) => viewFrom(eyeOf([q])).blocked));
  assert.ok(worst > 0.5);
  for (const s of OPEN) for (const q of seatsOf(s)) {
    const e = eyeOf([q]);
    assert.ok(!OBSTACLES.some((o) => Math.abs(e.x - o.x) < o.w / 2 && Math.abs(e.z - o.z) < o.d / 2 && e.y > o.y0 && e.y < o.y1));
  }
});
