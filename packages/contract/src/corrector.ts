// Corretor de referência v1.2.1. Ordem fixa (seção 5.4 do CONTRATO.md):
// 1 portão de modalidade → 2 normalização e pontuação → 3 portão de escrita → 4 resposta exata →
// 5 variantes proibidas → 6 variantes aceitas → 7 slots → 8 ortografia → 9 revisão humana.
import type {
  AcceptedVariant, CorrectionErrorDetail, CorrectionRequest, CorrectionResult, ExerciseDefinition,
  ResultCode, SlotEvaluationResult, SrsRating,
} from './generated/types.ts';
import { NORMALIZATION_PROFILE, UNICODE_VERSION, normalizeText, referenceKey, type NormalizationPolicy } from './normalize.ts';
import type { Analyzer } from './morph.ts';
import { aggregateTarget, evaluateSlot } from './slots.ts';
import { validateExerciseSemantics } from './semantics.ts';
import { countKatakana, editDistance, isKanjiChar, isKatakanaChar, kanjiSet, latinRuns, toHiragana } from './text.ts';

export const CONTRACT_VERSION = '1.2.1' as const;

export type GateErrorCode =
  | 'IME_COMPOSITION_INCOMPLETE'
  | 'INPUT_MODE_NOT_ALLOWED'
  | 'EXERCISE_ID_MISMATCH'
  | 'CONTENT_VERSION_MISMATCH'
  | 'OPTION_NOT_FOUND'
  | 'TOKENS_NOT_PERMUTATION'
  | 'EXERCISE_POLICY_INVALID';

/** Erro de entrada recusada antes da correção. No Nest vira HTTP 422 com este código. */
export class CorrectionGateError extends Error {
  constructor(public code: GateErrorCode, message: string) { super(message); }
}

export interface LearnerCorrectionContext {
  /** Kanji (caracteres) que o aluno já domina; liberação de kana vale só para os que não domina. */
  mastered_kanji: string[];
}

export interface CorrectionInput {
  exercise: ExerciseDefinition;
  request: CorrectionRequest;
  learner: LearnerCorrectionContext;
  /** Dicas registradas pelo servidor nesta sessão para este exercício. O cliente nunca informa. */
  server_hint_count: number;
  analyzer: Analyzer;
  now?: Date;
}

const DEFAULT_POLICY: NormalizationPolicy = { spacing_mode: 'IGNORE', punctuation_mode: 'IGNORE_TERMINAL', allowed_terminal_punctuation: [] };

function choiceErrorCode(ex: ExerciseDefinition): ResultCode {
  switch (ex.exercise_type) {
    case 'PARTICLE_CLOZE': return 'PARTICLE_ERROR';
    case 'KANJI_READING': return 'READING_ERROR';
    case 'SENTENCE_ORDERING': return 'WORD_ORDER_ERROR';
    case 'VOCABULARY_CONTEXT': case 'KANA_RECOGNITION': return 'LEXICAL_ERROR';
    default: return 'CONTEXT_MISMATCH';
  }
}

/** Sugestão de nota da revisão espaçada (5.3). Nunca sugere EASY: essa nota só existe na autoavaliação. */
export function suggestSrsRating(isCorrect: boolean, resultCode: ResultCode, serverHintCount: number): { srs_eligible: boolean; suggested_srs_rating?: Exclude<SrsRating, 'EASY'> } {
  if (resultCode === 'NEEDS_REVIEW') return { srs_eligible: false };
  if (!isCorrect) return { srs_eligible: true, suggested_srs_rating: 'AGAIN' };
  return { srs_eligible: true, suggested_srs_rating: serverHintCount > 0 ? 'HARD' : 'GOOD' };
}

interface Draft {
  normalized_input: string;
  result_code: ResultCode;
  accepted_variant_id?: string;
  feedback_pt?: string;
  slot_results: SlotEvaluationResult[];
  errors: CorrectionErrorDetail[];
  target_score?: number;
}

