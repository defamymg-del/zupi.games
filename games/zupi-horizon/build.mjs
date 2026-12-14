import {build} from 'esbuild';
await build({entryPoints:['src/game.js'],outfile:'bundle.js',bundle:true,minify:true,format:'iife',target:'es2020',legalComments:'inline'});
