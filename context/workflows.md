# Agentic workflows

Michi is maintained with Claude Code. Each workflow below is a **skill** (a repeatable procedure) that may delegate to **subagents** (focused workers with limited tools). Definitions live in `context/skills/` and `context/agents/`; Claude Code finds them through the symlinks `.claude/skills` and `.claude/agents`.

| Workflow | Skill | Agents | Trigger |
|---|---|---|---|
| Daily word | `palavra-do-dia` | `pesquisador-japones`, `revisor-linguistico` | `/palavra-do-dia [dias]`; optionally on a schedule (below) |
| Research → new content | `conteudo-da-web` | `pesquisador-japones`, `autor-de-conteudo`, `revisor-linguistico` | `/conteudo-da-web <tema>` |
| Build a construction stage | `etapa` | — | `/etapa <n>` |
| Validate content | `validar-conteudo` | `revisor-linguistico` | after any content change; called by the other skills |
| CI | GitHub Actions `ci.yml` | — | every push and pull request |

## Daily word

```text
/palavra-do-dia 7
  1. read politicas.md, fontes-confiaveis.md, conteudo.md
  2. find missing dates; list words already in content (no repeats)
  3. pesquisador-japones → candidates from JapanesePod101 / Marugoto themes, verified in Jisho (JMdict)
  4. write original pt-BR meaning, note and N5 example → packages/content/data/palavras-do-dia.json
  5. revisor-linguistico → checks reading, meaning, example grammar and kanji scope
  6. validar-conteudo → build + corrector tests (+ import if the database is up)
  7. research note in context/pesquisas/, commit "content: daily words …" and push
```

### Running it automatically (optional, only when the learner asks)

* **Claude Code cloud routine:** `/schedule` → "every day at 06:00 run /palavra-do-dia 1 in wessph/michi".
* **GitHub Actions:** `.github/workflows/daily-word.yml` (ships disabled: manual trigger only). Enabling the schedule needs an `ANTHROPIC_API_KEY` repository secret; the job runs Claude Code with the same skill and opens a pull request for review.

## Research → new content

```text
/conteudo-da-web "partícula に de tempo"
  1. pesquisador-japones: trusted sources only; facts + URLs + disagreements
  2. research note: context/pesquisas/YYYY-MM-DD-<slug>.md
  3. autor-de-conteudo: grammar point, vocabulary, original examples, exercises with answer policies and cases,
     in packages/content/src (status AI_GENERATED)
  4. revisor-linguistico: N5 scope, particles, register, known error list
  5. validar-conteudo: build + tests; regenerate docs/conteudo-mvp.md
  6. commit + push; list the items for the teacher's review
```

## Building a stage

`/etapa <n>` reads `context/etapas/etapa-<n>.md`, implements the tasks, runs the done criteria (tests), writes the **Result** section of the stage file, updates `decisoes.md` if something was decided, and commits/pushes in English.

## CI

`.github/workflows/ci.yml`: Postgres 17 service, `pnpm install`, contract build + tests, content build + case tests, API tests against the service database, web type-check and build.
