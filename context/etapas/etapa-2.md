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

## Result (2026-12-04)
* `packages/content`: TypeScript authoring with deterministic ids → `content/` (714 items + 8 sources) and `docs/conteudo-mvp.md`.
* **M0 kana:** 228 items (hiragana and katakana: 46 basic each, dakuten/handakuten, 33 combined each, っ/ッ, long vowels, 16 extended katakana), 11 lessons, 366 exercises (recognition, look-alikes, word reading, minimal pairs), hiragana exam (20 typed, 10 min) and katakana + sounds exam (30 typed, 15 min).
* **Lessons:** M1-01 は/です (9 exercises), M1-02 か/なん/だれ (9), N5 complement 6 あります/います (11); mini exam with 3 sections (12 questions, listening reported separately).
* 41 words, 9 kanji, 6 grammar points, 3 texts, 3 Gemini TTS audios (`pnpm --filter @michi/content tts`, WAV 24 kHz).
* **219 corrector cases**, all passing with the real kuromoji analyzer (content tests: 220).
* Import into the dev database: 714 created; second run 714 unchanged.

### Findings
* A particle slot with a following anchor sends typos in the next word (おきい, コヒ) to `NEEDS_REVIEW` (no penalty) instead of an orthography error, but it is required to detect an omitted particle. Decision: following anchors only on topic slots; slots before the verb have none, so あります×います is caught by the verb slot. Proposed for contract 1.3: when the expected particle is found but the following anchor is missing, continue to the orthography step.
* The contract has no role for the に of existence; `LOCATION_ACTION_PARTICLE` with で forbidden is used. Proposed for 1.3: `EXISTENCE_LOCATION_PARTICLE`.
* The corrector does not judge meaning: a different valid sentence goes to `NEEDS_REVIEW`; likely confusions (antonyms, 先生×学生) are listed as forbidden variants.
* kuromoji segmented the all-kana つくえのうえにほんがいます correctly (the feared うえ/にほん split did not happen).

### Pending (learner)
* Read `docs/conteudo-mvp.md` and point out errors; listen to the three audios in `content/audio/` (synthetic voice; the slow one was asked to "read slowly").
