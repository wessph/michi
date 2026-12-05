// Daily words: data/palavras-do-dia.json (written by the palavra-do-dia skill) → VocabularyItem "daily-YYYY-MM-DD".
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { VocabularyItem } from '@michi/contract';
import { SRC, base, ex } from './lib.ts';

export interface DailyWordEntry {
  date: string;
  written_form: string;
  reading_kana: string;
  meanings_pt: string[];
  part_of_speech: VocabularyItem['part_of_speech'];
  verb_class?: VocabularyItem['verb_class'];
  jlpt: 'N5';
  usage_notes?: string;
  example: { ja: string; reading_kana: string; pt: string };
  references: { site: 'jisho' | 'japanesepod101' | 'marugoto' | 'tatoeba' | 'jlpt' | 'nhk' | 'other'; url: string }[];
}

export const DAILY_FILE = join(dirname(fileURLToPath(import.meta.url)), '..', 'data', 'palavras-do-dia.json');

const SITE_SOURCE: Record<string, string | undefined> = {
  jisho: SRC.jisho, japanesepod101: SRC.jpod101, marugoto: SRC.marugoto, tatoeba: SRC.tatoeba,
};

export function loadDaily(file = DAILY_FILE): DailyWordEntry[] {
  return JSON.parse(readFileSync(file, 'utf8')) as DailyWordEntry[];
}

export function dailyProblems(entries: DailyWordEntry[]): string[] {
  const out: string[] = [];
  const dates = new Set<string>();
  for (const e of entries) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date)) out.push(`daily ${e.date}: data inválida`);
    if (dates.has(e.date)) out.push(`daily ${e.date}: data repetida`);
    dates.add(e.date);
    if (!e.references.some((r) => r.site === 'jisho')) out.push(`daily ${e.date}: falta a referência do Jisho (JMdict)`);
  }
  return out;
}

export function buildDaily(entries = loadDaily()): VocabularyItem[] {
  return entries
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((e) => {
      const key = `daily-${e.date}`;
      const sources = [SRC.michi, ...new Set(e.references.map((r) => SITE_SOURCE[r.site]).filter((x): x is string => !!x))];
      return {
        ...base(key, `Palavra do dia ${e.date}: ${e.written_form}`, sources, {
          review_notes: [`Referências: ${e.references.map((r) => r.url).join(' ')}`],
        }),
        content_type: 'VOCABULARY',
        written_form: e.written_form,
        reading_kana: e.reading_kana,
        meanings_pt: e.meanings_pt,
        part_of_speech: e.part_of_speech,
        ...(e.verb_class ? { verb_class: e.verb_class } : {}),
        ...(e.usage_notes ? { usage_notes: e.usage_notes } : {}),
        kanji_ids: [],
        examples: [ex(key, e.example.ja, e.example.reading_kana, e.example.pt)],
      } as VocabularyItem;
    });
}
