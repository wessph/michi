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
