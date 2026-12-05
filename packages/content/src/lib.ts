// Helpers for authoring content. Every id is a UUID v5 derived from the canonical_key, so rebuilding
// the content never creates "new" items (the importer compares by id + hash).
import { createHash } from 'node:crypto';
import type {
  AcceptedVariant, AnswerPolicy, AudioAsset, ExamDefinition, ExampleSentence, ExerciseDefinition, GrammarPoint, KanaItem,
  KanjiItem, LessonItem, SourceItem, TargetSlot, TextItem, VocabularyItem,
} from '@michi/contract';

const NAMESPACE = 'michi-content-v1';
export const CREATED_AT = '2026-12-04T12:00:00.000Z';
export const CONTRACT = '1.3.0' as const;

/** Deterministic UUID v5-style id (SHA-1 of namespace + key). */
export function uid(key: string): string {
  const h = createHash('sha1').update(NAMESPACE + ':' + key).digest();
  h[6] = (h[6]! & 0x0f) | 0x50;
  h[8] = (h[8]! & 0x3f) | 0x80;
  const x = h.subarray(0, 16).toString('hex');
  return `${x.slice(0, 8)}-${x.slice(8, 12)}-${x.slice(12, 16)}-${x.slice(16, 20)}-${x.slice(20, 32)}`;
}

// ---------- Sources ----------

export const SRC = {
  michi: uid('source:michi-original'),
  nihongoEasy: uid('source:nihongo-easy'),
  edrdg: uid('source:edrdg-kanjidic2-jmdict'),
  nhkKana: uid('source:nhk-kana'),
  tts: uid('source:gemini-tts'),
  jisho: uid('source:jisho-jmdict'),
  jpod101: uid('source:japanesepod101'),
  marugoto: uid('source:marugoto'),
  tatoeba: uid('source:tatoeba'),
};

const src = (id: string, name: string, source_type: SourceItem['source_type'], owner: string, ref: string, license: string, scope: SourceItem['usage_scope']): SourceItem => ({
  id, name, source_type, creator_or_owner: owner, url_or_reference: ref, license_name: license, usage_scope: scope,
  allowed_environments: ['PRIVATE_PROTOTYPE'], checked_at: CREATED_AT,
});

export const SOURCES: SourceItem[] = [
  src(SRC.michi, 'Conteúdo escrito para o Michi (gerado com IA, revisão pendente)', 'ORIGINAL_AI', 'Michi', 'packages/content', 'Uso privado', 'PRIVATE_ONLY'),
  src(SRC.nihongoEasy, 'Apostilas Nihongo Easy 1 a 4 (sequência dos tópicos)', 'BOOK', 'Nihongo Easy', 'Material do aluno (Desktop/JAPONES)', 'Material do curso, uso pessoal', 'PRIVATE_ONLY'),
  src(SRC.nhkKana, 'NHK WORLD-JAPAN: tabelas de hiragana e katakana (referência de ordem)', 'WEBSITE', 'NHK WORLD-JAPAN', 'https://www.nhk.or.jp/lesson/', 'Uso pessoal; nada copiado', 'PRIVATE_ONLY'),
  src(SRC.tts, 'Voz sintética Gemini TTS (voz provisória)', 'AUDIO', 'Google Gemini API', 'gemini-2.5-flash-preview-tts', 'Termos da Gemini API', 'PRIVATE_ONLY'),
  src(SRC.jisho, 'Jisho (dados JMdict/EDICT e KANJIDIC do EDRDG)', 'WEBSITE', 'EDRDG / Jisho.org', 'https://jisho.org', 'CC BY-SA 4.0', 'ATTRIBUTION_REQUIRED'),
  src(SRC.jpod101, 'JapanesePod101 (palavra do dia e listas; só referência)', 'WEBSITE', 'Innovative Language Learning', 'https://www.japanesepod101.com', 'Comercial; nada copiado', 'PRIVATE_ONLY'),
  src(SRC.marugoto, 'Marugoto / Japan Foundation (temas e vocabulário; só referência)', 'WEBSITE', 'The Japan Foundation', 'https://www.marugoto.org', 'Uso pessoal; nada copiado', 'PRIVATE_ONLY'),
  src(SRC.tatoeba, 'Tatoeba (frases com atribuição)', 'WEBSITE', 'Tatoeba', 'https://tatoeba.org', 'CC BY 2.0 FR', 'ATTRIBUTION_REQUIRED'),
  src(SRC.edrdg, 'KANJIDIC2 e JMdict (arquivos do EDRDG): kanji, leituras, frequência e palavras', 'WEBSITE', 'Electronic Dictionary Research and Development Group', 'https://www.edrdg.org/edrdg/licence.html', 'CC BY-SA 4.0', 'ATTRIBUTION_REQUIRED'),
];

