import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createCanvas, loadImage } from '@napi-rs/canvas';
import * as T from 'three';
import { clearcoatMap, gridMap, rubber } from '../src/finishes.js';

test('los cinco mapas WebP se decodifican con su tamaño previsto dentro del presupuesto de 2 MiB', async () => {
  let bytes = 0;
  for (const [name, w, h] of [
    ['road', 1024, 2048],
    ['earth', 1024, 1024],
    ['grass', 1024, 1024],
    ['trees', 2048, 1024],
    ['clouds', 512, 512],
  ]) {
    const data = await readFile(new URL('../textures/' + name + '.webp', import.meta.url));
    const img = await loadImage(data);
    assert.deepEqual([img.width, img.height], [w, h], name);
    bytes += data.length;
  }
  assert.ok(bytes < 2097152);
});
test('el mapa del barniz mantiene las gotas y el grano separados al cambiar de coche', () => {
  const a = clearcoatMap(),
    b = clearcoatMap();
  assert.deepEqual(a.image.data, b.image.data);
  const data = a.image.data;
  let covered = 0,
    empty = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3]) covered++;
    else if (data[i] === 128 && data[i + 1] === 128) empty++;
  }
  assert.ok(covered > 1000 && empty > 30000);
  assert.equal(a.colorSpace, T.NoColorSpace);
  assert.equal(a.wrapS, T.RepeatWrapping);
  assert.equal(a.wrapT, T.RepeatWrapping);
  assert.ok(a.generateMipmaps);
  a.dispose();
  b.dispose();
});
test('la parrilla almacena dos pinturas y goma sin repetir el dibujo fuera del festival', () => {
  globalThis.document = { createElement: () => createCanvas(8, 8) };
  try {
    const grid = gridMap();
    assert.equal(grid.wrapS, T.ClampToEdgeWrapping);
    assert.equal(grid.wrapT, T.ClampToEdgeWrapping);
    const p = grid.image.getContext('2d').getImageData(0, 0, 512, 2048).data;
    const max = [0, 0, 0];
    for (let i = 0; i < p.length; i += 4) for (let k = 0; k < 3; k++) max[k] = Math.max(max[k], p[i + k]);
    assert.ok(max.every((x) => x > 95));
    const tyre = rubber();
    assert.equal(tyre.map, tyre.bumpMap);
    assert.ok(tyre.bumpScale > 0);
    tyre.map.dispose();
    tyre.dispose();
    grid.dispose();
  } finally {
    delete globalThis.document;
  }
});
