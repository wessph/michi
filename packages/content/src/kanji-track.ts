// Kanji track (1063): the 1000 most used kanji (KANJIDIC2 newspaper frequency) plus the old JLPT 3/4 kanji and the kanji used
// in the lessons, in groups of 50 (N5 and N4 first, then frequency). Data: data/kanji-track.json, built outside the repo
// by ~/projects/michi-sources/scripts (KANJIDIC2 and JMdict: EDRDG, CC BY-SA 4.0; sentences: Tatoeba, CC BY 2.0 FR).
// Meanings and the choice of example words were written by Gemini acting as a teacher, reviewed by Groq and adjudicated
// by Claude; every reading and word comes from JMdict, never from a model. Each group is a LESSON of module KANJI with
// up to four questions per kanji: read word 1 (typed, other common JMdict readings of the same entry accepted), meaning of
// the kanji (choice), how word 1 is written (choice), read word 2 (typed). Exercise ids depend only on kanji + kind.
import { readFileSync, existsSync } from 'node:fs';
import type { ExampleSentence, KanjiItem, LessonItem, VocabularyItem } from '@michi/contract';
import { createHash } from 'node:crypto';
import { typed } from './lessons.ts';
import { SRC, V, base, exercise, levelOf, mc, uid, type AuthoredExercise, type Level } from './lib.ts';

interface Sentence { tatoeba_jpn: number; tatoeba_por: number; ja: string; reading: string; pt: string; jpn_author: string; por_author: string }
interface Word { written: string; reading: string; alt_readings?: string[]; meaning_pt: string; reading_type: 'ON' | 'KUN' | 'SPECIAL'; pos: VocabularyItem['part_of_speech']; verb_class: VocabularyItem['verb_class'] | null; fakes: string[]; sentence?: Sentence }
interface Entry { c: string; index: number; group: number; level: Level; jlpt_old: number | null; freq: number | null; strokes: number; on: string[]; kun: string[]; meanings_pt: string[]; words: Word[] }

const FILE = new URL('../data/kanji-track.json', import.meta.url);
export const TRACK: Entry[] = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : [];
export const TRACK_CHARS = new Set(TRACK.map((e) => e.c));
const SOURCES = [SRC.edrdg, SRC.michi];
const GROUP_LABEL = (n: number, entries: Entry[]) => {
  const lv = [...new Set(entries.map((e) => e.level))];
  return `Grupo ${n} (${lv.length === 1 && (lv[0] === 'N5' || lv[0] === 'N4') ? lv[0] : lv.includes('N5') || lv.includes('N4') ? lv.join(' e ') : 'por frequência'})`;
};
const wordKey = (w: Word) => 'vocab-kj-' + createHash('sha1').update(`${w.written}|${w.reading}`).digest('hex').slice(0, 12);
const alignment = (e: Entry) => (e.level === 'N5' || e.level === 'N4' ? levelOf(e.level) : { level_scope: [e.level] as KanjiItem['level_scope'], jlpt_alignment: 'UNCONFIRMED' as const });

/**
 * @param existingKanji characters that already have a hand-written KANJI item (kept as is, with their own id)
 * @param existingWords written|reading → vocabulary id of words that already exist in the lexicon (reused)
 */
