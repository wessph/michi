// Monta pastas de conteúdo temporárias para os testes de importação.
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const IDS = {
  lesson: '10000000-0000-4000-8000-000000000001',
  exercise: '10000000-0000-4000-8000-000000000002',
  vocab: '10000000-0000-4000-8000-000000000003',
};

const iso = '2026-12-04T12:00:00.000Z';

export function base(id: string, key: string, type: string, extra: Record<string, unknown> = {}) {
  return {
    id, canonical_key: key, content_type: type, title: key, level_scope: ['N5'], jlpt_alignment: 'N5_REFERENCE',
    workflow_status: 'AI_GENERATED', linguistic_review_status: 'NOT_REVIEWED', pedagogical_review_status: 'NOT_REVIEWED',
    publication_authorized: false, allowed_environments: ['PRIVATE_PROTOTYPE'], content_version: 1, contract_version: '1.2.1',
    source_ids: ['30000000-0000-4000-8000-000000000001'], prerequisite_ids: [], created_at: iso, updated_at: iso, created_by: 'ai', ...extra,
  };
}

export const source = {
  id: '30000000-0000-4000-8000-000000000001', name: 'Conteúdo escrito para o Michi', source_type: 'ORIGINAL_AI', creator_or_owner: 'Michi',
  url_or_reference: 'content/', license_name: 'Uso privado', usage_scope: 'PRIVATE_ONLY', allowed_environments: ['PRIVATE_PROTOTYPE'], checked_at: iso,
};

export function vocab(extra: Record<string, unknown> = {}) {
  return base(IDS.vocab, 'vocab-gakusei', 'VOCABULARY', {
    written_form: '学生', reading_kana: 'がくせい', meanings_pt: ['estudante'], part_of_speech: 'NOUN', kanji_ids: [], examples: [], ...extra,
  });
}

export function exercise(extra: Record<string, unknown> = {}) {
  return base(IDS.exercise, 'ex-gakusei', 'EXERCISE', {
    lesson_id: IDS.lesson, exercise_type: 'JP_PRODUCTION', prompt_direction: 'MEANING_TO_JP', prompt_pt: 'Eu sou estudante.',
    target_skill: 'PRODUCTION', target_content_ids: [IDS.vocab], input_modes: ['IME_JAPANESE'],
    canonical_answer: 'わたしはがくせいです。', canonical_reading_kana: 'わたしはがくせいです。', hints_pt: ['Use は.'],
    answer_policy: {
      answer_policy_version: '1.0.0', target_feature_ids: [], required_feature_ids: [], optional_feature_ids: [], target_slots: [],
      accepted_variants: [], forbidden_variants: [], orthography_mode: 'TEACHING_FLEXIBLE', punctuation_mode: 'OPTIONAL',
      allowed_terminal_punctuation: ['。'], spacing_mode: 'IGNORE', allowed_scripts: ['HIRAGANA', 'KATAKANA', 'KANJI', 'DIGITS'],
      register: 'STANDARD_POLITE', allow_llm_semantic_fallback: false,
      rubric: { rubric_type: 'PRODUCTION_RUBRIC', meaning_weight: 0.4, target_grammar_weight: 0.4, general_grammar_weight: 0.1, orthography_weight: 0.1 },
    },
    ...extra,
  });
}

export function lesson(extra: Record<string, unknown> = {}) {
  return base(IDS.lesson, 'lesson-m1-01', 'LESSON', {
    module_code: 'M1', sequence: 1, learning_objectives_pt: ['Dizer quem você é.'], estimated_minutes: 20,
    content_item_ids: [IDS.vocab], exercise_ids: [IDS.exercise], ...extra,
  });
}

/** Escreve os arquivos numa pasta temporária nova e devolve o caminho. */
export function contentDir(files: Record<string, unknown>): string {
  const dir = mkdtempSync(join(tmpdir(), 'michi-content-'));
  for (const [name, data] of Object.entries(files)) {
    const p = join(dir, name);
    mkdirSync(join(p, '..'), { recursive: true });
    writeFileSync(p, JSON.stringify(data, null, 2));
  }
  return dir;
}

export const validSet = () => ({
  'sources/michi.json': source,
  'm1/vocab.json': [vocab()],
  'm1/exercises.json': [exercise()],
  'm1/lesson.json': lesson(),
});
