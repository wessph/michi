// Every content file written to /content, in import order. Add new units here.
import type { BaseContentProperties, ExamDefinition, LessonItem, TextItem } from '@michi/contract';
import { buildDaily } from './daily.ts';
import { buildKana } from './kana.ts';
import { buildLessons, buildAudio } from './lessons.ts';
import { HANDWRITTEN_KANJI, buildLexicon, kanjiId } from './lexicon.ts';
import { buildKanjiTrack } from './kanji-track.ts';
import { buildM1b } from './lessons-m1b.ts';
import { buildM1c } from './lessons-m1c.ts';
import { buildM2a } from './lessons-m2a.ts';
import { buildM2b } from './lessons-m2b.ts';
import { buildM3a } from './lessons-m3a.ts';
import { buildM3b } from './lessons-m3b.ts';
import { buildM4a } from './lessons-m4a.ts';
import { buildM4b } from './lessons-m4b.ts';
import { buildN5cA } from './lessons-n5c-a.ts';
import { buildN5cB } from './lessons-n5c-b.ts';
import { buildN5cC } from './lessons-n5c-c.ts';
import { buildM5a } from './lessons-m5a.ts';
import { buildM5b } from './lessons-m5b.ts';
import { buildM5c } from './lessons-m5c.ts';
import { buildM5d } from './lessons-m5d.ts';
import { buildN4Mock } from './mock-n4.ts';
import { buildM6a } from './lessons-m6a.ts';
import { buildM6b } from './lessons-m6b.ts';
import { buildM6c } from './lessons-m6c.ts';
import { buildN3Mock } from './mock-n3.ts';
import { buildM7a } from './lessons-m7a.ts';
import { buildM7b } from './lessons-m7b.ts';
import { buildM7c } from './lessons-m7c.ts';
import { buildN2Mock } from './mock-n2.ts';
import { levelOf, type AuthoredExercise, type Level } from './lib.ts';

/** Content above N5: the authoring helpers default to N5, so each batch is lifted to its level here. */
function atLevel<B extends { lessons: LessonItem[]; exercises: AuthoredExercise[]; exam: ExamDefinition; exams?: ExamDefinition[]; texts: TextItem[] }>(b: B, l: Level): B {
  const lv = levelOf(l);
  return {
    ...b, lessons: b.lessons.map((x) => ({ ...x, ...lv })), texts: b.texts.map((x) => ({ ...x, ...lv })), exam: { ...b.exam, ...lv },
    ...(b.exams ? { exams: b.exams.map((x) => ({ ...x, ...lv })) } : {}),
    exercises: b.exercises.map((e) => ({ ...e, def: { ...e.def, ...lv } })),
  };
}

export interface OutFile { path: string; items: (BaseContentProperties & Record<string, any>)[] }

