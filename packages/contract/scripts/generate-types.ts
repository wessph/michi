// Gera src/generated/types.ts a partir dos schemas. Os schemas são a fonte; este arquivo nunca é editado à mão.
import { compile } from 'json-schema-to-typescript';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { SCHEMA_DIR, SCHEMA_TYPES } from '../src/schemas.ts';

export async function generateTypes(): Promise<string> {
  const enums = JSON.parse(readFileSync(join(SCHEMA_DIR, 'common/enums.schema.json'), 'utf8'));
  let out = '/* Gerado por scripts/generate-types.ts a partir de schemas/. Não editar. */\n/* eslint-disable */\n\n';
  for (const [name, def] of Object.entries<any>(enums.$defs)) {
    out += `export type ${name} = ${def.enum.map((v: string) => `'${v}'`).join(' | ')};\n`;
  }
  out += '\n';
  const seen = new Set<string>();
  for (const [name, path] of Object.entries(SCHEMA_TYPES)) {
    const file = join(SCHEMA_DIR, path);
    const schema = JSON.parse(readFileSync(file, 'utf8'));
    const ts = await compile({ ...schema, title: name }, name, {
      bannerComment: '', cwd: join(file, '..'), additionalProperties: false, unknownAny: true,
      declareExternallyReferenced: true, format: false, strictIndexSignatures: true, ignoreMinAndMaxItems: true,
      $refOptions: { resolve: { http: false } } as any,
    });
    // remove declarações repetidas de tipos compartilhados
    const blocks = ts.split(/\n(?=export )/);
    for (const b of blocks) {
      const m = b.match(/^export (?:interface|type) (\w+)/);
      if (m && seen.has(m[1]!)) continue;
      if (m) seen.add(m[1]!);
      out += b.trim().replace(/\{\n\[k: string\]: unknown \| undefined\n\} & /g, '') + '\n';
    }
  }
  return out;
}

if (process.argv[1]?.endsWith('generate-types.ts')) {
  const out = await generateTypes();
  mkdirSync(join(SCHEMA_DIR, '..', 'src', 'generated'), { recursive: true });
  writeFileSync(join(SCHEMA_DIR, '..', 'src', 'generated', 'types.ts'), out);
  console.log('tipos gerados:', out.split('\n').length, 'linhas');
}
