#!/bin/sh
# Audio -> fotogramas 4K -> MP4. Reanudable: solo renderiza los fotogramas que falten.
set -e; cd "$(dirname "$0")"; mkdir -p out/musica; npm run -s build
node render.cjs --w 320 --dump audio/fw.json
python3 audio/music.py out/musica; python3 audio/mix.py out/musica out/mezcla.wav
for r in 0-479 480-959 960-1439; do node render.cjs --w 3840 --out out/frames --frames $r & done; wait
sh encode.sh out/frames out/mezcla.wav out/nilo-pan-4k.mp4
