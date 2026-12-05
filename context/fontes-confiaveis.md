# Trusted sources

Research agents may only use the sites below. Anything else is ignored or, if essential, recorded as "unverified" and left for the learner to decide.

| Site | Use | How it may be used | License / scope |
|---|---|---|---|
| jisho.org (JMdict/EDICT, KANJIDIC) | Readings, meanings, part of speech, JLPT tag, kanji readings | Facts may be used; cite the entry URL | JMdict: CC BY-SA 4.0 (EDRDG) — attribution |
| www.edrdg.org | JMdict/KANJIDIC licence and data | Reference | CC BY-SA 4.0 |
| www.japanesepod101.com (Word of the Day, word lists, grammar notes) | Word choice, usage context, common mistakes | Reference only; never copy their sentences, audio or images | Commercial, PRIVATE_ONLY |
| www.marugoto.org, marugoto-no-kotoba.jp, minato-jf.jp (Japan Foundation) | Can-do topics, vocabulary by lesson, A1–A2 themes, future N4 module | Reference only; word lists by topic may guide selection | Japan Foundation, PRIVATE_ONLY |
| www.jlpt.jp (official JLPT) | Level descriptions, test format, sample questions | Reference only; never claim official scores | Japan Foundation / JEES |
| www.nhk.or.jp/lesson (NHK WORLD-JAPAN "Easy Japanese") | Kana order, pronunciation references, situational phrases | Link only; no copying | NHK, PRIVATE_ONLY |
| tatoeba.org | Example sentences when an attributed real sentence is useful | Only with attribution recorded in the item's sources | CC BY 2.0 FR |
| www.tofugu.com, www.imabi.org | Grammar explanations, second opinion | Reference only | PRIVATE_ONLY |
| learner's own material (`context/fontes-lidas.md`) | Sequence and level | Reference only; known errors listed there | PRIVATE_ONLY |

## Verification rule

A fact that becomes content (reading, meaning, grammar rule) needs **two agreeing sources**, one of them JMdict/Jisho for vocabulary or a grammar reference for grammar. Disagreements go into the research note and the item's `review_notes`, and the item stays `AI_GENERATED` for the teacher.

## Sources registered in the content

The sources used by content items are declared in `packages/content/src/lib.ts` (`SOURCES`), each with `usage_scope` and `allowed_environments: [PRIVATE_PROTOTYPE]`.
