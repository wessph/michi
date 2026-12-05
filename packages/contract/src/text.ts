// Utilitários de escrita japonesa usados pelo normalizador e pelo corretor.

export const isHiraganaChar = (c: string) => /^[ぁ-ゖゝゞ]$/u.test(c);
export const isKatakanaChar = (c: string) => /^[ァ-ヺヽヾ]$/u.test(c);
export const isProlongedMark = (c: string) => c === 'ー';
export const isKanjiChar = (c: string) => /^\p{Script=Han}$/u.test(c);
export const isLatinChar = (c: string) => /^[A-Za-z]$/u.test(c);
export const isDigitChar = (c: string) => /^[0-9]$/u.test(c);
export const isKanaChar = (c: string) => isHiraganaChar(c) || isKatakanaChar(c) || isProlongedMark(c);

/** Katakana → hiragana, caractere a caractere. ー é mantido (こーひー). */
export function toHiragana(s: string): string {
  let out = '';
  for (const c of s) {
    const cp = c.codePointAt(0)!;
    out += cp >= 0x30a1 && cp <= 0x30f6 ? String.fromCodePoint(cp - 0x60) : c;
  }
  return out;
}

export function kanjiSet(s: string): Set<string> {
  return new Set([...s].filter(isKanjiChar));
}

export function countKatakana(s: string): number {
  return [...s].filter(isKatakanaChar).length;
}

/** Sequências latinas contíguas (palavras em romaji ou siglas). */
export function latinRuns(s: string): string[] {
  return s.match(/[A-Za-z]+/g) ?? [];
}

/** Conta caracteres visíveis por codepoint, sem espaços. Usado em TextItem.character_count. */
export function countVisibleCharacters(s: string): number {
  return [...s].filter((c) => !/\s/u.test(c)).length;
}

/** Distância de edição por codepoint. */
export function editDistance(a: string, b: string): number {
  const x = [...a];
  const y = [...b];
  const prev = Array.from({ length: y.length + 1 }, (_, i) => i);
  for (let i = 1; i <= x.length; i++) {
    let diag = prev[0]!;
    prev[0] = i;
    for (let j = 1; j <= y.length; j++) {
      const tmp = prev[j]!;
      prev[j] = Math.min(prev[j]! + 1, prev[j - 1]! + 1, diag + (x[i - 1] === y[j - 1] ? 0 : 1));
      diag = tmp;
    }
  }
  return prev[y.length]!;
}
