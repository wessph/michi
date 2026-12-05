---
name: palavra-do-dia
description: Adds Michi's daily words (palavra do dia) for the next N days — researches N5 words on trusted sites (JapanesePod101, Marugoto themes, verified in Jisho/JMdict), writes original pt-BR meaning, note and example, validates, and commits. Use when the user asks for daily words, "palavra do dia", or to refresh the daily vocabulary.
argument-hint: "[days, default 7]"
---

# Daily word

Goal: `packages/content/data/palavras-do-dia.json` has one verified entry for each of the next N days (default 7, counting today).

## Steps

1. Read `context/politicas.md`, `context/fontes-confiaveis.md` and the "Daily words" section of `context/conteudo.md`.
2. Load the data file (create `[]` if missing). List the dates from today to today + N − 1 that have no entry. If none, say so and stop.
3. Collect words already in the course so nothing repeats: `written_form` / `reading_kana` in `content/**/*.json` and in the data file.
4. Delegate to the `pesquisador-japones` agent: "Suggest <k> JLPT N5 words useful for a Brazilian beginner, not in <list>, prefer everyday themes and current lessons (<module/lesson titles from content/>). Check JapanesePod101 word of the day / word lists and Marugoto A1–A2 topic vocabulary for ideas; verify reading, meaning, part of speech and N5 level in Jisho. Return URLs."
5. For each missing date, pick one verified candidate and write the entry (shape in `context/conteudo.md`):
   - `meanings_pt`: your own Portuguese glosses (1–3).
   - `usage_notes`: one or two original sentences in Portuguese (when to use it, a common mistake).
   - `example`: an **original** N5 sentence in polite form using only taught grammar; kanji only from 日 本 人 学 生 先 上 下 中, everything else in kana; `reading_kana` all in kana; natural Portuguese translation.
   - `references`: the URLs actually consulted (Jisho entry required).
   - Never copy JapanesePod101/Marugoto sentences or audio.
6. Delegate to `revisor-linguistico` with the new entries. Fix blockers.
7. Run the `validar-conteudo` skill (build, tests, import if the database is up).
8. Write `context/pesquisas/<today>-palavras-do-dia.md`: dates, words, sources, any disagreement.
9. Commit in English (`content: add daily words <first date>–<last date>`) after scanning for keys, and push (see `context/politicas.md` §7).
10. Reply in Brazilian Portuguese with a table: date · word · reading · meaning.
