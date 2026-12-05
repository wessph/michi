// TC-01 a TC-21 e TC-24 a TC-33, TC-36, TC-37: expectativas copiadas da tabela da seção 7 do contrato.
import { beforeAll, describe, expect, it } from 'vitest';
import { createAnalyzer, type Analyzer } from '../src/morph.ts';
import { normalizeText, normalizeUnicode } from '../src/normalize.ts';
import { correct, CorrectionGateError } from '../src/corrector.ts';
import { aggregateTarget, evaluateParticleSlot, evaluateExactTokenSlot, matchSequence, SlotConfigError } from '../src/slots.ts';
import { exercise, expectInvalid, expectResult, ime, timeSlot, NOW } from './fixtures.ts';
import type { ExerciseDefinition, TargetSlot } from '../src/generated/types.ts';
import { validateFile } from '../src/schemas.ts';

let analyzer: Analyzer;
beforeAll(async () => { analyzer = await createAnalyzer(); });

const run = (ex: ExerciseDefinition, raw: string, opts: { mastered?: string[]; hints?: number } = {}) =>
  expectResult(correct({ exercise: ex, request: ime(ex, raw), learner: { mastered_kanji: opts.mastered ?? [] }, server_hint_count: opts.hints ?? 0, analyzer, now: NOW }));

const wakeUp = (slot: Partial<TargetSlot> = {}, canonical = '毎日7時に起きます。', reading = 'まいにち7じにおきます。') =>
  exercise(canonical, reading, { target_slots: [timeSlot(slot)] });

const book = () => exercise('これは本です。', 'これはほんです。', {
  accepted_variants: [{ variant_id: 'v-kana-hon', condition_pt: '本 em kana antes de dominar o kanji.', acceptance_condition: { rule_type: 'KANA_BEFORE_KANJI_TAUGHT', requires_kanji_not_yet_taught: ['本'] }, target_score_effect: 'FULL', authored_by: 'ai' }],
});

describe('7.1 Unicode, katakana, espaços e pontuação', () => {
  it('TC-01 kana decomposto recompõe o dakuten', () => {
    expect(normalizeUnicode('がくせい')).toBe('がくせい');
  });
  it('TC-02 katakana de meia largura com dakuten vira bloco único', () => {
    expect(normalizeUnicode('ｶﾞｲﾄﾞﾌﾞｯｸ')).toBe('ガイドブック');
  });
  it('TC-03 espaço ideográfico e tabulação com IGNORE → EXACT_MATCH', () => {
    const ex = exercise('これは本です。', 'これはほんです。');
    expect(run(ex, 'これは　\t本です。').result_code).toBe('EXACT_MATCH');
  });
  it('TC-04 espaços preservados entre tokens → slot に PASSED e EXACT_MATCH', () => {
    const ex = exercise('7時に起きます', '7じにおきます', { spacing_mode: 'PRESERVE_NORMALIZED', target_slots: [timeSlot()] });
    const r = run(ex, '7時 に 起きます');
    expect(r.normalized_input).toBe('7時 に 起きます');
    expect(r.result_code).toBe('EXACT_MATCH');
    expect(r.slot_results[0]!.status).toBe('PASSED');
  });
  it('TC-05 pontuação final omitida com OPTIONAL → EXACT_MATCH', () => {
    expect(run(exercise('これは本です。', 'これはほんです。'), 'これは本です').result_code).toBe('EXACT_MATCH');
  });
  it('TC-06 pontuação final não autorizada → ORTHOGRAPHY_ERROR', () => {
    expect(run(exercise('これは本です。', 'これはほんです。'), 'これは本です！').result_code).toBe('ORTHOGRAPHY_ERROR');
  });
  it('invariante fonológica: っ, ー e hiragana/katakana nunca são convertidos', () => {
    expect(normalizeUnicode('きって')).toBe('きって');
    expect(normalizeUnicode('コーヒー')).toBe('コーヒー');
    expect(normalizeUnicode('こーひー')).toBe('こーひー');
    expect(normalizeText('７時', { spacing_mode: 'IGNORE', punctuation_mode: 'OPTIONAL', allowed_terminal_punctuation: [] }).normalized_input).toBe('7時');
  });
});

