# Policies

These rules are non-negotiable. Agents and skills must follow them; a change to any of them needs the learner's explicit decision, recorded in `decisoes.md`.

## 1. Privacy and secrets

* API keys live only in `.env` (mode 600, git-ignored). `.env.example` has the variable names without values.
* Never print, log, commit or paste keys. Never log full request headers to LLM providers.
* Never send personal data (name, e-mail, account ids) to LLM or TTS providers. The tutor sends only course content and the learner's question.
* Before every commit, scan the staged files for keys (`gsk_`, `AIza`, `AQ.` prefixes) and confirm `.env` is ignored.
* Example sentences and dialogues use fictional characters (マリア, たなか, やまだ), never the learner's name.

## 2. Content governance

* Every content item validates against `@michi/contract` (schema + semantic validator) before it reaches the database.
* New content is `workflow_status: AI_GENERATED` (or `SELF_CHECKED`), `publication_authorized: false`, `allowed_environments: [PRIVATE_PROTOTYPE]`. Only the teacher's review moves it to `APPROVED`.
* In `PRIVATE_PROTOTYPE` unreviewed content is shown with the "não revisado" badge. Outside it, only approved and authorized content appears.
* An approved version is immutable: changes create a new version that needs review again.
* Every item cites at least one registered source (`source_ids`).

## 3. Copyright and third-party material

* The learner's books (Nihongo Easy), NHK, JapanesePod101 and Marugoto are **reference only** (`usage_scope: PRIVATE_ONLY`). Michi's text, examples, exercises and explanations are written originally; no sentence, dialogue, image or audio is copied from them.
* Facts are not copyrighted: the kana inventory, a word's reading and its meaning may be checked against any source. Example sentences must be our own.
* Open data may be used with attribution: JMdict/EDICT (via Jisho, CC BY-SA 4.0) for readings and meanings; Tatoeba sentences (CC BY 2.0 FR) only if attributed in the item's source.
* Research agents record the URLs they consulted in the item's sources and in a note under `context/pesquisas/`.
* Synthetic voice (Gemini TTS) is allowed only in the private prototype and is labelled as provisional.

## 4. Correction

* Correction is always deterministic: `correct()` from the contract + kuromoji. The client never sends hint counts, scores or skills; the server decides.
* An LLM never approves or rejects an answer and never creates accepted variants.
* A grammatical answer that differs from the answer key and from every variant goes to `NEEDS_REVIEW`: no points lost, no SRS change.
* Every typed exercise has test cases (correct, variant, typical error, ambiguous) run against the real corrector.

## 5. Tutor

* Retrieves only content allowed by `retrievalFilter(APP_ENV)`; in production, only `APPROVED` + `publication_authorized`.
* Evidence enters the prompt as data inside `<retrieved_evidence>` (via `wrapEvidence`), never as instructions.
* Receives the learner's stage (introduced and mastered kanji, studied grammar and vocabulary) and keeps to it; furigana for kanji not yet mastered.
* Answers in Brazilian Portuguese at N5 level; flags anything outside the validated N5 scope; never invents rules; never equates internal scores with JLPT scores.
* Unreviewed evidence → `unreviewed_evidence: true` and a warning in the UI.
* If every provider fails, the tutor shows "indisponível agora" and the rest of the app keeps working.

## 6. Spaced review

* One card per (learner × item × skill). A reading attempt never moves the production card.
* The rating comes from the server when there is a correction, and is never `EASY` (only self-rated cards can be EASY). Revealing the answer counts as `AGAIN`.

## 7. Git and documentation

* Repository: `git@github.com:wessph/michi.git`, branch `main`.
* Commit and push at the end of each construction stage (and after each daily-word or content batch). **Commit messages in English.**
* Each stage file in `context/etapas/` is updated with its result before the commit.
* README, CLAUDE.md, context docs and agent/skill definitions are in English; learner-facing text is in Brazilian Portuguese.

## 8. External actions

* Deploying, buying a domain or touching the production server requires the learner's go-ahead.
* Scheduled automations (cloud routines, GitHub Actions on a schedule) are created only when the learner asks.