export function buildKanjiTrack(kanjiId: (c: string) => string, existingKanji: Set<string>, existingWords: Map<string, string>) {
  const vocabulary: VocabularyItem[] = [];
  const kanji: KanjiItem[] = [];
  const lessons: LessonItem[] = [];
  const exercises: AuthoredExercise[] = [];
  const vocabIdOf = new Map<string, string>();
  for (const e of TRACK) {
    for (const w of e.words) {
      const k = `${w.written}|${w.reading}`;
      if (vocabIdOf.has(k)) continue;
      const reuse = existingWords.get(k);
      if (reuse) { vocabIdOf.set(k, reuse); continue; }
      const key = wordKey(w);
      vocabIdOf.set(k, uid(key));
      const s = w.sentence;
      const examples: ExampleSentence[] = s ? [{
        id: uid(`example:tatoeba-${s.tatoeba_jpn}`), ja: s.ja, reading_kana: s.reading, pt: s.pt,
        notes_pt: `Frase do Tatoeba nº ${s.tatoeba_jpn} (${s.jpn_author}); tradução nº ${s.tatoeba_por} (${s.por_author}). CC BY 2.0 FR.`,
        source_ids: [SRC.tatoeba],
      }] : [];
      vocabulary.push({
        ...base(key, `${w.written} (${w.meaning_pt})`, s ? [SRC.edrdg, SRC.tatoeba, SRC.michi] : SOURCES, alignment(e)),
        content_type: 'VOCABULARY', written_form: w.written, reading_kana: w.reading, meanings_pt: [w.meaning_pt], part_of_speech: w.pos,
        ...(w.verb_class ? { verb_class: w.verb_class } : {}),
        kanji_ids: [...new Set([...w.written].filter((ch) => TRACK_CHARS.has(ch) || existingKanji.has(ch)))].map(kanjiId),
        examples,
      });
    }
    if (!existingKanji.has(e.c)) {
      kanji.push({
        ...base(kanjiKeyOf(e.c), `${e.c} (${e.meanings_pt[0]})`, SOURCES, alignment(e)),
        content_type: 'KANJI', character: e.c, meanings_pt: e.meanings_pt, on_readings: e.on, kun_readings: e.kun, stroke_count: e.strokes,
        word_examples: e.words.map((w) => ({ vocabulary_id: vocabIdOf.get(`${w.written}|${w.reading}`)!, written_form: w.written, reading_kana: w.reading, meaning_pt: w.meaning_pt, reading_type: w.reading_type })),
      });
    }
  }

  const groups = new Map<number, Entry[]>();
  for (const e of TRACK) groups.set(e.group, [...(groups.get(e.group) ?? []), e]);
  for (const [n, entries] of [...groups].sort((a, b) => a[0] - b[0])) {
    const L = `kanji-grupo-${String(n).padStart(2, '0')}`;
    const exs: AuthoredExercise[] = [];
    let i = 0;
    const meaningOf = (x: Entry) => x.meanings_pt.slice(0, 2).join(', ');
    for (const e of entries) {
      const kid = kanjiId(e.c);
      // Ids depend only on the kanji and the kind of question (never on its position), so review history stays attached
      // to the same question when the data changes. The -livre-NN suffix keeps the stage readable by stageOf().
      const KIND = { read1: 1, meaning: 2, spelling: 3, read2: 4 } as const;
      const stable = (x: AuthoredExercise, kind: keyof typeof KIND) => {
        const key = `ex-kanji-u${e.c.codePointAt(0)!.toString(16)}-livre-0${KIND[kind]}`;
        Object.assign(x.def, { id: uid(key), canonical_key: key });
        return x;
      };
      const readingVariants = (w: Word) => (w.alt_readings ?? []).map((r, j) => V.alias(`v-alt-reading-${j + 1}`, r, 'Esta leitura também é usada para esta palavra.'));
      const [w1, w2] = e.words;
      const vid = (w: Word) => vocabIdOf.get(`${w.written}|${w.reading}`)!;
      // 1. read a word (typed)
      exs.push(stable(typed(L, 'livre', ++i, { type: 'KANJI_READING', prompt_pt: `Como se lê? (${w1!.meaning_pt})`, prompt_ja: w1!.written, answer: w1!.reading, reading: w1!.reading, targets: [kid, vid(w1!)], variants: readingVariants(w1!), hints: [`Leituras de ${e.c}: ${[...e.on, ...e.kun].join('、')}`] },
        [{ input: w1!.reading, expect: 'EXACT_MATCH' }, ...(w1!.alt_readings ?? []).map((r) => ({ input: r, expect: 'VALID_VARIANT' as const }))]), 'read1'));
      // 2. meaning of the kanji (choice among the group)
      const others = entries.filter((x) => x.c !== e.c && meaningOf(x) !== meaningOf(e));
      const pickOthers = [0, 1, 2].map((k) => others[(e.index * 7 + k * 13) % others.length]).filter((x, j, a) => x && a.findIndex((y) => y && meaningOf(y) === meaningOf(x)) === j) as Entry[];
      if (pickOthers.length >= 2) {
        const def = exercise(L, 'livre', ++i, {
          exercise_type: 'VOCABULARY_CONTEXT', prompt_direction: 'KANJI_TO_MEANING', prompt_pt: 'O que significa este kanji?', prompt_ja: e.c,
          target_skill: 'KANJI_RECOGNITION', target_content_ids: [kid], input_modes: ['MULTIPLE_CHOICE'], canonical_answer: meaningOf(e),
          options: mc([meaningOf(e), ...pickOthers.map(meaningOf)] as [string, ...string[]]), hints_pt: [`Palavra com ele: ${w1!.written} (${w1!.meaning_pt}).`],
        }, [], SOURCES);
        exs.push(stable(def, 'meaning'));
      }
      // 3. how a word is written (choice; wrong options swap the kanji for one with the same on reading)
      const ww = w1!;
      const wrongs = [...ww.fakes];
      for (const x of entries) if (wrongs.length < 3 && x.c !== e.c && x.words[0] && x.words[0].written.length === ww.written.length && !wrongs.includes(x.words[0].written)) wrongs.push(x.words[0].written);
      if (wrongs.length >= 2) {
        exs.push(stable(exercise(L, 'livre', ++i, {
          exercise_type: 'VOCABULARY_CONTEXT', prompt_direction: 'MEANING_TO_JP', prompt_pt: `Qual é a escrita de 「${ww.reading}」 (${ww.meaning_pt})?`,
          target_skill: 'KANJI_RECOGNITION', target_content_ids: [kid, vid(ww)], input_modes: ['MULTIPLE_CHOICE'], canonical_answer: ww.written,
          options: mc([ww.written, ...wrongs.slice(0, 3)] as [string, ...string[]]), hints_pt: [`Significados de ${e.c}: ${e.meanings_pt.join(', ')}.`],
        }, [], SOURCES), 'spelling'));
      }
      // 4. read the second word (typed)
      if (w2) {
        exs.push(stable(typed(L, 'livre', ++i, { type: 'KANJI_READING', prompt_pt: `Como se lê? (${w2.meaning_pt})`, prompt_ja: w2.written, answer: w2.reading, reading: w2.reading, targets: [kid, vid(w2)], variants: readingVariants(w2), hints: [`Leituras de ${e.c}: ${[...e.on, ...e.kun].join('、')}`] },
          [{ input: w2.reading, expect: 'EXACT_MATCH' }, ...(w2.alt_readings ?? []).map((r) => ({ input: r, expect: 'VALID_VARIANT' as const }))]), 'read2'));
      }
    }
    const lv = alignment(entries[0]!);
    for (const x of exs) Object.assign(x.def, { source_ids: SOURCES, ...lv });
    exercises.push(...exs);
    lessons.push({
      ...base(L, GROUP_LABEL(n, entries), SOURCES, lv), content_type: 'LESSON', module_code: 'KANJI', sequence: n,
      learning_objectives_pt: [`Reconhecer e ler os kanji ${entries.map((e) => e.c).join('')}.`, 'Ler palavras do dia a dia com eles.'],
      estimated_minutes: 30,
      content_item_ids: [...entries.map((e) => kanjiId(e.c)), ...new Set(entries.flatMap((e) => e.words.map((w) => vocabIdOf.get(`${w.written}|${w.reading}`)!)))],
      exercise_ids: exs.map((x) => x.def.id),
    });
  }
  return { vocabulary, kanji, lessons, exercises };
}

/** Same key rule as lexicon.ts (kept here to avoid a cycle). */
const kanjiKeyOf = (c: string) => 'kanji-u' + c.codePointAt(0)!.toString(16);
