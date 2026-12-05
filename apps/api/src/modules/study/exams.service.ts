// Timed exams: start (deadline = sum of the section limits), answer through /v1/attempts with exam_attempt_id, submit.
import { ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { and, desc, eq } from 'drizzle-orm';
import { scoreExam, type CorrectionResult, type ExamDefinition, type ExamResult, type ExerciseDefinition } from '@michi/contract';
import { DB, type Db } from '../../db/db.module';
import { attempts, examAttempts } from '../../db/schema';
import { ContentService } from '../content/content.service';
import { StudyService } from './study.service';

@Injectable()
export class ExamsService {
  constructor(@Inject(DB) private readonly db: Db, private readonly content: ContentService, private readonly study: StudyService) {}

  overview(examId: string) {
    const e = this.content.get<ExamDefinition>(examId, 'EXAM');
    return {
      id: e.id, content_version: e.content_version, title: e.title, exam_kind: e.exam_kind, module_code: e.module_code ?? null,
      internal_pass_threshold: e.internal_pass_threshold, official_score_disclaimer_pt: e.official_score_disclaimer_pt,
      total_minutes: e.sections.reduce((a, s) => a + s.time_limit_minutes, 0),
      sections: e.sections.map((s) => ({ section_id: s.section_id, section_kind: s.section_kind, title_pt: s.title_pt, time_limit_minutes: s.time_limit_minutes, questions: s.exercise_ids.length, reported_separately: s.reported_separately })),
      review_badge: this.content.visible(e).badge,
    };
  }

  async start(userId: string, examId: string, now = new Date()) {
    const e = this.content.get<ExamDefinition>(examId, 'EXAM');
    const trail = await this.study.trail(userId);
    const unit = trail.modules.flatMap((m) => m.units).find((u) => u.id === e.id);
    if (unit?.status === 'LOCKED') throw new ForbiddenException({ code: 'LOCKED', message: 'Conclua as lições anteriores antes da prova.' });
    // An open attempt still in time is resumed instead of creating a second one.
    const [open] = await this.db.select().from(examAttempts)
      .where(and(eq(examAttempts.userId, userId), eq(examAttempts.examId, e.id))).orderBy(desc(examAttempts.startedAt)).limit(1);
    if (open && !open.submittedAt && open.deadlineAt > now && open.examVersion === e.content_version) return this.view(userId, open.id, now);
    const minutes = e.sections.reduce((a, s) => a + s.time_limit_minutes, 0);
    const [ea] = await this.db.insert(examAttempts).values({ userId, examId: e.id, examVersion: e.content_version, startedAt: now, deadlineAt: new Date(now.getTime() + minutes * 60_000) }).returning();
    return this.view(userId, ea!.id, now);
  }

  private async load(userId: string, id: string) {
    const [ea] = await this.db.select().from(examAttempts).where(and(eq(examAttempts.id, id), eq(examAttempts.userId, userId)));
    if (!ea) throw new NotFoundException({ code: 'NOT_FOUND', message: 'Prova não encontrada.' });
    const def = this.content.version<ExamDefinition>(ea.examId, ea.examVersion);
    if (!def) throw new NotFoundException({ code: 'NOT_FOUND', message: 'Versão da prova não encontrada.' });
    return { ea, def };
  }

  /** Latest attempt per exercise inside this exam attempt. */
  private async answers(id: string) {
    const rows = await this.db.select().from(attempts).where(eq(attempts.examAttemptId, id)).orderBy(attempts.createdAt);
    const last = new Map<string, typeof attempts.$inferSelect>();
    for (const r of rows) last.set(r.exerciseId, r);
    return last;
  }

  async view(userId: string, id: string, now = new Date()) {
    const { ea, def } = await this.load(userId, id);
    const answered = await this.answers(ea.id);
    const exercise = (eid: string) => {
      const ex = this.content.version<ExerciseDefinition>(eid, ea.examVersion) ?? this.content.find(eid);
      return ex ? { ...this.content.exerciseDTO(ex as unknown as ExerciseDefinition), answered: answered.has(eid) } : null;
    };
    return {
      exam_attempt_id: ea.id, exam: this.overview(ea.examId), started_at: ea.startedAt.toISOString(), deadline_at: ea.deadlineAt.toISOString(),
      seconds_left: Math.max(0, Math.round((ea.deadlineAt.getTime() - now.getTime()) / 1000)),
      submitted_at: ea.submittedAt?.toISOString() ?? null,
      sections: def.sections.map((s) => ({ section_id: s.section_id, title_pt: s.title_pt, exercises: s.exercise_ids.map(exercise).filter(Boolean) })),
      result: ea.submittedAt ? this.review(def, ea.result as ExamResult, answered) : null,
    };
  }

  /** Commented answer key, shown only after submitting. */
  private review(def: ExamDefinition, result: ExamResult, answered: Map<string, typeof attempts.$inferSelect>) {
    return {
      ...result,
      questions: def.sections.flatMap((s) => s.exercise_ids.map((eid) => {
        const a = answered.get(eid);
        const ex = this.content.find(eid) as unknown as ExerciseDefinition | undefined;
        const r = a?.result as CorrectionResult | undefined;
        return {
          section_id: s.section_id, exercise_id: eid, prompt_pt: ex?.prompt_pt ?? null, canonical_answer: ex?.canonical_answer ?? null,
          your_answer: r?.raw_input ?? null, is_correct: r?.is_correct ?? false, result_code: r?.result_code ?? 'INCOMPLETE', errors: r?.errors ?? [], hints_pt: ex?.hints_pt ?? [],
        };
      })),
    };
  }

  async submit(userId: string, id: string, now = new Date()) {
    const { ea, def } = await this.load(userId, id);
    if (ea.submittedAt) return this.view(userId, id, now);
    const answered = await this.answers(ea.id);
    const finished = now < ea.deadlineAt ? now : ea.deadlineAt;
    // Sections run back to back; time used is approximated by splitting the elapsed time by the section limits.
    const elapsed = (finished.getTime() - ea.startedAt.getTime()) / 1000;
    const total = def.sections.reduce((a, s) => a + s.time_limit_minutes, 0);
    const result = scoreExam(
      def,
      def.sections.map((s) => ({
        section_id: s.section_id,
        // NEEDS_REVIEW counts as wrong in the exam score; a flag lets the learner ask for a human check.
        raw_score: s.exercise_ids.filter((eid) => (answered.get(eid)?.result as CorrectionResult | undefined)?.is_correct).length,
        max_score: s.exercise_ids.length,
        time_used_seconds: Math.round((elapsed * s.time_limit_minutes) / total),
      })),
      { learner_id: userId, started_at: ea.startedAt, finished_at: finished, attempt_ids: [...answered.values()].map((a) => a.id) },
    );
    await this.db.update(examAttempts).set({ submittedAt: now, result }).where(eq(examAttempts.id, ea.id));
    return this.view(userId, id, now);
  }
}