describe('7.2 Partículas, âncoras e elipse', () => {
  it('TC-07 で no lugar de に → PARTICLE_ERROR, alvo 0', () => {
    const r = run(wakeUp(), '毎日7時で起きます。');
    expect(r.result_code).toBe('PARTICLE_ERROR');
    expect(r.target_score).toBe(0);
  });
  it('TC-08 partícula de horário omitida → PARTICLE_OMITTED, alvo 0', () => {
    const r = run(wakeUp(), '毎日7時起きます。');
    expect(r.result_code).toBe('PARTICLE_OMITTED');
    expect(r.target_score).toBe(0);
  });
  it('TC-09A に no lugar de で (local da ação) → PARTICLE_ERROR', () => {
    const ex = exercise('公園で走ります。', 'こうえんではしります。', { target_slots: [{ slot_id: 'loc-de', role: 'LOCATION_ACTION_PARTICLE', expected: ['で'], required: true, preceding_anchor: '公園', preceding_anchor_kana: 'こうえん', following_anchor: '走ります', following_anchor_kana: 'はしります', validation_mode: 'MORPHOLOGICAL', ambiguity_policy: 'NEEDS_REVIEW' }] }, { context_pt: 'Corro dentro do parque.' });
    const r = run(ex, '公園に走ります。');
    expect(r.result_code).toBe('PARTICLE_ERROR');
    expect(r.target_score).toBe(0);
  });
  it('TC-09B destino com に → EXACT_MATCH, alvo 1', () => {
    const ex = exercise('公園に走りに行きます。', 'こうえんにはしりにいきます。', { target_slots: [{ slot_id: 'dest-ni', role: 'DESTINATION_PARTICLE', expected: ['に'], required: true, preceding_anchor: '公園', preceding_anchor_kana: 'こうえん', following_anchor: '走り', following_anchor_kana: 'はしり', validation_mode: 'MORPHOLOGICAL', ambiguity_policy: 'NEEDS_REVIEW' }] }, { context_pt: 'Vou ao parque para correr.' });
    const r = run(ex, '公園に走りに行きます。');
    expect(r.result_code).toBe('EXACT_MATCH');
    expect(r.target_score).toBe(1);
    expect(r.slot_results[0]!.status).toBe('PASSED');
  });
  it('TC-10 âncora ausente → UNMATCHED_STRUCTURE → NEEDS_REVIEW', () => {
    const r = run(wakeUp(), '毎日8時に寝ます。');
    expect(r.slot_results[0]!.status).toBe('UNMATCHED_STRUCTURE');
    expect(r.result_code).toBe('NEEDS_REVIEW');
  });
  it('TC-11A âncora repetida, desambiguada pela seguinte → slot PASSED, is_correct', () => {
    const r = run(wakeUp({}, '7時と7時に起きます。', '7じと7じにおきます。'), '7時と7時に起きます。');
    expect(r.slot_results[0]!.status).toBe('PASSED');
    expect(r.is_correct).toBe(true);
  });
  it('TC-11B âncora repetida sem como desambiguar → AMBIGUOUS_ANCHOR → NEEDS_REVIEW', () => {
    const r = run(wakeUp({ following_anchor: undefined, following_anchor_kana: undefined }), '7時に起きて7時に食べます。');
    expect(r.slot_results[0]!.status).toBe('AMBIGUOUS_ANCHOR');
    expect(r.result_code).toBe('NEEDS_REVIEW');
  });
  const student = () => exercise('私は学生です。', 'わたしはがくせいです。', {
    target_slots: [{ slot_id: 'topic-wa', role: 'TOPIC_PARTICLE', expected: ['は'], required: true, preceding_anchor: '私', preceding_anchor_kana: 'わたし', following_anchor: '学生', following_anchor_kana: 'がくせい', validation_mode: 'MORPHOLOGICAL', ambiguity_policy: 'NEEDS_REVIEW' }],
    accepted_variants: [{ variant_id: 'v-omit-topic', text: '学生です。', condition_pt: 'Sujeito óbvio pode ser omitido.', acceptance_condition: { rule_type: 'OPTIONAL_TOPIC_OMISSION' }, target_score_effect: 'FULL', authored_by: 'ai' }],
  });
  it('TC-12 omissão natural do tópico → VALID_VARIANT (variantes antes dos slots)', () => {
    const r = run(student(), '学生です。');
    expect(r.result_code).toBe('VALID_VARIANT');
    expect(r.is_correct).toBe(true);
    expect(r.accepted_variant_id).toBe('v-omit-topic');
    expect(r.feedback_pt).toContain('Sujeito óbvio');
  });
  it('TC-13 partícula-alvo omitida → PARTICLE_OMITTED, is_correct false', () => {
    const r = run(student(), '私学生です。');
    expect(r.result_code).toBe('PARTICLE_OMITTED');
    expect(r.is_correct).toBe(false);
  });
});

