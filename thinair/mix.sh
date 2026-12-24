#!/usr/bin/env bash
# Voice + effects ducked under it, limited, to -14 LUFS.
#   bash thinair/mix.sh e02            -> public/thinair/e02.wav
#   MUSIC=1 bash thinair/mix.sh e02    also lays the bed from sfx/music/ -> e02-with-music.wav
set -euo pipefail
p=public/thinair/$1; out=$p.wav; tmp=$(mktemp --suffix=.wav); trap 'rm -f "$tmp"' EXIT
voice="[0:a]acompressor=threshold=-20dB:ratio=2.2:attack=8:release=140:makeup=1.6"
fx="[1:a]volume=-2dB[s];[s][k]sidechaincompress=threshold=0.03:ratio=5:attack=10:release=220[d]"
if [ "${MUSIC:-0}" = 1 ]; then
  python3 -m sfx.caper "thinair_$1"
  out=$p-with-music.wav; music=(-i "$p-music.wav")
  # the bed gives up the band where speech is understood, and drops further while there is talking
  bed="[2:a]equalizer=f=2200:t=o:w=2:g=-5,loudnorm=I=${BED:--24}:TP=-6:LRA=14,aresample=48000[b];[b][k2]sidechaincompress=threshold=0.02:ratio=2:attack=40:release=700:knee=6[m]"
  graph="$voice,asplit=3[v][k][k2];$fx;$bed;[v][d][m]amix=inputs=3:duration=first:normalize=0"
else
  music=(); graph="$voice,asplit[v][k];$fx;[v][d]amix=inputs=2:duration=first:normalize=0"
fi
ffmpeg -v error -y -i "$p-voice.wav" -i "$p-sfx.wav" "${music[@]}" -filter_complex "$graph" -ac 2 -ar 48000 -c:a pcm_f32le "$tmp"
gain=$(ffmpeg -hide_banner -i "$tmp" -af ebur128 -f null - 2>&1 | awk '/I:/{v=$2} END{print -14-v}')
ffmpeg -v error -y -i "$tmp" -af "volume=${gain}dB,aresample=192000,alimiter=limit=0.78:level=false:attack=2:release=60,aresample=48000" -c:a pcm_s24le "$out"
ffmpeg -hide_banner -i "$out" -af loudnorm=print_format=json -f null - 2>&1 | grep -E 'input_(i|tp)'
