// Carrega todos os schemas v1.3.0 num Ajv 2020-12 em modo estrito.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import type { Ajv2020 as Ajv2020Type, ValidateFunction, ErrorObject } from 'ajv/dist/2020.js';

// Ajv e ajv-formats são CommonJS; carregá-los com require evita a diferença de interop entre tsx, vitest e tsc.
const requireCjs = createRequire(import.meta.url);
const Ajv2020 = requireCjs('ajv/dist/2020.js').default as typeof Ajv2020Type;
const addFormats = requireCjs('ajv-formats').default as (a: Ajv2020Type) => void;

export const SCHEMA_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'schemas');
export const SCHEMA_BASE = 'https://michi.local/schemas/v1.3.0/';

function listSchemaFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return listSchemaFiles(p);
    return f.endsWith('.schema.json') ? [p] : [];
  });
}

export const SCHEMA_TYPES: Record<string, string> = JSON.parse(readFileSync(join(SCHEMA_DIR, 'index.json'), 'utf8'));
export type SchemaType = keyof typeof SCHEMA_TYPES & string;

export interface LoadOptions { strict?: boolean | 'log'; warnings?: string[] }

export function createAjv(opts: LoadOptions = {}) {
  const warnings = opts.warnings ?? [];
  const ajv = new Ajv2020({
    strict: opts.strict ?? true,
    allErrors: true,
    logger: { log: () => {}, warn: (m: unknown) => warnings.push(String(m)), error: (m: unknown) => warnings.push('ERROR ' + String(m)) },
  });
  addFormats(ajv);
  for (const file of listSchemaFiles(SCHEMA_DIR)) {
    ajv.addSchema(JSON.parse(readFileSync(file, 'utf8')));
  }
  return ajv;
}

const ajv = createAjv();
const cache = new Map<string, ValidateFunction>();

export function validatorFor(type: SchemaType): ValidateFunction {
  let v = cache.get(type);
  if (!v) {
    const path = SCHEMA_TYPES[type];
    if (!path) throw new Error(`schema_type desconhecido: ${type}`);
    v = ajv.getSchema(SCHEMA_BASE + path) as ValidateFunction;
    cache.set(type, v);
  }
  return v;
}

export interface ValidationOutcome { valid: boolean; errors: ErrorObject[] }

export function validate(type: SchemaType, payload: unknown): ValidationOutcome {
  const v = validatorFor(type);
  const valid = v(payload) as boolean;
  return { valid, errors: valid ? [] : [...(v.errors ?? [])] };
}

export function validateEnvelope(envelope: unknown): ValidationOutcome {
  const v = ajv.getSchema(SCHEMA_BASE + 'canonical-envelope.schema.json') as ValidateFunction;
  const valid = v(envelope) as boolean;
  return { valid, errors: valid ? [] : [...(v.errors ?? [])] };
}

export function schemaFileList(): string[] {
  return listSchemaFiles(SCHEMA_DIR).map((f) => relative(SCHEMA_DIR, f));
}

/** Valida contra um arquivo de schema qualquer (ex.: 'correction/slot-evaluation.schema.json'). */
export function validateFile(path: string, payload: unknown): ValidationOutcome {
  const v = ajv.getSchema(SCHEMA_BASE + path) as ValidateFunction | undefined;
  if (!v) throw new Error(`schema não encontrado: ${path}`);
  const valid = v(payload) as boolean;
  return { valid, errors: valid ? [] : [...(v.errors ?? [])] };
}
