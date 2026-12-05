# Deploying Michi

**Nothing here runs without the learner's go-ahead** (see `context/politicas.md` §8). Domain and server are still open (`context/decisoes.md`).

## What runs

`docker-compose.prod.yml` (project name `michi-prod`):

| Service | Image | Exposed |
|---|---|---|
| `db` | postgres:17-alpine | nothing (internal network only) |
| `api` | `apps/api/Dockerfile`: migrates, imports `content/`, starts | nothing; healthcheck on `/v1/health` |
| `web` | `apps/web/Dockerfile`: Caddy with the built PWA | 80, 443 (automatic HTTPS) |

Caddy serves the front end, proxies `/v1/*` to the API (audio included) and sets security headers (CSP, HSTS, no framing).

## First deploy

1. Server with Docker and Compose; DNS `A` record of the chosen subdomain → server IP; ports 80/443 open.
2. `git clone git@github.com:wessph/michi.git && cd michi`
3. Create `.env` **on the server only** (`chmod 600 .env`), from `.env.example`:
   * `APP_ENV=PRIVATE_PROTOTYPE` (until the teacher approves content)
   * `MICHI_SITE=<subdomain>` (e.g. `michi.example.com`)
   * `POSTGRES_PASSWORD=` a long random value (`openssl rand -base64 32`)
   * `MICHI_ADMIN_EMAIL` / `MICHI_ADMIN_PASSWORD` (account created on first start; remove the password from `.env` afterwards)
   * `TUTOR_PROVIDERS`, `GROQ_API_KEY`, `GEMINI_API_KEY` (optional; the app works without the tutor)
   * `COOKIE_SECURE=true` (default in the prod compose)
4. `docker compose -f docker-compose.prod.yml up -d --build`
5. Check: `curl -fsS https://<subdomain>/v1/health`

## Updating

```bash
git pull
docker compose -f docker-compose.prod.yml up -d --build   # migrations and content import run on start
```

## Backups

```bash
# daily at 03:30 (crontab -e on the server)
30 3 * * * cd /srv/michi && COMPOSE_FILE=docker-compose.prod.yml scripts/backup.sh >> backups/backup.log 2>&1
```

* `scripts/backup.sh` keeps 14 days locally and checks every dump by restoring it into a throwaway database.
* **Copy off the server** (a backup on the same disk is not a backup): e.g. `rclone copy backups remote:michi-backups` or `scp` to another machine, in the same cron line.
* Restore: `COMPOSE_FILE=docker-compose.prod.yml scripts/restore.sh backups/<file>.dump --yes`

## Monitoring

* Container healthcheck (`docker compose -f docker-compose.prod.yml ps` shows `healthy`).
* External uptime check (free tier of any uptime monitor) on `https://<subdomain>/v1/health`, expecting `"status":"ok"`.
* Logs: `docker compose -f docker-compose.prod.yml logs -f api web`. Keys are never logged.

## Tested locally (2026-12-05)

`MICHI_SITE=:80`, `HTTP_PORT=8080`, separate project name: front end, SPA routes, headers, login, `/v1/today`, audio, no database port exposed; headless browser with no CSP errors.
