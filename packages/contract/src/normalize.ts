// Política de normalização jp-norm-v1.2.0 (seção 4 do CONTRATO.md).
import type { PunctuationMode, SpacingMode } from './generated/types.ts';

export const NORMALIZATION_PROFILE = 'jp-norm-v1.2.0' as const;
export const UNICODE_VERSION = process.versions.unicode ?? 'unknown';

const TERMINAL_MAP: Record<string, string> = { '.': '。', '?': '？', '!': '！', '．': '。' };
const TERMINALS = new Set(['。', '？', '！']);

export interface NormalizationPolicy {
  spacing_mode: SpacingMode;
  punctuation_mode: PunctuationMode;
  allowed_terminal_punctuation: string[];
}

export interface NormalizedText {
  /** Texto guardado no resultado; os offsets de erro apontam para ele. */
  normalized_input: string;
  /** Chave de comparação: sem espaços e sem pontuação final quando a política a dispensa. */
  comparison_key: string;
  terminal: string | null;
  /** Pontuação final presente mas não autorizada (modo OPTIONAL). */
  punctuation_violation: string | null;
}

/** Passos 2 a 6: Unicode, meia largura, dígitos. Nunca converte hiragana↔katakana, っ→つ, nem remove ー. */
export function normalizeUnicode(raw: string): string {
  let s = raw.normalize('NFC');
  s = s.replace(/[･-ﾟ]+/gu, (run) => run.normalize('NFKC'));
  s = s.normalize('NFC');
  s = s.replace(/[０-９]/gu, (d) => String.fromCharCode(d.charCodeAt(0) - 0xff10 + 0x30));
  // v1.2: letras latinas de largura completa também viram ASCII (Ａ → A), para a allowlist funcionar.
  s = s.replace(/[Ａ-Ｚａ-ｚ]/gu, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
  return s;
}

export function normalizeText(raw: string, policy: NormalizationPolicy): NormalizedText {
  let s = normalizeUnicode(raw);
  // Passo 7: espaços
  s = s.replace(/\r\n/g, '\n').replace(/[　\t]/g, ' ').trim().replace(/ {2,}/g, ' ');
  s = policy.spacing_mode === 'IGNORE' ? s.replace(/[ \n]/g, '') : s.replace(/ ?\n ?/g, ' ');
  // Passo 8: pontuação final
  const lastChar = [...s].at(-1) ?? '';
  const mapped = TERMINAL_MAP[lastChar] ?? lastChar;
  let terminal: string | null = null;
  if (TERMINALS.has(mapped)) {
    terminal = mapped;
    s = s.slice(0, s.length - lastChar.length) + mapped;
  }
  let violation: string | null = null;
  let key = s.replace(/[ \n]/g, '');
  if (terminal) {
    if (policy.punctuation_mode === 'OPTIONAL') {
      if (!policy.allowed_terminal_punctuation.includes(terminal)) violation = terminal;
      key = key.slice(0, -terminal.length);
    } else if (policy.punctuation_mode === 'IGNORE_TERMINAL') {
      key = key.slice(0, -terminal.length);
    }
  }
  return { normalized_input: s, comparison_key: key, terminal, punctuation_violation: violation };
}

/** Chave de comparação de um texto de referência (gabarito ou variante), na mesma política. */
export function referenceKey(text: string, policy: NormalizationPolicy): string {
  return normalizeText(text, { ...policy, allowed_terminal_punctuation: ['。', '？', '！'] }).comparison_key;
}
