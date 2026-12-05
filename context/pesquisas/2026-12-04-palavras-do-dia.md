# Daily-word candidates: research note (2026-12-04)

Agent: `pesquisador-japones`. Status: **partly verified**. The web quota ran out partway through, and the Marugoto and JapanesePod101 pages load their content with JavaScript, so the agent could not read them. Nothing is in `palavras-do-dia.json` yet.

| # | Word | Reading | pt | POS | N5 (Jisho) | Second source |
|---|---|---|---|---|---|---|
| 1 | 食べる | たべる | comer | VERB, ICHIDAN | yes | read: https://a1.marugotoweb.jp/en/kanji_drill.php |
| 2 | 飲む | のむ | beber | VERB, GODAN | yes | read: same Marugoto page |
| 3 | 卵 | たまご | ovo | NOUN | yes | read: same Marugoto page |
| 4 | 明日 | あした | amanhã | NOUN | yes | read: https://www.japanesepod101.com/japanese-word-lists/?coreX=5 |
| 5 | 天気 | てんき | tempo (clima) | NOUN | yes | search snippet only (Marugoto A2-1 topic 2) |
| 6 | 雨 | あめ | chuva | NOUN | yes | snippet only |
| 7 | 暑い | あつい | quente (clima) | I_ADJECTIVE | yes | snippet only |
| 8 | 寒い | さむい | frio (clima) | I_ADJECTIVE | yes | snippet only |
| 9 | 家族 | かぞく | família | NOUN | yes | snippet only (JapanesePod101 family words) |
| 10 | お母さん | おかあさん | mãe | NOUN | yes | snippet only |

Jisho URLs: `https://jisho.org/word/<word>` for each word.

Rejected: ありがとう (Jisho tags it N3) and おはようございます (no JLPT tag).

Entries 1–4 written to `packages/content/data/palavras-do-dia.json` for 2026-12-05 to 2026-12-08 (original examples). Read a second source for 5–10 before adding them. Example sentences must be original.
