// Schemas: modo estrito, regressões da v1.1.1, TC-22, TC-23A/B, TC-33, TC-34, TC-35 e modelos novos.
import { describe, expect, it } from 'vitest';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createAjv, schemaFileList, SCHEMA_BASE, SCHEMA_DIR, validateEnvelope } from '../src/schemas.ts';
import { toLearnerAudioDTO, toLearnerExerciseDTO, toLearnerTextDTO } from '../src/dto.ts';
import { validateExerciseSemantics, validateTextSemantics } from '../src/semantics.ts';
import { generateTypes } from '../scripts/generate-types.ts';
import { audio, baseContent, exercise, expectInvalid, expectValid, mockExam as mock, NOW, textItem } from './fixtures.ts';
import type { AudioAsset } from '../src/generated/types.ts';

const vocab = (extra: Record<string, unknown> = {}) => baseContent('VOCABULARY', {
  written_form: '本', reading_kana: 'ほん', meanings_pt: ['livro'], part_of_speech: 'NOUN', kanji_ids: [], examples: [], ...extra,
});

describe('Schemas em modo estrito', () => {
  it('compilam no Ajv strict com zero avisos (eram 70 na v1.1.1)', () => {
    const warnings: string[] = [];
    const ajv = createAjv({ strict: 'log', warnings });
    for (const f of schemaFileList()) ajv.getSchema(SCHEMA_BASE + f);
    expect(warnings).toEqual([]);
  });
  it('os tipos TypeScript gerados estão em dia com os schemas', async () => {
    expect(readFileSync(join(SCHEMA_DIR, '..', 'src', 'generated', 'types.ts'), 'utf8')).toBe(await generateTypes());
  });
});

describe('Regressões: o que a v1.1.1 aceitava indevidamente', () => {
  it('os exemplos-base são válidos (para as recusas abaixo valerem pelo motivo certo)', () => {
    expectValid('VocabularyItem', vocab());
    expectValid('ExerciseDefinition', exercise('a', 'あ'));
    expectValid('ExerciseDefinition', exercise('にほん', 'にほん', {}, { exercise_type: 'KANJI_READING', input_modes: ['IME_JAPANESE'] }));
    expectValid('ExerciseDefinition', exercise('を', 'を', { target_slots: [{ slot_id: 's', role: 'OBJECT_PARTICLE', expected: ['を'], required: true, validation_mode: 'MORPHOLOGICAL', ambiguity_policy: 'NEEDS_REVIEW' }] }));
    expectValid('ExerciseDefinition', exercise('食べて', 'たべて', { target_slots: [{ slot_id: 's', role: 'VERB_CONJUGATION', expected: ['食べて'], target_lemma: '食べる', required: true, validation_mode: 'INFLECTION', ambiguity_policy: 'NEEDS_REVIEW' }] }));
    expectValid('ExerciseDefinition', exercise('a', 'あ', {}, { exercise_type: 'LISTENING_CHOICE', audio_asset_id: 'au1' }));
    expectValid('ExamDefinition', { ...mock(), exam_kind: 'N5_PART_C', sections: [{ ...mock().sections[1]!, section_id: 'r', section_kind: 'READING' }, mock().sections[2]!] });
    expectValid('KanaItem', baseContent('KANA', { character: 'か', script: 'HIRAGANA', kind: 'BASIC', sound_reference_pt: 'x', minimal_pairs: [] }));
    expectValid('VocabularyItem', vocab({ workflow_status: 'SELF_CHECKED' }));
  });
  it('campo inventado em item de conteúdo', () => expectInvalid('VocabularyItem', vocab({ campo_inventado: 1 })));
  it('verb_class em palavra que não é verbo', () => expectInvalid('VocabularyItem', vocab({ verb_class: 'GODAN' })));
  it('tipo de exercício inventado', () => expectInvalid('ExerciseDefinition', exercise('a', 'あ', {}, { exercise_type: 'QUALQUER' as never })));
  it('variante aceita sem campos', () => expectInvalid('ExerciseDefinition', exercise('a', 'あ', { accepted_variants: [{} as never] })));
  it('slot de conjugação marcado como MORPHOLOGICAL', () => expectInvalid('ExerciseDefinition', exercise('食べて', 'たべて', {
    target_slots: [{ slot_id: 's', role: 'VERB_CONJUGATION', expected: ['食べて'], target_lemma: '食べる', required: true, validation_mode: 'MORPHOLOGICAL', ambiguity_policy: 'NEEDS_REVIEW' }] })));
  it('slot de partícula fora de MORPHOLOGICAL', () => expectInvalid('ExerciseDefinition', exercise('を', 'を', {
    target_slots: [{ slot_id: 's', role: 'OBJECT_PARTICLE', expected: ['を'], required: true, validation_mode: 'EXACT_TOKEN', ambiguity_policy: 'NEEDS_REVIEW' }] })));
  it('modo de entrada inventado no DTO', () => {
    const dto = toLearnerExerciseDTO(exercise('これは本です。', 'これはほんです。'), { env: 'PRIVATE_PROTOTYPE' });
    expectValid('LearnerExerciseDTO', dto);
    expectInvalid('LearnerExerciseDTO', { ...dto, allowed_input_modes: ['VOZ'] });
  });
  it('escolha múltipla com texto livre junto', () => {
    expectInvalid('CorrectionRequest', { attempt_id: randomUUID(), exercise_session_id: 's', exercise_id: 'e', content_version: 1, input_mode: 'MULTIPLE_CHOICE', selected_option_id: 'o', raw_input: 'x', client_submitted_at: NOW.toISOString() });
  });
  it('escolha múltipla sem opção correta, ou com duas', () => {
    const ex = (opts: { id: string; text: string; is_correct: boolean }[]) => exercise('を', 'を', {}, { exercise_type: 'PARTICLE_CLOZE', input_modes: ['MULTIPLE_CHOICE'], options: opts });
    expectInvalid('ExerciseDefinition', ex([{ id: 'a', text: 'を', is_correct: false }, { id: 'b', text: 'に', is_correct: false }]));
    expectInvalid('ExerciseDefinition', ex([{ id: 'a', text: 'を', is_correct: true }, { id: 'b', text: 'に', is_correct: true }]));
    expectValid('ExerciseDefinition', ex([{ id: 'a', text: 'を', is_correct: true }, { id: 'b', text: 'に', is_correct: false }]));
  });
  it('exercício de escuta sem áudio, de texto sem texto', () => {
    expectInvalid('ExerciseDefinition', exercise('a', 'あ', {}, { exercise_type: 'LISTENING_CHOICE' }));
    expectInvalid('ExerciseDefinition', exercise('a', 'あ', {}, { exercise_type: 'TEXT_INFORMATION_RETRIEVAL' }));
  });
  it('envelope com schema_type trocado', () => {
    expect(validateEnvelope({ schema_type: 'SourceItem', payload: vocab() }).valid).toBe(false);
    expect(validateEnvelope({ schema_type: 'VocabularyItem', payload: vocab() }).valid).toBe(true);
  });
});

