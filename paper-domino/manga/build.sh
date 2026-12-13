#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
export PLAYWRIGHT_BROWSERS_PATH=0
mkdir -p test/manga
./node_modules/.bin/remotion render manga/src.jsx Manga test/manga/rebuild.mp4 --public-dir=manga/art --concurrency=4 --crf=15 --jpeg-quality=99 --audio-bitrate=256k --color-space=bt709 --timeout=90000