// ---------- Base ----------

type Base = Omit<KanaItem, 'content_type' | 'character' | 'script' | 'kind' | 'sound_reference_pt' | 'minimal_pairs'>;

export function base(key: string, title: string, sources: string[] = [SRC.michi], extra: Partial<Base> = {}) {
  return {
    id: uid(key), canonical_key: key, title, level_scope: ['N5'] as KanaItem['level_scope'], jlpt_alignment: 'N5_REFERENCE' as const,
    workflow_status: 'AI_GENERATED' as const, linguistic_review_status: 'NOT_REVIEWED' as const, pedagogical_review_status: 'NOT_REVIEWED' as const,
    publication_authorized: false, allowed_environments: ['PRIVATE_PROTOTYPE'] as KanaItem['allowed_environments'], content_version: 1,
    contract_version: CONTRACT, source_ids: sources, prerequisite_ids: [] as string[], created_at: CREATED_AT, updated_at: CREATED_AT,
    created_by: 'claude', ...extra,
  };
}

export type Level = 'N5' | 'N4' | 'N3' | 'N2';
/** level_scope and jlpt_alignment for content above N5 (base() defaults to N5). */
export const levelOf = (l: Level) => ({ level_scope: [l] as KanaItem['level_scope'], jlpt_alignment: `${l}_REFERENCE` as const });

export const ex = (key: string, ja: string, reading_kana: string, pt: string, notes_pt?: string): ExampleSentence => ({
  id: uid('example:' + key), ja, reading_kana, pt, ...(notes_pt ? { notes_pt } : {}), source_ids: [SRC.michi],
});

// ---------- Answer policies ----------

export const RUBRIC_PRODUCTION = { rubric_type: 'PRODUCTION_RUBRIC' as const, meaning_weight: 0.4, target_grammar_weight: 0.4, general_grammar_weight: 0.1, orthography_weight: 0.1 };
export const RUBRIC_RECOGNITION = { rubric_type: 'RECOGNITION_RUBRIC' as const, meaning_weight: 0.5, target_grammar_weight: 0, general_grammar_weight: 0, orthography_weight: 0.5 };

export function policy(p: Partial<AnswerPolicy> = {}): AnswerPolicy {
  return {
    answer_policy_version: '1.0.0', target_feature_ids: [], required_feature_ids: [], optional_feature_ids: [], target_slots: [],
    accepted_variants: [], forbidden_variants: [], orthography_mode: 'TEACHING_FLEXIBLE', punctuation_mode: 'OPTIONAL',
    allowed_terminal_punctuation: ['。', '？'], spacing_mode: 'IGNORE', allowed_scripts: ['HIRAGANA', 'KATAKANA', 'KANJI', 'DIGITS'],
    register: 'STANDARD_POLITE', allow_llm_semantic_fallback: false, rubric: RUBRIC_PRODUCTION, ...p,
  };
}

/**
 * Particle slot after an anchor. Anchors with kanji always get a kana form.
 * The following anchor is only kept when `checkFollowing` is true (to disambiguate a repeated anchor): when it is set,
 * a typo or a wrong word after the particle makes the slot UNMATCHED and the answer goes to NEEDS_REVIEW instead of
 * reaching the orthography check or the verb slot.
 */
