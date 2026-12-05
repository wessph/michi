#!/usr/bin/env bash
# Daily backup of the Michi database: pg_dump (custom format) through the compose db container,
# 14-day rotation, and a restore check into a throwaway database.
# Usage: scripts/backup.sh            (BACKUP_DIR defaults to ./backups; COMPOSE_FILE selects the compose file)
#        scripts/backup.sh --no-check (skip the restore check)
set -euo pipefail
cd "$(dirname "$0")/.."

BACKUP_DIR="${BACKUP_DIR:-backups}"
KEEP_DAYS="${KEEP_DAYS:-14}"
DB_USER="${POSTGRES_USER:-michi}"
DB_NAME="${POSTGRES_DB:-michi}"
mkdir -p "$BACKUP_DIR"
chmod 700 "$BACKUP_DIR"

file="$BACKUP_DIR/michi-$(date +%Y%m%d-%H%M%S).dump"
docker compose exec -T db pg_dump -U "$DB_USER" -d "$DB_NAME" -Fc --no-owner > "$file.part"
mv "$file.part" "$file"
chmod 600 "$file"
echo "backup: $file ($(du -h "$file" | cut -f1))"

find "$BACKUP_DIR" -name 'michi-*.dump' -mtime +"$KEEP_DAYS" -print -delete | sed 's/^/removido: /'

if [[ "${1:-}" != "--no-check" ]]; then
  check=michi_restore_check
  psql() { docker compose exec -T db psql -U "$DB_USER" -d "$1" -v ON_ERROR_STOP=1 -qtA -c "$2"; }
  psql "$DB_NAME" "drop database if exists $check with (force)" >/dev/null
  psql "$DB_NAME" "create database $check" >/dev/null
  docker compose exec -T db pg_restore -U "$DB_USER" -d "$check" --no-owner --exit-on-error < "$file"
  orig=$(psql "$DB_NAME" "select (select count(*) from content_items)||'/'||(select count(*) from attempts)||'/'||(select count(*) from srs_cards)")
  copy=$(psql "$check" "select (select count(*) from content_items)||'/'||(select count(*) from attempts)||'/'||(select count(*) from srs_cards)")
  psql "$DB_NAME" "drop database $check" >/dev/null
  if [[ "$orig" != "$copy" ]]; then echo "FALHA na verificação: original $orig, restaurado $copy" >&2; exit 1; fi
  echo "verificação de restauração ok (conteúdo/tentativas/cartões: $copy)"
fi
