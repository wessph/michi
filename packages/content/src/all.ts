// Every content file written to /content, in import order. Add new units here.
import type { BaseContentProperties } from '@michi/contract';
import { buildDaily } from './daily.ts';
import { buildKana } from './kana.ts';
import type { AuthoredExercise } from './lib.ts';

export interface OutFile { path: string; items: (BaseContentProperties & Record<string, any>)[] }

export function collect() {
  const kana = buildKana();
  const exercises: AuthoredExercise[] = [...kana.exercises];
  const files: OutFile[] = [
    { path: 'm0-kana/kana.json', items: kana.items },
    { path: 'm0-kana/exercises.json', items: kana.exercises.map((e) => e.def) },
    { path: 'm0-kana/lessons.json', items: kana.lessons },
    { path: 'm0-kana/exams.json', items: kana.exams },
    { path: 'daily/palavras-do-dia.json', items: buildDaily() },
  ];
  return { files, exercises };
}
