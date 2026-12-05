// Stage 3: the whole study API over the real content in content/. Needs the Postgres from docker compose.
import 'reflect-metadata';
import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import request from 'supertest';
import { sql } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module';
import { importContent } from '../src/content/importer';
import { AuthService } from '../src/modules/auth/auth.service';
import { lessonProgress, users } from '../src/db/schema';
import { testDb, truncateAll } from './support/db';

const CONTENT = join(__dirname, '../../../content');
const read = (f: string) => JSON.parse(readFileSync(join(CONTENT, f), 'utf8')) as any[];
const byKey = (f: string, k: string) => read(f).find((x) => x.canonical_key === k)!;

const EX_PROD = byKey('mvp/exercises.json', 'ex-lesson-m1-01-producao-01'); // これはコーヒーです。
const EX_GUIDED = byKey('mvp/exercises.json', 'ex-lesson-m1-01-guiado-01'); // がくせい
const LESSON_M0 = byKey('m0-kana/lessons.json', 'lesson-m0-hiragana-1');
const LESSON_M1 = byKey('mvp/lessons.json', 'lesson-m1-01');
const MINI = byKey('mvp/exams.json', 'exam-mvp-mini');

describe('study API', () => {
  let app: INestApplication;
  const { pool, db } = testDb();
  let cookie = '';
  const http = () => request(app.getHttpServer());
  const post = (url: string, body: object = {}) => http().post(url).set('Cookie', cookie).send(body);
  const get = (url: string) => http().get(url).set('Cookie', cookie);
  const answer = (ex: any, raw: string, session = 's1', extra: object = {}) =>
    post('/v1/attempts', { exercise_id: ex.id, content_version: 1, exercise_session_id: session, input_mode: 'IME_JAPANESE', raw_input: raw, composition_completed: true, ...extra });

  beforeAll(async () => {
    await truncateAll(db);
    await importContent(db, CONTENT, { actor: 'test', now: new Date() });
    const mod = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = mod.createNestApplication();
    await app.init();
    await app.get(AuthService).createUser('aluna@example.com', 'senha-de-teste');
  }, 240_000);
  afterAll(async () => {
    await app?.close();
    await pool.end();
  });

  it('health is public; everything else needs a session', async () => {
    await http().get('/v1/health').expect(200);
    const r = await http().get('/v1/today').expect(401);
    expect(r.body.code).toBe('NOT_AUTHENTICATED');
  });

  it('login rejects a wrong password and sets an HttpOnly cookie on success', async () => {
    await http().post('/v1/auth/login').send({ email: 'aluna@example.com', password: 'errada-123' }).expect(401);
    const r = await http().post('/v1/auth/login').send({ email: 'ALUNA@example.com', password: 'senha-de-teste' }).expect(200);
    const set = String(r.headers['set-cookie']);
    expect(set).toMatch(/michi_session=.+HttpOnly; SameSite=Lax/);
    cookie = set.split(';')[0]!;
    expect((await get('/v1/me').expect(200)).body.user.email).toBe('aluna@example.com');
  });

  it('trail: kana first, M1 locked behind the katakana exam', async () => {
    const r = await get('/v1/trail').expect(200);
    const units = r.body.modules.flatMap((m: any) => m.units);
    expect(r.body.modules[0].code).toBe('M0');
    expect(units.find((u: any) => u.id === LESSON_M0.id).status).toBe('AVAILABLE');
    expect(units.find((u: any) => u.id === LESSON_M1.id).status).toBe('LOCKED');
    expect(units.find((u: any) => u.kind === 'EXAM' && u.id === MINI.id).status).toBe('LOCKED');
  });

  it('trail follows the approved design: levels, 9 modules, planned topics shown as PLANNED', async () => {
    const r = await get('/v1/trail').expect(200);
    expect(r.body.levels.map((l: any) => l.code)).toEqual(['N5', 'N4', 'N3', 'N2']);
    expect(r.body.modules.map((m: any) => m.code)).toEqual(['M0', 'M1', 'M2', 'M3', 'M4', 'N5_COMPLEMENT', 'M5', 'M6', 'M7']);
    const m1 = r.body.modules.find((m: any) => m.code === 'M1');
    expect(m1.lessons_total).toBe(10);
    expect(m1.sections[0].units[0].id).toBe(LESSON_M1.id);
    expect(m1.sections[0].units[2]).toMatchObject({ kind: 'LESSON', status: 'LOCKED', title: 'Partícula の', marker: '3' });
    expect(m1.sections[0].units[5]).toMatchObject({ kind: 'EXAM', status: 'LOCKED', title: expect.stringContaining('Prova 1.1') });
    expect(m1.sections[1].units[0]).toMatchObject({ kind: 'LESSON', status: 'LOCKED', title: 'Grupos verbais', marker: '6' });
    expect(r.body.modules.find((m: any) => m.code === 'M2').sections[1].units[0]).toMatchObject({ kind: 'LESSON', status: 'LOCKED', marker: '16' });
    expect(r.body.modules.find((m: any) => m.code === 'M3').sections[0].units[0]).toMatchObject({ kind: 'LESSON', status: 'LOCKED', marker: '21' });
    expect(r.body.modules.find((m: any) => m.code === 'M4').sections[0].units[0]).toMatchObject({ kind: 'LESSON', status: 'LOCKED', marker: '31' });
    expect(r.body.modules.find((m: any) => m.code === 'N5_COMPLEMENT').sections[0].units[0]).toMatchObject({ kind: 'LESSON', status: 'LOCKED', marker: '1' });
    const m5 = r.body.modules.find((m: any) => m.code === 'M5');
    expect(m5.sections[0].units[0]).toMatchObject({ kind: 'LESSON', status: 'LOCKED', marker: '1' });
    expect(m5.sections[1].units[6]).toMatchObject({ kind: 'EXAM', status: 'LOCKED', title: expect.stringContaining('Prova 5.2') });
    expect(m5.sections[2].units[0]).toMatchObject({ kind: 'LESSON', status: 'LOCKED', marker: '12' });
    expect(m5.sections.flatMap((s: any) => s.units).some((u: any) => u.status === 'PLANNED')).toBe(false);
    expect(m5.sections[3].units.at(-1)).toMatchObject({ kind: 'EXAM', title: expect.stringContaining('Simulado JLPT N4') });
    const m6 = r.body.modules.find((m: any) => m.code === 'M6');
    expect(m6.sections[0].units[0]).toMatchObject({ kind: 'LESSON', status: 'LOCKED', marker: '1' });
    expect(m6.sections[1].units[0]).toMatchObject({ kind: 'LESSON', status: 'LOCKED', marker: '6' });
    expect(m6.sections[2].units[0]).toMatchObject({ kind: 'LESSON', status: 'LOCKED', marker: '12' });
    expect(m6.sections.flatMap((s: any) => s.units).some((u: any) => u.status === 'PLANNED')).toBe(false);
    expect(m6.sections.at(-1).units.at(-1)).toMatchObject({ kind: 'EXAM', title: 'Simulado JLPT N3' });
    const m7 = r.body.modules.find((m: any) => m.code === 'M7');
    expect(m7.sections[0].units[0]).toMatchObject({ kind: 'LESSON', status: 'LOCKED', marker: '1' });
    expect(m7.sections[1].units[0]).toMatchObject({ kind: 'LESSON', status: 'LOCKED', marker: '6' });
    expect(m7.sections[2].units[0]).toMatchObject({ kind: 'LESSON', status: 'LOCKED', marker: '12' });
    expect(m7.sections.flatMap((s: any) => s.units).some((u: any) => u.status === 'PLANNED')).toBe(false);
    expect(m7.sections.at(-1).units.at(-1)).toMatchObject({ kind: 'EXAM', title: 'Simulado JLPT N2' });
    expect(r.body.modules.some((m: any) => m.sections.some((s: any) => s.units.some((u: any) => /Grupo \d/.test(u.title))))).toBe(false);
    expect(r.body.modules.find((m: any) => m.code === 'M2').status).toBe('LOCKED');
    expect(r.body.modules.find((m: any) => m.code === 'M3').status).toBe('LOCKED');
    expect(r.body.modules.find((m: any) => m.code === 'M4').status).toBe('LOCKED');
    const l = await get(`/v1/lessons/${LESSON_M1.id}`).expect(200);
    expect(l.body.place).toMatchObject({ module_code: 'M1', marker: '1' });
    expect(l.body.place.videos.length).toBe(2);
  });

  it('lesson has the 9 steps; exercise view never carries the answer', async () => {
    const l = await get(`/v1/lessons/${LESSON_M1.id}`).expect(200);
    expect(l.body.steps.map((s: any) => s.key)).toEqual(['revisao', 'situacao', 'explicacao', 'exemplos', 'vocabulario', 'guiado', 'livre', 'producao', 'avaliacao']);
    expect(l.body.steps[4].vocabulary.length).toBeGreaterThan(0);
    const e = await get(`/v1/exercises/${EX_PROD.id}`).expect(200);
    expect(JSON.stringify(e.body)).not.toContain('コーヒー');
    expect(e.body).not.toHaveProperty('canonical_answer');
    await get('/v1/exercises/not-a-uuid').expect(400);
  });

  it('a correct answer updates the review cards with GOOD', async () => {
    const r = await answer(EX_PROD, 'これはコーヒーです').expect(200);
    expect(r.body.result).toMatchObject({ result_code: 'EXACT_MATCH', is_correct: true, suggested_srs_rating: 'GOOD' });
    expect(r.body.srs_updates.length).toBe(EX_PROD.target_content_ids.length);
    expect(r.body.hints_pt.length).toBe(3);
  });

  it('a wrong particle is AGAIN; NEEDS_REVIEW does not touch the cards', async () => {
    const r = await answer(EX_PROD, 'これがコーヒーです').expect(200);
    expect(r.body.result).toMatchObject({ result_code: 'PARTICLE_ERROR', suggested_srs_rating: 'AGAIN' });
    const n = await answer(EX_PROD, 'これはコヒです').expect(200);
    expect(n.body.result.result_code).toBe('NEEDS_REVIEW');
    expect(n.body.srs_updates).toEqual([]);
    const q = await get('/v1/review-queue').expect(200);
    expect(q.body.needs_review[0].raw_input).toBe('これはコヒです');
  });

  it('hints open in order, are recorded by the server and turn GOOD into HARD', async () => {
    await post(`/v1/exercises/${EX_GUIDED.id}/hints`, { exercise_session_id: 'h1', hint_index: 1 }).expect(400);
    const h = await post(`/v1/exercises/${EX_GUIDED.id}/hints`, { exercise_session_id: 'h1', hint_index: 0 }).expect(200);
    expect(h.body.hint_pt).toBe(EX_GUIDED.hints_pt[0]);
    const r = await answer(EX_GUIDED, EX_GUIDED.canonical_answer, 'h1').expect(200);
    expect(r.body.result).toMatchObject({ is_correct: true, suggested_srs_rating: 'HARD', server_recorded_hints_count: 1 });
  });

  it('rejects a stale version and an unfinished IME composition with 422', async () => {
    const v = await answer(EX_PROD, 'これはコーヒーです', 's1', { content_version: 2 }).expect(422);
    expect(v.body.code).toBe('CONTENT_VERSION_MISMATCH');
    const c = await answer(EX_PROD, 'これは', 's1', { composition_completed: false }).expect(422);
    expect(c.body.code).toBe('IME_COMPOSITION_INCOMPLETE');
  });

  it('flags an attempt as "my answer is right"', async () => {
    const r = await answer(EX_PROD, 'これはコーヒーだ').expect(200);
    const f = await post(`/v1/attempts/${r.body.result.attempt_id}/flags`, { kind: 'MY_ANSWER_IS_RIGHT', note: 'acho que serve' }).expect(201);
    expect(f.body.status).toBe('OPEN');
    expect((await get('/v1/review-queue')).body.flags).toHaveLength(1);
  });

  it('review queue: cards from exercises are answered through attempts, not self-rated', async () => {
    expect((await get('/v1/reviews')).body.total_due).toBe(0); // just reviewed: due in the future
    await db.execute(sql`update srs_cards set due_at = now() - interval '1 minute'`);
    const q = await get('/v1/reviews').expect(200);
    expect(q.body.total_due).toBeGreaterThan(0);
    const exCard = q.body.items.find((i: any) => i.mode === 'EXERCISE');
    expect(exCard).toBeDefined();
    await post('/v1/reviews/self', { card_id: exCard.card_id, rating: 'GOOD' }).expect(409);
  });

  it('completing a lesson saves the step and creates review cards', async () => {
    const r = await http().put(`/v1/lessons/${LESSON_M0.id}/progress`).set('Cookie', cookie).send({ step: 8, completed: true }).expect(200);
    expect(r.body.cards_created).toBeGreaterThan(0);
    const t = await get('/v1/trail');
    const units = t.body.modules.flatMap((m: any) => m.units);
    expect(units.find((u: any) => u.id === LESSON_M0.id).status).toBe('COMPLETED');
    const today = await get('/v1/today').expect(200);
    expect(today.body.streak_days).toBe(1);
    expect(today.body.continue).not.toBeNull();
  });

  it('exam: locked first; then timed, answers hidden until submit, per-section result', async () => {
    const q = MINI.sections[0].exercise_ids[0];
    const exQ = read('mvp/exercises.json').find((e) => e.id === q);
    await answer(exQ, 'x').expect(403); // exam questions only inside an exam attempt
    await post(`/v1/exams/${MINI.id}/start`).expect(403);

    // Unlock: mark every lesson done and pass the katakana exam by hand.
    const [u] = await db.select().from(users);
    for (const l of [...read('m0-kana/lessons.json'), ...read('mvp/lessons.json')]) {
      await db.insert(lessonProgress).values({ userId: u!.id, lessonId: l.id, currentStep: 8, completedAt: new Date() }).onConflictDoNothing();
    }
    await db.execute(sql`insert into exam_attempts (user_id, exam_id, exam_version, deadline_at, submitted_at, result)
      select ${u!.id}, id, 1, now(), now(), '{"passed_internal": true, "overall_internal_percent": 1}'::jsonb from (values (${byKey('m0-kana/exams.json', 'exam-m0-katakana').id}::uuid)) v(id)`);

    const s = await post(`/v1/exams/${MINI.id}/start`).expect(200);
    expect(s.body.seconds_left).toBeGreaterThan(60);
    expect(JSON.stringify(s.body)).not.toContain('canonical_answer');
    const again = await post(`/v1/exams/${MINI.id}/start`).expect(200);
    expect(again.body.exam_attempt_id).toBe(s.body.exam_attempt_id); // resumed, not duplicated

    const dto = s.body.sections[0].exercises[0];
    const body = dto.allowed_input_modes.includes('MULTIPLE_CHOICE')
      ? { exercise_id: q, content_version: 1, exercise_session_id: 'exam', input_mode: 'MULTIPLE_CHOICE', selected_option_id: exQ.options.find((o: any) => o.is_correct).id }
      : { exercise_id: q, content_version: 1, exercise_session_id: 'exam', input_mode: 'IME_JAPANESE', raw_input: exQ.canonical_answer, composition_completed: true };
    const a = await post('/v1/attempts', { ...body, exam_attempt_id: s.body.exam_attempt_id }).expect(200);
    expect(a.body).toEqual({ attempt_id: expect.any(String), saved: true });

    const r = await post(`/v1/exam-attempts/${s.body.exam_attempt_id}/submit`).expect(200);
    expect(r.body.result.section_results).toHaveLength(MINI.sections.length);
    expect(r.body.result.section_results[0].raw_score).toBe(1);
    expect(r.body.result.passed_internal).toBe(false);
    expect(r.body.result.questions.find((x: any) => x.exercise_id === q).is_correct).toBe(true);
    await post('/v1/attempts', { ...body, exam_attempt_id: s.body.exam_attempt_id }).expect(403);
  });

  it('progress shows mastery per skill and the kana board', async () => {
    const r = await get('/v1/progress').expect(200);
    expect(r.body.skills).toHaveLength(7);
    expect(r.body.skills.find((s: any) => s.skill_type === 'PRODUCTION').status).toBe('INSUFFICIENT_DATA');
    expect(r.body.kana.length).toBe(228);
    expect(r.body.kana.some((k: any) => k.status === 'LEARNING')).toBe(true);
  });

  it('kanji: groups of up to 50 kanji, each group with kanji, example words and exercises', async () => {
    const r = await get('/v1/kanji').expect(200);
    expect(r.body.groups.length).toBe(Math.ceil(r.body.groups.reduce((n: number, g: any) => n + g.total, 0) / 50));
    expect(r.body.groups[0]).toMatchObject({ n: 1, total: 50 });
    const g = await get(`/v1/kanji/groups/${r.body.groups[0].id}`).expect(200);
    const one = g.body.kanji.find((k: any) => k.character === '一');
    expect(one.words.length).toBeGreaterThan(0);
    expect(g.body.exercise_ids.length).toBeGreaterThan(100);
    const ex = await get(`/v1/exercises/${g.body.exercise_ids[0]}`).expect(200);
    expect(JSON.stringify(ex.body)).not.toContain('canonical_answer');
    await get('/v1/kanji/groups/00000000-0000-5000-8000-000000000000').expect(404);
  });

  it('serves audio and refuses paths', async () => {
    await get('/v1/media/audio/audio-n5c-06-neko.wav').expect(200).expect('Content-Type', /audio/);
    await get('/v1/media/audio/..%2F..%2F.env').expect(404);
  });

  it('export has the learner data and no password hash', async () => {
    const r = await get('/v1/export').expect(200);
    expect(r.body.format).toBe('michi-export-v1');
    expect(r.body.attempts.length).toBeGreaterThan(3);
    expect(JSON.stringify(r.body)).not.toContain('scrypt$');
  });

  it('logout ends the session', async () => {
    await post('/v1/auth/logout').expect(200);
    await get('/v1/today').expect(401);
  });
});
