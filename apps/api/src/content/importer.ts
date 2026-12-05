// Importação do conteúdo versionado em git (pasta content/) para o banco.
// Regras (PLANO_MVP, etapa 1):
//  * tudo é validado pelo schema e pelo validador semântico do contrato antes de gravar;
//  * fontes, pré-requisitos e referências precisam existir; ciclos de pré-requisito são recusados;
//  * hash igual → nada; hash diferente em item não aprovado → atualiza a versão atual;
//    hash diferente em item aprovado → cria a versão +1 em SELF_CHECKED (a aprovada nunca é sobrescrita);
//  * uma transação só: qualquer erro desfaz tudo; cada mudança vai para audit_log.
// A versão (content_version) é decidida pelo banco; o valor que vem no arquivo é ignorado.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { and, desc, eq, inArray } from 'drizzle-orm';
import {
  findPrerequisiteCycle,
  validate,
  validateExerciseSemantics,
  validateTextSemantics,
  type BaseContentProperties,
  type ExerciseDefinition,
  type SchemaType,
  type SourceItem,
  type TextItem,
} from '@michi/contract';
import type { Db } from '../db/db.module';
import { auditLog, contentItems, contentPrerequisites, sources } from '../db/schema';

export const SCHEMA_BY_CONTENT_TYPE: Record<string, SchemaType> = {
  GRAMMAR: 'GrammarPoint',
  VOCABULARY: 'VocabularyItem',
  KANJI: 'KanjiItem',
  KANA: 'KanaItem',
  LESSON: 'LessonItem',
  EXERCISE: 'ExerciseDefinition',
  TEXT: 'TextItem',
  AUDIO: 'AudioAsset',
  EXAM: 'ExamDefinition',
};

export type ContentPayload = BaseContentProperties & Record<string, unknown>;

export class ImportError extends Error {
  constructor(public readonly problems: string[]) {
    super(`Importação recusada (${problems.length} problema(s)):\n- ` + problems.slice(0, 50).join('\n- '));
  }
}

export interface ImportReport {
  files: number;
  sources: { created: number; updated: number; unchanged: number };
  items: { created: number; updated: number; versioned: number; unchanged: number };
  changes: { id: string; canonical_key: string; action: 'CREATED' | 'UPDATED' | 'VERSIONED'; version: number }[];
}

interface LoadedItem<T> {
  file: string;
  payload: T;
}

// ---------- Leitura ----------

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (name.endsWith('.json')) out.push(p);
  }
  return out;
}

export function loadContentDir(dir: string) {
  const files = walk(dir);
  const items: LoadedItem<ContentPayload>[] = [];
  const srcs: LoadedItem<SourceItem>[] = [];
  const problems: string[] = [];
  for (const file of files) {
    const rel = relative(dir, file);
    let parsed: unknown;
    try {
      parsed = JSON.parse(readFileSync(file, 'utf8'));
    } catch (e) {
      problems.push(`${rel}: JSON inválido (${(e as Error).message})`);
      continue;
    }
    for (const obj of Array.isArray(parsed) ? parsed : [parsed]) {
      if (obj && typeof obj === 'object' && 'content_type' in obj) items.push({ file: rel, payload: obj as ContentPayload });
      else srcs.push({ file: rel, payload: obj as SourceItem });
    }
  }
  return { files: files.length, items, sources: srcs, problems };
}

// ---------- Hash e texto de busca ----------

export function stableStringify(v: unknown): string {
  if (Array.isArray(v)) return '[' + v.map(stableStringify).join(',') + ']';
  if (v && typeof v === 'object') {
    return '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + stableStringify((v as Record<string, unknown>)[k])).join(',') + '}';
  }
  return JSON.stringify(v);
}

/** Hash do conteúdo como escrito, sem os campos que o banco controla (versão e datas). */
export function contentHash(payload: object): string {
  const { content_version: _v, created_at: _c, updated_at: _u, ...rest } = payload as Record<string, unknown>;
  return createHash('sha256').update(stableStringify(rest)).digest('hex');
}

const SEARCH_FIELDS = new Set([
  'title', 'character', 'written_form', 'reading_kana', 'meanings_pt', 'meaning_pt', 'formation_rule', 'usage_conditions',
  'common_errors', 'contrast_points', 'ja', 'pt', 'text_ja', 'translation_pt', 'prompt_pt', 'prompt_ja', 'canonical_answer',
  'canonical_reading_kana', 'learning_objectives_pt', 'sound_reference_pt', 'romaji_reference', 'notes_pt', 'usage_notes',
  'on_readings', 'kun_readings', 'examples', 'word_examples', 'explanation_pt',
]);

