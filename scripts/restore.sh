#!/usr/bin/env bash
# Restores a backup into the Michi database. DESTRUCTIVE: replaces all current data.
# Usage: scripts/restore.sh backups/michi-YYYYMMDD-HHMMSS.dump --yes
set -euo pipefail
cd "$(dirname "$0")/.."
file="${1:?informe o arquivo .dump}"
[[ -f "$file" ]] || { echo "arquivo não encontrado: $file" >&2; exit 1; }
[[ "${2:-}" == "--yes" ]] || { echo "Isto apaga os dados atuais e restaura $file. Rode de novo com --yes para confirmar." >&2; exit 1; }
DB_USER="${POSTGRES_USER:-michi}"
DB_NAME="${POSTGRES_DB:-michi}"
docker compose stop api
docker compose exec -T db psql -U "$DB_USER" -d postgres -v ON_ERROR_STOP=1 -c "drop database if exists $DB_NAME with (force)" -c "create database $DB_NAME owner $DB_USER"
docker compose exec -T db pg_restore -U "$DB_USER" -d "$DB_NAME" --no-owner --exit-on-error < "$file"
docker compose start api
echo "restaurado: $file"
