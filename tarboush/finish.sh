#!/usr/bin/env bash
# Effects, render and mix for one voiced reel, after build_voice.py wrote its timeline.
#   tarboush/finish.sh 1 [scale]      -> out/tarboush/r01.mp4
set -euo pipefail
[ -x /opt/pw-browsers/chromium ] && export REMOTION_BROWSER=${REMOTION_BROWSER:-/opt/pw-browsers/chromium}
cd "$(dirname "$0")/.."
nn=$(printf 'r%02d' "$1"); id="Tarboush${nn^^}"; scale=${2:-1}; out=out/tarboush
mkdir -p "$out"
python3 -m sfx "sfx/cues/tarboush_$nn.py" > "$out/$nn-sfx.log" & sfx=$!
npx remotion render "$id" "$out/$nn-silent.mp4" --scale="$scale" --crf=18 --log=error
wait $sfx
# effects sit 9 dB down and duck under the voice; then two-pass loudness to -14 LUFS
mix="[1:a]acompressor=threshold=-24dB:ratio=2.5:attack=8:release=140:makeup=2,loudnorm=I=-16:TP=-2:LRA=9,aresample=48000,asplit[v][key];[2:a]volume=-9dB,aresample=48000[fx];[fx][key]sidechaincompress=threshold=0.04:ratio=4:attack=15:release=260[low];[v][low]amix=inputs=2:duration=longest:normalize=0"
ffmpeg -v error -y -i "$out/$nn-silent.mp4" -i "public/tarboush/$nn-voice.wav" -i "public/tarboush/$nn.wav" -filter_complex "$mix[m]" -map "[m]" -ac 2 -c:a pcm_s24le "$out/$nn-mix.wav"
stats=$(ffmpeg -hide_banner -nostats -i "$out/$nn-mix.wav" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
gain=$(python3 -c 'import json,sys; print(-14 - float(json.loads(sys.argv[1])["input_i"]))' "$stats")
ffmpeg -v error -y -i "$out/$nn-silent.mp4" -i "$out/$nn-mix.wav" -map 0:v -map 1:a -c:v copy -af "volume=${gain}dB,aresample=192000,alimiter=limit=0.8:level=false:attack=3:release=60,aresample=48000" -c:a aac -b:a 256k -movflags +faststart -shortest "$out/$nn.mp4"
ffmpeg -hide_banner -nostats -i "$out/$nn.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E '^ +(I|Peak|LRA):'
ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$out/$nn.mp4"
