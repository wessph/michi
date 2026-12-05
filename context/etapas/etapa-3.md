# Stage 3 — API

**Goal:** every route the MVP screens need, with the contract validating input and the server deciding hints, scores and skills.

## Routes
Auth (`/v1/auth/login|logout`, `/v1/me`), `/v1/today` (incl. daily word), `/v1/trail`, lessons and progress, exercises (DTO without the answer key), hints, `POST /v1/attempts`, flags, reviews (queue + self-rated), progress (mastery per skill), exams (start/submit with section scores), review queue, export, health.

## Rules
* Contract validation pipe on every body; corrector gate errors → HTTP 422 with the code.
* One card per (item × skill); server-suggested ratings never EASY; revealing the answer = AGAIN; `NEEDS_REVIEW` changes nothing.

## Done when
Every route tested against real Postgres, including card independence, no answer key in the DTO, and export.

## Result (2026-12-05)
* Modules: `auth` (scrypt passwords, opaque session token stored as SHA-256, HttpOnly cookie, 5 failed logins per 10 min, global guard with `@Public()`), `content` (in-memory latest + every version, visibility by `APP_ENV`), `study` (trail, lessons in 9 steps, progress, Today with streak and daily word, mastery, kana board, human-review queue, export), `attempts` (corrector + server hints + flags), `exams` (timed, resumable, answers hidden until submit, commented key), `srs` (FSRS card per item × skill), `media` (audio by plain file name).
* Exam questions (`-prova-` keys) can only be answered inside an exam attempt; exams give no hints; `NEEDS_REVIEW` counts as wrong in an exam, and the learner can flag it.
* An exercise has no explanation field: after answering, all its hints are returned as the explanation.
* Docker image ships `content/` and imports it on start (idempotent). Spike route and test removed.
* Tests: 26 API tests (16 new end-to-end over the real content), plus contract 92 and content 220.

### Notes
* Content ids are UUID v5 (deterministic), so route params accept any UUID version.
* Account: set `MICHI_ADMIN_EMAIL` / `MICHI_ADMIN_PASSWORD` in `.env` (created on first start) or run `user:create`.