describe('Regras semânticas (fora do JSON Schema)', () => {
  it('obrigatório fora do alvo, pesos que não somam 1, âncora em kanji sem leitura', () => {
    const ex = exercise('毎日7時に起きます。', 'まいにち7じにおきます。', {
      required_feature_ids: ['f-x'],
      rubric: { rubric_type: 'PRODUCTION_RUBRIC', meaning_weight: 1, target_grammar_weight: 1, general_grammar_weight: 1, orthography_weight: 1 },
      target_slots: [{ slot_id: 's', role: 'TIME_PARTICLE', expected: ['に'], required: true, preceding_anchor: '7時', validation_mode: 'MORPHOLOGICAL', ambiguity_policy: 'NEEDS_REVIEW' }],
    });
    expectValid('ExerciseDefinition', ex);
    expect(validateExerciseSemantics(ex).map((i) => i.code).sort()).toEqual(['ANCHOR_KANA_MISSING', 'REQUIRED_NOT_IN_TARGET', 'RUBRIC_WEIGHTS_NOT_ONE']);
  });
  it('contagem de caracteres do texto confere com o texto', () => {
    const t = textItem();
    expect(validateTextSemantics(t)).toEqual([]);
    expect(validateTextSemantics({ ...t, character_count: 99 }).map((i) => i.code)).toEqual(['TEXT_CHARACTER_COUNT_MISMATCH']);
  });
});

