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
| 2 | M1 topics 6–10 and the M1 final exam (modelled on Prova de Revisão 1) | Next |
| 3–4 | M2 topics 11–20, Prova 2.1, M2 final (Prova de Revisão 2) | Planned |
| 5–6 | M3 topics 21–30, Provas 3.1/3.2 (Provas de Revisão 3.1/3.2) | Planned |
| 7–8 | M4 topics 31–40 and final (no review exam in the books: original) | Planned |
| 9+ | Completar o N5: remaining lessons, Provas A/B/C, Simulado | Planned |

## Batch 1 notes
* Corrector limits found: an omitted particle without a following anchor goes to NEEDS_REVIEW; kuromoji reads 日本 as
  にっぽん, so mixed kanji/kana answers with 日本 need an explicit alias.
