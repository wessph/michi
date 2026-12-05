# Stage 7 — Server

* `docker-compose.prod.yml` with Postgres, API and Caddy (HTTPS, static front end, audio, `/api` proxy).
* `.env` only on the server; no database port exposed; daily backup copied off the server; monitoring on `/v1/health`.
* Domain/subdomain to be defined with the learner.

**Deploying needs the learner's go-ahead** (see `../politicas.md` §8). This stage prepares and tests the files locally.

## Result
_Pending._
