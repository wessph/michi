# Stage 3 — API

**Goal:** every route the MVP screens need, with the contract validating input and the server deciding hints, scores and skills.

## Routes
Auth (`/v1/auth/login|logout`, `/v1/me`), `/v1/today` (incl. daily word), `/v1/trail`, lessons and progress, exercises (DTO without the answer key), hints, `POST /v1/attempts`, flags, reviews (queue + self-rated), progress (mastery per skill), exams (start/submit with section scores), review queue, export, health.

## Rules
* Contract validation pipe on every body; corrector gate errors → HTTP 422 with the code.
* One card per (item × skill); server-suggested ratings never EASY; revealing the answer = AGAIN; `NEEDS_REVIEW` changes nothing.

## Done when
Every route tested against real Postgres, including card independence, no answer key in the DTO, and export.

## Result
_Pending._
