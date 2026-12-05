// Analisador morfológico de referência: kuromoji + IPADIC, fixado por versão (analyzer_profile).
import kuromoji from 'kuromoji';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { toHiragana } from './text.ts';

export const ANALYZER_PROFILE = 'kuromoji@0.1.2+mecab-ipadic-2.7.0-20070801' as const;

export type MorphPos = 'NOUN' | 'PARTICLE' | 'VERB' | 'ADJECTIVE' | 'AUXILIARY' | 'PUNCTUATION' | 'OTHER';

export interface MorphToken {
  index: number;
  surface: string;
  lemma: string;
  /** Leitura em hiragana; para palavra desconhecida, a própria superfície. */
  reading: string;
  pos: MorphPos;
  start_offset: number;
  end_offset: number;
}

const POS_MAP: Record<string, MorphPos> = {
  名詞: 'NOUN', 助詞: 'PARTICLE', 動詞: 'VERB', 形容詞: 'ADJECTIVE', 助動詞: 'AUXILIARY', 記号: 'PUNCTUATION',
};

export interface Analyzer {
  profile: string;
  analyze(text: string): MorphToken[];
}

let cached: Promise<Analyzer> | null = null;

export function createAnalyzer(): Promise<Analyzer> {
  if (cached) return cached;
  const require = createRequire(import.meta.url);
  const dicPath = join(dirname(require.resolve('kuromoji/package.json')), 'dict');
  cached = new Promise((resolve, reject) => {
    kuromoji.builder({ dicPath }).build((err, tokenizer) => {
      if (err) return reject(err);
      resolve({
        profile: ANALYZER_PROFILE,
        analyze(text: string): MorphToken[] {
          const out: MorphToken[] = [];
          for (const t of tokenizer.tokenize(text)) {
            const start = t.word_position - 1;
            const surface = t.surface_form;
            // espaços viram tokens no kuromoji: são descartados, mas os offsets dos demais continuam valendo
            if (surface.trim() === '' || t.pos_detail_1 === '空白') continue;
            out.push({
              index: out.length,
              surface,
              lemma: t.basic_form && t.basic_form !== '*' ? t.basic_form : surface,
              reading: t.reading && t.reading !== '*' ? toHiragana(t.reading) : toHiragana(surface),
              pos: POS_MAP[t.pos] ?? 'OTHER',
              start_offset: start,
              end_offset: start + surface.length,
            });
          }
          return out;
        },
      });
    });
  });
  return cached;
}
