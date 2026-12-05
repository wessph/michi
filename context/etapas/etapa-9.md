# Stage 9: Course content in batches

Goal: replace every "Em preparação" topic of the trail with full lessons (9 steps, typed exercises checked by the
deterministic corrector) and the module exams, in trail order, one commit per batch.

## Rules
* Topics and order follow Nihongo Easy 1–4 (the learner's course books); every sentence is original.
* Module final exams follow the format of the course books' own review exams ("Prova de Revisão" 1, 2, 3.1, 3.2:
  multiple choice, true/false, completion, translation; 30–45 min), with original questions and typed answers.
* Vocabulary and grammar only from topics already taught; kanji only those taught so far (the rest in kana).
* Every typed exercise has corrector cases; a conservative NEEDS_REVIEW is preferred over a wrong verdict.

## Batches
| Batch | Content | Status |
|---|---|---|
| 1 | M1 topics 3–5 (の, い adjectives past, verb + を), Prova 1.1, kanji 山 | Done (2026-12-05) |
| 2 | M1 topics 6–10 and the M1 final exam (modelled on Prova de Revisão 1), kanji 食 見 行 花 大 | Done (2026-12-05) |
| 3 | M2 topics 11–15 (と, で, て form, joining actions, ています) and Prova 2.1 | Done (2026-12-05) |
| 4 | M2 topics 16–20 and the M2 final (format of Prova de Revisão 2) | Done (2026-12-05) |
| 5–6 | M3 topics 21–30, Provas 3.1/3.2 (Provas de Revisão 3.1/3.2) | Done (2026-12-05) |
| 7–8 | M4 topics 31–40 and final (no review exam in the books: original) | Done (2026-12-05) |
| 9+ | Completar o N5: remaining lessons, Provas A/B/C, Simulado | Done (2026-12-05) |

## Batch 1 notes
* Corrector limits found: an omitted particle without a following anchor goes to NEEDS_REVIEW; kuromoji reads 日本 as
  にっぽん, so mixed kanji/kana answers with 日本 need an explicit alias.

## Batch 2 notes
* Verb groups keep the book's names (grupo 1 = 一段, grupo 5 = 五段) but the lesson corrects its simplification: some
  る verbs (かえる) are group 5.
* The M1 final exam has the book exam's four parts (multiple choice, true/false, completion, translation) in 30 min;
  every part is graded separately with the internal 70% minimum.
* Corrector limits: kuromoji reads 9じ as きゅうじ and 日本 as にっぽん, so those answers need explicit aliases. An
  alias written with kanji does not cover its all-kana form: add both, or the kana answer goes to NEEDS_REVIEW.

## Batch 3–4 notes
* Correctness fix: 日本をりょこうする ("travel around Japan") is valid Japanese, so を is accepted next to りょこう
  (M1 topic 9, M2 topic 16 and the M2 final); an earlier case marked it as a particle error.
* When an answer has a natural alternative particle, prefer an explicit alias over a particle slot.

## Batch 5–6 notes (module 3)
* `src/authoring.ts` adds compact helpers (`sent`, `form`, `pick`, `read`, `tf`, `lessonItem`, `examItem`). `sent` accepts the all-kana
  reading and comma-less forms automatically and turns the answer, reading, alternatives and first wrong sentence into test cases.
* New kanji: 来, 言. Prova 3.1 (30 min) and Prova 3.2/final (45 min) follow the parts of the book's review exams; questions are original.

## Batch 7–8 notes (module 4)
* New kanji: 出, 一, 二, 三. Book 4 typos fixed in the lessons: 先生みたいでう → です; "てします → ちゃう" → てしまう; すむむ → すむ; 行いきません → 行きません.
* Book 4 has no review exam: Prova 4.1 (30 min) and the M4 final (45 min) are original, in the same four-part format.
* The corrector rejects "！" when the model sentence ends in "。", so volitional answers use "。".

