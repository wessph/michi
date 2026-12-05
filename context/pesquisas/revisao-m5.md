# Teacher review log — module 5 (N4)

Each batch is written by Claude, then reviewed by Gemini and Groq acting as senior Japanese teachers (prompt in
`~/projects/michi-sources/scripts/review-lessons.mjs`, outside the repo). Claude adjudicates every point; nothing is applied
automatically. Deterministic checks also run: every new word against JMdict (form + reading) and every sentence's kana
reading against the corrector's analyzer (kuromoji). All items stay `AI_GENERATED` until the teacher reviews them.

Course convention kept: "Grupo 1" = ichidan, "Grupo 5" = godan (as in the learner's books), "irregular" = する/来る.

## Batch 1 — lessons 1–5 and Prova 5.1 (2026-12-05)

Accepted:
* Groq: accept 電気が点いています as an alternative answer.
* Groq: 窓を開いておいてください removed from the rejected list (開いて can be read ひらいて, which is possible in writing); the
  kana form まどをあいておいてください stays rejected.
* Groq: "Que difícil" → "Que sufoco, hein" for たいへんでしたね.
* Own check: example わたしは母に花をあげました had a wrong reading (はははな…), fixed before review.

Rejected (wrong or style only): Gemini — 着る "is group 2" (course convention above). Groq — 連れる "is godan" (it is
ichidan); 開きました "is transitive" (it is intransitive); 窓が開いてあります "is correct" (てある needs a transitive verb);
九時半 "read くじじゅうはん" (it is くじはん); "a Maria" unnatural (common in pt-BR); 冷やしときました for a grammar example.
