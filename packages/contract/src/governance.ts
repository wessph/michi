// Governança (seção 6 do CONTRATO.md): visibilidade por ambiente, publicação, ciclos e imutabilidade.
import type { BaseContentProperties, PublicationEnvironment, ReviewBadge, SourceItem } from './generated/types.ts';

export type ContentRecord = BaseContentProperties;

export interface Visibility { visible: boolean; badge: ReviewBadge; reason_pt: string }

const fullyReviewed = (i: ContentRecord) =>
  i.workflow_status === 'APPROVED' && i.linguistic_review_status === 'PASSED' && i.pedagogical_review_status === 'PASSED';

/**
 * v1.2: no protótipo privado, conteúdo ainda não revisado aparece para o aluno com o selo "não revisado".
 * Fora dele, só conteúdo aprovado e autorizado. CHANGES_REQUIRED nunca aparece.
 */
export function learnerVisibility(item: ContentRecord, env: PublicationEnvironment): Visibility {
  if (!item.allowed_environments.includes(env)) return { visible: false, badge: 'NOT_REVIEWED', reason_pt: 'Ambiente não autorizado para este item.' };
  if (item.workflow_status === 'CHANGES_REQUIRED') return { visible: false, badge: 'NOT_REVIEWED', reason_pt: 'O revisor pediu correções.' };
  if (fullyReviewed(item) && item.publication_authorized) return { visible: true, badge: 'REVIEWED', reason_pt: 'Aprovado.' };
  if (env === 'PRIVATE_PROTOTYPE') return { visible: true, badge: 'NOT_REVIEWED', reason_pt: 'Protótipo privado: aparece com o selo "não revisado".' };
  return { visible: false, badge: 'NOT_REVIEWED', reason_pt: 'Fora do protótipo privado, só conteúdo aprovado aparece.' };
}

export interface PublicationCheck { allowed: boolean; reasons_pt: string[] }

/** Autorização por ambiente: o item e todas as fontes ligadas a ele precisam liberar o ambiente. */
export function checkPublication(item: ContentRecord, sources: SourceItem[], env: PublicationEnvironment): PublicationCheck {
  const reasons: string[] = [];
  if (!item.allowed_environments.includes(env)) reasons.push('O item não libera este ambiente.');
  if (env !== 'PRIVATE_PROTOTYPE' && !(fullyReviewed(item) && item.publication_authorized)) reasons.push('Só conteúdo aprovado e autorizado sai do protótipo privado.');
  const byId = new Map(sources.map((s) => [s.id, s]));
  for (const id of item.source_ids) {
    const s = byId.get(id);
    if (!s) { reasons.push(`Fonte ${id} não cadastrada.`); continue; }
    if (!s.allowed_environments.includes(env)) reasons.push(`A fonte "${s.name}" não libera este ambiente.`);
    if (env === 'PUBLIC_DISTRIBUTION' && (s.usage_scope === 'PRIVATE_ONLY' || s.usage_scope === 'UNKNOWN')) reasons.push(`A fonte "${s.name}" é de uso ${s.usage_scope}.`);
    if (s.usage_scope === 'PERMISSION_REQUIRED' && env !== 'PRIVATE_PROTOTYPE' && !s.permission_evidence) reasons.push(`A fonte "${s.name}" exige permissão registrada.`);
  }
  return { allowed: reasons.length === 0, reasons_pt: reasons };
}

/** Busca em profundidade no grafo de pré-requisitos. Devolve o ciclo encontrado ou null. */
export function findPrerequisiteCycle(items: Pick<ContentRecord, 'id' | 'prerequisite_ids'>[]): string[] | null {
  const graph = new Map(items.map((i) => [i.id, i.prerequisite_ids]));
  const state = new Map<string, 'visiting' | 'done'>();
  const stack: string[] = [];
  const visit = (id: string): string[] | null => {
    if (state.get(id) === 'done') return null;
    if (state.get(id) === 'visiting') return [...stack.slice(stack.indexOf(id)), id];
    state.set(id, 'visiting');
    stack.push(id);
    for (const next of graph.get(id) ?? []) {
      const c = visit(next);
      if (c) return c;
    }
    stack.pop();
    state.set(id, 'done');
    return null;
  };
  for (const i of items) {
    const c = visit(i.id);
    if (c) return c;
  }
  return null;
}

export class GovernanceError extends Error {
  constructor(public code: 'PREREQUISITE_CYCLE' | 'REVIEW_INCOMPLETE', message: string) { super(message); }
}

/** Aprovação: exige as duas revisões e um grafo de pré-requisitos sem ciclo. */
export function approve<T extends ContentRecord>(item: T, reviewer: string, graph: Pick<ContentRecord, 'id' | 'prerequisite_ids'>[], now: Date): T {
  if (item.linguistic_review_status !== 'PASSED' || item.pedagogical_review_status !== 'PASSED') {
    throw new GovernanceError('REVIEW_INCOMPLETE', 'Aprovação exige revisão linguística e pedagógica concluídas.');
  }
  const cycle = findPrerequisiteCycle([...graph.filter((g) => g.id !== item.id), item]);
  if (cycle) throw new GovernanceError('PREREQUISITE_CYCLE', `Ciclo de pré-requisitos: ${cycle.join(' → ')}`);
  return { ...item, workflow_status: 'APPROVED', reviewed_by: reviewer, updated_at: now.toISOString() };
}

/** Item aprovado nunca muda no lugar: a edição gera content_version + 1 em SELF_CHECKED. */
export function revise<T extends ContentRecord>(item: T, changes: Partial<T>, editor: string, now: Date): T {
  const next = { ...item, ...changes, updated_at: now.toISOString(), created_by: item.created_by } as T;
  if (item.workflow_status !== 'APPROVED') return next;
  const { reviewed_by: _drop, ...rest } = next as T & { reviewed_by?: string };
  void _drop;
  return {
    ...rest,
    content_version: item.content_version + 1,
    workflow_status: 'SELF_CHECKED',
    linguistic_review_status: 'NOT_REVIEWED',
    pedagogical_review_status: 'NOT_REVIEWED',
    publication_authorized: false,
    review_notes: [...(item.review_notes ?? []), `Nova versão criada por ${editor}.`],
  } as unknown as T;
}

/** Repositório em memória que guarda todas as versões, para histórico das tentativas. */
export class VersionedStore<T extends ContentRecord> {
  private versions = new Map<string, T[]>();
  put(item: T) {
    const list = this.versions.get(item.id) ?? [];
    if (list.some((v) => v.content_version === item.content_version)) throw new Error('Versão já existe; crie uma nova com revise().');
    list.push(item);
    this.versions.set(item.id, list);
  }
  get(id: string, version?: number): T | undefined {
    const list = this.versions.get(id) ?? [];
    return version ? list.find((v) => v.content_version === version) : list.at(-1);
  }
}
