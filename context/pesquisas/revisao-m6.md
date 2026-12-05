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
* Gemini (teacher, `gemini-3.6-flash`, compact learner-facing export): 1 issue, accepted — the "você fala muito bem"
  item now also accepts 話すのが上手 / 日本語が上手 / 上手に話します.
* Claude: the だけでなく model answer now carries も in the second part (便利なだけでなく、値段も安い); the bare form stays
  accepted.
* Groq: queued (daily token limit); results will be adjudicated when they arrive.

## Batch 3: lessons 12–16, Prova 6.3 and the N3 mock (2026-12-05)

* Lessons: compound verbs (きる/なおす/だす/かける), てたまらない/てしょうがない/てならない, polite requests and refusals
  (させていただけませんか, てもよろしいでしょうか), casual contractions (とく, なきゃ, ちゃう, って), reading connectors
  (つまり, したがって, ただし, それに対して). N3 mock: 3 sections with the official order and times (30/70/40 min), fewer
  questions, 5 TTS clips (`gemini-3.8-flash-tts`; other TTS models hit the daily limit).
* Checks: 24 new words all in JMdict; no answer shown in a prompt; +9 kanji in the track (1086).
* Gemini (teacher): lessons and Prova 6.3 — no issues; mock — 1 Portuguese fix ("Pelo preço").
* Claude (teacher) fixed items where more than one option was grammatical: Prova 6.3 #3 (渇いてならなかった was also
  valid), mock #5 (具合が悪い could fit), #8 (ために also causal), #12 (学生のうちは + past is unnatural; replaced), #13
  (鍵さえあったら is valid). Refusal model answer has no "…" in the reading (kept as accepted variant).
* Groq: queued.
