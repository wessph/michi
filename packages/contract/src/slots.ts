// Avaliação de slots (seção 5 do CONTRATO.md): partículas, flexão e token exato.
import type { CorrectionErrorDetail, ResultCode, SlotEvaluationResult, SlotRole, TargetSlot } from './generated/types.ts';
import type { MorphToken } from './morph.ts';
import { toHiragana } from './text.ts';

export const PARTICLE_ROLES: readonly SlotRole[] = [
  'TOPIC_PARTICLE', 'SUBJECT_PARTICLE', 'OBJECT_PARTICLE', 'TIME_PARTICLE', 'DESTINATION_PARTICLE',
  'LOCATION_ACTION_PARTICLE', 'COMPANION_PARTICLE', 'POSSESSIVE_PARTICLE',
];
export const INFLECTION_ROLES: readonly SlotRole[] = ['VERB_CONJUGATION', 'ADJECTIVE_CONJUGATION'];

/** Partículas reconhecidas na verificação por leitura (fallback), da mais longa para a mais curta. */
const KNOWN_PARTICLES = ['から', 'まで', 'より', 'には', 'では', 'へは', 'とは', 'は', 'が', 'を', 'に', 'で', 'と', 'へ', 'も', 'の', 'や', 'か', 'ね', 'よ'];

export class SlotConfigError extends Error {
  constructor(public code: 'SLOT_ROLE_NOT_PARTICLE' | 'SLOT_ROLE_NOT_INFLECTION' | 'SLOT_MODE_MISMATCH', message: string) {
    super(message);
  }
}

export interface SlotOutcome { slotResult: SlotEvaluationResult; error?: CorrectionErrorDetail }

/**
 * Procura `target` (superfície) ou `targetKana` (leitura) a partir do token `from`, juntando tokens.
 * Devolve o índice do último token da sequência ou -1. Resolve 7時 = 7 + 時 e 起きます = 起き + ます.
 */
export function matchSequence(tokens: MorphToken[], from: number, target?: string, targetKana?: string, lemma?: boolean): number {
  if (!target && !targetKana) return -1;
  const kana = targetKana ? toHiragana(targetKana) : undefined;
  if (lemma && target && tokens[from] && tokens[from]!.lemma === target) return from;
  let surf = '';
  let read = '';
  for (let j = from; j < tokens.length; j++) {
    surf += tokens[j]!.surface;
    read += tokens[j]!.reading;
    const hs = toHiragana(surf);
    if ((target && surf === target) || (kana && (hs === kana || read === kana))) return j;
    const longest = Math.max(target?.length ?? 0, kana?.length ?? 0);
    if (surf.length > longest && read.length > longest) break;
  }
  return -1;
}

function anchorCandidates(tokens: MorphToken[], anchor?: string, anchorKana?: string) {
  const out: { startTok: number; endTok: number }[] = [];
  for (let i = 0; i < tokens.length; i++) {
    const end = matchSequence(tokens, i, anchor, anchorKana);
    if (end >= 0) { out.push({ startTok: i, endTok: end }); i = end; }
  }
  return out;
}

function followingAt(tokens: MorphToken[], k: number, slot: TargetSlot): number {
  return matchSequence(tokens, k, slot.following_anchor, slot.following_anchor_kana, true);
}

function followingAfter(tokens: MorphToken[], from: number, slot: TargetSlot): boolean {
  for (let k = from; k < tokens.length; k++) if (followingAt(tokens, k, slot) >= 0) return true;
  return false;
}

const codeFor = (slot: TargetSlot, failTarget: ResultCode): ResultCode =>
  slot.ambiguity_policy === 'NEEDS_REVIEW' ? 'NEEDS_REVIEW' : failTarget;

function base(slot: TargetSlot, extra: Partial<SlotEvaluationResult>): SlotEvaluationResult {
  return { slot_id: slot.slot_id, role: slot.role, required: slot.required, expected_texts: [...slot.expected], analysis_fallback: false, status: 'PASSED', ...extra };
}

const isExpected = (slot: TargetSlot, s: string) =>
  slot.expected.includes(s) || (slot.expected_kana ?? []).map(toHiragana).includes(toHiragana(s));

