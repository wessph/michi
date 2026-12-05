# Teacher review log — kanji track (1030 kanji, 21 groups)

How the track is built (scripts in `~/projects/michi-sources/scripts`, outside the repo; raw files are never committed):

1. `kd.py`, `extract.py`: KANJIDIC2 → the 1000 most frequent kanji (newspaper ranking) ∪ old JLPT 3/4 ∪ kanji already
   used in the lessons = 1030. Order: old N5, old N4, then frequency; groups of 50. For each kanji, up to 20 candidate
   words from JMdict, ranked by frequency marks (nf, ichi1, news1, spec1).
2. `kanji-select2.mjs`: Gemini (as a senior teacher) writes 1–3 pt-BR meanings and picks 2–3 example words **from the
   candidate list only**. Readings and words always come from JMdict, never from a model.
3. `kanji-review.mjs`: Groq (second teacher) reviews every card; Claude adjudicates (below) in `kanji-overrides.json`.
4. `finalize.py`: one Tatoeba sentence per word when one exists that uses only kanji already seen (human-checked
   furigana; sentence numbers and authors kept, CC BY 2.0 FR) and wrong spellings for the "how is it written" question
   (same on reading, not a real JMdict word).

Exercises per kanji (all deterministic): read word 1 (typed), meaning of the kanji (choice), spelling of word 1 (choice),
read word 2 (typed).

## Review of 2026-12-05

Groq raised 44 points. Accepted (8):
* 野郎 (vulgar) removed from 郎; 大福 → 幸福 for 福; 可愛い (ateji) → 愛 and 愛情 for 愛.
* Meanings: 殺人 "homicídio"; 完成 "conclusão (de uma obra)"; 米国 "Estados Unidos"; 絶 "desespero" → "absoluto";
  配 "preocupar-se" → "arranjar".
* Real bug found through its points on 心, 米, 音, 角, 風: when a written form has two readings (心 こころ/しん), the
  script kept the rarer one. Fixed: the best-ranked reading is kept.

Rejected (36): readings flagged as wrong are the KANJIDIC2 and JMdict readings (いちがつ, へた, ぐん, …); 感染 and 約束
"do not contain" their kanji (they do); 問題, 難民, 部屋, 引っ越し, 官僚, 舞台 are good everyday examples.
Known limit: KANJIDIC2 lists some rare kun readings (百 もも, 肉 しし). They are shown as data; the exercises use only the
readings of the example words.
