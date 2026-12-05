# Stage 7 — Server

* `docker-compose.prod.yml` with Postgres, API and Caddy (HTTPS, static front end, audio, `/api` proxy).
* `.env` only on the server; no database port exposed; daily backup copied off the server; monitoring on `/v1/health`.
* Domain/subdomain to be defined with the learner.

**Deploying needs the learner's go-ahead** (see `../politicas.md` §8). This stage prepares and tests the files locally.

## Result (2026-12-05) — files ready, not deployed
* `docker-compose.prod.yml`: db with no exposed port, API with healthcheck and `COOKIE_SECURE=true`, `web` = Caddy (automatic HTTPS for `MICHI_SITE`, static PWA, `/v1` proxy, CSP/HSTS/no-framing headers, long cache for hashed assets, no cache for `sw.js`).
* `apps/web/Dockerfile` (+ its own `.dockerignore`) and `deploy/Caddyfile`; `deploy/DEPLOY.md` with first deploy, updates, cron backup with off-server copy, restore and monitoring.
* Express `trust proxy` set to loopback and private ranges, so behind Caddy the login limit counts per client IP (checked: client A blocked after 5 failures, client B still allowed).
* Vite no longer inlines fonts as `data:` URIs, so the CSP keeps `font-src 'self'`.
* Tested locally as a separate project on port 8080: front end, SPA routes, headers, login, Today, audio, migrations and content import on start, no db port, headless browser with no CSP errors. Test stack removed afterwards.

### Waiting on the learner
* Domain/subdomain and server; go-ahead to deploy.
