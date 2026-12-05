// Compact authoring helpers for modules 3, 4 and the N5 complement. They build on typed()/choice() from lessons.ts
// and add the routine accepted forms (all-kana reading, no commas, hiragana for katakana) so each exercise stays short.
import type { ExamDefinition, LessonItem, TargetSlot } from '@michi/contract';
import { choice, typed } from './lessons.ts';
import { SRC, V, base, uid, type AuthoredExercise, type Case, type Stage } from './lib.ts';

export const SOURCES = [SRC.michi, SRC.nihongoEasy];
const KATAKANA = /[ァ-ヺ]/;
const noCommas = (s: string) => s.replace(/、/g, '');

export interface SentOpts {
  /** Kanji the learner may still write in kana. */
  kanji?: string[];
  /** Other correct sentences (write the all-kana form too when it matters). */
  alts?: string[];
  /** Wrong sentences with a specific message (CONTEXT_MISMATCH); the first one becomes a test case. */
  wrong?: string[];
  slots?: TargetSlot[];
  targets: string[];
  hints?: string[];
  extra?: Case[];
  prompt_ja?: string;
}

/** A typed full-sentence exercise. Cases: the answer, its reading, each alternative and the first wrong sentence. */
export function sent(lesson: string, stage: Stage, n: number, prompt_pt: string, answer: string, reading: string, o: SentOpts): AuthoredExercise {
  const accepted = new Set<string>();
  for (const s of [answer, reading, ...(o.alts ?? [])]) { accepted.add(s); accepted.add(noCommas(s)); }
  accepted.delete(answer);
  const variants = [...accepted].map((t, i) => V.alias(`v-${i + 1}`, t, 'Também está certo.'));
  if (o.kanji?.length) variants.push(V.kanaForKanji(o.kanji));
  if (KATAKANA.test(answer)) variants.push(V.hiraganaForKatakana());
  const strip = (s: string) => s.replace(/。$/, '');
  const cases: Case[] = [{ input: answer, expect: 'EXACT_MATCH' }];
  if (reading !== answer) cases.push({ input: strip(reading), expect: 'VALID_VARIANT' });
  for (const a of o.alts ?? []) cases.push({ input: strip(a), expect: 'VALID_VARIANT' });
  if (o.wrong?.[0]) cases.push({ input: o.wrong[0], expect: 'CONTEXT_MISMATCH' });
  cases.push(...(o.extra ?? []));
  return typed(lesson, stage, n, {
    prompt_pt, ...(o.prompt_ja ? { prompt_ja: o.prompt_ja } : {}), answer, reading,
    ...(o.slots ? { slots: o.slots } : {}), variants, forbidden: o.wrong ?? [], targets: o.targets, hints: o.hints ?? [],
  }, cases);
}

/** A typed single-form answer (a conjugation). `kanji` is the same answer with kanji. */
export function form(lesson: string, stage: Stage, n: number, prompt_pt: string, answer: string, wrong: string[], targets: string[], hints: string[] = [], o: { kanji?: string; prompt_ja?: string; reading?: string } = {}): AuthoredExercise {
  const cases: Case[] = [{ input: answer, expect: 'EXACT_MATCH' }];
  if (o.kanji) cases.push({ input: o.kanji, expect: 'VALID_VARIANT' });
  if (wrong[0]) cases.push({ input: wrong[0], expect: 'CONTEXT_MISMATCH' });
  return typed(lesson, stage, n, {
    prompt_pt, ...(o.prompt_ja ? { prompt_ja: o.prompt_ja } : {}), answer, reading: o.reading ?? answer, forbidden: wrong, targets, hints,
    ...(o.kanji ? { variants: [V.alias('v-kanji', o.kanji, 'Com kanji também está certo.')] } : {}),
  }, cases);
}

export const pick = (lesson: string, stage: Stage, n: number, prompt_pt: string, options: [string, ...string[]], targets: string[], hints: string[] = []) =>
  choice(lesson, stage, n, { type: 'GRAMMAR_SELECTION', prompt_pt, options, targets, skill: 'GRAMMAR', hints });

export const read = (lesson: string, stage: Stage, n: number, textKey: string, prompt_pt: string, options: [string, ...string[]], hints: string[] = []) =>
  choice(lesson, stage, n, { type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt, options, targets: [uid(textKey)], skill: 'READING', text: textKey, hints });

export const tf = (exam: string, n: number, statement: string, correct: boolean, targets: string[]) =>
  pick(exam, 'prova', n, `Verdadeiro ou falso? ${statement}`, correct ? ['Verdadeiro', 'Falso'] : ['Falso', 'Verdadeiro'], targets);

export function lessonItem(module: string, key: string, sequence: number, title: string, objectives: string[], items: string[], exs: AuthoredExercise[], prereq: string[]): LessonItem {
  return {
    ...base(key, title, SOURCES, { prerequisite_ids: prereq }), content_type: 'LESSON', module_code: module as LessonItem['module_code'], sequence,
    learning_objectives_pt: objectives, estimated_minutes: 30, content_item_ids: items, exercise_ids: exs.map((e) => e.def.id),
  };
}

export type Part = [id: string, kind: ExamDefinition['sections'][number]['section_kind'], title: string, minutes: number, exs: AuthoredExercise[]];

export function examItem(key: string, title: string, module: string, prereq: string[], parts: Part[], disclaimer: string, kind: ExamDefinition['exam_kind'] = 'MODULE_TEST', threshold = 0.7): ExamDefinition {
  return {
    ...base(key, title, SOURCES, { prerequisite_ids: prereq }), content_type: 'EXAM', exam_kind: kind, module_code: module as ExamDefinition['module_code'],
    internal_pass_threshold: threshold,
    sections: parts.map(([section_id, section_kind, title_pt, time_limit_minutes, exs]) => ({
      section_id, section_kind, title_pt, time_limit_minutes, exercise_ids: exs.map((e) => e.def.id), reported_separately: false,
    })),
    official_score_disclaimer_pt: disclaimer,
  };
}

const HAN = /[一-鿿々]/g;
/** Kanji characters of a sentence (from module 5 on, every kanji of the answer may be typed in kana until mastered). */
export const kanjiIn = (s: string) => [...new Set(s.match(HAN) ?? [])].filter((c) => c !== '々');

/** sent() for module 5 on: kana is accepted for every kanji of the answer and of its alternatives. */
export const sentN = (lesson: string, stage: Stage, n: number, prompt_pt: string, answer: string, reading: string, o: Omit<SentOpts, 'kanji'>) =>
  sent(lesson, stage, n, prompt_pt, answer, reading, { ...o, kanji: kanjiIn([answer, ...(o.alts ?? [])].join('')) });
