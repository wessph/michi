# Michi

A personal web application for studying Japanese as a trail (JLPT N5 first).
The learner-facing interface is in Brazilian Portuguese.

Maintained with Claude Code: see [`CLAUDE.md`](CLAUDE.md) and the agentic workflows in [`context/workflows.md`](context/workflows.md).

| Folder | What it is |
|---|---|
| `packages/contract` | Data contract v1.2.1: JSON Schemas, generated types, reference corrector and tests. See `packages/contract/CONTRATO.md` (pt-BR). |
| `apps/api` | NestJS back end (Postgres 17 + Drizzle, kuromoji analyzer, content importer) |
| `apps/web` | React + Vite front end |
| `content/` | Versioned course content (JSON validated by the contract), imported with `pnpm content:import` |
| `packages/content` | Content authored in TypeScript; `build` validates it and writes `content/` |
| `context/` | Product, architecture, policies, design system, stage docs, agents and skills — start at `context/README.md` |
| `docs/` | Generated reports (`conteudo-mvp.md`) |

## Running locally

Requirements: Node 24, pnpm 10, Docker.

```bash
cp .env.example .env            # then fill in the tutor API keys (never commit .env)
pnpm install
docker compose up -d --build    # Postgres 17 (port 5434) + API (port 3100); applies migrations
pnpm content:import             # loads content/ into the database
pnpm dev:web                    # UI at http://localhost:5173 (proxies /v1 to the API)
```

To work on the API outside Docker: `pnpm db:up`, then `pnpm dev:api` (reads the root `.env`).

## Tests

```bash
pnpm -r test                    # contract + API (the API tests need the database running)
```

The API tests use a separate `michi_test` database, created automatically in the same Postgres container.

## Contract

```bash
pnpm --filter @michi/contract test
pnpm --filter @michi/contract types   # regenerate types after changing a schema
pnpm --filter @michi/contract build   # compile to dist/ (the API consumes the build)
```