export function correct(input: CorrectionInput): CorrectionResult {
  const { exercise: ex, request: req } = input;
  // 1. Portão de modalidade
  if (req.exercise_id !== ex.id) throw new CorrectionGateError('EXERCISE_ID_MISMATCH', 'A tentativa não é deste exercício.');
  if (req.content_version !== ex.content_version) throw new CorrectionGateError('CONTENT_VERSION_MISMATCH', 'O exercício mudou de versão; recarregue.');
  if (!ex.input_modes.includes(req.input_mode)) throw new CorrectionGateError('INPUT_MODE_NOT_ALLOWED', `Este exercício não aceita ${req.input_mode}.`);
  if (req.input_mode === 'IME_JAPANESE' && req.composition_completed !== true) {
    throw new CorrectionGateError('IME_COMPOSITION_INCOMPLETE', 'A composição do teclado japonês ainda não terminou.');
  }
  const issues = validateExerciseSemantics(ex);
  if (issues.length) throw new CorrectionGateError('EXERCISE_POLICY_INVALID', issues.map((i) => i.code).join(', '));

  let raw: string;
  let draft: Draft;
  if (req.input_mode === 'MULTIPLE_CHOICE') {
    const opt = ex.options?.find((o) => o.id === req.selected_option_id);
    if (!opt) throw new CorrectionGateError('OPTION_NOT_FOUND', 'Opção inexistente.');
    raw = opt.text;
    draft = { normalized_input: opt.text, result_code: opt.is_correct ? 'EXACT_MATCH' : choiceErrorCode(ex), slot_results: [], errors: [] };
  } else if (req.input_mode === 'TOKEN_ORDER') {
    const given = [...req.ordered_tokens].sort().join('\u0000');
    if (given !== [...(ex.order_tokens ?? [])].sort().join('\u0000')) throw new CorrectionGateError('TOKENS_NOT_PERMUTATION', 'Os blocos enviados não são os do exercício.');
    raw = req.ordered_tokens.join('');
    const ok = req.ordered_tokens.join('') === ex.order_tokens!.join('');
    draft = { normalized_input: raw, result_code: ok ? 'EXACT_MATCH' : 'WORD_ORDER_ERROR', slot_results: [], errors: [] };
  } else {
    raw = req.raw_input;
    draft = correctText(input, raw);
  }

  const isCorrect = draft.result_code === 'EXACT_MATCH' || draft.result_code === 'VALID_VARIANT';
  const target = draft.target_score ?? (isCorrect ? 1 : 0);
  const srs = suggestSrsRating(isCorrect, draft.result_code, input.server_hint_count);
  const needsReview = draft.result_code === 'NEEDS_REVIEW';
  return {
    attempt_id: req.attempt_id,
    exercise_id: ex.id,
    content_version: ex.content_version,
    answer_policy_version: ex.answer_policy?.answer_policy_version ?? '0.0.0',
    contract_version: CONTRACT_VERSION,
    normalization_profile: NORMALIZATION_PROFILE,
    analyzer_profile: input.analyzer.profile,
    unicode_version: UNICODE_VERSION,
    server_evaluated_at: (input.now ?? new Date()).toISOString(),
    raw_input: raw,
    normalized_input: draft.normalized_input,
    canonical_answer: ex.canonical_answer,
    ...(draft.accepted_variant_id ? { accepted_variant_id: draft.accepted_variant_id } : {}),
    ...(draft.feedback_pt ? { feedback_pt: draft.feedback_pt } : {}),
    is_correct: isCorrect,
    result_code: draft.result_code,
    slot_results: draft.slot_results,
    target_score: target,
    // Simplificação do corretor de referência: sem rubrica parcial ainda, a nota geral acompanha o alvo.
    overall_score: target,
    errors: draft.errors,
    confidence: 1,
    requires_human_review: needsReview,
    ...srs,
    srs_skill_type: ex.target_skill,
    server_recorded_hints_count: input.server_hint_count,
  };
}

