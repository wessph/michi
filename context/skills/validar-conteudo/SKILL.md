---
name: validar-conteudo
description: Validates Michi content end to end — contract build, content build (schema + semantics), corrector test cases, report regeneration and database import. Use after any change in packages/content or packages/contract, and before committing content.
---

# Validate content

Run from the repository root and stop at the first failure, reporting it:

1. `pnpm --filter @michi/contract build` (the content and API use the compiled contract).
2. `pnpm --filter @michi/content build` — validates every item and rewrites `content/` and `docs/conteudo-mvp.md`.
3. `pnpm --filter @michi/content test` — every exercise case through the real corrector.
4. If the database is up (`docker compose ps db` healthy): `pnpm content:import` and report created/updated/versioned counts.
5. `git status --short content docs` — list what changed.

Never "fix" a failing case by changing the expected code unless the corrector's answer is right and the case was wrong; explain which.
