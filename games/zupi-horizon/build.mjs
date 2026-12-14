import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';

const portable = process.argv.includes('--portable');
const read = (path) => readFileSync(path, 'utf8');
const data = (path, type) => 'data:' + type + ';base64,' + readFileSync(path).toString('base64');
const textures = portable
  ? Object.fromEntries(
      ['grass', 'earth', 'road', 'clouds', 'trees'].map((name) => [
        name,
        data('textures/' + name + '.webp', 'image/webp'),
      ]),
    )
  : null;
const result = await build({
  entryPoints: ['src/game.js'],
  outfile: 'bundle.js',
  bundle: true,
  minify: true,
  format: 'iife',
  target: 'es2020',
  legalComments: 'inline',
  write: !portable,
  define: { HORIZON_TEXTURES: JSON.stringify(textures) },
});
if (portable) {
  const css = read('style.css').replace('archivo.woff', data('archivo.woff', 'font/woff'));
  const js = result.outputFiles[0].text.replaceAll('</script', '<\\/script');
  const licences = ['Archivo-OFL', 'Three'].map((name) => read('licenses/' + name + '.txt')).join('\n');
  const html = read('index.html')
    .replace('<link rel="stylesheet" href="style.css">', () => '<style>' + css + '</style>')
    .replace(
      '<script src="bundle.js"></script>',
      () => '<script>' + js + '</script>\n<!--\n' + licences + '\n-->',
    );
  writeFileSync(process.argv[3] || 'ZUPI-Horizon.html', html);
}