function correctText(input: CorrectionInput, raw: string): Draft {
  const ex = input.exercise;
  const policy = ex.answer_policy!;
  const np: NormalizationPolicy = policy ?? DEFAULT_POLICY;
  // 2. Normalização e pontuação
  const n = normalizeText(raw, np);
  const out = (code: ResultCode, extra: Partial<Draft> = {}): Draft => ({ normalized_input: n.normalized_input, result_code: code, slot_results: [], errors: [], ...extra });
  if (n.comparison_key === '') return out('INCOMPLETE', { errors: [{ span: '', start_offset: 0, end_offset: 0, error_type: 'INCOMPLETE', explanation_pt: 'A resposta está vazia.' }] });
  if (n.punctuation_violation) {
    const at = n.normalized_input.length - 1;
    return out('ORTHOGRAPHY_ERROR', { errors: [{ span: n.punctuation_violation, start_offset: at, end_offset: at + 1, error_type: 'ORTHOGRAPHY_ERROR', explanation_pt: `A pontuação「${n.punctuation_violation}」não combina com esta frase.` }] });
  }

  // 3. Portão de escrita
  const key = n.comparison_key;
  const scripts = new Set(policy.allowed_scripts);
  const runs = latinRuns(key);
  const allowedLatin = new Set(scripts.has('LATIN_PROPER') ? policy.allowed_latin_tokens ?? [] : []);
  const badLatin = runs.filter((r) => !allowedLatin.has(r));
  if (badLatin.length) {
    return out('OUT_OF_SCOPE_FORM', { errors: [{ span: badLatin[0]!, start_offset: n.normalized_input.indexOf(badLatin[0]!), end_offset: n.normalized_input.indexOf(badLatin[0]!) + badLatin[0]!.length, error_type: 'OUT_OF_SCOPE_FORM', explanation_pt: 'Escreva em japonês: romaji não é aceito neste exercício.' }] });
  }
  if (ex.exercise_type === 'KANJI_READING' && [...key].some(isKanjiChar)) {
    return out('READING_ERROR', { errors: [{ span: key, start_offset: 0, end_offset: n.normalized_input.length, error_type: 'READING_ERROR', explanation_pt: 'Aqui a resposta é a leitura, escrita em kana.' }] });
  }
  if ((!scripts.has('KANJI') && [...key].some(isKanjiChar)) || (!scripts.has('DIGITS') && /[0-9]/.test(key))) {
    return out('ORTHOGRAPHY_ERROR', { errors: [{ span: key, start_offset: 0, end_offset: n.normalized_input.length, error_type: 'ORTHOGRAPHY_ERROR', explanation_pt: 'Este exercício não aceita este tipo de escrita.' }] });
  }

  const canonKey = referenceKey(ex.canonical_answer, np);
  const tokens = input.analyzer.analyze(n.normalized_input);
  const runSlots = () => policy.target_slots.map((s) => evaluateSlot(tokens, s, n.normalized_input));

  // 4. Resposta exata (os slots rodam para o relatório)
  if (key === canonKey) {
    return out('EXACT_MATCH', { slot_results: runSlots().map((o) => o.slotResult) });
  }
  // 5. Variantes proibidas
  if (policy.forbidden_variants.some((f) => referenceKey(f, np) === key)) {
    return out('CONTEXT_MISMATCH', { errors: [{ span: key, start_offset: 0, end_offset: n.normalized_input.length, error_type: 'CONTEXT_MISMATCH', explanation_pt: 'Esta forma existe, mas não serve para esta situação.' }] });
  }
  // 6. Variantes aceitas, na ordem declarada
  const variant = matchVariant(input, key, canonKey, tokens.map((t) => t.reading).join(''));
  if (variant) {
    return out('VALID_VARIANT', { accepted_variant_id: variant.variant_id, feedback_pt: `${variant.condition_pt} Forma de referência:「${ex.canonical_answer}」.`, target_score: variant.target_score_effect === 'PARTIAL' ? 0.5 : 1 });
  }
  // Leitura de kanji: qualquer outra resposta em kana é erro de leitura
  if (ex.exercise_type === 'KANJI_READING') {
    return out('READING_ERROR', { errors: [{ span: key, start_offset: 0, end_offset: n.normalized_input.length, error_type: 'READING_ERROR', expected: ex.canonical_answer, explanation_pt: `A leitura esperada é「${ex.canonical_answer}」.` }] });
  }
  // 7. Slots
  const outcomes = runSlots();
  const slotResults = outcomes.map((o) => o.slotResult);
  const errors = outcomes.flatMap((o) => (o.error ? [o.error] : []));
  const agg = aggregateTarget(slotResults);
  const firstRequiredFail = outcomes.find((o) => o.slotResult.required && o.slotResult.status !== 'PASSED');
  if (firstRequiredFail) {
    return out(firstRequiredFail.error?.error_type ?? 'NEEDS_REVIEW', { slot_results: slotResults, errors, target_score: 0 });
  }
  // 8. Ortografia: diferença pequena de kana (っ, vogal longa, dakuten) nunca é erro de digitação
  const canonReading = toHiragana(referenceKey(ex.canonical_reading_kana ?? ex.canonical_answer, np));
  const inputReading = toHiragana(tokens.filter((t) => t.pos !== 'PUNCTUATION').map((t) => t.reading).join(''));
  // 8a. Mesma leitura, escrita diferente: katakana exigido, ou kanji que o aluno já domina
  if (inputReading === canonReading) {
    const kata = countKatakana(canonKey) > countKatakana(key);
    return out('ORTHOGRAPHY_ERROR', { slot_results: slotResults, errors: [...errors, { span: key, start_offset: 0, end_offset: n.normalized_input.length, error_type: 'ORTHOGRAPHY_ERROR', expected: ex.canonical_answer,
      explanation_pt: kata ? `A leitura está certa, mas aqui a palavra precisa ir em katakana:「${ex.canonical_answer}」.` : `A leitura está certa. Use o kanji que você já estudou:「${ex.canonical_answer}」.` }], target_score: agg.target_score });
  }
  const d = editDistance(inputReading, canonReading);
  if (d > 0 && d <= 2 && canonReading.length >= 2) {
    return out('ORTHOGRAPHY_ERROR', { slot_results: slotResults, errors: [...errors, { span: key, start_offset: 0, end_offset: n.normalized_input.length, error_type: 'ORTHOGRAPHY_ERROR', expected: ex.canonical_answer, explanation_pt: `Quase: compare com「${ex.canonical_answer}」. っ pequeno, vogal longa e dakuten mudam a palavra.` }], target_score: agg.target_score });
  }
  // 9. Sem certeza: vai para revisão humana, sem tirar ponto nem mexer na revisão espaçada
  return out('NEEDS_REVIEW', { slot_results: slotResults, errors, target_score: 0 });
}