/** Junta os campos de texto (japonês e português) para a busca trigram do tutor. */
export function buildSearchText(payload: object): string {
  const parts: string[] = [];
  const visit = (v: unknown, include: boolean) => {
    if (typeof v === 'string') {
      if (include) parts.push(v);
    } else if (Array.isArray(v)) v.forEach((x) => visit(x, include));
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) visit(x, include || SEARCH_FIELDS.has(k));
  };
  for (const [k, v] of Object.entries(payload)) if (SEARCH_FIELDS.has(k)) visit(v, true);
  return parts.join(' \n ');
}

// ---------- Referências ----------

/** Ids que o item cita e que precisam existir (no lote ou no banco). */
export function referencedIds(p: ContentPayload): string[] {
  const r = p as Record<string, any>;
  const ids: (string | undefined)[] = [...p.prerequisite_ids];
  switch (p.content_type) {
    case 'LESSON':
      ids.push(...r.content_item_ids, ...r.exercise_ids);
      break;
    case 'EXERCISE':
      ids.push(r.lesson_id, r.text_id, r.audio_asset_id, ...r.target_content_ids);
      break;
    case 'EXAM':
      for (const s of r.sections) ids.push(...s.exercise_ids);
      break;
    case 'VOCABULARY':
      ids.push(...r.kanji_ids, r.audio_asset_id);
      break;
    case 'KANJI':
      for (const w of r.word_examples) ids.push(w.vocabulary_id);
      break;
    case 'KANA':
    case 'TEXT':
      ids.push(r.audio_asset_id);
      break;
  }
  return ids.filter((x): x is string => typeof x === 'string' && /^[0-9a-f-]{36}$/i.test(x));
}

// ---------- Importação ----------

