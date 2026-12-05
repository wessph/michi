# Architecture

## Monorepo (pnpm workspaces)

```text
michi/
├── packages/
│   ├── contract/     @michi/contract — JSON Schemas (2020-12), generated TS types, normalizer, corrector,
│   │                 governance, FSRS wrapper, DTO projections, tutor filters. Compiled to ESM in dist/.
│   └── content/      @michi/content — content authored in TypeScript; `build` validates and writes /content
├── apps/
│   ├── api/          @michi/api — NestJS 12 (SWC → CommonJS), Drizzle + Postgres 17, kuromoji loaded once
│   └── web/          @michi/web — React 19 + Vite, PWA
├── content/          generated, versioned JSON (+ audio/), imported into Postgres
├── context/          documentation, rules, agents, skills (this folder)
├── docs/             generated reports (conteudo-mvp.md)
└── docker-compose.yml
```

## Single source of truth

`@michi/contract` defines every payload (content items, exercises, correction requests/results, SRS cards, exams, tutor context/response). The API validates request bodies with `validate(schemaType, body)` and never invents shapes. The web app imports the generated types.

Contract version: **1.2.1** (normalization profile `jp-norm-v1.2.0`, analyzer `kuromoji@0.1.2+mecab-ipadic-2.7.0-20070801`, scheduler `ts-fsrs@6.0.1/FSRS-6`).

## Data flow

```text
packages/content (TS)  ──build──▶  content/*.json  ──content:import──▶  Postgres content_items (id, version)
                                                                              │
web (React) ──/v1──▶ API (Nest) ── correct() from @michi/contract + kuromoji ─┤── attempts, srs_cards, srs_reviews
                                 └─ tutor: retrieval by id + pg_trgm ──▶ Groq / Gemini (fallback chain)
```

## Database (Postgres 17, Drizzle)

Schema in `apps/api/src/db/schema.ts`, migrations in `apps/api/drizzle/`.

* `content_items` — primary key (id, content_version); payload is the validated contract JSON; `search_text` with a trigram index for the tutor.
* `sources`, `content_prerequisites`, `audit_log`.
* `users`, `sessions` (cookie token hashed with SHA-256).
* `lesson_progress`, `attempts` (raw request + full correction result + exact exercise version), `attempt_flags`, `hint_log`.
* `srs_cards` (unique per user × item × skill), `srs_reviews`, `exam_attempts`, `tutor_messages`.

### Import rules

Hash equal → nothing. Hash changed on a non-approved item → update the same version. Hash changed on an approved item → new version in `SELF_CHECKED`; an approved version is never overwritten. One transaction; every change goes to `audit_log`. The database decides `content_version`.

## Build decisions

* The contract is compiled to ESM (`tsc -p tsconfig.build.json`, `rewriteRelativeImportExtensions`); Nest is compiled with SWC to CommonJS and loads it via Node 24 `require(esm)`. Contract tests run directly on `.ts`.
* **After any contract change run `pnpm --filter @michi/contract build`** (the API `pretest` does it).
* Content ids are deterministic UUIDs (SHA-1 of the canonical_key), so rebuilding content never creates "new" items.

## Runtime and ports

| Service | Port | Notes |
|---|---|---|
| Postgres | 127.0.0.1:5434 | 5432 is used by another local project |
| API | 3100 | `GET /v1/health` reports database, analyzer, contract version |
| Web (Vite dev) | 5173 | proxies `/v1` to the API |

The API image (`apps/api/Dockerfile`, `pnpm deploy`) applies migrations on start. Tests use a separate `michi_test` database.

## Tutor

`TutorLlmProvider` interface with Groq, Gemini, optional Ollama and an "unavailable" provider, ordered by `TUTOR_PROVIDERS`. Fallback on 429, 5xx, unexpected 404, timeout or invalid JSON; circuit breaker per provider; local rate limit. Output is validated against `TutorResponse`. See `politicas.md` for the rules it must follow.

## Deployment (stage 7)

`docker-compose.prod.yml` with Postgres, API and Caddy (HTTPS, static front end, audio, `/api` proxy). `.env` only on the server, no database port exposed, daily `pg_dump` copied off the server, monitoring on `/v1/health`.
