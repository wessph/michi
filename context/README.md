# Michi context

This folder is the single source of context for the Michi application: what it is, the rules it follows, how it is built, and the agents and skills that maintain it.
People and coding agents (Claude Code) read it before changing anything.

| File | What it holds |
|---|---|
| [produto.md](produto.md) | Product vision, learner, curriculum (trail and modules), MVP scope |
| [arquitetura.md](arquitetura.md) | Monorepo layout, stack, data flow, database, ports, build decisions |
| [politicas.md](politicas.md) | Non-negotiable rules: privacy and secrets, content governance and copyright, correction, tutor, git and language |
| [design-system.md](design-system.md) | Visual identity: palettes, type, components, accessibility (tokens in `design-system/tokens.css`) |
| [conteudo.md](conteudo.md) | How course content is authored, validated, tested and imported; daily words |
| [fontes-confiaveis.md](fontes-confiaveis.md) | Allowlist of trusted sites for research agents, and how each may be used |
| [decisoes.md](decisoes.md) | Decision log (dated) |
| [workflows.md](workflows.md) | Agentic workflows: daily word, content research, building a stage, CI |
| [etapas/](etapas/README.md) | One file per construction stage (0–7): goal, tasks, done criteria, result |
| [agents/](agents/) | Claude Code subagents (linked from `.claude/agents`) |
| [skills/](skills/) | Claude Code skills (linked from `.claude/skills`) |
| [pesquisas/](pesquisas/) | Research notes written by the content agents, one per topic or date |
| [plano-mvp.md](plano-mvp.md) | Detailed MVP plan (pt-BR) |
| [fontes-lidas.md](fontes-lidas.md) | Inventory of the learner's study material and the errors found in it (pt-BR) |

Other key documents outside this folder:

* `packages/contract/CONTRATO.md` — the data contract (pt-BR): schemas, normalization, corrector order, governance.
* `docs/conteudo-mvp.md` — generated report of all MVP content, for the learner and the teacher to review.
* `CLAUDE.md` — short operating guide for Claude Code; points here.

## Languages

* Repository documentation, code, commits and agent/skill definitions: **English**.
* Everything the learner sees (UI, explanations, hints, feedback, tutor answers): **Brazilian Portuguese**.
* The two planning documents written with the learner (`plano-mvp.md`, `fontes-lidas.md`) and `CONTRATO.md` stay in pt-BR.
