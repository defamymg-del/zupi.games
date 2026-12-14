import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import { ahead, guidance } from '../src/guidance.js';
import { roads, events } from '../src/world.js';
import { defaults, load } from '../src/save.js';

test('La guía usa el tramo de salida aunque el circuito vuelva al mismo punto', () => {
  const pts = roads[0].pts;
  assert.equal(ahead(pts, ...pts[0], 1), 0);
  assert.equal(ahead(pts, ...pts[0], Math.ceil((pts.length - 1) / 5)), pts.length - 1);
  assert.equal(ahead([{ x: 1, z: 0 }], 123, 55), -1);
});

test('Guía de carrera y GPS, desconexión y cruce de meta', () => {
  const scene = new T.Scene(),
    draw = guidance(scene);
  for (const event of events) {
    const pts = roads[event.route].pts;
    const [x, z] = pts[0],
      car = { x, z };
    draw(car, { event, at: 1 }, [], true);
    const arrows = scene.children[0];
    assert.ok(arrows.visible && arrows.count > 3);
    assert.ok(arrows.instanceMatrix.array.every(Number.isFinite));
    draw(car, { event, at: 1, finish: 10 }, [], true);
    assert.equal(arrows.visible, false);
    draw(
      car,
      null,
      pts.map(([x, z]) => ({ x, z })),
      true,
    );
    assert.equal(arrows.visible, true);
    draw(car, null, pts, false);
    assert.equal(arrows.visible, false);
  }
});

test('Se conservan pintura, garaje y créditos anteriores al cargar las nuevas opciones', () => {
  const old = {
    v: 1,
    paints: { vela: '#e65735' },
    custom: { vela: { plate: 'VALLE' } },
    credits: 728,
    settings: { quality: 'low' },
  };
  const data = load({ getItem: () => JSON.stringify(old) });
  for (const key of ['paints', 'custom', 'credits']) assert.deepEqual(data[key], old[key]);
  assert.equal(data.settings.quality, 'low');
  assert.equal(data.settings.guidance, true);
  assert.equal(data.settings.motionBlur, true);
  assert.notEqual(defaults().paints.vela, old.paints.vela);
});