## Batch 9+ notes (N5 complement)
* Lessons 1–5 and 7–16 (lesson 6 already existed), block reviews 1–3 (`BLOCK_REVIEW`), Prova A (`N5_PART_A`: kanji reading,
  vocabulary, kana/kanji writing), Prova B (`N5_PART_B`: grammar, composition), Prova C (`N5_PART_C`: reading and listening,
  reported separately) and the N5 mock (`N5_MOCK`: 20/40/30 min sections in the JLPT order, fewer questions than the real test).
* JLPT-style multiple choice and ordering appear only in these exams, as decided. Lesson 1 starts after the M4 final.
* 9 new listening clips (`src/audio-n5.ts`) generated with the existing Gemini TTS script (Japanese sentences only).
* New kanji: 十, 円. The whole trail of the N5 level now has real content; only M5–M7 (N4 and beyond) stay planned.

## Modules 5–7 roadmap (2026-12-05)
* Topics from a Groq × Gemini discussion merged by Claude: `context/pesquisas/2026-12-05-roteiro-m5-m7.md`.
* Trail shows them as PLANNED units ("Em preparação"); lessons will be written after refining the material.
* Anime listening plan recorded there (official embedded clips or timestamped links only).

## Module 5 lessons 1–11 and the kanji track (2026-12-05)
* Contract 1.3.0: levels N4–N2, N4/N3/N2 mocks, module code `KANJI` (kanji groups are lessons outside the trail).
* M5 (N4) lessons 1–11 with Provas 5.1 and 5.2 (`lessons-m5a.ts`, `lessons-m5b.ts`). Lessons 12–22, Prova 5.3/5.4 and
  the N4 mock stay PLANNED in the trail. Every batch is reviewed by Gemini and Groq acting as teachers and adjudicated by
  Claude (`context/pesquisas/revisao-m5.md`); new words are checked against JMdict and every reading against kuromoji
  (`src/check-readings.ts`).
* Kanji track: 1030 kanji (the 1000 most used plus old JLPT 3/4 and the lesson kanji) in 21 groups of 50, 2701 example
  words from JMdict, 674 Tatoeba sentences with attribution, about 4 deterministic exercises per kanji
  (`src/kanji-track.ts`, data in `packages/content/data/kanji-track.json`, log in `context/pesquisas/revisao-kanji.md`).
  New sources: EDRDG (KANJIDIC2/JMdict, CC BY-SA 4.0).
