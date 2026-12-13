#!/bin/sh
# Project adaptation for mesta.city. Use the pinned library, no clone or git updates.
set -eu
LIB=$(cd "$(dirname "$0")/../library" && pwd -P)
if [ "${1:-}" = demo ]; then
  case "${2:-}" in ""|*[!a-z0-9-]*) echo "usage: sh setup.sh demo <slug>" >&2; exit 1 ;; esac
  [ -d "$LIB/styles/$2/demo" ] || { echo "No demo for $2" >&2; exit 1; }
  echo "demo source: $LIB/styles/$2/demo"
  echo "demo poster: $LIB/styles/$2/poster.jpg"
  exit 0
fi
# Keep downloads for optional renderer setup within the project.
export PLAYWRIGHT_BROWSERS_PATH=0
export npm_config_cache="$LIB/.cache/npm"
export PIP_CACHE_DIR="$LIB/.cache/pip"
export UV_CACHE_DIR="$LIB/.cache/uv"
export UV_PYTHON_INSTALL_DIR="$LIB/.cache/python"
exec sh "$LIB/tools/setup.sh" "$@"