export function collect() {
  const kana = buildKana();
  const katakanaExam = kana.exams.find((e) => e.canonical_key === 'exam-m0-katakana')!;
  const lex = buildLexicon();
  const mvp = buildLessons(katakanaExam.id);
  const m1b = buildM1b();
  const m1c = buildM1c();
  const m2a = buildM2a();
  const m2b = buildM2b();
  const m3 = [buildM3a(), buildM3b()];
  const m4 = [buildM4a(), buildM4b()];
  const n5c: { lessons: LessonItem[]; exercises: AuthoredExercise[]; exam: ExamDefinition; exams?: ExamDefinition[]; texts: TextItem[] }[] = [buildN5cA(), buildN5cB(), buildN5cC()];
  const m5 = [atLevel(buildM5a(), 'N4'), atLevel(buildM5b(), 'N4'), atLevel(buildM5c(), 'N4'), atLevel(buildM5d(), 'N4'), atLevel(buildN4Mock(), 'N4'), atLevel(buildM6a(), 'N3'), atLevel(buildM6b(), 'N3'), atLevel(buildM6c(), 'N3'), atLevel(buildN3Mock(), 'N3'), atLevel(buildM7a(), 'N2'), atLevel(buildM7b(), 'N2'), atLevel(buildM7c(), 'N2'), atLevel(buildN2Mock(), 'N2')];
  const track = buildKanjiTrack(kanjiId, HANDWRITTEN_KANJI, new Map(lex.vocabulary.map((v) => [`${v.written_form}|${v.reading_kana}`, v.id])));
  const audio = buildAudio();
  const exercises: AuthoredExercise[] = [...kana.exercises, ...mvp.exercises, ...m1b.exercises, ...m1c.exercises, ...m2a.exercises, ...m2b.exercises, ...m3.flatMap((b) => b.exercises), ...m4.flatMap((b) => b.exercises), ...n5c.flatMap((b) => b.exercises), ...m5.flatMap((b) => b.exercises), ...track.exercises];
  const files: OutFile[] = [
    { path: 'm0-kana/kana.json', items: kana.items },
    { path: 'm0-kana/exercises.json', items: kana.exercises.map((e) => e.def) },
    { path: 'm0-kana/lessons.json', items: kana.lessons },
    { path: 'm0-kana/exams.json', items: kana.exams },
    { path: 'lexicon/vocabulary.json', items: lex.vocabulary },
    { path: 'lexicon/kanji.json', items: lex.kanji },
    { path: 'lexicon/grammar.json', items: mvp.grammar },
    { path: 'mvp/texts.json', items: mvp.texts },
    { path: 'mvp/audio.json', items: audio.assets },
    { path: 'mvp/exercises.json', items: mvp.exercises.map((e) => e.def) },
    { path: 'mvp/lessons.json', items: mvp.lessons },
    { path: 'mvp/exams.json', items: [mvp.exam] },
    { path: 'm1/texts.json', items: [...m1b.texts, ...m1c.texts] },
    { path: 'm1/exercises.json', items: [...m1b.exercises, ...m1c.exercises].map((e) => e.def) },
    { path: 'm1/lessons.json', items: [...m1b.lessons, ...m1c.lessons] },
    { path: 'm1/exams.json', items: [m1b.exam, m1c.exam] },
    { path: 'm2/texts.json', items: [...m2a.texts, ...m2b.texts] },
    { path: 'm2/exercises.json', items: [...m2a.exercises, ...m2b.exercises].map((e) => e.def) },
    { path: 'm2/lessons.json', items: [...m2a.lessons, ...m2b.lessons] },
    { path: 'm2/exams.json', items: [m2a.exam, m2b.exam] },
    { path: 'm3/texts.json', items: m3.flatMap((b) => b.texts) },
    { path: 'm3/exercises.json', items: m3.flatMap((b) => b.exercises).map((e) => e.def) },
    { path: 'm3/lessons.json', items: m3.flatMap((b) => b.lessons) },
    { path: 'm3/exams.json', items: m3.map((b) => b.exam) },
    { path: 'm4/texts.json', items: m4.flatMap((b) => b.texts) },
    { path: 'm4/exercises.json', items: m4.flatMap((b) => b.exercises).map((e) => e.def) },
    { path: 'm4/lessons.json', items: m4.flatMap((b) => b.lessons) },
    { path: 'm4/exams.json', items: m4.map((b) => b.exam) },
    { path: 'n5c/texts.json', items: n5c.flatMap((b) => b.texts) },
    { path: 'n5c/exercises.json', items: n5c.flatMap((b) => b.exercises).map((e) => e.def) },
    { path: 'n5c/lessons.json', items: n5c.flatMap((b) => b.lessons) },
    { path: 'n5c/exams.json', items: n5c.flatMap((b) => b.exams ?? [b.exam]) },
    { path: 'm5/texts.json', items: m5.flatMap((b) => b.texts) },
    { path: 'm5/exercises.json', items: m5.flatMap((b) => b.exercises).map((e) => e.def) },
    { path: 'm5/lessons.json', items: m5.flatMap((b) => b.lessons) },
    { path: 'm5/exams.json', items: m5.map((b) => b.exam) },
    { path: 'kanji/kanji.json', items: track.kanji },
    { path: 'kanji/vocabulary.json', items: track.vocabulary },
    { path: 'kanji/exercises.json', items: track.exercises.map((e) => e.def) },
    { path: 'kanji/lessons.json', items: track.lessons },
    { path: 'daily/palavras-do-dia.json', items: buildDaily() },
  ];
  return { files, exercises, audioProblems: audio.problems };
}
