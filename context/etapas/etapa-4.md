# Stage 4 — Web application

**Goal:** the MVP screens from the approved design (see `../design-system.md`).

## Screens
Login, Today, Trail, Kana (tables with per-letter mastery, lessons, exams), Lesson (9 steps), Exercise + correction card, Review, Progress, Mini exam, Tutor.

## Key component
`CampoJapones`: system IME, ignores Enter while composing, submits only after `compositionend`; optional romaji→kana converter.

## Done when
Playwright covers kana → lesson → exercise → correction → review → mini exam, with simulated IME composition events; PWA manifest; light/dark; no horizontal scroll on phones.

## Checkpoint
The learner uses the app on PC and phone over the local network (does not block later stages).

## Result (2026-12-05)
* React 19 + Vite app in `apps/web`: Login, Today (continue, reviews, streak, daily word), Trail (locks, exams, best score), Lesson (9 steps), Exercise + correction card (result, reason, reference form, "why", "my answer is also right", "typo"), Review (exercise cards and self-rated flashcards), Kana board (per-letter state), Progress (mastery per skill, items waiting for the teacher, data export), Exam (timer, answers saved, per-section result, commented answer key). Tutor screen is a placeholder until stage 5.
* Styles ported from the approved prototype (`michi-design/lib.py`) into `src/styles.css`; three palettes, Menta default; Figtree + Klee One self-hosted (@fontsource), Japanese fallback fonts in the UI stack.
* `CampoJapones`: system IME, Enter ignored while composing (`isComposing`, keyCode 229, own composition flag), `composition_completed` sent to the API; optional romaji→kana converter (`src/romaji.ts`, 12 unit tests) with katakana switch.
* PWA: manifest, SVG/PNG icons, minimal service worker (shell only; `/v1` never cached).
* No router dependency (small History API router).
* Playwright (`pnpm --filter @michi/web e2e`): its own `michi_e2e` database, API on 3101, Vite on 5174. 7 tests: wrong login, a whole kana lesson answered through the real corrector (with one deliberate mistake), IME composition, review, mini exam, and no horizontal scroll on desktop and Pixel 7.

### Notes
* On phones the `.main` column shrank to its content because of `margin: auto` in a column flex; fixed with `width: 100%`.
* Headless Chromium has no Japanese system font: Japanese outside `.jp` showed as boxes until `Klee One` and system JP fonts were added to the UI font stack.
* Emojis were replaced by SVG icons (not every device has an emoji font).

### Pending (learner)
* Use the app on PC and phone: `pnpm --filter @michi/web dev:lan` exposes Vite on the local network (the API stays behind the proxy). Create the account first (`MICHI_ADMIN_EMAIL`/`MICHI_ADMIN_PASSWORD` in `.env` or `user:create`).
