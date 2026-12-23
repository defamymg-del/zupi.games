#!/bin/sh
# Audio -> fotogramas a 60 fps -> MP4. ANCHO=3840 sh build.sh para 4K. Reanudable: solo renderiza los fotogramas que falten.
set -e; cd "$(dirname "$0")"; mkdir -p out/musica; npm run -s build
node render.cjs --w 320 --dump audio/fw.json
python3 audio/music.py out/musica; python3 audio/mix.py out/musica out/mezcla.wav
for r in 0-899 900-1799 1800-2699 2700-3599; do LP_NUM_THREADS=1 node render.cjs --w ${ANCHO:-1920} --out out/frames-${ANCHO:-1920} --frames $r & done; wait
sh encode.sh out/frames-${ANCHO:-1920} out/mezcla.wav out/nilo-pan-${ANCHO:-1920}.mp4