function skillAllowed(v: AcceptedVariant, ex: ExerciseDefinition): boolean {
  const skills = v.acceptance_condition.allowed_for_skills;
  return !skills || skills.includes(ex.target_skill);
}

/** Variantes: por texto (omissão de tópico, polidez, alias) ou por regra (kana no lugar de kanji, hiragana no lugar de katakana). */
function matchVariant(input: CorrectionInput, key: string, canonKey: string, inputReadingRaw: string): AcceptedVariant | null {
  const ex = input.exercise;
  const policy = ex.answer_policy!;
  const variants = policy.accepted_variants.filter((v) => skillAllowed(v, ex));
  for (const v of variants) {
    if (v.text && referenceKey(v.text, policy) === key) return v;
  }
  if (policy.orthography_mode === 'STRICT') return null;

  const kataRule = variants.find((v) => v.acceptance_condition.rule_type === 'KATAKANA_AS_HIRAGANA');
  const kanaRules = variants.filter((v) => v.acceptance_condition.rule_type === 'KANA_BEFORE_KANJI_TAUGHT');
  const missingKanji = [...kanjiSet(canonKey)].filter((k) => !kanjiSet(key).has(k));
  const kataFolded = countKatakana(canonKey) > countKatakana(key) && [...key].every((c) => !isKatakanaChar(c) || canonKey.includes(c));
  if (kataFolded && !kataRule) return null;

  if (missingKanji.length === 0) {
    if (kataFolded && toHiragana(key) === toHiragana(canonKey)) return kataRule!;
    return null;
  }
  const canonReading = toHiragana(referenceKey(ex.canonical_reading_kana ?? '', policy));
  const inputReading = toHiragana(inputReadingRaw).replace(/[。？！ ]/g, '');
  if (!canonReading || inputReading !== canonReading) return null;
  const mastered = new Set(input.learner.mastered_kanji);
  for (const v of kanaRules) {
    const allowed = new Set(v.acceptance_condition.requires_kanji_not_yet_taught ?? []);
    if (missingKanji.every((k) => allowed.has(k) && !mastered.has(k))) return v;
  }
  return null;
}
