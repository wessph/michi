# Stage 5 — Tutor

**Goal:** a tutor that explains corrections and answers questions within the learner's scope, at zero cost, never blocking study.

## Tasks
* `TutorLlmProvider` with Groq, Gemini, optional Ollama, Unavailable; order from `TUTOR_PROVIDERS`.
* Retrieval by id + pg_trgm, filtered by `retrievalFilter(APP_ENV)`; evidence wrapped as data; learner stage in `TutorContext`.
* JSON output validated against `TutorResponse`; fallback on 429/5xx/404/timeout/invalid JSON; circuit breaker 5 min; ~10 questions/min.
* Check Groq's data terms before enabling it.

## Done when
Tests with fake providers (429, 404, invalid JSON, timeout), evidence filter by environment, prompt-injection attempt inside evidence, app works with the tutor off. At most one real smoke call.

## Result
_Pending._
