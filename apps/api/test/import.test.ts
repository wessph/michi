import { and, eq } from 'drizzle-orm';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { auditLog, attempts, contentItems, users } from '../src/db/schema';
import { ImportError, importContent } from '../src/content/importer';
import { IDS, contentDir, exercise, lesson, source, validSet, vocab } from './support/content';
import { testDb, truncateAll } from './support/db';

const { pool, db } = testDb();
afterAll(() => pool.end());
beforeEach(() => truncateAll(db));

const versions = async (id: string) =>
  (await db.select().from(contentItems).where(eq(contentItems.id, id))).sort((a, b) => a.contentVersion - b.contentVersion);

describe('importação de conteúdo', () => {
  it('importa um lote válido e registra auditoria', async () => {
    const r = await importContent(db, contentDir(validSet()));
    expect(r.items).toEqual({ created: 3, updated: 0, versioned: 0, unchanged: 0 });
    expect(r.sources.created).toBe(1);
    const [ex] = await versions(IDS.exercise);
    expect(ex!.contentVersion).toBe(1);
    expect(ex!.searchText).toContain('わたしはがくせいです');
    const log = await db.select().from(auditLog);
    expect(log.filter((l) => l.action === 'CONTENT_CREATED')).toHaveLength(3);
    expect(log.some((l) => l.action === 'IMPORT_RUN')).toBe(true);
  });

  it('é idempotente: a segunda importação não muda nada', async () => {
    const dir = contentDir(validSet());
    await importContent(db, dir);
    const r = await importContent(db, dir);
    expect(r.items).toEqual({ created: 0, updated: 0, versioned: 0, unchanged: 3 });
    expect(r.sources.unchanged).toBe(1);
  });

  it('recusa item inválido pelo schema e não grava nada', async () => {
    const files = { ...validSet(), 'm1/vocab.json': [vocab({ meanings_pt: [] })] };
    await expect(importContent(db, contentDir(files))).rejects.toThrow(ImportError);
    expect(await db.select().from(contentItems)).toHaveLength(0);
  });

  it('recusa pelo validador semântico (pesos da rubrica)', async () => {
    const bad = exercise();
    (bad.answer_policy as any).rubric.meaning_weight = 0.9;
    const err = await importContent(db, contentDir({ ...validSet(), 'm1/exercises.json': [bad] })).catch((e) => e);
    expect(err).toBeInstanceOf(ImportError);
    expect(err.problems.join()).toContain('RUBRIC_WEIGHTS_NOT_ONE');
  });

  it('recusa fonte não cadastrada e referência inexistente', async () => {
    const files = { ...validSet(), 'm1/lesson.json': lesson({ source_ids: ['src-nao-existe'], exercise_ids: ['10000000-0000-4000-8000-0000000000ff'] }) };
    const err = await importContent(db, contentDir(files)).catch((e) => e);
    expect(err.problems.join()).toContain('fonte não cadastrada');
    expect(err.problems.join()).toContain('item inexistente');
    expect(await db.select().from(contentItems)).toHaveLength(0);
  });

  it('recusa ciclo de pré-requisitos', async () => {
    const files = { ...validSet(), 'm1/vocab.json': [vocab({ prerequisite_ids: [IDS.lesson] })], 'm1/lesson.json': lesson({ prerequisite_ids: [IDS.vocab] }) };
    const err = await importContent(db, contentDir(files)).catch((e) => e);
    expect(err.problems.join()).toContain('Ciclo');
  });

  it('item não aprovado alterado: atualiza a mesma versão', async () => {
    await importContent(db, contentDir(validSet()));
    const r = await importContent(db, contentDir({ ...validSet(), 'm1/exercises.json': [exercise({ prompt_pt: 'Eu sou estudante!' })] }));
    expect(r.items.updated).toBe(1);
    const vs = await versions(IDS.exercise);
    expect(vs).toHaveLength(1);
    expect((vs[0]!.payload as any).prompt_pt).toBe('Eu sou estudante!');
  });

  it('item aprovado alterado: cria versão nova em SELF_CHECKED e mantém a aprovada', async () => {
    const approved = { workflow_status: 'APPROVED', linguistic_review_status: 'PASSED', pedagogical_review_status: 'PASSED', reviewed_by: 'professor' };
    await importContent(db, contentDir({ ...validSet(), 'm1/exercises.json': [exercise(approved)] }));
    const r = await importContent(db, contentDir({ ...validSet(), 'm1/exercises.json': [exercise({ ...approved, prompt_pt: 'Sou estudante.' })] }));
    expect(r.items.versioned).toBe(1);
    const vs = await versions(IDS.exercise);
    expect(vs.map((v) => [v.contentVersion, v.workflowStatus])).toEqual([[1, 'APPROVED'], [2, 'SELF_CHECKED']]);
    expect((vs[0]!.payload as any).prompt_pt).toBe('Eu sou estudante.');
    expect((vs[1]!.payload as any).reviewed_by).toBeUndefined();
    expect((vs[1]!.payload as any).content_version).toBe(2);
  });

  it('tentativa antiga continua apontando para a versão em que foi corrigida', async () => {
    const approved = { workflow_status: 'APPROVED', linguistic_review_status: 'PASSED', pedagogical_review_status: 'PASSED', reviewed_by: 'professor' };
    await importContent(db, contentDir({ ...validSet(), 'm1/exercises.json': [exercise(approved)] }));
    const [u] = await db.insert(users).values({ email: 'a@b.c', passwordHash: 'x' }).returning();
    const attemptId = '20000000-0000-4000-8000-000000000001';
    await db.insert(attempts).values({
      id: attemptId, userId: u!.id, exerciseId: IDS.exercise, exerciseVersion: 1, skillType: 'PRODUCTION', request: {}, result: {},
      resultCode: 'EXACT_MATCH', isCorrect: true, normalizationProfile: 'jp-norm-v1.2.0', analyzerProfile: 'x',
    });
    await importContent(db, contentDir({ ...validSet(), 'm1/exercises.json': [exercise({ ...approved, canonical_answer: 'わたしはがくせいです', canonical_reading_kana: 'わたしはがくせいです' })] }));
    const [a] = await db.select().from(attempts).where(eq(attempts.id, attemptId));
    expect(a!.exerciseVersion).toBe(1);
    const [v1] = await db.select().from(contentItems).where(and(eq(contentItems.id, IDS.exercise), eq(contentItems.contentVersion, 1)));
    expect((v1!.payload as any).canonical_answer).toBe('わたしはがくせいです。');
  });

  it('o lote pode citar itens que já estão no banco', async () => {
    await importContent(db, contentDir(validSet()));
    const r = await importContent(db, contentDir({ 'sources/michi.json': source, 'm1/lesson.json': lesson({ title: 'Lição 1' }) }));
    expect(r.items.updated).toBe(1);
  });
});
