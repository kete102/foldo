#!/usr/bin/env bash
set -euo pipefail

cd apps/web
base=http://127.0.0.1:3102
RAILWAY_ENVIRONMENT_NAME=staging HOST=127.0.0.1 PORT=3102 node .output/server/index.mjs &
pid=$!
trap 'kill "$pid" 2>/dev/null || true' EXIT

asset=$(find .output/public/assets -name '*.css' -print -quit)
test -n "$asset"
for path in / "${asset#.output/public}"; do
  status=$(curl -sS --retry 5 --retry-connrefused --retry-delay 1 -o /dev/null -w '%{http_code}' "$base$path")
  kill -0 "$pid"
  echo "Unauthenticated staging request: $path -> $status"
  test "$status" = 401
done
