---
name: conteudo-da-web
description: Researches a Japanese topic (grammar point, vocabulary theme, situation) on trusted sites and turns it into Michi content — grammar point, vocabulary, original examples, exercises with answer policies and corrector test cases — validated and committed. Use when the user asks to add or expand content "com base em pesquisa", from JapanesePod101/Marugoto, or for a new topic or lesson.
argument-hint: "<topic, e.g. 'partícula に de tempo' or 'vocabulário de restaurante'>"
---

# Research → content

## Steps

1. Read `context/politicas.md`, `context/fontes-confiaveis.md`, `context/conteudo.md`, `context/produto.md` (where the topic sits in the trail) and `context/fontes-lidas.md` (learner's material and error patterns).
2. Decide the target: which module/lesson, which skill(s), what is already in `packages/content/src/` about it. If the topic is outside N5 or the current trail, say so and ask before going on.
3. Delegate to `pesquisador-japones` with the topic: rules, forms, contrasts, common mistakes, N5 vocabulary needed, with sources (two agreeing sources per fact).
4. Write the research note `context/pesquisas/<today>-<slug>.md`: question, findings (own words), sources, disagreements, decisions.
5. Delegate to `autor-de-conteudo` with the note: author grammar point(s), vocabulary, examples, exercises (typed sentences first; choice/order formats for practice only) with cases, in a new or existing unit file under `packages/content/src/`, registered in `src/all.ts`.
6. Delegate to `revisor-linguistico`; send blockers back to `autor-de-conteudo` until none remain.
7. Run `validar-conteudo`.
8. Update `context/etapas/` or `context/decisoes.md` if something was decided; commit in English (`content: <topic>`), push.
9. Reply in Brazilian Portuguese: what was added (counts, keys), sources, and what the teacher should review.
