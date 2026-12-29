#!/usr/bin/env bash
# Draft without a voice: effects + music under the picture on estimated timing.
#   bash thinair/draft.sh e03 ThinAirE03   -> out/thinair/e03-draft.mp4    (RENDER=0 redoes only the sound)
# The picture is rendered in pieces with a fresh browser each time: textured scenes leak memory over a full reel.
# Finished pieces stay in /tmp/thinair-eNN until the reel is whole, so a stopped render picks up where it was.
set -euo pipefail
e=$1; p=public/thinair/$e; o=out/thinair/$e; mkdir -p out/thinair
python3 -m sfx "sfx/cues/thinair_$e.py" & python3 -m sfx.caper "thinair_$e" & wait
if [ "${RENDER:-1}" != 0 ]; then
  n=$(python3 -c "import json; d=json.load(open('thinair/$e.json')); print(round(d['duration']*d['fps']))"); c=${CHUNK:-120}; b=${KEEP:-/tmp/thinair-$e}; mkdir -p "$b"; : > "$b/list"
  [ "$(cat "$b/rev" 2>/dev/null)" = "$(cat src/thinair/$e/*.tsx "thinair/$e.json" | md5sum)" ] || { rm -f "$b"/*.mp4; cat src/thinair/$e/*.tsx "thinair/$e.json" | md5sum > "$b/rev"; }
  rm -rf "$b/site"; npx remotion bundle src/index.ts --out-dir "$b/site" --log=error > /dev/null
  for ((a = 0; a < n; a += c)); do
    z=$((a + c - 1)); [ $z -lt $n ] || z=$((n - 1)); [ $((n - 1 - z)) -gt 20 ] || z=$((n - 1))
    if [ ! -f "$b/$a.mp4" ]; then
      for try in 1 2 3; do  # a piece that runs out of memory is done again with fewer tabs
        npx remotion render "$b/site" "$2" "$b/part.mp4" --frames="$a-$z" --concurrency=$((try == 1 ? ${CONC:-3} : 1)) --muted --log=error && break; [ $try -lt 3 ]
      done; mv "$b/part.mp4" "$b/$a.mp4"
    fi
    echo "file '$b/$a.mp4'" >> "$b/list"; echo "$e $z/$n"; [ $z -lt $((n - 1)) ] || break
  done
  ffmpeg -v error -y -f concat -safe 0 -i "$b/list" -c copy "$o-silent.mp4"; rm -r "$b"
fi
ffmpeg -v error -y -i "$o-silent.mp4" -i "$p-sfx.wav" -i "$p-music.wav" -filter_complex "[2:a]loudnorm=I=-22:TP=-4:LRA=14,aresample=48000[m];[1:a]volume=2dB[s];[s][m]amix=inputs=2:normalize=0,alimiter=limit=0.7:level=false[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest "$o-draft.mp4"
ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$o-draft.mp4"
