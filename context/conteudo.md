# Content

## Pipeline

```text
packages/content/src/*.ts          authored content (TypeScript)
packages/content/data/*.json       data files written by agents (daily words)
        │  pnpm --filter @michi/content build   → validates with @michi/contract, writes content/ and docs/conteudo-mvp.md
        ▼
content/**/*.json  (+ content/audio/*.wav)
        │  pnpm content:import                  → transactional import, versioning, audit_log
        ▼
Postgres content_items
```

* `pnpm --filter @michi/content test` runs every exercise's cases through the real corrector (kuromoji).
* Never edit `content/*.json` by hand: change the authoring source and rebuild.

## Conventions

* **Ids:** `uid(canonical_key)` — deterministic UUID. Never reuse a canonical_key for a different item.
* **canonical_key:** lowercase, hyphenated: `kana-hiragana-ka`, `vocab-gakusei`, `lesson-m1-01`, `ex-lesson-m1-01-producao-02`, `daily-2026-12-05`.
* **Lesson stage** is encoded in the exercise key (the contract has no stage field): `-guiado-`, `-livre-`, `-producao-`, `-avaliacao-`, `-prova-`.
* **Module codes:** `M0` (kana), `M1`…`M4`, `N5_COMPLEMENT`.
* **Status:** new items are `AI_GENERATED`; see `politicas.md` §2.
* **Sources:** registered in `packages/content/src/lib.ts` (`SOURCES`); every item cites at least one.

## Writing rules for learner-facing text

* Brazilian Portuguese, short sentences, second person ("você").
* Japanese examples use only grammar and vocabulary already taught (or the lesson's own target). Kanji: only the 9 MVP kanji (日 本 人 学 生 先 上 下 中) until the kanji trail grows; everything else in kana.
* Polite register (です/ます) in lessons unless the lesson teaches plain form.
* Fictional characters only (マリア, たなか, やまだ…).
* Hints come in up to 3 levels: direction → rule → almost the answer.

## Typed exercises (answer policy)

Each `JP_PRODUCTION` / IME exercise defines:

* `canonical_answer` and `canonical_reading_kana`;
* particle slots with anchors (anchors with kanji always have a kana form). Pass `checkFollowing = true` only for the topic particle: a following anchor detects an omitted particle, but a typo in the next word then goes to `NEEDS_REVIEW`;
* a verb slot (`CUSTOM_GRAMMAR_SLOT`, `EXACT_TOKEN`) when the target is the verb itself (あります × います);
* accepted variants: omitted topic, `KANA_BEFORE_KANJI_TAUGHT` for the lesson's kanji, `KATAKANA_AS_HIRAGANA` in sentences, explicit aliases (e.g. without the comma);
* forbidden variants for forms that exist but don't fit (e.g. plain form without です in a polite exercise);
* test cases: at least the correct answer, the all-kana answer, a variant, a typical error from the learner's patterns, and an ambiguous answer.

## Daily words (palavra do dia)

* Data file: `packages/content/data/palavras-do-dia.json`, one entry per date, written by the `palavra-do-dia` skill.
* Each entry becomes a `VocabularyItem` with key `daily-YYYY-MM-DD` (module-less, `level_scope: N5`), shown on the Today screen and turned into review cards once the learner studies it.
* Entry shape:

```json
{
  "date": "2026-12-05",
  "written_form": "雨",
  "reading_kana": "あめ",
  "meanings_pt": ["chuva"],
  "part_of_speech": "NOUN",
  "jlpt": "N5",
  "usage_notes": "…original Portuguese note…",
  "example": { "ja": "きょうは あめです。", "reading_kana": "きょうはあめです。", "pt": "Hoje está chovendo." },
  "references": [{ "site": "jisho", "url": "https://jisho.org/word/雨" }, { "site": "japanesepod101", "url": "https://…" }]
}
```

* Readings and meanings are verified in at least two trusted sources, one of them JMdict (Jisho). The example sentence is original and uses only N5 grammar; kanji outside the 9 MVP kanji are written in kana in the example.
