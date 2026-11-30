#!/bin/sh
# Genera config.js con las variables de runtime y arranca nginx (entrypoint original de la imagen).
# Escribe EXACTAMENTE las variables que lee src/shared/config/env.ts.
set -eu

BASE="${VITE_BASE_HREF:-/}"
CONFIG_PATH="${APP_CONFIG_PATH:-/usr/share/nginx/html${BASE}config.js}"

escapar() {
  printf '%s' "$1" | sed 's/\\/\\\\/g; s/"/\\"/g'
}

{
  echo "window.__APP_CONFIG__ = {"
  [ -n "${VITE_APP_NAME:-}" ] && echo "  VITE_APP_NAME: \"$(escapar "$VITE_APP_NAME")\","
  [ -n "${VITE_MOCK_LATENCY_MS:-}" ] && echo "  VITE_MOCK_LATENCY_MS: \"$(escapar "$VITE_MOCK_LATENCY_MS")\","
  echo "};"
} > "$CONFIG_PATH"

exec /docker-entrypoint.sh "$@"
