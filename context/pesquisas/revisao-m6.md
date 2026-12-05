# Teacher review log — module 6 (N3)

Same process as module 5 (`revisao-m5.md`): Claude writes, Gemini and Groq review as senior teachers, Claude
adjudicates; new words checked against JMdict and readings against kuromoji.

## Batch 1 — lessons 1–5 and Prova 6.1 (2026-12-05)

* Gemini: no issues. Groq: pending (daily token limit).
* JMdict: 28 new words, all found. kuromoji differences are only its known misreadings (日本, 開いて, 三十分, 一回).

## Batch 2: lessons 6–11 and Prova 6.2 (2026-12-05)

* Written by Claude from the roteiro (わりに/にしては/反面/一方, がち/気味/っぽい, に違いない/おそれがある,
  について/に関して/に対して/として, だけでなく/ばかりでなく/に限らず, さえ〜ば/しかない). All sentences original.
* Checks: 30 new words all found in JMdict with the same reading; no exercise shows its answer in the prompt; every
  kanji used is in the kanji track (+10: 丈 忙 怒 慢 曇 礼 祭 舎 誰 諦).
* Gemini (teacher, `gemini-3.5-flash`, compact learner-facing export): 1 issue, accepted — the "você fala muito bem"
  item now also accepts 話すのが上手 / 日本語が上手 / 上手に話します.
* Claude: the だけでなく model answer now carries も in the second part (便利なだけでなく、値段も安い); the bare form stays
  accepted.
* Groq: queued (daily token limit); results will be adjudicated when they arrive.
