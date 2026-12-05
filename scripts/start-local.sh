#!/usr/bin/env bash
# Starts whatever part of the local Michi stack is off (Docker Desktop, Postgres + API, Vite UI) and opens the browser.
# Used by the Windows desktop shortcut (scripts/windows/michi.vbs). Safe to run when everything is already up.
# Log: ~/.cache/michi/start.log
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
LOG_DIR="$HOME/.cache/michi"; mkdir -p "$LOG_DIR"
exec >>"$LOG_DIR/start.log" 2>&1
echo "== $(date -Is) start"
export PATH="$HOME/.local/share/pnpm:$HOME/.local/bin:/usr/local/bin:$PATH"
[ -s "$HOME/.nvm/nvm.sh" ] && . "$HOME/.nvm/nvm.sh" >/dev/null

up() { curl -s -o /dev/null -m 3 -w '%{http_code}' "$1" | grep -q '^200$'; }
wait_for() { for _ in $(seq 1 "$2"); do eval "$1" && return 0; sleep 2; done; return 1; }

if ! docker info >/dev/null 2>&1; then
  echo "starting Docker Desktop"
  (cd /mnt/c && /mnt/c/Windows/System32/cmd.exe /c start "" "C:\\Program Files\\Docker\\Docker\\Docker Desktop.exe")
  wait_for 'docker info >/dev/null 2>&1' 90 || { echo "Docker did not start"; exit 1; }
fi

if ! up http://127.0.0.1:3100/v1/health; then
  echo "starting db + api"
  (cd "$ROOT" && docker compose up -d db api)
  wait_for 'up http://127.0.0.1:3100/v1/health' 90 || { echo "API did not answer"; exit 1; }
fi

if ! up http://127.0.0.1:5173/; then
  echo "starting web"
  (cd "$ROOT" && setsid nohup pnpm dev:web >>"$LOG_DIR/web.log" 2>&1 < /dev/null &)
  wait_for 'up http://127.0.0.1:5173/' 45 || { echo "web did not answer"; exit 1; }
fi

(cd /mnt/c && /mnt/c/Windows/System32/cmd.exe /c start "" "http://localhost:5173/")
echo "ok"
