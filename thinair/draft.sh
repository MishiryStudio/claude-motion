#!/usr/bin/env bash
# Draft without a voice: effects + music under the picture on estimated timing.
#   bash thinair/draft.sh e03 ThinAirE03   -> out/thinair/e03-draft.mp4    (RENDER=0 redoes only the sound)
# The picture is rendered in pieces with a fresh browser each time: textured scenes leak memory over a full reel.
set -euo pipefail
e=$1; p=public/thinair/$e; o=out/thinair/$e; mkdir -p out/thinair
python3 -m sfx "sfx/cues/thinair_$e.py" & python3 -m sfx.caper "thinair_$e" & wait
if [ "${RENDER:-1}" != 0 ]; then
  n=$(python3 -c "import json; d=json.load(open('thinair/$e.json')); print(round(d['duration']*d['fps']))"); c=${CHUNK:-280}; b=$(mktemp -d); : > "$b/list"
  npx remotion bundle src/index.ts --out-dir "$b/site" --log=error > /dev/null
  for ((a = 0; a < n; a += c)); do
    z=$((a + c - 1)); [ $z -lt $n ] || z=$((n - 1)); [ $((n - 1 - z)) -gt 20 ] || z=$((n - 1))
    npx remotion render "$b/site" "$2" "$b/$a.mp4" --frames="$a-$z" --concurrency="${CONC:-3}" --muted --log=error
    echo "file '$b/$a.mp4'" >> "$b/list"; echo "$e $z/$n"; [ $z -lt $((n - 1)) ] || break
  done
  ffmpeg -v error -y -f concat -safe 0 -i "$b/list" -c copy "$o-silent.mp4"; rm -r "$b"
fi
ffmpeg -v error -y -i "$o-silent.mp4" -i "$p-sfx.wav" -i "$p-music.wav" -filter_complex "[2:a]loudnorm=I=-22:TP=-4:LRA=14,aresample=48000[m];[1:a]volume=2dB[s];[s][m]amix=inputs=2:normalize=0,alimiter=limit=0.7:level=false[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest "$o-draft.mp4"
ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$o-draft.mp4"
