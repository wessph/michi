# Stage 2 — MVP content

**Goal:** the content of the MVP, authored in `packages/content`, validated by the contract and tested with the real corrector.

## Units
| Unit | Module | Content |
|---|---|---|
| Complete kana | M0 | 228 kana items (hiragana + katakana, dakuten, combined, っ/ッ, long vowels, extended katakana), 11 lessons, recognition / look-alike / word-reading / minimal-pair exercises, hiragana exam (20 typed words, 10 min) and katakana + sounds exam (30, 15 min) |
| Lesson 1 | M1 | は and です with nouns and い-adjectives |
| Lesson 2 | M1 | Questions with か, なに/だれ, はい/いいえ |
| Complement 6 | N5_COMPLEMENT | あります/います, position words |
| Mini exam | — | vocabulary/kanji, grammar/reading, listening (reported separately) |

Also: ~30 words, 9 kanji (日 本 人 学 生 先 上 下 中), one short text, 3 synthetic-voice audios.

## Done when
* `pnpm --filter @michi/content build` validates everything and writes `content/` and `docs/conteudo-mvp.md`.
* Every typed exercise has cases (correct, all-kana, variant, typical error, ambiguous) passing with the real corrector.
* `pnpm content:import` imports it all.

## Checkpoint
The learner (and later the teacher) reads `docs/conteudo-mvp.md` and points out errors. This does not block the following stages.

## Result
_Pending._