/** Avaliador de partículas v1.2. */
export function evaluateParticleSlot(tokens: MorphToken[], slot: TargetSlot, normalized: string): SlotOutcome {
  if (!PARTICLE_ROLES.includes(slot.role)) {
    throw new SlotConfigError('SLOT_ROLE_NOT_PARTICLE', `O slot ${slot.slot_id} (${slot.role}) não é de partícula.`);
  }
  if (slot.validation_mode !== 'MORPHOLOGICAL') {
    throw new SlotConfigError('SLOT_MODE_MISMATCH', `Slot de partícula exige MORPHOLOGICAL.`);
  }
  const exp = slot.expected.join(' ou ');
  const words = tokens.filter((t) => t.pos !== 'PUNCTUATION');

  // 1. Lacuna isolada (PARTICLE_CLOZE): sem âncoras
  if (!slot.preceding_anchor && !slot.following_anchor) {
    if (words.length === 0) {
      return { slotResult: base(slot, { status: 'PARTICLE_OMITTED' }),
        error: { span: '', start_offset: 0, end_offset: 0, error_type: 'PARTICLE_OMITTED', expected: slot.expected.join(' / '), slot_id: slot.slot_id, explanation_pt: `Nenhuma partícula foi informada. Esperava-se「${exp}」.` } };
    }
    const answer = words.map((t) => t.surface).join('');
    const span = { start_offset: words[0]!.start_offset, end_offset: words.at(-1)!.end_offset };
    if (isExpected(slot, answer)) return { slotResult: base(slot, { found_text: answer, token_start_index: words[0]!.index, token_end_index: words.at(-1)!.index }) };
    return { slotResult: base(slot, { status: 'PARTICLE_ERROR', found_text: answer }),
      error: { span: answer, ...span, error_type: 'PARTICLE_ERROR', expected: slot.expected.join(' / '), slot_id: slot.slot_id, explanation_pt: `A partícula「${answer}」não é a esperada neste contexto. Use「${exp}」.` } };
  }

  // 2. Candidatos pela âncora anterior (superfície ou leitura em kana)
  const candidates = anchorCandidates(tokens, slot.preceding_anchor, slot.preceding_anchor_kana);

  // 3. Desambiguação pela âncora seguinte, que pode vir logo depois ou após até dois tokens de partícula
  let resolved = candidates;
  if (candidates.length > 1 && (slot.following_anchor || slot.following_anchor_kana)) {
    const filtered = candidates.filter((c) =>
      [c.endTok + 1, c.endTok + 2, c.endTok + 3].some((k, n) =>
        k < tokens.length && followingAt(tokens, k, slot) >= 0 && tokens.slice(c.endTok + 1, c.endTok + 1 + n).every((t) => t.pos === 'PARTICLE')));
    if (filtered.length === 1) resolved = filtered;
  }

  // 4. Ambiguidade real
  if (resolved.length > 1) {
    const r = resolved[0]!;
    return { slotResult: base(slot, { status: 'AMBIGUOUS_ANCHOR' }),
      error: { span: slot.preceding_anchor ?? '', start_offset: tokens[r.startTok]!.start_offset, end_offset: tokens[r.endTok]!.end_offset,
        error_type: codeFor(slot, 'CONTEXT_MISMATCH'), slot_id: slot.slot_id, explanation_pt: 'Não foi possível saber a qual trecho da frase a partícula se refere.' } };
  }

  // 5. Âncora anterior ausente: nunca PASSED
  if (resolved.length === 0) {
    return { slotResult: base(slot, { status: 'UNMATCHED_STRUCTURE' }),
      error: { span: normalized, start_offset: 0, end_offset: normalized.length, error_type: codeFor(slot, 'CONTEXT_MISMATCH'), slot_id: slot.slot_id,
        explanation_pt: `A estrutura esperada com「${slot.preceding_anchor}」não foi encontrada na frase.` } };
  }

  const { startTok, endTok } = resolved[0]!;
  const anchorEnd = tokens[endTok]!.end_offset;
  const next = tokens[endTok + 1];

  // Caso A: fim da frase ou a âncora seguinte vem colada à anterior → partícula omitida
  if (!next || next.pos === 'PUNCTUATION' || followingAt(tokens, endTok + 1, slot) >= 0) {
    return { slotResult: base(slot, { status: 'PARTICLE_OMITTED', token_start_index: startTok, token_end_index: endTok }),
      error: { span: normalized.slice(tokens[startTok]!.start_offset, next && next.pos !== 'PUNCTUATION' ? next.end_offset : anchorEnd),
        start_offset: tokens[startTok]!.start_offset, end_offset: next && next.pos !== 'PUNCTUATION' ? next.end_offset : anchorEnd,
        error_type: 'PARTICLE_OMITTED', expected: slot.expected.join(' / '), slot_id: slot.slot_id,
        explanation_pt: `Neste exercício, a partícula「${exp}」depois de「${slot.preceding_anchor}」é obrigatória.` } };
  }

  // Identifica a partícula encontrada
  let found: string | null = null;
  let foundEndTok = endTok + 1;
  let fallback = false;
  if (next.pos === 'PARTICLE') {
    const second = tokens[endTok + 2];
    const pair = second && second.pos === 'PARTICLE' ? next.surface + second.surface : null;
    if (pair && isExpected(slot, pair)) { found = pair; foundEndTok = endTok + 2; } else found = next.surface;
  } else {
    // Verificação por leitura: a análise de frases só em kana costuma errar (で lido como だ). Prioriza a esperada.
    const rest = normalized.slice(anchorEnd).replace(/^ /, '');
    const expectedHit = [...slot.expected, ...(slot.expected_kana ?? [])].sort((a, b) => b.length - a.length).find((p) => rest.startsWith(p) && rest.length > p.length);
    const knownHit = KNOWN_PARTICLES.find((p) => rest.startsWith(p) && rest.length > p.length);
    found = expectedHit ?? knownHit ?? null;
    fallback = found !== null;
  }
  const foundStart = next.start_offset;
  const foundEnd = fallback ? anchorEnd + (normalized.slice(anchorEnd).startsWith(' ') ? 1 : 0) + found!.length : tokens[foundEndTok]!.end_offset;

  // Caso B: veio outra palavra no lugar da partícula
  if (found === null) {
    return { slotResult: base(slot, { status: 'UNMATCHED_STRUCTURE', found_text: next.surface, token_start_index: next.index, token_end_index: next.index }),
      error: { span: next.surface, start_offset: next.start_offset, end_offset: next.end_offset, error_type: codeFor(slot, 'WORD_ORDER_ERROR'),
        expected: slot.expected.join(' / '), slot_id: slot.slot_id, explanation_pt: `Depois de「${slot.preceding_anchor}」a frase não segue a estrutura esperada.` } };
  }

  // v1.2 (TC-28): com âncora seguinte definida, ela precisa aparecer depois da partícula
  if ((slot.following_anchor || slot.following_anchor_kana) && !fallback && !followingAfter(tokens, foundEndTok + 1, slot)) {
    return { slotResult: base(slot, { status: 'UNMATCHED_STRUCTURE', found_text: found, token_start_index: next.index, token_end_index: foundEndTok }),
      error: { span: normalized.slice(foundStart), start_offset: foundStart, end_offset: normalized.length, error_type: codeFor(slot, 'CONTEXT_MISMATCH'),
        slot_id: slot.slot_id, explanation_pt: `A parte depois de「${slot.preceding_anchor}${found}」não corresponde ao que o exercício pede.` } };
  }

  // Caso C: partícula errada
  if (!isExpected(slot, found)) {
    const forbidden = (slot.forbidden ?? []).includes(found);
    return { slotResult: base(slot, { status: 'PARTICLE_ERROR', found_text: found, token_start_index: next.index, token_end_index: foundEndTok, analysis_fallback: fallback }),
      error: { span: found, start_offset: foundStart, end_offset: foundEnd, error_type: 'PARTICLE_ERROR', expected: slot.expected.join(' / '), slot_id: slot.slot_id,
        explanation_pt: forbidden ? `A partícula「${found}」não cumpre esta função aqui. Use「${exp}」.` : `Depois de「${slot.preceding_anchor}」esperava-se「${exp}」, mas veio「${found}」.` } };
  }

  // Caso D: correta
  return { slotResult: base(slot, { found_text: found, token_start_index: next.index, token_end_index: fallback ? next.index : foundEndTok, analysis_fallback: fallback }) };
}

