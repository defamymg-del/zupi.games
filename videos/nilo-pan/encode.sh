#!/bin/sh
# encode.sh FOTOGRAMAS AUDIO SALIDA [CRF] [FPS]
ffmpeg -v error -stats -y -framerate "${5:-60}" -i "$1/%05d.jpg" -i "$2" -i subtitulos.srt -map 0:v -map 1:a -map 2:s \
  -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset medium -crf "${4:-19}" -profile:v high -level 5.2 \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 320k -c:s mov_text -metadata:s:s:0 language=spa -metadata:s:a:0 language=spa -disposition:s:0 0 \
  -metadata title="Votad a Nilo Pan" -movflags +faststart -t 60 "$3"
