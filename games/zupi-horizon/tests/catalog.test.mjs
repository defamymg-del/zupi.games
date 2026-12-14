import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

test('La ficha de Horizon tiene los campos que consume el catálogo en ambos idiomas', () => {
  const bundle = readFileSync(new URL('../../../zupi.js', import.meta.url), 'utf8');
  const start = bundle.indexOf('function zupiHorizonMeta()');
  assert.ok(start >= 0);
  const end = bundle.indexOf('\nvar ', start);
  const meta = runInNewContext(bundle.slice(start, end) + '\nzupiHorizonMeta()', {
    aK: {}, ui: (value) => value,
  }, { timeout: 1000 });
  assert.equal(meta.slug, 'zupi-horizon');
  assert.equal(meta.players.max, 8);
  assert.equal(meta.nativeRooms, true);
  for (const language of ['es', 'en']) {
    const text = meta.text[language];
    for (const key of ['objectives', 'about', 'short', 'howTo']) assert.ok(text[key]?.trim(), language+key);
    for (const key of ['controls', 'tips', 'features', 'tutorial']) {
      assert.ok(Array.isArray(text[key]) && text[key].length, language+key);
      for (const item of text[key]) assert.ok(item.trim());
    }
  }
});
