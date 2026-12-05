# Stage 5 — Tutor

**Goal:** a tutor that explains corrections and answers questions within the learner's scope, at zero cost, never blocking study.

## Tasks
* `TutorLlmProvider` with Groq, Gemini, optional Ollama, Unavailable; order from `TUTOR_PROVIDERS`.
* Retrieval by id + pg_trgm, filtered by `retrievalFilter(APP_ENV)`; evidence wrapped as data; learner stage in `TutorContext`.
* JSON output validated against `TutorResponse`; fallback on 429/5xx/404/timeout/invalid JSON; circuit breaker 5 min; ~10 questions/min.
* Check Groq's data terms before enabling it.

## Done when
Tests with fake providers (429, 404, invalid JSON, timeout), evidence filter by environment, prompt-injection attempt inside evidence, app works with the tutor off. At most one real smoke call.

## Result (2026-12-05)
* `apps/api/src/modules/tutor`: providers Groq (OpenAI-compatible, JSON mode), Gemini (`generateContent`, key in header), optional Ollama; order from `TUTOR_PROVIDERS`; skipped when the key is missing.
* Retrieval: explicit ids (the corrected exercise's targets, the current lesson) + `word_similarity` (pg_trgm) over the latest version of lesson content (grammar, vocabulary, kanji, kana, texts, lessons). Exercises are never retrieved, so answer keys stay out of the tutor; exam attempts are refused.
* `filterEvidence(retrievalFilter(APP_ENV))`, evidence slimmed and wrapped by `wrapEvidence`; the learner's question is wrapped too.
* Server rules on top of the model: invented evidence refs dropped; `unreviewed_evidence` and `grammar_status` computed from the real evidence; `judgment` is always the corrector's result (or absent); output validated against `TutorResponse`.
* Fallback on 429/404/5xx/timeout/network (circuit opens 5 min) and on invalid JSON/schema (no circuit); all failing → "indisponível agora". 10 questions/min per learner; questions ≤ 800 characters. History in `tutor_messages`.
* UI: Tutor screen (conversation, warnings for unreviewed/out-of-scope/insufficient evidence, the tutor's sentence labelled as a suggestion) and "Perguntar ao tutor" on every correction card.
* Tests: 13 API tests with fake providers (fallback per failure kind, circuit, invalid JSON, environment filter, injection inside evidence and question, no personal data sent, judgment override, rate limit) and 1 Playwright test with the tutor off. API suite: 40; Playwright: 8.
* One real smoke call (Groq `openai/gpt-oss-120b`): valid `TutorResponse` in ~1 s.

### Provider data terms (checked 2026-12-05)
* **Groq:** no training on API data; inputs/outputs may be kept up to 30 days for abuse/troubleshooting unless **Zero Data Retention** is enabled in the console's Data Controls (recommended; learner action). Sources: https://console.groq.com/docs/your-data
* **Gemini free tier:** prompts and responses may be used to improve Google products and read by human reviewers (disconnected from the account). Acceptable only because the tutor sends course content and the question, never personal data. Source: https://ai.google.dev/gemini-api/terms
