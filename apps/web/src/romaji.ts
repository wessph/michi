// Optional romaji → kana converter for the Japanese field (Hepburn and common keyboard spellings).
const V: Record<string, string> = { a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お' };
const T: Record<string, string> = {
  ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ', ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご',
  sa: 'さ', shi: 'し', si: 'し', su: 'す', se: 'せ', so: 'そ', za: 'ざ', ji: 'じ', zi: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ',
  ta: 'た', chi: 'ち', ti: 'ち', tsu: 'つ', tu: 'つ', te: 'て', to: 'と', da: 'だ', di: 'ぢ', du: 'づ', de: 'で', do: 'ど',
  na: 'な', ni: 'に', nu: 'ぬ', ne: 'ね', no: 'の', ha: 'は', hi: 'ひ', fu: 'ふ', hu: 'ふ', he: 'へ', ho: 'ほ',
  ba: 'ば', bi: 'び', bu: 'ぶ', be: 'べ', bo: 'ぼ', pa: 'ぱ', pi: 'ぴ', pu: 'ぷ', pe: 'ぺ', po: 'ぽ',
  ma: 'ま', mi: 'み', mu: 'む', me: 'め', mo: 'も', ya: 'や', yu: 'ゆ', yo: 'よ',
  ra: 'ら', ri: 'り', ru: 'る', re: 'れ', ro: 'ろ', wa: 'わ', wo: 'を', nn: 'ん', "n'": 'ん',
  kya: 'きゃ', kyu: 'きゅ', kyo: 'きょ', gya: 'ぎゃ', gyu: 'ぎゅ', gyo: 'ぎょ', sha: 'しゃ', shu: 'しゅ', sho: 'しょ', she: 'しぇ',
  sya: 'しゃ', syu: 'しゅ', syo: 'しょ', ja: 'じゃ', ju: 'じゅ', jo: 'じょ', je: 'じぇ', jya: 'じゃ', jyu: 'じゅ', jyo: 'じょ',
  cha: 'ちゃ', chu: 'ちゅ', cho: 'ちょ', che: 'ちぇ', tya: 'ちゃ', tyu: 'ちゅ', tyo: 'ちょ', nya: 'にゃ', nyu: 'にゅ', nyo: 'にょ',
  hya: 'ひゃ', hyu: 'ひゅ', hyo: 'ひょ', bya: 'びゃ', byu: 'びゅ', byo: 'びょ', pya: 'ぴゃ', pyu: 'ぴゅ', pyo: 'ぴょ',
  mya: 'みゃ', myu: 'みゅ', myo: 'みょ', rya: 'りゃ', ryu: 'りゅ', ryo: 'りょ',
  fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ', ti_: 'てぃ', thi: 'てぃ', dhi: 'でぃ', vu: 'ゔ', va: 'ゔぁ', vi: 'ゔぃ', ve: 'ゔぇ', vo: 'ゔぉ',
  xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ', xtu: 'っ', xtsu: 'っ', xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ',
  la: 'ぁ', li: 'ぃ', lu: 'ぅ', le: 'ぇ', lo: 'ぉ', ltu: 'っ', lya: 'ゃ', lyu: 'ゅ', lyo: 'ょ',
  '-': 'ー', ',': '、', '.': '。', '?': '？', '!': '！',
};

const toKatakana = (s: string) => s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));

/**
 * Converts the latin part of `input`. With `final` false, a trailing incomplete syllable stays in latin
 * (the learner is still typing it); with `final` true, a lone trailing n becomes ん.
 */
export function romajiToKana(input: string, opts: { katakana?: boolean; final?: boolean } = {}): string {
  let out = '';
  let i = 0;
  const s = input;
  while (i < s.length) {
    const c = s[i]!.toLowerCase();
    if (!/[a-z'\-,.?!]/.test(c)) { out += s[i]; i++; continue; }
    // double consonant → っ
    const n2 = s[i + 1]?.toLowerCase();
    if (c === n2 && /[bcdfghjkmpqrstvwxyz]/.test(c)) { out += 'っ'; i++; continue; }
    if (c === 't' && n2 === 'c' && s[i + 2]?.toLowerCase() === 'h') { out += 'っ'; i++; continue; }
    // n before a consonant (not y, not n) → ん
    if (c === 'n' && n2 && /[bcdfghjkmpqrstvwxz]/.test(n2)) { out += 'ん'; i++; continue; }
    if (V[c]) { out += V[c]; i++; continue; }
    let hit = '';
    for (const len of [4, 3, 2, 1]) {
      const chunk = s.slice(i, i + len).toLowerCase();
      if (T[chunk] && !chunk.endsWith('_')) { hit = chunk; break; }
    }
    if (hit) {
      // "n" + vowel is handled by the table (na, ni…); "nn" only when not followed by a vowel/y
      if (hit === 'nn' && /[aiueoy]/.test(s[i + 2]?.toLowerCase() ?? '')) { out += 'ん'; i += 1; continue; }
      out += T[hit]; i += hit.length; continue;
    }
    // incomplete syllable: keep the rest as typed
    const rest = s.slice(i);
    if (opts.final && /^n$/i.test(rest)) { out += 'ん'; i = s.length; continue; }
    if (!opts.final && /^[a-z']{1,3}$/i.test(rest)) { out += rest; break; }
    out += s[i]; i++;
  }
  return opts.katakana ? toKatakana(out) : out;
}

// Reading aid: kana → Hepburn romaji (shown only when the learner turns romaji on).
const PREFERRED = new Set(['shi', 'ji', 'chi', 'tsu', 'fu', 'wo', 'sha', 'shu', 'sho', 'ja', 'ju', 'jo', 'cha', 'chu', 'cho', 'di', 'du']);
const BACK: Record<string, string> = { ...Object.fromEntries(Object.entries(V).map(([r, k]) => [k, r])), ん: 'n', ー: '-', '、': ', ', '。': '.' };
for (const [r, k] of Object.entries(T)) {
  if (!/^[a-z]+$/.test(r) || r === 'nn' || /^[xl]/.test(r)) continue;
  if (!BACK[k] || PREFERRED.has(r)) BACK[k] = r;
}

export function kanaToRomaji(input: string): string {
  const s = input.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const two = s.slice(i, i + 2);
    if (s[i] === 'っ') {
      const next = BACK[s.slice(i + 1, i + 3)] ?? BACK[s[i + 1] ?? ''] ?? '';
      out += next.startsWith('ch') ? 't' : next[0] ?? '';
      continue;
    }
    if (s[i] === 'ー') { out += out.at(-1) ?? ''; continue; }
    if (BACK[two]) { out += BACK[two]; i++; continue; }
    out += BACK[s[i]!] ?? s[i];
  }
  return out;
}