describe('Governança no schema', () => {
  it('TC-23A aprovado sem revisão pedagógica → recusado', () => {
    expectInvalid('VocabularyItem', vocab({ workflow_status: 'APPROVED', linguistic_review_status: 'PASSED', reviewed_by: 'prof' }));
  });
  it('TC-23B autorizado sem aprovação → recusado', () => {
    expectInvalid('VocabularyItem', vocab({ workflow_status: 'SELF_CHECKED', publication_authorized: true }));
  });
  it('aprovado exige reviewed_by; CHANGES_REQUIRED exige notas', () => {
    const ok = { workflow_status: 'APPROVED', linguistic_review_status: 'PASSED', pedagogical_review_status: 'PASSED' };
    expectInvalid('VocabularyItem', vocab(ok));
    expectValid('VocabularyItem', vocab({ ...ok, reviewed_by: 'prof' }));
    expectInvalid('VocabularyItem', vocab({ workflow_status: 'CHANGES_REQUIRED' }));
  });
  it('áudio sintético (TTS) só no protótipo privado', () => {
    expectValid('AudioAsset', audio());
    expectInvalid('AudioAsset', audio({ allowed_environments: ['PRIVATE_PROTOTYPE', 'PUBLIC_DISTRIBUTION'] }));
  });
});

describe('DTOs seguros', () => {
  it('TC-22 exercício público sem gabarito nem is_correct', () => {
    const ex = exercise('を', 'を', {}, { exercise_type: 'PARTICLE_CLOZE', input_modes: ['MULTIPLE_CHOICE'], options: [{ id: 'a', text: 'を', is_correct: true }, { id: 'b', text: 'に', is_correct: false }] });
    const dto = toLearnerExerciseDTO(ex, { env: 'PRIVATE_PROTOTYPE' });
    expectValid('LearnerExerciseDTO', dto);
    const json = JSON.stringify(dto);
    for (const k of ['canonical_answer', 'answer_policy', 'is_correct', 'forbidden_variants', 'canonical_reading_kana']) expect(json).not.toContain(k);
    expect(dto.review_badge).toBe('NOT_REVIEWED');
    expectInvalid('LearnerExerciseDTO', { ...dto, canonical_answer: 'を' });
  });
  it('TC-34 texto público sem correct_option_id nem tradução', () => {
    const dto = toLearnerTextDTO(textItem());
    expectValid('LearnerTextDTO', dto);
    expect(JSON.stringify(dto)).not.toMatch(/correct_option_id|translation_pt|explanation_pt|reading_kana/);
    expectInvalid('LearnerTextDTO', { ...dto, translation_pt: 'x' });
  });
  it('TC-35 áudio público sem transcrição antes da resposta', () => {
    const dto = toLearnerAudioDTO(audio() as unknown as AudioAsset, 'https://audio.local/a.mp3', 2);
    expectValid('LearnerAudioDTO', dto);
    expect(JSON.stringify(dto)).not.toMatch(/script_ja|script_kana|translation_pt/);
    expectInvalid('LearnerAudioDTO', { ...dto, script_ja: 'x' });
  });
  it('TC-33 leitura de kanji não pode aceitar entrada latina (schema)', () => {
    expectInvalid('ExerciseDefinition', exercise('にほん', 'にほん', {}, { exercise_type: 'KANJI_READING', input_modes: ['IME_JAPANESE', 'TEXT_LATIN_ALLOWED'] }));
  });
});

