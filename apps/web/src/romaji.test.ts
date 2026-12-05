import { describe, expect, it } from 'vitest';
import { romajiToKana as r } from './romaji';

describe('romajiToKana', () => {
  it.each([
    ['watashihagakuseidesu', 'わたしはがくせいです'],
    ['kitte', 'きって'],
    ['konnichiha', 'こんにちは'],
    ['sensei', 'せんせい'],
    ['kon\'ya', 'こんや'],
    ['ko-hi-', 'こーひー'],
    ['shashin', 'しゃしn'],
    ['matcha', 'まっちゃ'],
    ['honya', 'ほにゃ'],
  ])('%s → %s', (a, b) => expect(r(a)).toBe(b));
  it('final n becomes ん', () => expect(r('shashin', { final: true })).toBe('しゃしん'));
  it('katakana mode', () => expect(r('ko-hi-', { katakana: true })).toBe('コーヒー'));
  it('keeps kana already typed', () => expect(r('これはhon')).toBe('これはほn'));
});