describe('7.3 Fonologia, escrita, conjugação e IME', () => {
  it('TC-14 っ omitido → ORTHOGRAPHY_ERROR, nunca TYPO_ONLY', () => {
    const r = run(exercise('きって', 'きって', { orthography_mode: 'STRICT', allowed_scripts: ['HIRAGANA'] }), 'きて');
    expect(r.result_code).toBe('ORTHOGRAPHY_ERROR');
  });
  it('TC-15 vogal longa omitida → ORTHOGRAPHY_ERROR, nunca TYPO_ONLY', () => {
    const r = run(exercise('おばあさん', 'おばあさん', { orthography_mode: 'STRICT', allowed_scripts: ['HIRAGANA'] }), 'おばさん');
    expect(r.result_code).toBe('ORTHOGRAPHY_ERROR');
  });
  it('TC-16 hiragana antes de dominar o kanji → VALID_VARIANT', () => {
    expect(run(book(), 'これはほんです。').result_code).toBe('VALID_VARIANT');
  });
  it('TC-17 kanji num exercício de leitura → READING_ERROR', () => {
    const ex = exercise('にほん', 'にほん', { allowed_scripts: ['HIRAGANA'] }, { exercise_type: 'KANJI_READING', prompt_direction: 'KANJI_TO_READING', prompt_ja: '日本', target_skill: 'READING' });
    expect(run(ex, '日本').result_code).toBe('READING_ERROR');
  });
  it('TC-18 romaji quando só a escrita japonesa vale → OUT_OF_SCOPE_FORM', () => {
    expect(run(book(), 'kore wa hon desu').result_code).toBe('OUT_OF_SCOPE_FORM');
  });
  it('TC-19 token latino da allowlist → EXACT_MATCH', () => {
    const ex = exercise('Aさんはブラジル人です。', 'Aさんはぶらじるじんです。', { allowed_scripts: ['HIRAGANA', 'KATAKANA', 'KANJI', 'LATIN_PROPER'], allowed_latin_tokens: ['A'] });
    expect(run(ex, 'Aさんはブラジル人です。').result_code).toBe('EXACT_MATCH');
  });
  it('TC-20 forma ます onde se pede a forma て → CONJUGATION_ERROR', () => {
    const ex = exercise('食べてください。', 'たべてください。', { target_slots: [{ slot_id: 'te', role: 'VERB_CONJUGATION', expected: ['食べて'], expected_kana: ['たべて'], target_lemma: '食べる', required: true, validation_mode: 'INFLECTION', ambiguity_policy: 'NEEDS_REVIEW' }] });
    expect(run(ex, '食べますください。').result_code).toBe('CONJUGATION_ERROR');
  });
  it('TC-21 composição do IME incompleta → recusada (vira HTTP 422 no Nest)', () => {
    const ex = book();
    expect(() => correct({ exercise: ex, request: ime(ex, 'きょうは', false), learner: { mastered_kanji: [] }, server_hint_count: 0, analyzer }))
      .toThrowError(expect.objectContaining({ code: 'IME_COMPOSITION_INCOMPLETE' }) as unknown as Error);
  });
});