/** Avaliador de flexão (VERB_CONJUGATION / ADJECTIVE_CONJUGATION), nunca o de partículas. */
export function evaluateInflectionSlot(tokens: MorphToken[], slot: TargetSlot, normalized: string): SlotOutcome {
  if (!INFLECTION_ROLES.includes(slot.role)) throw new SlotConfigError('SLOT_ROLE_NOT_INFLECTION', `O slot ${slot.slot_id} não é de flexão.`);
  if (slot.validation_mode !== 'INFLECTION') throw new SlotConfigError('SLOT_MODE_MISMATCH', 'Slot de flexão exige INFLECTION.');
  const i = tokens.findIndex((t) => t.lemma === slot.target_lemma && (t.pos === 'VERB' || t.pos === 'ADJECTIVE'));
  if (i < 0) {
    if (slot.expected.some((e) => normalized.includes(e)) || (slot.expected_kana ?? []).some((e) => toHiragana(normalized).includes(toHiragana(e)))) {
      return { slotResult: base(slot, { analysis_fallback: true, found_text: slot.expected[0] }) };
    }
    return { slotResult: base(slot, { status: 'UNMATCHED_STRUCTURE' }),
      error: { span: normalized, start_offset: 0, end_offset: normalized.length, error_type: codeFor(slot, 'CONTEXT_MISMATCH'), slot_id: slot.slot_id,
        explanation_pt: `O verbo ou adjetivo「${slot.target_lemma}」não foi encontrado.` } };
  }
  let j = i;
  let form = tokens[i]!.surface;
  while (tokens[j + 1] && (tokens[j + 1]!.pos === 'AUXILIARY' || (tokens[j + 1]!.pos === 'PARTICLE' && ['て', 'で'].includes(tokens[j + 1]!.surface)))) {
    j++;
    form += tokens[j]!.surface;
    if (isExpected(slot, form)) break;
  }
  if (isExpected(slot, form)) return { slotResult: base(slot, { found_text: form, token_start_index: i, token_end_index: j }) };
  return { slotResult: base(slot, { status: 'CONJUGATION_ERROR', found_text: form, token_start_index: i, token_end_index: j }),
    error: { span: form, start_offset: tokens[i]!.start_offset, end_offset: tokens[j]!.end_offset, error_type: 'CONJUGATION_ERROR', expected: slot.expected.join(' / '),
      slot_id: slot.slot_id, explanation_pt: `A forma「${form}」não é a pedida. Use「${slot.expected.join(' ou ')}」.` } };
}

