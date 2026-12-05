// Dev check: compares each Japanese sentence of the built content with its kana reading, using the corrector's analyzer
// (kuromoji). Differences are printed for a human to judge (kuromoji is sometimes wrong: 何, counters, names).
// Usage: tsx src/check-readings.ts N4   (level filter on level_scope)
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { createAnalyzer } from '@michi/contract';

const level = process.argv[2] ?? 'N4';
const root = new URL('../../../content/', import.meta.url).pathname;
const files: string[] = [];
const walk = (d: string) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.json') && files.push(p); } };
walk(root);
const hira = (s: string) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
const clean = (s: string) => hira(s).replace(/[\s。、！？!?「」『』（）()・…〜～：:【】\n]/g, '').replace(/ー/g, '');
const pairs: [string, string, string][] = [];
for (const f of files) {
  const data = JSON.parse(readFileSync(f, 'utf8'));
  for (const it of Array.isArray(data) ? data : data.items ?? []) {
    if (!it.level_scope?.includes(level)) continue;
    const k = it.canonical_key;
    if (it.content_type === 'TEXT') pairs.push([k, it.text_ja, it.reading_kana]);
    if (it.content_type === 'EXERCISE' && it.canonical_reading_kana && it.canonical_answer) pairs.push([k, it.canonical_answer, it.canonical_reading_kana]);
    for (const e of [...(it.examples ?? [])]) pairs.push([k + ' ' + e.id.slice(0, 8), e.ja, e.reading_kana]);
  }
}
const an = await createAnalyzer();
let n = 0;
for (const [k, ja, rd] of pairs) {
  if (/[0-9０-９]/.test(ja)) continue;
  const got = clean(an.analyze(ja.replace(/\n/g, '。')).map((t) => t.reading).join(''));
  if (got !== clean(rd)) { n++; console.log(`${k}\n  ja:  ${ja}\n  rd:  ${rd}\n  kuromoji: ${got}`); }
}
console.log(`${pairs.length} pairs, ${n} differ`);
