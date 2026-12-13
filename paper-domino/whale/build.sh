#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
export PLAYWRIGHT_BROWSERS_PATH=0
npm run whale
ffmpeg -n -v error -i test/whale/rebuild.mp4 -i whale/art/sound.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -movflags +faststart test/whale/final-60.mp4
ffmpeg -n -v error -i test/whale/final-60.mp4 -vf "select='not(mod(n,3))',setpts=N/(20*TB)" -r 20 -c:v libx264 -preset fast -crf 13 -pix_fmt yuv420p -colorspace bt709 -color_trc bt709 -color_primaries bt709 -c:a copy -movflags +faststart test/whale/final-20.mp4