describe('7.4 Slots avançados, morfologia e revisão espaçada', () => {
  it('TC-24 resposta certa com dica registrada no servidor → HARD', () => {
    expect(run(book(), 'これは本です。', { hints: 1 }).suggested_srs_rating).toBe('HARD');
  });
  it('TC-25 slot obrigatório com SKIPPED_OPTIONAL → recusado, alvo 0', () => {
    const r = aggregateTarget([{ slot_id: 's', role: 'TIME_PARTICLE', status: 'SKIPPED_OPTIONAL', required: true, expected_texts: ['に'], analysis_fallback: false }]);
    expect(r.invalid).toBe(true);
    expect(r.target_ok).toBe(false);
    expect(validateFile('correction/slot-evaluation.schema.json', { slot_id: 's', role: 'TIME_PARTICLE', status: 'SKIPPED_OPTIONAL', required: true, expected_texts: ['に'], analysis_fallback: false }).valid).toBe(false);
    expect(validateFile('correction/slot-evaluation.schema.json', { slot_id: 's', role: 'TIME_PARTICLE', status: 'SKIPPED_OPTIONAL', required: false, expected_texts: ['に'], analysis_fallback: false }).valid).toBe(true);
  });
  it('TC-26 slot opcional omitido → alvo 1', () => {
    const r = aggregateTarget([{ slot_id: 's', role: 'TIME_PARTICLE', status: 'SKIPPED_OPTIONAL', required: false, expected_texts: ['に'], analysis_fallback: false }]);
    expect(r.target_score).toBe(1);
  });
  it('TC-27 lacuna isolada vazia → PARTICLE_OMITTED sem exceção', () => {
    const slot: TargetSlot = { slot_id: 'cloze', role: 'OBJECT_PARTICLE', expected: ['を'], required: true, validation_mode: 'MORPHOLOGICAL', ambiguity_policy: 'NEEDS_REVIEW' };
    expect(evaluateParticleSlot([], slot, '').slotResult.status).toBe('PARTICLE_OMITTED');
  });
  it('TC-28 partícula certa mas o resto da frase diverge → UNMATCHED_STRUCTURE', () => {
    const r = run(wakeUp(), '7時に寝ます。');
    expect(r.slot_results[0]!.status).toBe('UNMATCHED_STRUCTURE');
  });
  it('TC-29 o analisador divide 7時 em 7 + 時 e a âncora é reconhecida', () => {
    const toks = analyzer.analyze('7時に起きます');
    expect(toks.slice(0, 2).map((t) => t.surface)).toEqual(['7', '時']);
    expect(matchSequence(toks, 0, '7時', '7じ')).toBe(1);
  });
  it('TC-30 palavra entre a âncora e o verbo → UNMATCHED_STRUCTURE, não PARTICLE_OMITTED', () => {
    expect(run(wakeUp(), '7時毎日起きます。').slot_results[0]!.status).toBe('UNMATCHED_STRUCTURE');
  });
  it('TC-31 EXACT_TOKEN compara superfície literal', () => {
    const slot: TargetSlot = { slot_id: 'desu', role: 'CUSTOM_GRAMMAR_SLOT', expected: ['です'], required: true, preceding_anchor: '学生', validation_mode: 'EXACT_TOKEN', ambiguity_policy: 'FAIL_TARGET' };
    expect(evaluateExactTokenSlot(analyzer.analyze('学生です'), slot, '学生です').slotResult.status).toBe('PASSED');
    expect(evaluateExactTokenSlot(analyzer.analyze('学生でした'), slot, '学生でした').slotResult.status).toBe('UNMATCHED_STRUCTURE');
  });
  it('TC-32 slot de conjugação enviado ao avaliador de partículas → configuração recusada', () => {
    const slot: TargetSlot = { slot_id: 'te', role: 'VERB_CONJUGATION', expected: ['食べて'], target_lemma: '食べる', required: true, validation_mode: 'INFLECTION', ambiguity_policy: 'NEEDS_REVIEW' };
    expect(() => evaluateParticleSlot(analyzer.analyze('食べて'), slot, '食べて')).toThrow(SlotConfigError);
  });
  it('TC-33 modo de entrada não permitido → recusado', () => {
    const ex = book();
    const { composition_completed: _c, ...rest } = ime(ex, 'x') as { composition_completed?: boolean; raw_input: string; attempt_id: string; exercise_session_id: string; exercise_id: string; content_version: number; client_submitted_at: string };
    void _c;
    const req = { ...rest, input_mode: 'TEXT_LATIN_ALLOWED' as const };
    expect(() => correct({ exercise: ex, request: req, learner: { mastered_kanji: [] }, server_hint_count: 0, analyzer })).toThrow(CorrectionGateError);
  });
  it('TC-36 o cliente não informa dicas: vale a contagem do servidor', () => {
    const ex = book();
    expectInvalid('CorrectionRequest', { ...ime(ex, 'これは本です。'), hints_used: 0 });
    expect(run(ex, 'これは本です。', { hints: 1 }).suggested_srs_rating).toBe('HARD');
  });
  it('TC-37 NEEDS_REVIEW → srs_eligible false', () => {
    const r = run(wakeUp(), '毎日8時に寝ます。');
    expect(r.result_code).toBe('NEEDS_REVIEW');
    expect(r.srs_eligible).toBe(false);
    expect(r.suggested_srs_rating).toBeUndefined();
  });
});

