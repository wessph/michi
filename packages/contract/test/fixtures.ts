import { randomUUID } from 'node:crypto';
import { expect } from 'vitest';
import type { AnswerPolicy, CorrectionRequest, CorrectionResult, ExamDefinition, ExerciseDefinition, TargetSlot, TextItem } from '../src/generated/types.ts';
import { validate, type SchemaType } from '../src/schemas.ts';

export const NOW = new Date('2026-12-04T12:00:00Z');
const iso = NOW.toISOString();

export function baseContent(contentType: string, extra: Record<string, unknown> = {}) {
  return {
    id: randomUUID(), canonical_key: 'n5-test-item-001', content_type: contentType, title: 'Item de teste',
    level_scope: ['N5'], jlpt_alignment: 'N5_REFERENCE', workflow_status: 'AI_GENERATED',
    linguistic_review_status: 'NOT_REVIEWED', pedagogical_review_status: 'NOT_REVIEWED', publication_authorized: false,
    allowed_environments: ['PRIVATE_PROTOTYPE'], content_version: 1, contract_version: '1.3.0', source_ids: ['src-ai'],
    prerequisite_ids: [], created_at: iso, updated_at: iso, created_by: 'ai', ...extra,
  };
}

export function policy(extra: Partial<AnswerPolicy> = {}): AnswerPolicy {
  return {
    answer_policy_version: '1.0.0', target_feature_ids: ['f-target'], required_feature_ids: ['f-target'], optional_feature_ids: [],
    target_slots: [], accepted_variants: [], forbidden_variants: [], orthography_mode: 'TEACHING_FLEXIBLE',
    punctuation_mode: 'OPTIONAL', allowed_terminal_punctuation: ['。'], spacing_mode: 'IGNORE',
    allowed_scripts: ['HIRAGANA', 'KATAKANA', 'KANJI', 'DIGITS'], register: 'STANDARD_POLITE', allow_llm_semantic_fallback: false,
    rubric: { rubric_type: 'PRODUCTION_RUBRIC', meaning_weight: 0.4, target_grammar_weight: 0.4, general_grammar_weight: 0.1, orthography_weight: 0.1 },
    ...extra,
  };
}

export function exercise(canonical: string, reading: string, p: Partial<AnswerPolicy> = {}, extra: Partial<ExerciseDefinition> = {}): ExerciseDefinition {
  return {
    ...(baseContent('EXERCISE') as object),
    lesson_id: 'lesson-n5-01', exercise_type: 'JP_PRODUCTION', prompt_direction: 'MEANING_TO_JP', prompt_pt: 'Traduza a frase.',
    target_skill: 'PRODUCTION', target_content_ids: [], input_modes: ['IME_JAPANESE'], canonical_answer: canonical,
    canonical_reading_kana: reading, answer_policy: policy(p), hints_pt: ['Dica 1'], ...extra,
  } as ExerciseDefinition;
}

export function ime(ex: ExerciseDefinition, raw: string, composition = true): CorrectionRequest {
  return { attempt_id: randomUUID(), exercise_session_id: 'sess-1', exercise_id: ex.id, content_version: ex.content_version, input_mode: 'IME_JAPANESE', raw_input: raw, composition_completed: composition, client_submitted_at: iso };
}

export const timeSlot = (over: Partial<TargetSlot> = {}): TargetSlot => ({
  slot_id: 'time-ni', role: 'TIME_PARTICLE', expected: ['に'], required: true, preceding_anchor: '7時', preceding_anchor_kana: '7じ',
  following_anchor: '起きます', following_anchor_kana: 'おきます', validation_mode: 'MORPHOLOGICAL', ambiguity_policy: 'NEEDS_REVIEW', ...over,
});

/** Todo objeto produzido pelo corretor ou pelas projeções precisa passar no próprio schema. */
export function expectValid(type: SchemaType, value: unknown) {
  const r = validate(type, value);
  expect(r.errors, JSON.stringify(r.errors.slice(0, 3))).toEqual([]);
}

export function expectInvalid(type: SchemaType, value: unknown) {
  expect(validate(type, value).valid).toBe(false);
}

export function expectResult(r: CorrectionResult) {
  expectValid('CorrectionResult', r);
  return r;
}

export function textItem(): TextItem {
  const text = 'としょかんは　げつようびが　やすみです。';
  return baseContent('TEXT', { text_ja: text, reading_kana: text, translation_pt: 'A biblioteca fecha na segunda.', character_count: [...text].filter((c) => !/\s/u.test(c)).length,
    difficulty_band: 'NOTICE_250', questions: [{ id: 'q1', question_pt: 'Quando fecha?', options: [{ id: 'a', text: 'げつようび' }, { id: 'b', text: 'どようび' }], correct_option_id: 'a', explanation_pt: 'やすみ：げつようび' }] }) as unknown as TextItem;
}

export function audio(extra: Record<string, unknown> = {}) {
  return baseContent('AUDIO', { storage_uri: 's3://x/a.mp3', duration_ms: 1200, language: 'ja-JP', speaker_description: 'voz sintética', recording_type: 'TTS', speed_label: 'SLOW', script_ja: 'ありがとう', script_kana: 'ありがとう', translation_pt: 'obrigado', ...extra });
}

export function mockExam(o: { times?: number[]; listeningSeparate?: boolean } = {}): ExamDefinition {
  const t = o.times ?? [20, 40, 30];
  return baseContent('EXAM', { canonical_key: 'n5-mock-01', exam_kind: 'N5_MOCK', internal_pass_threshold: 0.7, official_score_disclaimer_pt: 'Resultado interno; não equivale à nota do JLPT.',
    sections: [
      { section_id: 'voc', section_kind: 'VOCABULARY', title_pt: 'Vocabulário', time_limit_minutes: t[0], exercise_ids: ['e1'], reported_separately: false },
      { section_id: 'gra', section_kind: 'GRAMMAR_READING', title_pt: 'Gramática e leitura', time_limit_minutes: t[1], exercise_ids: ['e2'], reported_separately: false },
      { section_id: 'esc', section_kind: 'LISTENING', title_pt: 'Escuta', time_limit_minutes: t[2], exercise_ids: ['e3'], reported_separately: o.listeningSeparate ?? true },
    ] }) as unknown as ExamDefinition;
}
