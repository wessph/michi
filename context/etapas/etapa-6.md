# Stage 6 — Local wrap-up

* `scripts/backup.sh`: daily `pg_dump`, 14-day rotation, restore test into an empty database.
* Export of progress tested.
* `docs/LIMITACOES.md` (overall score equals target score, synthetic voice, unreviewed content, kana-only analysis limits…).
* Full suite: contract, content, API, Playwright.

**Checkpoint:** the MVP is "technically ready".

## Result (2026-12-05)
* `scripts/backup.sh`: `pg_dump -Fc` through the compose db container into `backups/` (git-ignored, 700/600 permissions), 14-day rotation, and a restore check into a throwaway database comparing content, attempts and card counts. Ran: 192 KB dump, check ok.
* `scripts/restore.sh <file> --yes`: stops the API, recreates the database, restores, starts the API. Refuses without `--yes`. Tested on the dev database (718 items back, health ok).
* Export: `GET /v1/export` (attempts, flags, hints, cards, reviews, exams, tutor messages; never the password hash), covered by the API end-to-end test; button on the Progress screen.
* `docs/LIMITACOES.md` (pt-BR, for the learner).
* Full suite: contract 92, content 220, API 40, web unit 12, Playwright 8, all passing.

**Checkpoint:** the MVP is technically ready. Waiting on the learner: content review, phone/PC test, `APP_ENV` confirmation, Groq ZDR.