export async function importContent(db: Db, dir: string, opts: { actor?: string; now?: Date } = {}): Promise<ImportReport> {
  const actor = opts.actor ?? 'content:import';
  const now = opts.now ?? new Date();
  const loaded = loadContentDir(dir);
  const problems = [...loaded.problems];

  // 1. Schema e semântica.
  for (const s of loaded.sources) {
    const v = validate('SourceItem', s.payload);
    if (!v.valid) problems.push(`${s.file}: fonte inválida: ${v.errors.slice(0, 3).map((e) => `${e.instancePath} ${e.message}`).join('; ')}`);
  }
  for (const it of loaded.items) {
    const type = SCHEMA_BY_CONTENT_TYPE[it.payload.content_type];
    const label = `${it.file} [${it.payload.canonical_key ?? it.payload.id}]`;
    if (!type) {
      problems.push(`${label}: content_type desconhecido "${it.payload.content_type}"`);
      continue;
    }
    const v = validate(type, it.payload);
    if (!v.valid) {
      problems.push(`${label}: ${v.errors.slice(0, 3).map((e) => `${e.instancePath || '/'} ${e.message}${e.params && 'additionalProperty' in e.params ? ` (${e.params.additionalProperty})` : ''}`).join('; ')}`);
      continue;
    }
    const sem =
      type === 'ExerciseDefinition' ? validateExerciseSemantics(it.payload as unknown as ExerciseDefinition)
      : type === 'TextItem' ? validateTextSemantics(it.payload as unknown as TextItem)
      : [];
    for (const s of sem) problems.push(`${label}: ${s.code} em ${s.path}: ${s.message_pt}`);
  }

  // 2. Duplicados no lote.
  const seenIds = new Map<string, string>();
  const seenKeys = new Map<string, string>();
  for (const it of loaded.items) {
    const { id, canonical_key: key } = it.payload;
    if (seenIds.has(id)) problems.push(`${it.file}: id repetido ${id} (também em ${seenIds.get(id)})`);
    seenIds.set(id, it.file);
    if (seenKeys.has(key) && seenKeys.get(key) !== id) problems.push(`${it.file}: canonical_key repetida "${key}" com ids diferentes`);
    seenKeys.set(key, id);
  }
  const sourceIds = new Set<string>();
  for (const s of loaded.sources) {
    if (sourceIds.has(s.payload.id)) problems.push(`${s.file}: fonte repetida ${s.payload.id}`);
    sourceIds.add(s.payload.id);
  }
  if (problems.length) throw new ImportError(problems);

  return db.transaction(async (tx) => {
    // 3. Fontes e referências (lote ∪ banco).
    for (const r of await tx.select({ id: sources.id }).from(sources)) sourceIds.add(r.id);
    const known = new Set(seenIds.keys());
    const cited = [...new Set(loaded.items.flatMap((i) => referencedIds(i.payload)))].filter((id) => !known.has(id));
    if (cited.length) {
      for (const r of await tx.selectDistinct({ id: contentItems.id }).from(contentItems).where(inArray(contentItems.id, cited))) known.add(r.id);
    }
    for (const it of loaded.items) {
      const label = `${it.file} [${it.payload.canonical_key}]`;
      for (const s of it.payload.source_ids) if (!sourceIds.has(s)) problems.push(`${label}: fonte não cadastrada "${s}"`);
      for (const ref of referencedIds(it.payload)) if (!known.has(ref)) problems.push(`${label}: referência a item inexistente ${ref}`);
    }
    const cycle = findPrerequisiteCycle(loaded.items.map((i) => i.payload));
    if (cycle) problems.push(`Ciclo de pré-requisitos: ${cycle.join(' → ')}`);
    if (problems.length) throw new ImportError(problems);

    const report: ImportReport = {
      files: loaded.files,
      sources: { created: 0, updated: 0, unchanged: 0 },
      items: { created: 0, updated: 0, versioned: 0, unchanged: 0 },
      changes: [],
    };

    // 4. Fontes.
    for (const { payload } of loaded.sources) {
      const hash = contentHash(payload);
      const [cur] = await tx.select().from(sources).where(eq(sources.id, payload.id));
      if (cur?.contentHash === hash) {
        report.sources.unchanged++;
        continue;
      }
      if (cur) {
        await tx.update(sources).set({ payload, usageScope: payload.usage_scope, contentHash: hash, importedAt: now }).where(eq(sources.id, payload.id));
        report.sources.updated++;
      } else {
        await tx.insert(sources).values({ id: payload.id, payload, usageScope: payload.usage_scope, contentHash: hash, importedAt: now });
        report.sources.created++;
      }
      await tx.insert(auditLog).values({ actor, action: cur ? 'SOURCE_UPDATED' : 'SOURCE_CREATED', entityType: 'SOURCE', entityId: payload.id, detail: { usage_scope: payload.usage_scope } });
    }

    // 5. Itens.
    for (const { payload } of loaded.items) {
      const hash = contentHash(payload);
      const [latest] = await tx
        .select()
        .from(contentItems)
        .where(eq(contentItems.id, payload.id))
        .orderBy(desc(contentItems.contentVersion))
        .limit(1);
      if (latest?.contentHash === hash) {
        report.items.unchanged++;
        continue;
      }

      let action: 'CREATED' | 'UPDATED' | 'VERSIONED';
      let version: number;
      let stored: ContentPayload;
      if (!latest) {
        action = 'CREATED';
        version = 1;
        stored = { ...payload, content_version: version };
      } else if (latest.workflowStatus !== 'APPROVED') {
        action = 'UPDATED';
        version = latest.contentVersion;
        stored = { ...payload, content_version: version, updated_at: now.toISOString() };
      } else {
        // Versão aprovada é imutável: a mudança entra como versão nova, que precisa de nova revisão.
        action = 'VERSIONED';
        version = latest.contentVersion + 1;
        const { reviewed_by: _r, ...rest } = payload;
        stored = {
          ...rest,
          content_version: version,
          workflow_status: 'SELF_CHECKED',
          linguistic_review_status: 'NOT_REVIEWED',
          pedagogical_review_status: 'NOT_REVIEWED',
          publication_authorized: false,
          updated_at: now.toISOString(),
        } as ContentPayload;
      }
      const type = SCHEMA_BY_CONTENT_TYPE[payload.content_type]!;
      const check = validate(type, stored);
      if (!check.valid) throw new ImportError([`${payload.canonical_key}: versão gravada ficou inválida: ${JSON.stringify(check.errors.slice(0, 2))}`]);

      const row = {
        contentType: stored.content_type,
        canonicalKey: stored.canonical_key,
        moduleCode: typeof stored.module_code === 'string' ? stored.module_code : null,
        workflowStatus: stored.workflow_status,
        publicationAuthorized: stored.publication_authorized,
        payload: stored,
        searchText: buildSearchText(stored),
        contentHash: hash,
        importedAt: now,
      };
      if (action === 'UPDATED') {
        await tx.update(contentItems).set(row).where(and(eq(contentItems.id, stored.id), eq(contentItems.contentVersion, version)));
        await tx.delete(contentPrerequisites).where(and(eq(contentPrerequisites.itemId, stored.id), eq(contentPrerequisites.itemVersion, version)));
      } else {
        await tx.insert(contentItems).values({ id: stored.id, contentVersion: version, ...row });
      }
      if (stored.prerequisite_ids.length) {
        await tx.insert(contentPrerequisites).values(stored.prerequisite_ids.map((p) => ({ itemId: stored.id, itemVersion: version, prerequisiteId: p })));
      }
      await tx.insert(auditLog).values({
        actor,
        action: `CONTENT_${action}`,
        entityType: stored.content_type,
        entityId: stored.id,
        entityVersion: version,
        detail: { canonical_key: stored.canonical_key, workflow_status: stored.workflow_status, previous_version: latest?.contentVersion ?? null },
      });
      report.items[action === 'CREATED' ? 'created' : action === 'UPDATED' ? 'updated' : 'versioned']++;
      report.changes.push({ id: stored.id, canonical_key: stored.canonical_key, action, version });
    }

    await tx.insert(auditLog).values({ actor, action: 'IMPORT_RUN', entityType: 'IMPORT', entityId: now.toISOString(), detail: { ...report, changes: report.changes.length } });
    return report;
  });
}
