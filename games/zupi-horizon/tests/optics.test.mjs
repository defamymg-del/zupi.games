import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import { roadMirror, bodyProbe } from '../src/optics.js';
import { load, save } from '../src/save.js';

test('la partida 0.3 conserva clima, calidad y progreso al añadir la óptica', () => {
  const key = 'zupi:g:zupi-horizon:local-driver:v1';
  const previous = {
    v: 1,
    credits: 1785,
    xp: 555,
    owned: ['vela', 'bruma'],
    selected: 'bruma',
    custom: { vela: { plate: 'GT-42' } },
    settings: { quality: 'low', customQuality: true, weather: 'rain', hour: 12.4 },
  };
  const memory = new Map([[key, JSON.stringify(previous)]]);
  const store = { getItem: (k) => memory.get(k), setItem: (k, v) => memory.set(k, v) };
  const d = load(store);
  for (const [k, v] of Object.entries(previous.settings)) assert.equal(d.settings[k], v);
  for (const k of ['credits', 'xp', 'owned', 'custom', 'selected']) assert.deepEqual(d[k], previous[k]);
  assert.equal(d.settings.renderScale, 1);
  for (const key of ['cinematic', 'contactShadows', 'reflections', 'wetReflections', 'sunRays'])
    assert.equal(d.settings[key], true);
  Object.assign(d.settings, { renderScale: 0.7, detailStrength: 0.45, wetReflections: false });
  assert.ok(save(d, store));
  assert.deepEqual(load(store), d);
  assert.deepEqual(JSON.parse(memory.get(key + ':backup')), previous);
});

function fixture() {
  const initial = {},
    targets = [];
  const renderer = {
    coordinateSystem: T.WebGLCoordinateSystem,
    shadowMap: { autoUpdate: true },
    target: initial,
    getRenderTarget() {
      return this.target;
    },
    setRenderTarget(t, face) {
      this.target = t;
      if (t !== initial) targets.push([t.width, t.height, face]);
    },
    render() {},
  };
  const ground = [{ visible: true }, { visible: false }];
  const u = {
    mirrorOn: { value: 0.75 },
    mirrorFrame: { value: null },
    mirrorVP: { value: new T.Matrix4() },
    plane: { value: new T.Vector4() },
  };
  const world = { surface: { u }, ground, scene: new T.Scene() };
  const camera = new T.PerspectiveCamera(60, 16 / 9, 0.05, 1100);
  camera.position.set(-100, 8, 425);
  const car = { x: -100, y: 1, z: 420 };
  return { camera, car, renderer, initial, world, targets, u };
}
test('el asfalto no pide una segunda vista en seco ni en Bajo, y limita la frecuencia con lluvia', () => {
  const { camera, car, renderer, initial, world, targets, u } = fixture();
  const mirror = roadMirror();
  const render = (wet, quality, t) => mirror.update(renderer, world, camera, car, wet, quality, t);
  render(0, 'high', 0);
  render(1, 'low', 1);
  assert.equal(targets.length, 0);
  assert.equal(u.mirrorOn.value, 0);
  render(1, 'medium', 2);
  render(1, 'medium', 2.01);
  assert.deepEqual(targets, [[480, 270, undefined]]);
  assert.ok(u.mirrorVP.value.elements.every(Number.isFinite));
  assert.equal(u.mirrorOn.value, 1);
  assert.equal(renderer.target, initial);
  render(1, 'high', 2.02);
  assert.equal(targets.at(-1)[0], 704);
  render(0, 'high', 3);
  assert.equal(u.mirrorOn.value, 0);
  mirror.dispose();
});
test('la vista reflejada devuelve el terreno, las sombras y la cámara de salida tras un error', () => {
  const { camera, car, renderer, initial, world, u } = fixture();
  const mirror = roadMirror();
  renderer.render = () => {
    assert.deepEqual(
      world.ground.map((m) => m.visible),
      [false, false],
    );
    assert.equal(renderer.shadowMap.autoUpdate, false);
    throw Error('fallo de prueba');
  };
  assert.throws(() => mirror.update(renderer, world, camera, car, 1, 'high', 0), /fallo de prueba/);
  assert.equal(renderer.target, initial);
  assert.deepEqual(
    world.ground.map((m) => m.visible),
    [true, false],
  );
  assert.equal(renderer.shadowMap.autoUpdate, true);
  assert.equal(u.mirrorOn.value, 0);
  mirror.dispose();
});
test('la carrocería reparte seis caras entre seis fotogramas y descarta la imagen tras un salto', () => {
  const { car, renderer, initial, world, targets, u } = fixture();
  const model = {
    root: { visible: true },
    paint: new T.MeshPhysicalMaterial(),
    glass: new T.MeshPhysicalMaterial(),
  };
  const probe = bodyProbe();
  const step = (t, quality = 'medium') =>
    probe.update(
      renderer,
      world,
      model,
      car,
      { quality, reflections: true },
      t,
      { hour: 16, wet: 0.7 },
      false,
    );
  renderer.render = () => {
    assert.equal(model.root.visible, false);
    assert.equal(u.mirrorOn.value, 0);
  };
  for (let i = 0; i < 6; i++) {
    step(i / 60);
    assert.equal(probe.weight.value, +(i === 5));
    assert.equal(targets.length, i + 1);
  }
  assert.deepEqual(
    targets.map((x) => x[2]),
    [0, 1, 2, 3, 4, 5],
  );
  assert.equal(model.root.visible, true);
  assert.equal(u.mirrorOn.value, 0.75);
  assert.equal(renderer.target, initial);
  step(0.4, 'low');
  car.interior = true;
  step(0.5);
  assert.equal(targets.length, 6);
  assert.equal(probe.weight.value, 0);
  car.interior = false;
  car.x += 55;
  step(0.6);
  assert.equal(targets.length, 7);
  assert.equal(probe.weight.value, 0);
  probe.dispose();
  model.paint.dispose();
  model.glass.dispose();
});

import { resolutionController } from '../src/adaptive.js';
test('la escala dinámica reacciona al ritmo de conducción y recupera detalle con margen sostenido', () => {
  const opts = { quality: 'medium', cinematic: true, adaptiveFps: '60', renderScale: 0.9 };
  const r = resolutionController();
  function frames(fps, n) {
    let last;
    for (let i = 0; i < n; i++) last = r.sample(1 / fps, opts, true);
    return last;
  }
  assert.equal(frames(30, 35), 0.8);
  assert.equal(frames(30, 150), 0.55);
  assert.equal(r.sample(0.02, opts, false), 0.9);
  assert.equal(r.sample(3, opts, true), 0.55);
  assert.equal(frames(60, 186), 0.55);
  assert.equal(frames(60, 65), 0.6);
  assert.equal(frames(144, 4500), 0.9);
  assert.equal(opts.renderScale, 0.9);
});
test('la resolución fija, la calidad Baja y la pausa no fuerzan una caída de calidad', () => {
  const r = resolutionController(),
    opts = { quality: 'high', cinematic: true, adaptiveFps: '0', renderScale: 1 };
  for (let i = 0; i < 80; i++) assert.equal(r.sample(0.1, opts, true), 1);
  opts.adaptiveFps = '120';
  for (let i = 0; i < 80; i++) assert.equal(r.sample(0.1, opts, false), 1);
  for (let i = 0; i < 18; i++) r.sample(0.1, opts, true);
  assert.equal(r.sample(0.1, opts, true), 0.9);
  opts.quality = 'low';
  assert.equal(r.sample(0.1, opts, true), 1);
});
