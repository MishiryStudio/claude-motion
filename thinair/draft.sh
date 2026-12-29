#!/usr/bin/env bash
# Draft without a voice: effects + music under the picture on estimated timing.
#   bash thinair/draft.sh e03 ThinAirE03   -> out/thinair/e03-draft.mp4    (RENDER=0 redoes only the sound)
set -euo pipefail
e=$1; p=public/thinair/$e; o=out/thinair/$e; mkdir -p out/thinair
python3 -m sfx "sfx/cues/thinair_$e.py" & python3 -m sfx.caper "thinair_$e" & wait
[ "${RENDER:-1}" = 0 ] || npx remotion render "$2" "$o-silent.mp4" --concurrency="${CONC:-4}" --log=error
ffmpeg -v error -y -i "$o-silent.mp4" -i "$p-sfx.wav" -i "$p-music.wav" -filter_complex "[2:a]loudnorm=I=-22:TP=-4:LRA=14,aresample=48000[m];[1:a]volume=2dB[s];[s][m]amix=inputs=2:normalize=0,alimiter=limit=0.8:level=false[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest "$o-draft.mp4"
ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$o-draft.mp4"