/** Token exato (CUSTOM_GRAMMAR_SLOT + EXACT_TOKEN): sequência literal de superfícies, sem leitura nem lema. */
export function evaluateExactTokenSlot(tokens: MorphToken[], slot: TargetSlot, normalized: string): SlotOutcome {
  if (slot.validation_mode !== 'EXACT_TOKEN') throw new SlotConfigError('SLOT_MODE_MISMATCH', 'Slot exige EXACT_TOKEN.');
  let start = 0;
  if (slot.preceding_anchor) {
    const c = anchorCandidates(tokens, slot.preceding_anchor);
    if (c.length !== 1) {
      return { slotResult: base(slot, { status: c.length ? 'AMBIGUOUS_ANCHOR' : 'UNMATCHED_STRUCTURE' }),
        error: { span: normalized, start_offset: 0, end_offset: normalized.length, error_type: codeFor(slot, 'CONTEXT_MISMATCH'), slot_id: slot.slot_id, explanation_pt: 'A estrutura esperada não foi encontrada.' } };
    }
    start = c[0]!.endTok + 1;
  }
  for (const e of slot.expected) {
    let acc = '';
    for (let j = start; j < tokens.length && acc.length < e.length; j++) {
      acc += tokens[j]!.surface;
      if (acc === e) return { slotResult: base(slot, { found_text: e, token_start_index: start, token_end_index: j }) };
      if (!slot.preceding_anchor && acc.length >= e.length) { start++; j = start - 1; acc = ''; }
    }
  }
  return { slotResult: base(slot, { status: 'UNMATCHED_STRUCTURE' }),
    error: { span: normalized, start_offset: 0, end_offset: normalized.length, error_type: codeFor(slot, 'CONTEXT_MISMATCH'), slot_id: slot.slot_id,
      explanation_pt: `Esperava-se「${slot.expected.join(' ou ')}」exatamente.` } };
}

export function evaluateSlot(tokens: MorphToken[], slot: TargetSlot, normalized: string): SlotOutcome {
  if (slot.validation_mode === 'INFLECTION') return evaluateInflectionSlot(tokens, slot, normalized);
  if (slot.validation_mode === 'EXACT_TOKEN') return evaluateExactTokenSlot(tokens, slot, normalized);
  return evaluateParticleSlot(tokens, slot, normalized);
}

/** Invariante 5.1: slot obrigatório fora de PASSED zera o alvo. SKIPPED_OPTIONAL em slot obrigatório é inválido. */
export function aggregateTarget(results: SlotEvaluationResult[]): { target_score: number; target_ok: boolean; invalid: boolean } {
  let invalid = false;
  for (const r of results) {
    if (r.required && r.status === 'SKIPPED_OPTIONAL') invalid = true;
  }
  const ok = !invalid && results.every((r) => !r.required || r.status === 'PASSED');
  return { target_score: ok ? 1 : 0, target_ok: ok, invalid };
}
