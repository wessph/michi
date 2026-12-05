# Decision log

Newest first. Contract-level decisions (V1–V10, C1–C13, D1–D3) are detailed in `packages/contract/CONTRATO.md` §0.

| Date | Decision | Decided by |
|---|---|---|
| 2026-12-05 | Tutor provider order Groq → Gemini; Groq has no training on API data (enable Zero Data Retention); Gemini free tier may be human-reviewed, so only course content and the question are sent | Claude (stage 5), learner to enable ZDR |
| 2026-12-05 | The tutor never retrieves exercises (no answer keys) and never judges; its sentence is a labelled suggestion | Claude (stage 5) |
| 2026-12-04 | Particle slots keep the following anchor only for the topic particle (omission detection); slots before the verb have none. Contract 1.3 proposals: continue to orthography when the expected particle is found; add an existence-location role | Claude (stage 2) |
| 2026-12-04 | Context, rules, stage docs, agents and skills live in `context/`; `.claude/agents` and `.claude/skills` are symlinks to it. Daily words and web research via skills, using only `fontes-confiaveis.md` | Learner |
| 2026-12-04 | Commit messages, README, CLAUDE.md and context docs in English; learner-facing text in pt-BR | Learner |
| 2026-12-04 | GitHub repo `wessph/michi`; commit and push at the end of each stage | Learner |
| 2026-12-04 | Run all construction stages (0–7) in sequence; deployment itself still needs a go-ahead and a domain | Learner |
| 2026-12-04 | Contract 1.2.1: module code `N5_COMPLEMENT` | Claude (planned) |
| 2026-12-04 | Build: contract compiled to ESM, Nest via SWC to CJS, loaded through `require(esm)` | Claude (stage 0 spike) |
| 2026-12-04 | Ports 5434 (db) and 3100 (API) to avoid the other local project | Claude |
| 2026-12-04 | Synthetic voice: Gemini TTS for the MVP audio, private prototype only | Claude (plan) |
| 2026-12-04 | Learner's error patterns (fontes-lidas §2.1) drive MVP exercises and feedback | Claude, from reading the material |
| 2026-12-04 | N4 later from Marugoto Elementary 2 and Pre-intermediate (volume 1 is ~N5) | Claude, from reading the material |
| 2026-12-04 | MVP: Postgres 17 + Drizzle, NestJS single process, React + Vite PWA, content JSON in git, local Docker Compose first, then server like the Modori pattern | Learner |
| 2026-12-04 | Tutor: zero cost (Groq / Gemini free tiers, Ollama optional), decoupled from correction | Learner |
| 2026-12-04 | Kana must be complete in the MVP (hiragana + katakana) | Learner |
| 2026-12-04 | Modules 3 and 4 stay N5; the N5 complement comes after all modules; module 5 "Rumo ao N4" opens after the N5 mock | Learner |
| 2026-12-04 | In sentences, hiragana instead of katakana is accepted (and the katakana shown); katakana drills require katakana (D1) | Learner |
| 2026-12-04 | Lessons: typed full sentences; JLPT formats only in practice and exams | Learner |

| 2026-12-05 | Modules 5–7 roadmap (22/16/15 topics) from a Groq × Gemini discussion merged by Claude; kept "em preparação" until refined (`pesquisas/2026-12-05-roteiro-m5-m7.md`) | Learner |
| 2026-12-05 | Anime listening: only official embedded clips or links with timestamps, never hosted copies; any anime title is fine | Learner |

## Open

* `APP_ENV=PRIVATE_PROTOTYPE` for personal use — proposed, awaiting confirmation.
* Enable Zero Data Retention in the Groq console (Data Controls).
* Domain and server for stage 7.
* Stroke tracing on screen in the MVP? (currently out; the "Letras" method is shown as offline guidance).
