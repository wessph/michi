// pnpm --filter @michi/content build
// Collects every authored item, validates it with the contract (schema + semantics + references) and writes /content.
import { mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate, validateExerciseSemantics, validateTextSemantics, type ExerciseDefinition, type SchemaType, type TextItem } from '@michi/contract';
import { collect } from './all.ts';
import { dailyProblems, loadDaily } from './daily.ts';
import { SOURCES } from './lib.ts';
import { writeReport } from './report.ts';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const OUT = join(ROOT, 'content');

const SCHEMA: Record<string, SchemaType> = {
  GRAMMAR: 'GrammarPoint', VOCABULARY: 'VocabularyItem', KANJI: 'KanjiItem', KANA: 'KanaItem', LESSON: 'LessonItem',
  EXERCISE: 'ExerciseDefinition', TEXT: 'TextItem', AUDIO: 'AudioAsset', EXAM: 'ExamDefinition',
};

export function checkAll() {
  const c = collect();
  const problems: string[] = [...dailyProblems(loadDaily()), ...c.audioProblems];
  const all = c.files.flatMap((f) => f.items);
  const ids = new Set<string>();
  for (const s of SOURCES) {
    const v = validate('SourceItem', s);
    if (!v.valid) problems.push(`source ${s.name}: ${JSON.stringify(v.errors.slice(0, 2))}`);
  }
  for (const it of all) {
    const v = validate(SCHEMA[it.content_type]!, it);
    if (!v.valid) problems.push(`${it.canonical_key}: ${v.errors.slice(0, 3).map((e) => `${e.instancePath || '/'} ${e.message}`).join('; ')}`);
    if (it.content_type === 'EXERCISE') for (const s of validateExerciseSemantics(it as ExerciseDefinition)) problems.push(`${it.canonical_key}: ${s.code} ${s.message_pt}`);
    if (it.content_type === 'TEXT') for (const s of validateTextSemantics(it as TextItem)) problems.push(`${it.canonical_key}: ${s.code} ${s.message_pt}`);
    if (ids.has(it.id)) problems.push(`${it.canonical_key}: id repetido`);
    ids.add(it.id);
  }
  // Every id an item points to must exist in the content (the importer refuses dangling references).
  const refs = (it: any): string[] => [
    ...(it.prerequisite_ids ?? []), ...(it.kanji_ids ?? []), ...(it.content_item_ids ?? []), ...(it.exercise_ids ?? []),
    ...(it.target_content_ids ?? []), ...(it.word_examples ?? []).map((w: any) => w.vocabulary_id),
    ...(it.sections ?? []).flatMap((x: any) => x.exercise_ids), it.lesson_id, it.text_id, it.audio_asset_id,
  ].filter((x) => typeof x === 'string' && /^[0-9a-f-]{36}$/.test(x));
  for (const it of all) for (const r of refs(it)) if (!ids.has(r)) problems.push(`${it.canonical_key}: referência inexistente ${r}`);
  return { ...c, problems };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const c = checkAll();
  if (c.problems.length) {
    console.error(`${c.problems.length} problema(s):\n- ` + c.problems.slice(0, 40).join('\n- '));
    process.exit(1);
  }
  removeJson(OUT); // audio files in content/audio are kept
  for (const f of [{ path: 'sources/sources.json', items: SOURCES as unknown[] }, ...c.files]) {
    const p = join(OUT, f.path);
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, JSON.stringify(f.items, null, 2) + '\n');
  }
  writeReport(join(ROOT, 'docs', 'conteudo-mvp.md'), c);
  const count: Record<string, number> = {};
  for (const it of c.files.flatMap((f) => f.items)) count[it.content_type] = (count[it.content_type] ?? 0) + 1;
  console.log('Conteúdo gerado em content/:', count);
}

function removeJson(dir: string) {
  let entries: string[] = [];
  try { entries = readdirSync(dir); } catch { return; }
  for (const n of entries) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) removeJson(p);
    else if (n.endsWith('.json')) rmSync(p);
  }
}
