#!/usr/bin/env bash
# Effects, render and mix for one voiced reel, after build_voice.py wrote its timeline.
#   tarboush/finish.sh 1 [scale]            -> out/tarboush/r01.mp4
#   MUSIC=1 tarboush/finish.sh 1            also lays the bed from sfx/music/ -> r01-music.mp4
#   MUSIC=1 RENDER=0 tarboush/finish.sh 1   same, reusing the last render: only the sound changes
set -euo pipefail
[ -x /opt/pw-browsers/chromium ] && export REMOTION_BROWSER=${REMOTION_BROWSER:-/opt/pw-browsers/chromium}
cd "$(dirname "$0")/.."
nn=$(printf 'r%02d' "$1"); id="Tarboush${nn^^}"; scale=${2:-1}; out=out/tarboush
mkdir -p "$out"
if [ "${RENDER:-1}" = 1 ]; then
  python3 -m sfx "sfx/cues/tarboush_$nn.py" > "$out/$nn-sfx.log" & sfx=$!
  # four browsers side by side, each on its own quarter: about twice as fast as one with more tabs
  b=$(mktemp -d "/tmp/$nn-XXXX"); n=$(python3 -c "import json; d=json.load(open('tarboush/$nn.json')); print(round(d['duration'] * d['fps']))"); pids=()
  npx remotion bundle src/index.ts --out-dir "$b/site" --log=error > /dev/null
  for i in 0 1 2 3; do
    npx remotion render "$b/site" "$id" "$b/$i.mp4" --frames="$((n * i / 4))-$((n * (i + 1) / 4 - 1))" --concurrency=1 --scale="$scale" --crf=18 --muted --log=error & pids+=($!)
    echo "file '$b/$i.mp4'" >> "$b/list"
  done
  for p in "${pids[@]}" $sfx; do wait "$p"; done
  ffmpeg -v error -y -f concat -safe 0 -i "$b/list" -c copy "$out/$nn-silent.mp4"; rm -r "$b"
fi
# effects sit 9 dB down and duck under the voice; then two-pass loudness to -14 LUFS
voice="[1:a]acompressor=threshold=-24dB:ratio=2.5:attack=8:release=140:makeup=2,loudnorm=I=-16:TP=-2:LRA=9,aresample=48000"
fx="[2:a]volume=-9dB,aresample=48000[fx];[fx][key]sidechaincompress=threshold=0.04:ratio=4:attack=15:release=260[low]"
if [ "${MUSIC:-0}" = 1 ]; then
  python3 -m sfx.takht "tarboush_$nn"
  # the bed gives up the band where speech is understood, and drops further while there is talking
  bed="[3:a]equalizer=f=2200:t=o:w=2:g=-5,loudnorm=I=${BED:--23}:TP=-6:LRA=12,aresample=48000[bed];[bed][key2]sidechaincompress=threshold=0.02:ratio=2:attack=40:release=900:knee=6[duck]"
  mix="$voice,asplit=3[v][key][key2];$fx;$bed;[v][low][duck]amix=inputs=3:duration=first:normalize=0"
  music=(-i "public/tarboush/$nn-music.wav"); name="$nn-music"
else
  mix="$voice,asplit[v][key];$fx;[v][low]amix=inputs=2:duration=longest:normalize=0"
  music=(); name="$nn"
fi
ffmpeg -v error -y -i "$out/$nn-silent.mp4" -i "public/tarboush/$nn-voice.wav" -i "public/tarboush/$nn.wav" "${music[@]}" -filter_complex "$mix[m]" -map "[m]" -ac 2 -c:a pcm_s24le "$out/$name-mix.wav"
stats=$(ffmpeg -hide_banner -nostats -i "$out/$name-mix.wav" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
gain=$(python3 -c 'import json,sys; print(-14 - float(json.loads(sys.argv[1])["input_i"]))' "$stats")
ffmpeg -v error -y -i "$out/$nn-silent.mp4" -i "$out/$name-mix.wav" -map 0:v -map 1:a -c:v copy -af "volume=${gain}dB,aresample=192000,alimiter=limit=0.8:level=false:attack=3:release=60,aresample=48000" -c:a aac -b:a 256k -movflags +faststart -shortest "$out/$name.mp4"
ffmpeg -hide_banner -nostats -i "$out/$name.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E '^ +(I|Peak|LRA):'
ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$out/$name.mp4"
