#!/usr/bin/env bash
# Voice + effects ducked under it, limited, to -14 LUFS:  bash thinair/mix.sh e02
set -e
p=public/thinair/$1
ffmpeg -v error -y -i $p-voice.wav -i $p-sfx.wav -filter_complex "[0:a]acompressor=threshold=-20dB:ratio=2.2:attack=8:release=140:makeup=1.6,asplit[v][k];[1:a]volume=-2dB[s];[s][k]sidechaincompress=threshold=0.03:ratio=5:attack=10:release=220[d];[v][d]amix=inputs=2:duration=first:normalize=0" -ac 2 -ar 48000 -c:a pcm_f32le /tmp/mix.wav
gain=$(ffmpeg -hide_banner -i /tmp/mix.wav -af ebur128 -f null - 2>&1 | awk '/I:/{v=$2} END{print -14-v}')
ffmpeg -v error -y -i /tmp/mix.wav -af "volume=${gain}dB,aresample=192000,alimiter=limit=0.78:level=false:attack=2:release=60,aresample=48000" -c:a pcm_s24le $p.wav
ffmpeg -hide_banner -i $p.wav -af loudnorm=print_format=json -f null - 2>&1 | grep -E 'input_(i|tp)'
