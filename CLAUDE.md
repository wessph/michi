# CLAUDE.md

Michi is a personal Japanese study web app (trail-shaped, JLPT N5 first) for one Brazilian learner, also kept as a portfolio project.
**All project context lives in [`context/`](context/README.md). Read `context/politicas.md` before any change.**

## Commands

```bash
pnpm install
docker compose up -d --build            # Postgres 17 (127.0.0.1:5434) + API (3100), migrations on start
pnpm db:up                              # only the database
pnpm dev:api | pnpm dev:web             # API with watch | UI at http://localhost:5173 (proxies /v1)
pnpm --filter @michi/contract build     # REQUIRED after any contract change (API consumes dist/)
pnpm --filter @michi/contract test
pnpm --filter @michi/content build      # validate content, write content/ and docs/conteudo-mvp.md
pnpm --filter @michi/content test       # exercise cases through the real corrector
pnpm content:import                     # import content/ into Postgres (versioned, audited)
pnpm --filter @michi/api test           # uses the separate michi_test database (needs the db up)
pnpm --filter @michi/api user:create <email>  # the single account (password prompted or MICHI_PASSWORD)
pnpm --filter @michi/web e2e            # Playwright: own michi_e2e db, API 3101, Vite 5174 (needs the compose db)
pnpm --filter @michi/web dev:lan        # Vite on the local network (phone testing)
pnpm -r test
scripts/start-local.sh                   # start whatever is off (Docker, db, API, UI) and open the browser; Windows shortcut: scripts/windows/
scripts/backup.sh                       # pg_dump + 14-day rotation + restore check (backups/ is git-ignored)
scripts/restore.sh <file> --yes         # DESTRUCTIVE: replaces the database
docker compose -f docker-compose.prod.yml up -d --build   # production (server only, after go-ahead; deploy/DEPLOY.md)
```

## Architecture (details: `context/arquitetura.md`)

* `packages/contract` — `@michi/contract` 1.3.0, the single source of truth: JSON Schemas, generated types, normalizer, deterministic corrector (kuromoji), governance, FSRS, DTOs, tutor filters. ESM, compiled to `dist/`.
* `packages/content` — content authored in TypeScript (deterministic UUIDs from canonical keys) → `content/*.json`.
* `apps/api` — NestJS (SWC → CJS, loads the ESM contract via `require(esm)`), Drizzle + Postgres 17. Schema `src/db/schema.ts`, importer `src/content/importer.ts`.
* `apps/web` — React 19 + Vite, PWA. Design tokens in `context/design-system/tokens.css`; rules in `context/design-system.md`.

## Rules you must not break (full list: `context/politicas.md`)

* Never print, log or commit secrets; `.env` stays git-ignored; scan staged files for keys before committing. Never send personal data to LLM/TTS providers.
* Correction is deterministic (contract + kuromoji). An LLM never approves answers or creates variants. Ambiguous → `NEEDS_REVIEW`.
* Content: validated by the contract, `AI_GENERATED` until the teacher approves; approved versions are immutable; every item cites a registered source.
* Third-party material (course books, JapanesePod101, Marugoto, NHK) is reference only: write original sentences. Only trusted sites in `context/fontes-confiaveis.md`.
* Learner-facing text in Brazilian Portuguese; code, docs, commits in English.
* Commit and push (`origin main`) at the end of each stage or content batch; update `context/etapas/etapa-<n>.md` with the result first.
* Deploying, buying domains or touching servers needs the learner's go-ahead.
* UI must match the approved design: port each screen from `~/projects/michi-design/project/*.dc.html` (markup, classes, inline styles, logic) and compare screenshots side by side (`SCREENS=<dir> pnpm --filter @michi/web e2e screens`) before calling it done. Show real data or an honest empty state, never the prototype's sample data.

## Workflows (`context/workflows.md`)

Skills in `.claude/skills` (→ `context/skills`): `etapa`, `palavra-do-dia`, `conteudo-da-web`, `validar-conteudo`.
Subagents in `.claude/agents` (→ `context/agents`): `pesquisador-japones` (web research, read-only), `autor-de-conteudo`, `revisor-linguistico`.

## Gotchas

* Ports 5432/3000 belong to another local project; Michi uses 5434 and 3100.
* kuromoji may mis-segment kana-only sentences (it handled つくえのうえにほん correctly, but don't rely on it); always add an all-kana case.
* Content ids are UUID v5; never validate route ids as v4 only.
* After `pnpm content:import` against a running API, call `POST /v1/content/reload` (or restart): content is cached in memory.
* `content_version` is decided by the database on import, not by the file.
* PCM from Gemini TTS is 24 kHz 16-bit mono; wrap it in WAV.
* UI font stack must keep a Japanese fallback (Klee One, system JP fonts): Figtree has no kana. No emojis in the UI; use SVG icons.
* Playwright starts its web servers before `globalSetup`; database prep runs inside the API server command (`e2e/prepare-db.mjs`).
