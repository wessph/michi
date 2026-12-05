// Etapa 0: rota temporária que prova Nest + contrato + kuromoji. Sai na etapa 3, quando /v1/attempts existir.
import { BadRequestException, Body, Controller, Inject, Post, UnprocessableEntityException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { correct, CorrectionGateError, validate, type CorrectionResult, type ExerciseDefinition } from '@michi/contract';
import { ANALYZER, type Analyzer } from '../analyzer/analyzer.module';

const NOW = '2026-12-04T12:00:00.000Z';

/** "Eu sou estudante." Gabarito わたしはがくせいです。 (variante aceita: sem わたしは). */
export const SPIKE_EXERCISE = {
  id: '00000000-0000-4000-8000-000000000001',
  canonical_key: 'spike-watashi-gakusei',
  content_type: 'EXERCISE',
  title: 'Spike: わたしはがくせいです',
  level_scope: ['N5'],
  jlpt_alignment: 'N5_REFERENCE',
  workflow_status: 'AI_GENERATED',
  linguistic_review_status: 'NOT_REVIEWED',
  pedagogical_review_status: 'NOT_REVIEWED',
  publication_authorized: false,
  allowed_environments: ['PRIVATE_PROTOTYPE'],
  content_version: 1,
  contract_version: '1.2.1',
  source_ids: ['src-ai'],
  prerequisite_ids: [],
  created_at: NOW,
  updated_at: NOW,
  created_by: 'ai',
  lesson_id: 'spike',
  exercise_type: 'JP_PRODUCTION',
  prompt_direction: 'MEANING_TO_JP',
  prompt_pt: 'Eu sou estudante.',
  target_skill: 'PRODUCTION',
  target_content_ids: [],
  input_modes: ['IME_JAPANESE'],
  canonical_answer: 'わたしはがくせいです。',
  canonical_reading_kana: 'わたしはがくせいです。',
  hints_pt: ['Use は depois de わたし.'],
  answer_policy: {
    answer_policy_version: '1.0.0',
    target_feature_ids: ['f-wa'],
    required_feature_ids: ['f-wa'],
    optional_feature_ids: [],
    target_slots: [
      {
        slot_id: 'topic-wa', role: 'TOPIC_PARTICLE', expected: ['は'], required: true,
        preceding_anchor: 'わたし', preceding_anchor_kana: 'わたし', following_anchor: 'がくせい', following_anchor_kana: 'がくせい',
        validation_mode: 'MORPHOLOGICAL', ambiguity_policy: 'NEEDS_REVIEW',
      },
    ],
    accepted_variants: [
      { variant_id: 'v-sem-topico', acceptance_condition: { rule_type: 'OPTIONAL_TOPIC_OMISSION' }, text: 'がくせいです。', condition_pt: 'Sujeito óbvio pelo contexto pode ser omitido.', target_score_effect: 'FULL', authored_by: 'ai' },
    ],
    forbidden_variants: [],
    orthography_mode: 'TEACHING_FLEXIBLE',
    punctuation_mode: 'OPTIONAL',
    allowed_terminal_punctuation: ['。'],
    spacing_mode: 'IGNORE',
    allowed_scripts: ['HIRAGANA', 'KATAKANA', 'KANJI', 'DIGITS'],
    register: 'STANDARD_POLITE',
    allow_llm_semantic_fallback: false,
    rubric: { rubric_type: 'PRODUCTION_RUBRIC', meaning_weight: 0.4, target_grammar_weight: 0.4, general_grammar_weight: 0.1, orthography_weight: 0.1 },
  },
} as unknown as ExerciseDefinition;

@Controller('v1/_spike')
export class SpikeController {
  constructor(@Inject(ANALYZER) private readonly analyzer: Analyzer) {
    const v = validate('ExerciseDefinition', SPIKE_EXERCISE);
    if (!v.valid) throw new Error('Exercício do spike inválido: ' + JSON.stringify(v.errors.slice(0, 3)));
  }

  @Post('correct')
  correct(@Body() body: { raw_input?: unknown }): CorrectionResult {
    if (typeof body?.raw_input !== 'string') throw new BadRequestException('raw_input (texto) é obrigatório');
    const request = {
      attempt_id: randomUUID(), exercise_session_id: 'spike', exercise_id: SPIKE_EXERCISE.id, content_version: 1,
      input_mode: 'IME_JAPANESE' as const, raw_input: body.raw_input, composition_completed: true, client_submitted_at: new Date().toISOString(),
    };
    try {
      return correct({ exercise: SPIKE_EXERCISE, request, learner: { mastered_kanji: [] }, server_hint_count: 0, analyzer: this.analyzer });
    } catch (e) {
      if (e instanceof CorrectionGateError) throw new UnprocessableEntityException({ code: e.code, message: e.message });
      throw e;
    }
  }
}
