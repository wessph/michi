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

## Result
_Pending._
