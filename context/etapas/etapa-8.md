# Stage 8: match the approved design

## Why

The learner's first look at the web app (2026-12-05): colors, trail and screens did not match the approved prototype
(`~/projects/michi-design`, published artifact). The trail listed every lesson flat, only modules 0 and 1 and the
complement existed, the default palette was Menta instead of Carvão, and five screens from the design were missing.

## Decisions (learner, 2026-12-05)

* Full trail structure now: every module and topic of the design, real lessons where they exist, the rest marked
  "Em preparação". Content is written later in batches, module by module.
* Build all five missing screens: Exercícios, Provas, Treino JLPT, Prática, Biblioteca.

## Rule from now on

Every screen is ported from the prototype page (`project/*.dc.html`: markup, classes, inline styles, logic) and checked
side by side with a screenshot (`SCREENS=<dir> pnpm --filter @michi/web e2e screens`) before it is called done.

## Result

### Batch 1 (trail, modules, Today, lesson)
* `apps/api/src/modules/study/trail-plan.ts`: the whole trail as designed (4 levels, 9 modules, sections, topic numbers,
  kana markers, exam glyphs 試/験, video links). `/v1/trail` merges it with real content: real units keep their status
  and prerequisites ("Libera depois de"), planned ones are `PLANNED`. `modules[].units` is kept for Today and tests.
* `/v1/lessons/:id` returns `place` (module, topic marker, videos, channels). `/v1/today` adds `where`, `weak_kana`
  (FSRS lapses) and a daily warm-up exercise from finished lessons.
* Web: palette default Carvão (new storage key `michi-pal-v2` so the old Menta default is dropped); full 11-item nav;
  Trilha by level; module pages `/trilha/:modulo` with the timeline; Hoje as in the design (warm-up sentence with the
  writing grid, today's plan, where you are, letters you confuse); Lição one step at a time with step buttons,
  progress bar and Voltar / Próximo passo; romaji toggle (`kanaToRomaji`); browser speech for "Ouvir".
* Tests: API 41, web unit 13, Playwright 8 (+ screenshot spec, skipped unless `SCREENS` is set).
