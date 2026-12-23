# Nilo Pan — spot electoral (60 s, 60 fps, Full HD o 4K)

Animación 3D con estética de bloques, hecha con Three.js y renderizada fotograma a fotograma en Chromium.
Todo es determinista: el mismo fotograma sale siempre igual, y un render cortado se reanuda donde estaba.

| Archivo | Contenido |
| --- | --- |
| `src/chars.js` | Esqueleto de los personajes, público instanciado y **Nilo Pan** (un único modelo para todos los planos) |
| `src/town.js`, `src/sets.js` | Pueblo, ayuntamiento, sala redonda, estadio, torneo, escenario, fuegos artificiales y ragdolls (cannon-es) |
| `src/shots.js` | Planos, cámaras y tiempos: aquí se edita el montaje |
| `src/post.js`, `src/sky.js` | Oclusión ambiental, desenfoque, resplandor, color y cielos |
| `audio/music.py` | Partitura original, sintetizada con FluidSynth y MuseScore_General |
| `audio/mix.py` | Efectos sintetizados, voces, mezcla y sincronía labial (`mouth.json`) |
| `audio/voces/` | Voces sintéticas en español de España |

## Generar el vídeo

Requisitos: Node con Playwright y Chromium, Python 3 (`numpy scipy soundfile mido pyloudnorm`), `ffmpeg`,
`fluidsynth` y `musescore-general-soundfont`.

```sh
npm install && npm run build
node render.cjs --w 960 --out out/prueba --at 7.2,39.6   # fotogramas sueltos, en segundos
sh build.sh                                               # audio, 3600 fotogramas en Full HD y MP4
ANCHO=3840 sh build.sh                                    # lo mismo en 4K
```

Los rótulos finales están en `overlay()` (`src/main.js`). Si se cambia una voz o su tiempo hay que ejecutar
`audio/mix.py` antes de renderizar, porque de ahí sale el movimiento de la boca.
