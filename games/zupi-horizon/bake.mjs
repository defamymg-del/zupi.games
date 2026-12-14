import { createCanvas } from '@napi-rs/canvas';
import { writeFileSync } from 'node:fs';
import { groundTexture } from './src/terrainMaps.js';
import { foliageAtlas, skyNoise } from './src/materials.js';
globalThis.document = { createElement: () => createCanvas(64, 64) };
for (const name of ['road', 'grass', 'earth', 'clouds', 'trees']) {
  if (process.argv.length > 2 && !process.argv.slice(2).includes(name)) continue;
  const map = name === 'trees' ? foliageAtlas() : name === 'clouds' ? skyNoise() : groundTexture(name);
  writeFileSync(
    'textures/' + name + '.webp',
    map.image.toBuffer('image/webp', { trees: 91, clouds: 94, road: 84, grass: 85, earth: 84 }[name]),
  );
}
