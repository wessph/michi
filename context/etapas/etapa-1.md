# Stage 1 — Database and content import

**Goal:** the full MVP schema and a safe, versioned import of `content/`.

## Tasks
* Tables: users, sessions, sources, content_items (id, version), content_prerequisites, lesson_progress, attempts, attempt_flags, hint_log, srs_cards, srs_reviews, exam_attempts, tutor_messages, audit_log; `pg_trgm`.
* `pnpm content:import`: validate (schema + semantics), check sources, references and prerequisite cycles, hash, version, audit — one transaction.

## Done when
Tests cover: idempotent import, invalid item refused, new version for an approved item, an old attempt keeps pointing to the version it was corrected against.

## Result (2026-12-04)
* Contract bumped to **1.2.1** (`N5_COMPLEMENT`); 92 contract tests.
* Migrations `0001_pg_trgm`, `0002_core_tables` (14 tables).
* Importer `apps/api/src/content/importer.ts` + CLI; the database decides `content_version`; approved versions are never overwritten.
* API tests run against a separate `michi_test` database: 17/17 (10 import tests + 7 e2e).
