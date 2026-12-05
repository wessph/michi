# M7 (N2) teacher review log

Same routine as M5/M6: Claude writes original sentences from `2026-12-05-roteiro-m5-m7.md`, checks words against
JMdict, scans for answers shown in prompts, keeps every kanji in the kanji track; Gemini and Groq review as teachers;
Claude adjudicates. M7 is split like M6: lessons 1–5 + Prova 7.1, lessons 6–11 + Prova 7.2, lessons 12–15 + Prova 7.3
and the N2 mock. The N2 mock follows the official structure confirmed on the JEES test guide
(https://info.jees-jlpt.jp/info/2026-2jisshiannnai.html): vocabulary, grammar and reading 105 min + listening 50 min.

## Batch 1: lessons 1–5 and Prova 7.1 (2026-12-05)

* をきっかけに/に基づいて/に際して, をめぐって/にかけては/に応じて, っこない/どころではない/どころか,
  ざるを得ない/ずにはいられない/かねない/かねる, にもかかわらず/ものの. 18 new words (all in JMdict); +2 kanji (宝 皆).
* Gemini (`gemini-3.5-flash`): 2 issues, both accepted — "uma decisão baseada em dados" now accepts に基づく as well
  as に基づいた; one Portuguese line made natural ("Animada para a viagem…?").
* Claude: Prova 7.1 #1 had a second possible option (留学に際して); replaced.
* Groq: not reviewed yet.

## Batch 2: lessons 6–11 and Prova 7.2 (2026-12-05)

* を問わず/抜きで/に限って, ものなら/ないことには/としたら/にせよ, にすぎない/にほかならない, ものだ × ことだ,
  につれて/に伴って/つつある, くせに/げ/まい. 17 new words (all in JMdict); +11 kanji (track: 1099).
* Gemini (`gemini-3.5-flash`): 1 issue, rejected (an artefact of the compact export: the option "にせよ / にせよ" is one
  option, not two).
* Claude: two items had としたら as a second grammatical option (lesson 7 #1, Prova 7.2 #3); distractors replaced. Removed
  a garbled Portuguese phrase in the lesson 7 text.
* Groq: not reviewed yet.

## Batch 3: lessons 12–15, Prova 7.3 and the N2 mock (2026-12-05)

* Skill lessons (work phone/e-mail/apologies, softening opinions, aizuchi and interruptions, editorials): every
  production prompt names the register and the key words, so the accepted variants can cover the realistic answers.
  16 new words (all in JMdict); +4 kanji (添 紅 恥 捨; track: 1103 in 23 groups).
* N2 mock: 2 sections with the official times (105 + 50 min), 5 TTS clips (`gemini-3.8-flash-tts`). The contract has no
  combined vocabulary-grammar-reading kind, so section 1 is GRAMMAR_READING with an explicit title.
* Gemini: `gemini-3.5-flash` and `gemini-3.6-flash` hit the daily limit, so `gemini-flash-lite-latest` reviewed this
  batch — 0 issues in the lessons, 1 in the mock (rejected: it quoted a Portuguese phrase that is not in the text). The
  lite model is a weaker reviewer; the Groq review matters more for this batch.
* Claude: fixed a duplicated accepted answer, a blank option (—) in lesson 13, and the meanings of 紅葉 and 恥ずかしい.
* Groq: not reviewed yet.

## Groq review of batch 1 with `qwen/qwen3.8-27b` (2026-12-05)

A weak review: most of its 70 "issues" say the item is correct, one claim is repeated ~40 times (日曜日 "should be"
にちようび, which is what the text has), and several are wrong (お答えしかねます is standard keigo; 便利なものの is
correct). It also reviewed the export from before the Gemini fixes. Accepted: 注文 accepted for "pedido do cliente";
lesson 4 prompts now name the target form (ざるを得ない, ずにはいられない), since しかなかった / 泣いてしまった are valid
translations; two Portuguese lines ("É que…", "até andar é difícil, quanto mais correr"). The qwen queue was stopped
(too-large requests and low quality); M7 and the N2 mock are queued for `gpt-oss-120b` after the M5/M6 queue.

## Reading check (2026-12-05)

`michi-sources/scripts/check-readings.mjs` compares each sentence with its kana using kuromoji, over texts, grammar
examples and audio clips of M6 lessons 6–16, the N3 mock and all of M7 and the N2 mock: 130 items, 24 differences, all
kuromoji mistakes (日本 にっぽん, 一人 いちにん, 九時 きゅうじ, 行った おこなった, 方 ほう, 三千 さんせん…). No fix needed.