describe('Novos casos da v1.2', () => {
  const coffee = (skill: 'PRODUCTION' | 'KANA') => exercise('コーヒーをのみます。', 'こーひーをのみます。', {
    orthography_mode: skill === 'KANA' ? 'STRICT' : 'TEACHING_FLEXIBLE',
    accepted_variants: skill === 'KANA' ? [] : [{ variant_id: 'v-kata', condition_pt: 'Palavra de katakana em hiragana numa frase.', acceptance_condition: { rule_type: 'KATAKANA_AS_HIRAGANA', allowed_for_skills: ['PRODUCTION', 'GRAMMAR'] }, target_score_effect: 'FULL', authored_by: 'ai' }],
  }, { target_skill: skill });
  it('N01 こーひー numa frase → VALID_VARIANT, mostrando o katakana', () => {
    const r = run(coffee('PRODUCTION'), 'こーひーをのみます。');
    expect(r.result_code).toBe('VALID_VARIANT');
    expect(r.canonical_answer).toBe('コーヒーをのみます。');
    expect(r.feedback_pt).toContain('コーヒーをのみます。');
  });
  it('N02 こーひー num treino de katakana → ORTHOGRAPHY_ERROR', () => {
    expect(run(coffee('KANA'), 'こーひーをのみます。').result_code).toBe('ORTHOGRAPHY_ERROR');
  });
  const park = (variants = true) => exercise('公園で走ります。', 'こうえんではしります。', {
    target_slots: [{ slot_id: 'loc-de', role: 'LOCATION_ACTION_PARTICLE', expected: ['で'], required: true, preceding_anchor: '公園', preceding_anchor_kana: 'こうえん', following_anchor: '走ります', following_anchor_kana: 'はしります', validation_mode: 'MORPHOLOGICAL', ambiguity_policy: 'NEEDS_REVIEW' }],
    accepted_variants: variants ? [{ variant_id: 'v-kana-park', condition_pt: 'Kana antes de dominar os kanji.', acceptance_condition: { rule_type: 'KANA_BEFORE_KANJI_TAUGHT', requires_kanji_not_yet_taught: ['公', '園', '走'] }, target_score_effect: 'FULL', authored_by: 'ai' }] : [],
  });
  it('N03 frase só em kana com âncora em kanji: a partícula é achada pela leitura', () => {
    const slot = park().answer_policy!.target_slots[0]!;
    const out = evaluateParticleSlot(analyzer.analyze('こうえんではしります。'), slot, 'こうえんではしります。');
    expect(out.slotResult.status).toBe('PASSED');
    expect(out.slotResult.analysis_fallback).toBe(true);
    expect(run(park(), 'こうえんではしります。').result_code).toBe('VALID_VARIANT');
  });
  it('N04 frase em kana com a partícula errada → PARTICLE_ERROR', () => {
    expect(run(park(false), 'こうえんにはしります。').result_code).toBe('PARTICLE_ERROR');
  });
  it('N05 kana para um kanji que o aluno já domina → ORTHOGRAPHY_ERROR', () => {
    expect(run(book(), 'これはほんです。', { mastered: ['本'] }).result_code).toBe('ORTHOGRAPHY_ERROR');
  });
  it('N06 variante proibida → CONTEXT_MISMATCH', () => {
    const ex = exercise('うみでおよぎます。', 'うみでおよぎます。', { forbidden_variants: ['うみにおよぎます。'] });
    expect(run(ex, 'うみにおよぎます。').result_code).toBe('CONTEXT_MISMATCH');
  });
  it('N07 resultado registra os perfis de normalização e de analisador', () => {
    const r = run(book(), 'これは本です。');
    expect(r.normalization_profile).toBe('jp-norm-v1.2.0');
    expect(r.analyzer_profile).toMatch(/^kuromoji@0\.1\.2/);
  });
  it('N08 escolha múltipla e ordenação passam pelo mesmo resultado', () => {
    const ex = exercise('を', 'を', {}, { exercise_type: 'PARTICLE_CLOZE', input_modes: ['MULTIPLE_CHOICE'], options: [{ id: 'a', text: 'を', is_correct: true }, { id: 'b', text: 'に', is_correct: false }] });
    const base = { attempt_id: crypto.randomUUID(), exercise_session_id: 's', exercise_id: ex.id, content_version: 1, client_submitted_at: NOW.toISOString() };
    const wrong = correct({ exercise: ex, request: { ...base, input_mode: 'MULTIPLE_CHOICE', selected_option_id: 'b' }, learner: { mastered_kanji: [] }, server_hint_count: 0, analyzer, now: NOW });
    expectResult(wrong);
    expect(wrong.result_code).toBe('PARTICLE_ERROR');
    const ord = exercise('わたしは日本語をべんきょうしています。', 'わたしはにほんごをべんきょうしています。', {}, { exercise_type: 'SENTENCE_ORDERING', input_modes: ['TOKEN_ORDER'], order_tokens: ['わたしは', '日本語を', 'べんきょうして', 'います'] });
    const ok = correct({ exercise: ord, request: { ...base, exercise_id: ord.id, input_mode: 'TOKEN_ORDER', ordered_tokens: ['わたしは', '日本語を', 'べんきょうして', 'います'] }, learner: { mastered_kanji: [] }, server_hint_count: 0, analyzer, now: NOW });
    expectResult(ok);
    expect(ok.result_code).toBe('EXACT_MATCH');
  });
});
