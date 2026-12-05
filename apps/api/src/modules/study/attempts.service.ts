// Corrected attempts, server-recorded hints and "my answer is right" flags.
import { BadRequestException, ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { and, eq, sql } from 'drizzle-orm';
import { randomUUID } from 'node:crypto';
import { correct, validate, type CorrectionRequest, type CorrectionResult, type ExerciseDefinition } from '@michi/contract';
import { DB, type Db } from '../../db/db.module';
import { attemptFlags, attempts, examAttempts, hintLog } from '../../db/schema';
import { ANALYZER, type Analyzer } from '../analyzer/analyzer.module';
import { ContentService, stageOf } from '../content/content.service';
import { SrsService } from './srs.service';
import { StudyService } from './study.service';

/** Extra seconds accepted after an exam deadline (network, last keystroke). */
const EXAM_GRACE_MS = 30_000;
const SESSION_RE = /^[A-Za-z0-9_-]{1,80}$/;

export interface AttemptBody {
  exercise_id?: unknown;
  content_version?: unknown;
  exercise_session_id?: unknown;
  input_mode?: unknown;
  raw_input?: unknown;
  composition_completed?: unknown;
  selected_option_id?: unknown;
  ordered_tokens?: unknown;
  exam_attempt_id?: unknown;
}

@Injectable()
export class AttemptsService {
  constructor(
    @Inject(DB) private readonly db: Db,
    @Inject(ANALYZER) private readonly analyzer: Analyzer,
    private readonly content: ContentService,
    private readonly srs: SrsService,
    private readonly study: StudyService,
  ) {}

  private session(v: unknown): string {
    if (typeof v !== 'string' || !SESSION_RE.test(v)) throw new BadRequestException({ code: 'INVALID_BODY', errors: ['exercise_session_id inválido'] });
    return v;
  }

  async hintCount(userId: string, sessionId: string, exerciseId: string) {
    const [r] = await this.db
      .select({ n: sql<number>`count(*)::int` })
      .from(hintLog)
      .where(and(eq(hintLog.userId, userId), eq(hintLog.exerciseSessionId, sessionId), eq(hintLog.exerciseId, exerciseId)));
    return r?.n ?? 0;
  }

  /** Opens hints in order (0, 1, 2…). Each opened hint is recorded and lowers the review rating to HARD. */
  async openHint(userId: string, exerciseId: string, body: { exercise_session_id?: unknown; hint_index?: unknown }) {
    const ex = this.content.get<ExerciseDefinition>(exerciseId, 'EXERCISE');
    if (stageOf(ex.canonical_key) === 'prova') throw new ForbiddenException({ code: 'NO_HINTS_IN_EXAM', message: 'Prova não tem dicas.' });
    const sessionId = this.session(body?.exercise_session_id);
    const index = Number(body?.hint_index);
    if (!Number.isInteger(index) || index < 0 || index >= ex.hints_pt.length) throw new BadRequestException({ code: 'INVALID_BODY', errors: ['hint_index fora do intervalo'] });
    const opened = await this.hintCount(userId, sessionId, ex.id);
    if (index > opened) throw new BadRequestException({ code: 'HINT_OUT_OF_ORDER', message: 'Abra as dicas em ordem.' });
    await this.db.insert(hintLog).values({ userId, exerciseSessionId: sessionId, exerciseId: ex.id, hintIndex: index }).onConflictDoNothing();
    return { hint_index: index, hint_pt: ex.hints_pt[index], total_hints_available: ex.hints_pt.length, hints_opened: Math.max(opened, index + 1) };
  }

  async submit(userId: string, body: AttemptBody, now = new Date()) {
    if (typeof body?.exercise_id !== 'string') throw new BadRequestException({ code: 'INVALID_BODY', errors: ['exercise_id é obrigatório'] });
    const ex = this.content.get<ExerciseDefinition>(body.exercise_id, 'EXERCISE');
    const sessionId = this.session(body.exercise_session_id);
    const examAttemptId = await this.checkExam(userId, ex, body.exam_attempt_id, now);

    const { exam_attempt_id: _drop, ...rest } = body;
    const request = { ...rest, attempt_id: randomUUID(), exercise_session_id: sessionId, client_submitted_at: now.toISOString() } as CorrectionRequest;
    const v = validate('CorrectionRequest', request);
    if (!v.valid) throw new BadRequestException({ code: 'INVALID_BODY', schema: 'CorrectionRequest', errors: v.errors.slice(0, 5).map((e) => `${e.instancePath || '/'} ${e.message}`) });

    const hints = examAttemptId ? 0 : await this.hintCount(userId, sessionId, ex.id);
    const result: CorrectionResult = correct({
      exercise: ex, request, learner: { mastered_kanji: await this.study.masteredKanji(userId) }, server_hint_count: hints, analyzer: this.analyzer, now,
    });
    await this.db.insert(attempts).values({
      id: result.attempt_id, userId, exerciseId: ex.id, exerciseVersion: ex.content_version, examAttemptId, skillType: ex.target_skill,
      request, result, resultCode: result.result_code, isCorrect: result.is_correct, normalizationProfile: result.normalization_profile,
      analyzerProfile: result.analyzer_profile, createdAt: now,
    });
    if (examAttemptId) {
      // During an exam the answer is only saved; the correction is shown after submitting the exam.
      return { attempt_id: result.attempt_id, saved: true };
    }
    const cards = await this.srs.afterAttempt(userId, ex, {
      attemptId: result.attempt_id, eligible: result.srs_eligible, resultCode: result.result_code, hints, now,
      ...(result.suggested_srs_rating ? { rating: result.suggested_srs_rating } : {}),
    });
    // After answering, every hint can be shown as the explanation (the exercise has no separate explanation field).
    return { result, srs_updates: cards, hints_pt: ex.hints_pt };
  }

  private async checkExam(userId: string, ex: ExerciseDefinition, id: unknown, now: Date): Promise<string | null> {
    if (id === undefined || id === null) {
      if (stageOf(ex.canonical_key) === 'prova') throw new ForbiddenException({ code: 'EXAM_ONLY', message: 'Esta questão só pode ser respondida dentro da prova.' });
      return null;
    }
    if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/i.test(id)) throw new BadRequestException({ code: 'INVALID_BODY', errors: ['exam_attempt_id inválido'] });
    const [ea] = await this.db.select().from(examAttempts).where(and(eq(examAttempts.id, id), eq(examAttempts.userId, userId)));
    if (!ea) throw new NotFoundException({ code: 'NOT_FOUND', message: 'Prova não encontrada.' });
    if (ea.submittedAt) throw new ForbiddenException({ code: 'EXAM_SUBMITTED', message: 'Esta prova já foi entregue.' });
    if (now.getTime() > ea.deadlineAt.getTime() + EXAM_GRACE_MS) throw new ForbiddenException({ code: 'EXAM_TIME_OVER', message: 'O tempo da prova acabou. Entregue a prova.' });
    const def = this.content.version<{ sections: { exercise_ids: string[] }[] }>(ea.examId, ea.examVersion);
    if (!def?.sections.some((s) => s.exercise_ids.includes(ex.id))) throw new BadRequestException({ code: 'NOT_IN_EXAM', message: 'Esta questão não é desta prova.' });
    return ea.id;
  }

  async flag(userId: string, attemptId: string, body: { kind?: unknown; note?: unknown }) {
    if (body?.kind !== 'TYPO' && body?.kind !== 'MY_ANSWER_IS_RIGHT') throw new BadRequestException({ code: 'INVALID_BODY', errors: ['kind deve ser TYPO ou MY_ANSWER_IS_RIGHT'] });
    if (body.note !== undefined && (typeof body.note !== 'string' || body.note.length > 1000)) throw new BadRequestException({ code: 'INVALID_BODY', errors: ['note inválida'] });
    const [a] = await this.db.select({ id: attempts.id }).from(attempts).where(and(eq(attempts.id, attemptId), eq(attempts.userId, userId)));
    if (!a) throw new NotFoundException({ code: 'NOT_FOUND', message: 'Tentativa não encontrada.' });
    const [f] = await this.db.insert(attemptFlags).values({ attemptId, kind: body.kind, note: (body.note as string | undefined) ?? null }).returning();
    return { flag_id: f!.id, status: f!.status };
  }
}