* API: `GET /v1/kanji`, `GET /v1/kanji/groups/:id`. Web: new "Kanji" menu item and screen (design v8 in michi-design,
  awaiting the learner's approval).
* The content build now refuses dangling references (an id that points to no item).
* Playwright API server timeout raised to 240 s: the e2e database now imports about 10 000 items.

## Module 5 complete and module 6 started (2026-12-05)
* M5 (N4) complete: 22 lessons, Provas 5.1–5.4 and the JLPT N4 mock (`N4_MOCK`, 3 timed sections, 5 TTS listening clips
  in `src/audio-n4.ts`). Files: `lessons-m5a..d.ts`, `lexicon-m5a..d.ts`, `mock-n4.ts`.
* M6 (N3) lessons 1–5 and Prova 6.1 (`lessons-m6a.ts`, `lexicon-m6a.ts`); lessons 6–16, Provas 6.2/6.3 and the N3 mock
  stay PLANNED.
* Reviews: `context/pesquisas/revisao-m5.md`, `revisao-m6.md`. Groq is rate-limited for the day; its reviews of these
  batches will be adjudicated when they arrive.
* Test timeouts raised (API hooks 240 s): importing the whole content takes over a minute.

## Kanji track fixes and Marugoto check (2026-12-05)
* Kanji exercise ids now depend only on the kanji and the kind of question (`ex-kanji-u<codepoint>-livre-0N`), so data
  changes never move review history to another question. Checked: changing one kanji changes only its own ids.
* Typed readings accept the other common readings of the same JMdict entry (日本 にほん/にっぽん, 明日 あした/あす).
  13 words where the kept reading did not match the chosen meaning were fixed (空 そら, 字 じ, 象 ぞう, 額 ひたい…).
* Every kanji used in the lessons is now in the track (+33), plus 4 kanji of Marugoto A2 that were missing: 1067 kanji
  in 22 groups.
* Marugoto: the learner's copy (`Marugoto_1_A2_rikai.pdf`, scanned) was read only for its table of contents. Its 146
  kanji are all in the track. Its 9 topics (family, seasons and weather, my town, going out, foreign languages, food,
  business trip, health, celebrations) are N5-level and already appear as situations in M1–M5; M5 lessons were written
  independently, not from Marugoto. Nothing was copied. marugoto.org was not downloaded.

## M6 lessons 6–11 and Prova 6.2 (2026-12-05)
* `lexicon-m6b.ts`, `lessons-m6b.ts`: 6 lessons (6 grammar points, 30 words, 6 texts) and Prova 6.2 (22 items). Keyed in
  the trail; lessons 12–16, Prova 6.3 and the N3 mock stay PLANNED. Review log: `context/pesquisas/revisao-m6.md`.
* Kanji track: 1077 kanji (+10 used by these lessons).
* Groq reviews now get a compact learner-facing export (`michi-sources/scripts/compact.py`) to fit its daily budget.

## M6 complete: lessons 12–16, Prova 6.3, N3 mock (2026-12-05)
* `lexicon-m6c.ts`, `lessons-m6c.ts`, `mock-n3.ts`, `audio-n3.ts`. M6 has no PLANNED units left; the N3 mock is its last
  unit (exam kind N3_MOCK, listening reported separately). Kanji track: 1086.
* Next: M7 (N2, 15 lessons + N2 mock).

## M7 lessons 1–5 and Prova 7.1 (2026-12-05)
* `lexicon-m7a.ts`, `lessons-m7a.ts` (level N2). M7 in the trail now has 3 sections like M6; lessons 6–15, Provas 7.2 and
  7.3 and the N2 mock stay PLANNED. Review log: `context/pesquisas/revisao-m7.md`. Kanji track: 1088.
* Groq: lesson reviews run with `gpt-oss-120b`; the new kanji cards were reviewed with `qwen/qwen3.8-27b`
  (`GROQ_MODEL` in `michi-sources/scripts/llm.mjs`), since daily limits are per model.

## M7 lessons 6–11 and Prova 7.2 (2026-12-05)
* `lexicon-m7b.ts`, `lessons-m7b.ts`. Kanji track: 1099. Next: lessons 12–15, Prova 7.3 and the N2 mock.
* Groq M5 lessons 6–11 review adjudicated (1 fix accepted, 6 rejected): `context/pesquisas/revisao-m5.md`.

## M7 complete: lessons 12–15, Prova 7.3, N2 mock (2026-12-05)
* `lexicon-m7c.ts`, `lessons-m7c.ts`, `mock-n2.ts`, `audio-n2.ts`. M5, M6 and M7 have no PLANNED units left.
* Kanji track: 1103 kanji in 23 groups (the last group has 3). The API test now derives the group count from the data;
  the design copy (`michi-design/v8.py`) says 23.
* Reading check script added (`michi-sources/scripts/check-readings.mjs`); M6b–M7 and both mocks: no real errors.
* Groq reviews: done for M5 lessons 1–11 (gpt-oss) and M7 lessons 1–5 (qwen, weak); M5 lessons 12–22, M6, M7 and both
  mocks queued on gpt-oss-120b (daily limit).

## Logo, fixed sidebar, Kanji screen approved (2026-12-05)
* App logo from the learner's file (background removed by color unmixing); new app icons and favicon; service worker
  cache bumped to `michi-shell-v2`. Desktop sidebar now sticky at screen height. Details: `context/design-system.md`.
* The learner approved the Kanji screen.
* Desktop launcher: `scripts/start-local.sh` starts Docker Desktop, db + API and the Vite UI if they are off, then opens
  the browser (log `~/.cache/michi/`). Windows shortcut `Desktop\Michi.lnk` runs `scripts/windows/michi.vbs` (copied
  with `michi.ico` to `%LOCALAPPDATA%\Michi`) without a console window. Data lives in the `michi_michi_db` volume.
