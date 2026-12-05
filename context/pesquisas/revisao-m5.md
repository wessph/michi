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

## Batches 2–4 — lessons 6–22, Provas 5.2–5.4 and the N4 mock (2026-12-05)

Gemini reviewed each batch whole; Groq hit its daily token limit (the kanji review used most of it), so its chunked
review of these batches runs later and is logged here when it arrives.

Accepted:
* Gemini (Prova 5.3, item 14): the answer だ was visible in the prompt. Now the learner turns （先生） into 先生だ.
* Own checks: reading of 母は花を was はははな (missing は) in the birthday text; fixed. All other kuromoji differences
  are its known misreadings (角 かく, 日本 にっぽん, 開いて ひらいて, 二人 ににん, 辛い つらい).
* JMdict: every new word found, except expressions (熱を出す, 元気がない, どうすればいい) and 拝見する (JMdict lists 拝見).

Rejected: Gemini asked again to rename "grupo 5 / grupo 1" to "grupo 1 / grupo 2" (4 times). The course keeps the
convention of the learner's books (see the top of this file).

N4 mock: 20 questions in the 3 sections and times of the JLPT N4 (25/55/35 min), listening reported separately. Its 5
clips were made with the same TTS voice (Kore); the last one used `gemini-3.8-flash-tts` because the daily quota of the
usual TTS model ran out.

## Groq review of M5 lessons 6–11 (compact export, `gpt-oss-120b`, 2026-12-05)

7 issues, adjudicated by Claude:
* Accepted: park rule "não arranque as flores" → "não colha as flores".
* Rejected (misread kana or out of scope): 熱があるのではやく… (it is ので + はやく), ここではしらないで (ここで + はしらないで),
  ははははなを… (deliberate all-kana reading exercise), 雨（だ）ので → な (the blank replaces だ, so な is right),
  撮る "too hard for N5" (M5 is N4), 食べ過ぎました alternative (the item is multiple choice).