export function particleSlot(id: string, role: TargetSlot['role'], expected: string[], before: [string, string?], after?: [string, string?], forbidden?: string[], checkFollowing = false): TargetSlot {
  if (!checkFollowing) after = undefined;
  return {
    slot_id: id, role, expected, required: true, validation_mode: 'MORPHOLOGICAL', ambiguity_policy: 'NEEDS_REVIEW',
    preceding_anchor: before[0], ...(before[1] ? { preceding_anchor_kana: before[1] } : {}),
    ...(after ? { following_anchor: after[0], ...(after[1] ? { following_anchor_kana: after[1] } : {}) } : {}),
    ...(forbidden ? { forbidden } : {}),
  };
}

/** Isolated cloze slot (the learner types only the particle). */
export function clozeSlot(id: string, role: TargetSlot['role'], expected: string[], forbidden?: string[]): TargetSlot {
  return { slot_id: id, role, expected, required: true, validation_mode: 'MORPHOLOGICAL', ambiguity_policy: 'NEEDS_REVIEW', ...(forbidden ? { forbidden } : {}) };
}

export const V = {
  omitTopic: (text: string): AcceptedVariant => ({
    variant_id: 'v-omit-topic', text, condition_pt: 'Quando já se sabe de quem se fala, o tópico (わたしは…) pode ser omitido.',
    acceptance_condition: { rule_type: 'OPTIONAL_TOPIC_OMISSION' }, target_score_effect: 'FULL', authored_by: 'claude',
  }),
  kanaForKanji: (kanji: string[]): AcceptedVariant => ({
    variant_id: 'v-kana', condition_pt: 'Em kana também está certo enquanto você ainda aprende estes kanji.',
    acceptance_condition: { rule_type: 'KANA_BEFORE_KANJI_TAUGHT', requires_kanji_not_yet_taught: kanji }, target_score_effect: 'FULL', authored_by: 'claude',
  }),
  hiraganaForKatakana: (): AcceptedVariant => ({
    variant_id: 'v-katakana', condition_pt: 'Nas frases, hiragana no lugar do katakana é aceito, mas palavras estrangeiras se escrevem em katakana.',
    acceptance_condition: { rule_type: 'KATAKANA_AS_HIRAGANA', allowed_for_skills: ['PRODUCTION', 'GRAMMAR', 'MEANING', 'READING'] }, target_score_effect: 'FULL', authored_by: 'claude',
  }),
  alias: (id: string, text: string, condition_pt: string): AcceptedVariant => ({
    variant_id: id, text, condition_pt, acceptance_condition: { rule_type: 'EXPLICIT_ALIAS' }, target_score_effect: 'FULL', authored_by: 'claude',
  }),
};

// ---------- Exercises ----------

/** Lesson stage, encoded in the canonical_key (the contract has no stage field): see docs/conteudo-mvp.md. */
export type Stage = 'guiado' | 'livre' | 'producao' | 'avaliacao' | 'prova';

export interface Case {
  input: string;
  expect: string;
  note?: string;
}

export interface AuthoredExercise {
  def: ExerciseDefinition;
  /** Test cases run through the real corrector (typed exercises only). */
  cases: Case[];
}

type ExInput = Omit<ExerciseDefinition, keyof ReturnType<typeof base> | 'content_type' | 'lesson_id'> & { title?: string };

export function exercise(lessonKey: string, stage: Stage, n: number, e: ExInput, cases: Case[] = [], sources = [SRC.michi]): AuthoredExercise {
  const key = `ex-${lessonKey}-${stage}-${String(n).padStart(2, '0')}`;
  const { title, ...rest } = e;
  return {
    def: { ...base(key, title ?? (e.prompt_pt ?? e.prompt_ja ?? key), sources), content_type: 'EXERCISE', lesson_id: uid(lessonKey), ...rest } as ExerciseDefinition,
    cases,
  };
}

export const stageOf = (canonicalKey: string): Stage | null => (canonicalKey.match(/-(guiado|livre|producao|avaliacao|prova)-\d+$/)?.[1] as Stage) ?? null;

export function mc(options: [string, ...string[]]) {
  return options.map((text, i) => ({ id: `o${i + 1}`, text, is_correct: i === 0 }));
}

// ---------- Re-exports of item types for the authoring files ----------
export type { AudioAsset, ExamDefinition, GrammarPoint, KanaItem, KanjiItem, LessonItem, TextItem, VocabularyItem };
export type AcceptedVariantT = import('@michi/contract').AcceptedVariant;
