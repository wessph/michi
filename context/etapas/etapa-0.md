# Stage 0 — End-to-end skeleton

**Goal:** prove that the ESM contract, NestJS, React, Postgres and Docker fit together before any business logic.

## Tasks
1. git repository; `docker-compose.yml` with Postgres 17 and a persistent volume.
2. `apps/api` (Nest) and `apps/web` (Vite + React + TS).
3. Nest imports `@michi/contract` and corrects a sentence with kuromoji (`POST /v1/_spike/correct`).
4. React shows the typed result; one Drizzle migration runs; the API Docker image finds the kuromoji dictionary.

## Done when
`docker compose up` starts database and API, the screen corrects `わたしはがくせいです。`, and the contract tests still pass.

## Result (2026-12-04)
* Contract compiled to ESM JS; Nest built with SWC to CommonJS loads it via `require(esm)` (Node 24).
* Ports: Postgres 127.0.0.1:5434, API 3100.
* API image 304 MB (`pnpm deploy`), applies migrations on start, kuromoji dictionary found.
* Tests: contract 86/86; API e2e 7/7 (health + four corrections: exact, spaced, variant, particle error).
* The spike route `/v1/_spike/correct` and the `Spike.tsx` screen are temporary (removed in stages 3–4).
