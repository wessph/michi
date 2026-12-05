# Product

## What Michi is

Michi (道, "path") is a **personal web application** for studying Japanese, shaped as a trail: every step has explanation, examples and exercises, with exams in the style of the learner's course books, spaced review and an AI tutor.
It is built for one learner (Brazilian, Portuguese speaker, starting from a little hiragana) and is not a commercial product. It is also meant to be a clean, well-documented portfolio project.

* Desktop and phone have equal weight: responsive web app, installable as a PWA.
* English as a second course language may come later; the data model is language-independent.

## Learning principles

* **Typed full sentences are the main exercise.** Lessons ask the learner to type whole sentences in Japanese with the system keyboard (IME). Choice, gap-fill and ordering formats exist mainly in JLPT practice and exams.
* **Deterministic correction.** Answers are corrected by the contract's corrector (normalization + kuromoji morphology + answer policies), never by an LLM.
* **Fair feedback.** Accepted variants are explicit (omitted topic, kana before a kanji is mastered, hiragana instead of katakana in sentences). A grammatical answer outside the answer key goes to human review instead of being marked wrong.
* **Spaced review per skill.** FSRS-6, one card per (item × skill): kana, kanji recognition, reading, meaning, grammar, production, listening.
* **Romaji hidden by default.**
* **The learner's own error patterns drive practice** (see `fontes-lidas.md` §2.1): katakana words written in hiragana, small kana, っ, を with time words, missing です, word order.

## Lesson shape (9 steps)

Review → Situation → Explanation → Examples → Vocabulary and kanji → Guided practice → Practice without support → Production → Assessment and summary.

## Curriculum (trail)

| Module | Content | Level |
|---|---|---|
| M0 Kana | Complete hiragana and katakana: basics, dakuten/handakuten, combined sounds, っ, long vowels, extended katakana; one exam each | Basic support |
| M1–M4 | Nihongo Easy topics 1–40 (the learner's course books), in order | N5 |
| N5 complement | 16 lessons covering what the books miss, then Exams A/B/C and the N5 mock exam | N5 |
| M5 "Rumo ao N4" | Opens after the N5 mock; built later from extra material (Marugoto Elementary 2 / Pre-intermediate) | N4 |
| M6+ | N3 → N2 → fluent conversation | later |

In parallel: kanji trail (N5 first), frequency vocabulary, **daily word**, travel module.

The 70% pass mark on exams is an internal course rule, never presented as a JLPT score.

## MVP scope

The MVP proves that content, corrector, spaced review, tutor and dashboard work together on a small, traceable slice:

* M0 complete kana (11 lessons, 2 exams).
* M1 topic 1 (は/です, nouns and い-adjectives) and topic 2 (questions with か, なに/だれ).
* N5 complement lesson あります/います.
* A mini exam with vocabulary/kanji, grammar/reading and listening sections.
* Screens: Login, Today, Trail, Kana, Lesson, Exercise + correction, Review, Progress, Mini exam, Tutor.

Out of the MVP (already designed): stroke tracing, placement test, full JLPT practice, library, shadowing, offline mode, multiple accounts, teacher dashboard.

## People

* **Learner** — the only user. Approves design and content decisions.
* **Teacher** — reviews content; approval is recorded in the content files (`workflow_status: APPROVED`, `reviewed_by`).
