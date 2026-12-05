# Design system

Source of truth: the approved design prototype (generator in `~/projects/michi-design`, artifact "Michi"). Tokens are copied in [`design-system/tokens.css`](design-system/tokens.css).

## Identity

* Name: **Michi** (道). Logo: the word in Klee One next to a square seal (2px border in `--pri`, 4px radius) with 道.
* Tone: calm study desk, not a game. One accent per palette; no gradients as decoration.

## Palettes

Three palettes, switchable in Settings. All share the same token names.

| Token | Menta (default, dark) | Carvão (dark) | Sakura (light) | Role |
|---|---|---|---|---|
| `--bg` | #17302b | #20252b | #fdf5f8 | page background |
| `--card` | #1f3d37 | #2a313a | #ffffff | cards |
| `--side` | #11241f | #1a1e23 | #f8e8ef | side navigation |
| `--ink` | #eaf5f1 | #f3eeea | #3b1b31 | text |
| `--mut` | #a9c9c0 | #bbc0c7 | #745468 | secondary text |
| `--line` | #38645a | #46505c | #ebcbd9 | borders |
| `--pri` / `--onpri` | #6fd3bd / #06251f | #ff9a45 / #2b1200 | #9c2d62 / #ffffff | primary action |
| `--soft` | #2c544c | #45372f | #f7dde8 | hover, selected |
| `--acc` | #ffb98a | #ff9a45 | #9c2d62 | focus ring |
| `--ok` / `--oks` | #a9edbd / #24533c | #8fdcab / #213d2e | #1b6841 / #def1e5 | correct |
| `--bad` / `--bads` | #ffb9b0 / #573230 | #ff9fa8 / #4b2730 | #a52424 / #fbe3e0 | wrong |
| `--m1`…`--m4` | module colours | | | trail modules |

## Type

* UI: **Figtree** (fallback `system-ui, sans-serif`), line-height 1.55.
* Japanese text (`.jp`, `.kj`): **Klee One** — a hand-written textbook look that keeps kana shapes readable for a beginner.
* Logo: Klee One 26px, weight 600.

## Layout

* Desktop: left side navigation (248px; collapsible to a 76px rail), main column max 1080px, padding `clamp(18px, 4vw, 56px)`.
* Phone (≤ 800px): navigation moves to a top bar; no horizontal scroll anywhere.
* Cards: `--card`, radius 14px, padding 24px. Buttons: min-height 44px, radius 8px, 1.5px border.

## Components

* `.btn`, `.btn.pri`, `.btn.sel`, `.btn.good`, `.btn.wrong` — action, selected option, correct and wrong states.
* `.tag` — small labels such as "não revisado".
* Correction card: result, reason, reference form, accepted variants, buttons "minha resposta também está certa" and "erro de digitação".
* Japanese input field (`CampoJapones`): uses the system IME; ignores Enter while composing; optional romaji→kana converter.

## Accessibility

* Every interactive element ≥ 44×44px.
* Visible focus: `outline: 3px solid var(--acc); outline-offset: 2px`.
* Colour is never the only signal (icons and text for correct/wrong).
* Respect `prefers-reduced-motion`; motion only in response to the learner's action.
* `lang="ja"` on Japanese text so screen readers and fonts behave.


## Fidelity rule (2026-12-05)

The first build drifted from the approved prototype (wrong default palette, flat trail, missing screens) and the learner rejected it. Every screen is now ported from the prototype page in `~/projects/michi-design/project/*.dc.html` and checked side by side with `SCREENS=<dir> pnpm --filter @michi/web e2e screens` (desktop and phone, Carvão/Menta/Sakura). Default palette: Carvão (`sumi`).

## Logo and sidebar (2026-12-05, approved by the learner)
* Logo: the learner's logo file (torii with 道 and a path, orange #F37232) replaces the 道 seal; wordmark "michi" in
  lowercase Figtree 700. Files: `apps/web/public/logo-mark.png` (UI), `icon-192.png`/`icon-512.png` (symbol at 72% on
  Carvão #20252b, inside the maskable safe zone), `favicon.png`. Design step: `michi-design/v9.py`.
* Desktop sidebar keeps the screen height (`position:sticky; height:100dvh`, own scroll) and does not grow with the page;
  covered by `e2e/layout.spec.ts`.
* The Kanji screen (`Kanji.dc.html`) was approved by the learner on 2026-12-05.
