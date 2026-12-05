// Regras que o JSON Schema não consegue expressar (seção 3.6 do CONTRATO.md).
import type { ExerciseDefinition, TextItem } from './generated/types.ts';
import { countVisibleCharacters, isKanjiChar } from './text.ts';

export type SemanticIssueCode =
  | 'REQUIRED_NOT_IN_TARGET'
  | 'OPTIONAL_NOT_IN_TARGET'
  | 'REQUIRED_AND_OPTIONAL_OVERLAP'
  | 'RUBRIC_WEIGHTS_NOT_ONE'
  | 'ANCHOR_KANA_MISSING'
  | 'DUPLICATE_OPTION_ID'
  | 'CHOICE_CANONICAL_MISMATCH'
  | 'ORDER_CANONICAL_MISMATCH'
  | 'DUPLICATE_SLOT_ID'
  | 'DUPLICATE_VARIANT_ID'
  | 'TEXT_CHARACTER_COUNT_MISMATCH'
  | 'TEXT_QUESTION_OPTION_UNKNOWN';

export interface SemanticIssue { code: SemanticIssueCode; path: string; message_pt: string }

const dupes = (xs: string[]) => xs.filter((x, i) => xs.indexOf(x) !== i);
const hasKanji = (s?: string) => !!s && [...s].some(isKanjiChar);

export function validateExerciseSemantics(ex: ExerciseDefinition): SemanticIssue[] {
  const issues: SemanticIssue[] = [];
  const p = ex.answer_policy;
  if (p) {
    const target = new Set(p.target_feature_ids);
    for (const f of p.required_feature_ids) if (!target.has(f)) issues.push({ code: 'REQUIRED_NOT_IN_TARGET', path: '/answer_policy/required_feature_ids', message_pt: `${f} é obrigatório mas não está em target_feature_ids.` });
    for (const f of p.optional_feature_ids) if (!target.has(f)) issues.push({ code: 'OPTIONAL_NOT_IN_TARGET', path: '/answer_policy/optional_feature_ids', message_pt: `${f} é opcional mas não está em target_feature_ids.` });
    for (const f of p.optional_feature_ids) if (p.required_feature_ids.includes(f)) issues.push({ code: 'REQUIRED_AND_OPTIONAL_OVERLAP', path: '/answer_policy', message_pt: `${f} não pode ser obrigatório e opcional ao mesmo tempo.` });
    const r = p.rubric;
    const sum = r.meaning_weight + r.target_grammar_weight + r.general_grammar_weight + r.orthography_weight;
    if (Math.abs(sum - 1) > 1e-9) issues.push({ code: 'RUBRIC_WEIGHTS_NOT_ONE', path: '/answer_policy/rubric', message_pt: `Os pesos da rubrica somam ${sum}, e precisam somar 1.` });
    p.target_slots.forEach((s, i) => {
      if (hasKanji(s.preceding_anchor) && !s.preceding_anchor_kana) issues.push({ code: 'ANCHOR_KANA_MISSING', path: `/answer_policy/target_slots/${i}`, message_pt: `A âncora「${s.preceding_anchor}」tem kanji e precisa de preceding_anchor_kana.` });
      if (hasKanji(s.following_anchor) && !s.following_anchor_kana) issues.push({ code: 'ANCHOR_KANA_MISSING', path: `/answer_policy/target_slots/${i}`, message_pt: `A âncora「${s.following_anchor}」tem kanji e precisa de following_anchor_kana.` });
    });
    for (const d of dupes(p.target_slots.map((s) => s.slot_id))) issues.push({ code: 'DUPLICATE_SLOT_ID', path: '/answer_policy/target_slots', message_pt: `slot_id repetido: ${d}` });
    for (const d of dupes(p.accepted_variants.map((v) => v.variant_id))) issues.push({ code: 'DUPLICATE_VARIANT_ID', path: '/answer_policy/accepted_variants', message_pt: `variant_id repetido: ${d}` });
  }
  if (ex.options) {
    for (const d of dupes(ex.options.map((o) => o.id))) issues.push({ code: 'DUPLICATE_OPTION_ID', path: '/options', message_pt: `id de opção repetido: ${d}` });
    const correct = ex.options.find((o) => o.is_correct);
    if (ex.input_modes.includes('MULTIPLE_CHOICE') && correct && correct.text !== ex.canonical_answer) {
      issues.push({ code: 'CHOICE_CANONICAL_MISMATCH', path: '/canonical_answer', message_pt: 'canonical_answer precisa ser o texto da opção correta.' });
    }
  }
  if (ex.order_tokens && ex.input_modes.includes('TOKEN_ORDER') && ex.order_tokens.join('') !== ex.canonical_answer.replace(/[。？！]$/u, '')) {
    issues.push({ code: 'ORDER_CANONICAL_MISMATCH', path: '/order_tokens', message_pt: 'Os blocos, na ordem certa, precisam formar canonical_answer.' });
  }
  return issues;
}

export function validateTextSemantics(t: TextItem): SemanticIssue[] {
  const issues: SemanticIssue[] = [];
  const n = countVisibleCharacters(t.text_ja);
  if (n !== t.character_count) issues.push({ code: 'TEXT_CHARACTER_COUNT_MISMATCH', path: '/character_count', message_pt: `character_count é ${t.character_count}, mas o texto tem ${n} caracteres visíveis.` });
  t.questions.forEach((q, i) => {
    if (!q.options.some((o) => o.id === q.correct_option_id)) issues.push({ code: 'TEXT_QUESTION_OPTION_UNKNOWN', path: `/questions/${i}`, message_pt: 'correct_option_id não está entre as opções.' });
  });
  return issues;
}