describe('Modelos novos da v1.2', () => {
  it('kana com pares mínimos', () => {
    expectValid('KanaItem', baseContent('KANA', { canonical_key: 'kana-kitte', character: 'っ', script: 'HIRAGANA', kind: 'SOKUON', sound_reference_pt: 'pausa curta antes da consoante',
      minimal_pairs: [{ word_a: 'きて', word_b: 'きって', meaning_a_pt: 'venha', meaning_b_pt: 'selo', contrast: 'SOKUON' }] }));
    expectInvalid('KanaItem', baseContent('KANA', { character: 'ka', script: 'HIRAGANA', kind: 'BASIC', sound_reference_pt: 'x', minimal_pairs: [] }));
  });
  it('variante de katakana em hiragana nunca vale para a habilidade KANA', () => {
    const v = (skills: string[]) => exercise('コーヒー', 'こーひー', { accepted_variants: [{ variant_id: 'v', condition_pt: 'x', acceptance_condition: { rule_type: 'KATAKANA_AS_HIRAGANA', allowed_for_skills: skills as never }, target_score_effect: 'FULL', authored_by: 'ai' }] });
    expectValid('ExerciseDefinition', v(['PRODUCTION']));
    expectInvalid('ExerciseDefinition', v(['PRODUCTION', 'KANA']));
  });
  it('exercício de reescrever (JP_TRANSFORM) exige o enunciado em japonês', () => {
    expectInvalid('ExerciseDefinition', exercise('食べました。', 'たべました。', {}, { prompt_direction: 'JP_TRANSFORM' }));
    expectValid('ExerciseDefinition', exercise('食べました。', 'たべました。', {}, { prompt_direction: 'JP_TRANSFORM', prompt_ja: '食べます。', prompt_pt: 'Passe para o passado.' }));
  });
  it('simulado N5: três seções, 20/40/30 min, escuta separada', () => {
    expectValid('ExamDefinition', mock());
    expectInvalid('ExamDefinition', mock({ times: [25, 40, 30] }));
    expectInvalid('ExamDefinition', mock({ listeningSeparate: false }));
  });
  it('prova C precisa de leitura e escuta', () => {
    const c = { ...mock(), exam_kind: 'N5_PART_C', sections: [mock().sections[2]] };
    expectInvalid('ExamDefinition', c);
  });
  it('domínio: abaixo de 10 tentativas, dados insuficientes e sem índice', () => {
    const m = { learner_id: 'l', skill_type: 'LISTENING', attempts: 4, recent_accuracy: 0.5, retention_estimate: null, mastery_index: 0.5, status: 'LEARNING', computed_at: NOW.toISOString() };
    expectInvalid('SkillMastery', m);
    expectValid('SkillMastery', { ...m, mastery_index: null, status: 'INSUFFICIENT_DATA' });
  });
  it('tutor: fora do protótipo só conteúdo aprovado; evidência não revisada precisa ser sinalizada', () => {
    const ctx = (env: string, statuses: string[]) => ({ learner_id: 'l', learner_scope: 'N5', environment: env, mode: 'EXPLAIN', language: 'pt-BR', completed_lesson_ids: [], studied_grammar_ids: [], studied_vocabulary_ids: [], introduced_kanji_ids: [], mastered_kanji_ids: [], recent_error_codes: [],
      retrieval_filter: { allowed_workflow_statuses: statuses, publication_authorized_required: env !== 'PRIVATE_PROTOTYPE', level_scope: ['N5'] } });
    expectValid('TutorContext', ctx('PRIVATE_PROTOTYPE', ['AI_GENERATED', 'APPROVED']));
    expectInvalid('TutorContext', ctx('PUBLIC_DISTRIBUTION', ['AI_GENERATED', 'APPROVED']));
    const resp = { intent: 'EXPLANATION', answer_pt: 'x', explanation_pt: 'x', grammar_status: 'APPROVED_CONTENT', scope_status: 'ALREADY_STUDIED', confidence: 0.8, unreviewed_evidence: false, suggested_next_step: 'x',
      evidence_refs: [{ content_item_id: 'g1', content_version: 1, title: 'は', workflow_status: 'AI_GENERATED' }] };
    expectInvalid('TutorResponse', resp);
    expectValid('TutorResponse', { ...resp, unreviewed_evidence: true, grammar_status: 'UNREVIEWED_CONTENT' });
  });
  it('revisão espaçada: o servidor nunca sugere Fácil; ver a resposta vale Errei', () => {
    const r = { id: randomUUID(), card_id: 'c', reviewed_at: NOW.toISOString(), rating: 'EASY', rating_source: 'SERVER_SUGGESTED', attempt_id: randomUUID(), result_code: 'EXACT_MATCH', response_time_ms: 10, server_hints_used_count: 0, was_answer_revealed: false, input_error_override: false, state_before: 'NEW', state_after: 'LEARNING', scheduled_due_at: NOW.toISOString() };
    expectInvalid('SrsReview', r);
    expectValid('SrsReview', { ...r, rating: 'GOOD' });
    expectValid('SrsReview', { ...r, rating_source: 'LEARNER_SELF' });
    expectInvalid('SrsReview', { ...r, rating_source: 'LEARNER_SELF', was_answer_revealed: true });
  });
});


describe('1.3.0: module_code', () => {
  it.each([['M0', true], ['M1', true], ['M3_COMPLEMENT', true], ['N5_COMPLEMENT', true], ['N4', false], ['m1', false]])('%s → %s', async (code, ok) => {
    const { validate } = await import('../src/schemas.ts');
    const { baseContent } = await import('./fixtures.ts');
    const lesson = { ...baseContent('LESSON'), module_code: code, sequence: 1, learning_objectives_pt: ['x'], estimated_minutes: 10, content_item_ids: [], exercise_ids: [] };
    expect(validate('LessonItem', lesson).valid).toBe(ok);
  });
});
