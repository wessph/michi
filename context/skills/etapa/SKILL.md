---
name: etapa
description: Builds one Michi construction stage (0–7) from context/etapas/etapa-<n>.md — implements the tasks, runs the done criteria, records the result and commits/pushes. Use when the user asks to start, continue or finish a stage ("etapa").
argument-hint: "<stage number>"
---

# Build a stage

1. Read `context/etapas/etapa-<n>.md`, the matching section of `context/plano-mvp.md`, `context/arquitetura.md` and `context/politicas.md`.
2. Check the previous stage's result is recorded; if not, say so.
3. Implement the tasks. Keep the contract as the single source of truth; rebuild it after any change.
4. Run the done criteria (tests). Report real numbers; never claim a test passed without running it.
5. Fill the **Result** section of the stage file (what was built, decisions, test counts, open items) and update the status table in `context/etapas/README.md`. Add decisions to `context/decisoes.md`.
6. Stop background processes you started.
7. Scan staged files for keys, commit in English (`stage <n>: <summary>`), push.
8. Reply in Brazilian Portuguese with what was verified and what needs the learner (checkpoints, decisions).

Deployment (stage 7) stops before touching any server: prepare and test files locally, then ask.
