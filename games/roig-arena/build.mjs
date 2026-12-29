import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';

// `--portable [ruta]` genera un único HTML autónomo; sin opciones, solo bundle.js.
const portable = process.argv.includes('--portable');
const read = (path) => readFileSync(path, 'utf8');
const result = await build({
  entryPoints: ['src/main.js'],
  outfile: 'bundle.js',
  bundle: true,
  minify: true,
  format: 'iife',
  target: 'es2022',
  legalComments: 'inline',
  write: !portable,
});
if (portable) {
  const font = 'data:font/woff2;base64,' + readFileSync('archivo.woff2').toString('base64');
  const css = read('style.css').replace('archivo.woff2', font);
  const js = result.outputFiles[0].text.replaceAll('</script', '<\\/script');
  const licences = ['Archivo-OFL', 'Three'].map((name) => read('licenses/' + name + '.txt')).join('\n');
  const html = read('index.html')
    .replace('<link rel="stylesheet" href="style.css">', () => '<style>' + css + '</style>')
    .replace('<script src="bundle.js"></script>', () => '<script>' + js + '</script>\n<!--\n' + licences + '\n-->');
  writeFileSync(process.argv[3] || 'Roig-Arena-3D.html', html);
}
