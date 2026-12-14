import { createCanvas } from '@napi-rs/canvas';
import { writeFileSync } from 'node:fs';
import { groundTexture, foliageAtlas, skyNoise } from './src/materials.js';
globalThis.document = { createElement: () => createCanvas(64, 64) };
for (const name of ['road', 'grass', 'earth', 'clouds', 'trees']) {
  const map = name === 'trees' ? foliageAtlas() : name === 'clouds' ? skyNoise() : groundTexture(name);
  writeFileSync('textures/' + name + '.webp', map.image.toBuffer('image/webp', name === 'trees' ? 89 : 94));
}
