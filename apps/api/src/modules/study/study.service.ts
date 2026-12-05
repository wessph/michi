// Trail, lessons (9 steps), lesson progress, Today, mastery per skill, kana board, human-review queue and export.
import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { and, desc, eq, gte, isNotNull, sql } from 'drizzle-orm';
import {
  computeMastery,
  type AudioAsset,
  type ExamDefinition,
  type ExamResult,
  type GrammarPoint,
  type KanaItem,
  type KanjiItem,
  type LessonItem,
  type SkillType,
  type TextItem,
  type VocabularyItem,
} from '@michi/contract';
import { localDate } from '../../common/http';
import { DB, type Db } from '../../db/db.module';
import { attemptFlags, attempts, examAttempts, hintLog, lessonProgress, srsCards, srsReviews, tutorMessages, users } from '../../db/schema';
import { ContentService, stageOf, type Item } from '../content/content.service';
import { SrsService, retrievability } from './srs.service';
import { LEVELS, PLAN, placeOf } from './trail-plan';

export const LESSON_STEPS = [
  { key: 'revisao', title: 'Revisão' },
  { key: 'situacao', title: 'Situação' },
  { key: 'explicacao', title: 'Explicação' },
  { key: 'exemplos', title: 'Exemplos' },
  { key: 'vocabulario', title: 'Vocabulário e kanji' },
  { key: 'guiado', title: 'Exercícios guiados' },
  { key: 'livre', title: 'Sem apoio' },
  { key: 'producao', title: 'Produção' },
  { key: 'avaliacao', title: 'Avaliação e resumo' },
] as const;

const SKILLS: SkillType[] = ['KANA', 'KANJI_RECOGNITION', 'READING', 'MEANING', 'GRAMMAR', 'PRODUCTION', 'LISTENING'];
export type UnitStatus = 'LOCKED' | 'AVAILABLE' | 'IN_PROGRESS' | 'COMPLETED' | 'PLANNED';

@Injectable()
export class StudyService {
  constructor(@Inject(DB) private readonly db: Db, private readonly content: ContentService, private readonly srs: SrsService) {}

  // ---------- Trail ----------

  private async state(userId: string) {
    const progress = await this.db.select().from(lessonProgress).where(eq(lessonProgress.userId, userId));
    const exams = await this.db.select().from(examAttempts).where(and(eq(examAttempts.userId, userId), isNotNull(examAttempts.submittedAt)));
    const passedExams = new Set(exams.filter((e) => (e.result as ExamResult | null)?.passed_internal).map((e) => e.examId));
    return { progress: new Map(progress.map((p) => [p.lessonId, p])), passedExams, examAttempts: exams };
  }

  private satisfied(prereqs: string[], s: Awaited<ReturnType<StudyService['state']>>) {
    return prereqs.every((id) => {
      const it = this.content.find(id);
      if (!it) return true; // prerequisite not visible: does not block
      if (it.content_type === 'LESSON') return !!s.progress.get(id)?.completedAt;
      if (it.content_type === 'EXAM') return s.passedExams.has(id);
      return true;
    });
  }

  async trail(userId: string) {
    const s = await this.state(userId);
    const titleOf = (id: string) => this.content.find(id)?.title;
    const real = (key: string) => {
      const it = this.content.byCanonicalKey(key);
      if (!it) return null;
      if (it.content_type === 'LESSON') return this.lessonUnit(it as unknown as LessonItem, s);
      if (it.content_type === 'EXAM') return this.examUnit(it as unknown as ExamDefinition, s);
      return null;
    };
    const placed = new Set<string>();
    const modules = PLAN.map((m) => {
      const sections = m.sections.map((sec, si) => ({
        title: sec.title,
        units: sec.units.map((u, ui) => {
          const r = u.key ? real(u.key) : null;
          if (r) placed.add(r.id);
          const base = { marker: u.marker, videos: u.videos ?? [] };
          if (r) return { ...r, ...base, after: r.prerequisite_ids.map(titleOf).filter(Boolean) };
          return { kind: u.exam ? 'EXAM' : 'LESSON', id: `plano-${m.code}-${si}-${ui}`, title: u.title, module_code: m.code, status: 'PLANNED' as const, planned: true, ...base, after: [] };
        }),
      }));
      return { ...m, sections };
    });
    // Real content missing from the plan still shows, at the end of its module.
    const extra = [...this.content.lessons().filter((l) => l.module_code !== 'KANJI').map((l) => this.lessonUnit(l, s)), ...this.content.exams().map((e) => this.examUnit(e, s))].filter((u) => !placed.has(u.id));
    for (const u of extra) {
      const m = modules.find((x) => x.code === u.module_code) ?? modules[0]!;
      let sec = m.sections.find((x) => x.title === 'Outras lições');
      if (!sec) m.sections.push((sec = { title: 'Outras lições', units: [] }));
      sec.units.push({ ...u, marker: u.kind === 'EXAM' ? '試' : '・', videos: [], after: u.prerequisite_ids.map(titleOf).filter(Boolean) } as any);
    }
    const out = modules.map((m) => {
      const units = m.sections.flatMap((x) => x.units) as any[];
      const lessons = units.filter((u) => u.kind === 'LESSON');
      const realUnits = units.filter((u) => !u.planned);
      const status = !realUnits.length ? 'PLANNED'
        : realUnits.every((u) => u.status === 'COMPLETED') && realUnits.length === units.length ? 'COMPLETED'
        : realUnits.some((u) => u.status === 'IN_PROGRESS' || u.status === 'COMPLETED') ? 'IN_PROGRESS'
        : realUnits.some((u) => u.status === 'AVAILABLE') ? 'AVAILABLE' : 'LOCKED';
      return {
        code: m.code, number: m.number, title: m.title, subtitle: m.subtitle, level: m.level, color: m.color, status,
        lessons_total: lessons.length, lessons_done: lessons.filter((u) => u.status === 'COMPLETED').length,
        sections: m.sections, units, links: m.links ?? null, parallel: m.parallel ?? [],
      };
    });
    return { track: 'MVP_TRACK', levels: LEVELS, modules: out };
  }

  private lessonUnit(l: LessonItem, s: Awaited<ReturnType<StudyService['state']>>) {
    const p = s.progress.get(l.id);
    const status: UnitStatus = p?.completedAt ? 'COMPLETED' : !this.satisfied(l.prerequisite_ids, s) ? 'LOCKED' : p ? 'IN_PROGRESS' : 'AVAILABLE';
    return { kind: 'LESSON', id: l.id, title: l.title, module_code: l.module_code, sequence: l.sequence, status, current_step: p?.currentStep ?? 0, estimated_minutes: l.estimated_minutes, objective_pt: l.learning_objectives_pt[0] ?? null, prerequisite_ids: l.prerequisite_ids, review_badge: this.content.visible(l).badge };
  }

  private examUnit(e: ExamDefinition, s: Awaited<ReturnType<StudyService['state']>>) {
    const tries = s.examAttempts.filter((a) => a.examId === e.id);
    const best = tries.map((t) => t.result as ExamResult).sort((a, b) => b.overall_internal_percent - a.overall_internal_percent)[0];
    const status: UnitStatus = s.passedExams.has(e.id) ? 'COMPLETED' : this.satisfied(e.prerequisite_ids, s) ? (tries.length ? 'IN_PROGRESS' : 'AVAILABLE') : 'LOCKED';
    return { kind: 'EXAM', id: e.id, title: e.title, module_code: e.module_code ?? 'M1', status, prerequisite_ids: e.prerequisite_ids, time_limit_minutes: e.sections.reduce((t, x) => t + (x.time_limit_minutes ?? 0), 0), question_count: e.sections.reduce((t, x) => t + x.exercise_ids.length, 0), attempts: tries.length, best_percent: best?.overall_internal_percent ?? null, review_badge: this.content.visible(e).badge };
  }

  // ---------- Lesson ----------

  async lesson(userId: string, lessonId: string) {
    const l = this.content.get<LessonItem>(lessonId, 'LESSON');
    const items = l.content_item_ids.map((id) => this.content.find(id)).filter((x): x is Item => !!x);
    const of = <T>(t: string) => items.filter((i) => i.content_type === t) as unknown as T[];
    const exs = this.content.exercisesOf(l);
    const [p] = await this.db.select().from(lessonProgress).where(and(eq(lessonProgress.userId, userId), eq(lessonProgress.lessonId, l.id)));
    const grammar = of<GrammarPoint>('GRAMMAR');
    const texts = of<TextItem>('TEXT').map((t) => {
      const audio = t.audio_asset_id ? (this.content.find(t.audio_asset_id) as unknown as AudioAsset | undefined) : undefined;
      return { id: t.id, title: t.title, text_ja: t.text_ja, reading_kana: t.reading_kana, translation_pt: t.translation_pt, ...(audio ? { audio_url: this.content.audioUrl(audio), recording_type: audio.recording_type } : {}) };
    });
    const vocab = of<VocabularyItem>('VOCABULARY').map((v) => ({ id: v.id, written_form: v.written_form, reading_kana: v.reading_kana, meanings_pt: v.meanings_pt, part_of_speech: v.part_of_speech, usage_notes: v.usage_notes ?? null, examples: v.examples }));
    const kanji = of<KanjiItem>('KANJI').map((k) => ({ id: k.id, character: k.character, meanings_pt: k.meanings_pt, on_readings: k.on_readings, kun_readings: k.kun_readings, stroke_count: k.stroke_count ?? null, word_examples: k.word_examples }));
    const kana = of<KanaItem>('KANA').map((k) => ({ id: k.id, character: k.character, script: k.script, kind: k.kind, romaji_reference: k.romaji_reference ?? null, sound_reference_pt: k.sound_reference_pt, minimal_pairs: k.minimal_pairs }));
    const byStage = (s: string) => exs.filter((e) => stageOf(e.canonical_key) === s).map((e) => e.id);
    const due = await this.srs.dueCount(userId);
    const steps = [
      { key: 'revisao', due_count: due },
      { key: 'situacao', texts },
      { key: 'explicacao', grammar: grammar.map((g) => ({ id: g.id, title: g.title, formation_rule: g.formation_rule, meaning_pt: g.meaning_pt, usage_conditions: g.usage_conditions, contrast_points: g.contrast_points, common_errors: g.common_errors })), kana },
      { key: 'exemplos', examples: [...grammar.flatMap((g) => g.examples), ...of<VocabularyItem>('VOCABULARY').flatMap((v) => v.examples)] },
      { key: 'vocabulario', vocabulary: vocab, kanji },
      { key: 'guiado', exercise_ids: byStage('guiado') },
      { key: 'livre', exercise_ids: byStage('livre') },
      { key: 'producao', exercise_ids: byStage('producao') },
      { key: 'avaliacao', exercise_ids: byStage('avaliacao'), summary_pt: l.learning_objectives_pt },
    ].map((s, i) => {
      const meta = LESSON_STEPS[i]!;
      const empty = Object.entries(s).every(([k, v]) => k === 'key' || k === 'summary_pt' || k === 'due_count' || (Array.isArray(v) && v.length === 0));
      return { ...s, title: meta.title, index: i, empty: s.key === 'revisao' ? due === 0 : empty };
    });
    return {
      lesson: { id: l.id, content_version: l.content_version, title: l.title, module_code: l.module_code, sequence: l.sequence, learning_objectives_pt: l.learning_objectives_pt, estimated_minutes: l.estimated_minutes, review_badge: this.content.visible(l).badge },
      progress: { current_step: p?.currentStep ?? 0, completed_at: p?.completedAt?.toISOString() ?? null },
      place: (() => {
        const at = placeOf(l.canonical_key);
        return at ? { module_code: at.module.code, module_number: at.module.number, module_title: at.module.title, color: at.module.color, marker: at.unit.marker, videos: at.unit.videos ?? [], channels: at.module.links?.heading === 'Professores nativos' ? at.module.links.items : [] } : null;
      })(),
      steps,
    };
  }

  /** Moves the current step; completing the lesson creates the review cards of its items. */
  async saveProgress(userId: string, lessonId: string, body: { step?: unknown; completed?: unknown }) {
    const l = this.content.get<LessonItem>(lessonId, 'LESSON');
    const step = Number(body?.step);
    if (!Number.isInteger(step) || step < 0 || step >= LESSON_STEPS.length) throw new BadRequestException({ code: 'INVALID_BODY', errors: ['step deve ser um inteiro de 0 a 8'] });
    const completed = body?.completed === true;
    const now = new Date();
    const [cur] = await this.db.select().from(lessonProgress).where(and(eq(lessonProgress.userId, userId), eq(lessonProgress.lessonId, l.id)));
    const completedAt = cur?.completedAt ?? (completed ? now : null);
    await this.db
      .insert(lessonProgress)
      .values({ userId, lessonId: l.id, currentStep: step, updatedAt: now, completedAt })
      .onConflictDoUpdate({ target: [lessonProgress.userId, lessonProgress.lessonId], set: { currentStep: step, updatedAt: now, completedAt } });
    let cardsCreated = 0;
    if (completed && !cur?.completedAt) {
      for (const id of l.content_item_ids) {
        const it = this.content.find(id);
        const skill = it && SrsService.skillForItem(it);
        if (skill) {
          await this.srs.ensureCard(userId, id, skill, now);
          cardsCreated++;
        }
      }
    }
    return { current_step: step, completed_at: completedAt?.toISOString() ?? null, cards_created: cardsCreated };
  }

  // ---------- Today ----------

  async today(userId: string) {
    const trail = await this.trail(userId);
    const units = trail.modules.flatMap((m) => m.units);
    const next = units.find((u) => u.status === 'IN_PROGRESS') ?? units.find((u) => u.status === 'AVAILABLE') ?? null;
    const queue = await this.srs.queue(userId, new Date(), 0);
    const [user] = await this.db.select().from(users).where(eq(users.id, userId));
    const days = await this.activeDays(userId);
    const today = localDate();
    let streak = 0;
    const cursor = new Date();
    if (!days.has(today)) cursor.setDate(cursor.getDate() - 1); // a streak is not broken before the day is over
    while (days.has(localDate(cursor))) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }
    const [done] = await this.db
      .select({ n: sql<number>`count(*)::int` })
      .from(attempts)
      .where(and(eq(attempts.userId, userId), gte(attempts.createdAt, new Date(Date.now() - 36 * 3_600_000))));
    return {
      date: today,
      continue: next,
      reviews: { total_due: queue.total_due, by_skill: queue.by_skill },
      streak_days: streak,
      daily_goal_minutes: user?.dailyGoalMinutes ?? 15,
      attempts_last_36h: done?.n ?? 0,
      daily_word: this.dailyWord(today),
      where: (() => {
        const m = trail.modules.find((x) => x.units.some((u: any) => u.id === next?.id)) ?? trail.modules[0]!;
        return { module_code: m.code, number: m.number, title: m.title, lessons_done: m.lessons_done, lessons_total: m.lessons_total };
      })(),
      weak_kana: await this.weakKana(userId),
      warmup_exercise_id: this.warmup(units, today),
    };
  }

  private async activeDays(userId: string) {
    const since = new Date(Date.now() - 400 * 86_400_000);
    const a = await this.db.select({ at: attempts.createdAt }).from(attempts).where(and(eq(attempts.userId, userId), gte(attempts.createdAt, since)));
    const r = await this.db.select({ at: srsReviews.reviewedAt }).from(srsReviews).innerJoin(srsCards, eq(srsCards.id, srsReviews.cardId)).where(and(eq(srsCards.userId, userId), gte(srsReviews.reviewedAt, since)));
    return new Set([...a, ...r].map((x) => localDate(x.at)));
  }

  /** Today's word, or the most recent one before today. */
  dailyWord(date: string) {
    const all = (this.content.all('VOCABULARY') as unknown as VocabularyItem[])
      .filter((v) => v.canonical_key.startsWith('daily-') && v.canonical_key.slice(6) <= date)
      .sort((a, b) => b.canonical_key.localeCompare(a.canonical_key));
    const v = all[0];
    if (!v) return null;
    return {
      id: v.id, date: v.canonical_key.slice(6), written_form: v.written_form, reading_kana: v.reading_kana, meanings_pt: v.meanings_pt,
      part_of_speech: v.part_of_speech, usage_notes: v.usage_notes ?? null, examples: v.examples, review_badge: this.content.visible(v).badge,
    };
  }

  // ---------- Progress ----------

  async progress(userId: string) {
    const now = new Date();
    const rows = await this.db.select({ skill: attempts.skillType, ok: attempts.isCorrect, at: attempts.createdAt, code: attempts.resultCode }).from(attempts)
      .where(and(eq(attempts.userId, userId), sql`${attempts.examAttemptId} is null`));
    const graded = rows.filter((r) => r.code !== 'NEEDS_REVIEW').map((r) => ({ skill_type: r.skill as SkillType, is_correct: r.ok, at: r.at.toISOString() }));
    const cards = await this.srs.cards(userId);
    const skills = SKILLS.map((skill) => {
      const rs = cards.filter((c) => c.skill_type === skill).map((c) => retrievability(c, now)).filter((x): x is number => x !== null);
      const retention = rs.length ? Math.round((rs.reduce((a, b) => a + b, 0) / rs.length) * 1000) / 1000 : null;
      return { ...computeMastery(userId, skill, graded, retention, now), cards: cards.filter((c) => c.skill_type === skill).length };
    });
    // Last 7 days of practice (exercises answered per local day), oldest first.
    const week = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(now.getTime() - (6 - i) * 86_400_000);
      const day = localDate(d);
      return { date: day, weekday: d.toLocaleDateString('pt-BR', { weekday: 'short', timeZone: process.env.APP_TZ ?? 'America/Sao_Paulo' }).replace('.', ''), attempts: rows.filter((r) => localDate(r.at) === day).length };
    });
    const [user] = await this.db.select().from(users).where(eq(users.id, userId));
    return { skills, kana: this.kanaBoard(cards), week, daily_goal_minutes: user?.dailyGoalMinutes ?? 15 };
  }

  /** Daily goal in minutes (Progresso e ajustes). */
  async setGoal(userId: string, body: { daily_goal_minutes?: unknown }) {
    const m = Number(body?.daily_goal_minutes);
    if (!Number.isInteger(m) || m < 5 || m > 240) throw new BadRequestException({ code: 'INVALID_BODY', errors: ['daily_goal_minutes deve ser um inteiro de 5 a 240'] });
    await this.db.update(users).set({ dailyGoalMinutes: m }).where(eq(users.id, userId));
    return { daily_goal_minutes: m };
  }

  // ---------- Free practice: Exercícios, Treino JLPT, Biblioteca ----------

  private async openLessons(userId: string) {
    const units = (await this.trail(userId)).modules.flatMap((m) => m.units).filter((u: any) => u.kind === 'LESSON' && !u.planned);
    const lesson = (u: any) => this.content.find(u.id) as unknown as LessonItem;
    return {
      completed: units.filter((u: any) => u.status === 'COMPLETED').map(lesson),
      started: units.filter((u: any) => u.status === 'COMPLETED' || u.status === 'IN_PROGRESS').map(lesson),
      unlocked: units.filter((u: any) => u.status !== 'LOCKED').map(lesson),
    };
  }

  /** Exercícios: up to 10 typed-sentence exercises from finished lessons (else from the current lesson), shuffled per day. */
  async practice(userId: string) {
    const { completed, unlocked } = await this.openLessons(userId);
    const typed = (l: LessonItem) => this.content.exercisesOf(l).filter((e) => stageOf(e.canonical_key) !== 'prova' && e.input_modes.some((m) => m === 'IME_JAPANESE' || m === 'TEXT_LATIN_ALLOWED'));
    let source: 'COMPLETED' | 'CURRENT' | 'NONE' = 'COMPLETED';
    let pool = completed.flatMap(typed);
    if (!pool.length) {
      source = unlocked.length ? 'CURRENT' : 'NONE';
      pool = unlocked.slice(0, 1).flatMap(typed);
    }
    const seed = Number(localDate().replaceAll('-', ''));
    const ids = pool.map((e) => e.id).sort((a, b) => hash(a + seed) - hash(b + seed)).slice(0, 10);
    return { source, exercise_ids: ids };
  }

  /** Treino JLPT: choice and ordering questions (not kana drills, not exam questions) from unlocked lessons, by JLPT section. */
  async jlptPractice(userId: string) {
    const { unlocked } = await this.openLessons(userId);
    const all = unlocked.flatMap((l) => this.content.exercisesOf(l)).filter((e) => stageOf(e.canonical_key) !== 'prova' && e.target_skill !== 'KANA' && e.input_modes.some((m) => m === 'MULTIPLE_CHOICE' || m === 'TOKEN_ORDER'));
    const section = (e: (typeof all)[number]) => (e.target_skill === 'LISTENING' ? 'esc' : e.target_skill === 'GRAMMAR' ? 'gra' : 'voc');
    return { sections: (['voc', 'gra', 'esc'] as const).map((k) => ({ key: k, exercise_ids: all.filter((e) => section(e) === k).map((e) => e.id) })) };
  }

  /** Biblioteca: words, kanji, grammar and texts of the lessons the learner has opened. */
  async library(userId: string) {
    const { started } = await this.openLessons(userId);
    const seen = new Set<string>();
    const items: any[] = [];
    for (const l of started) {
      for (const id of l.content_item_ids) {
        const it = this.content.find(id);
        if (!it || seen.has(id)) continue;
        seen.add(id);
        if (it.content_type === 'VOCABULARY') items.push({ id, type: 'Palavra', jp: it.written_form, reading: it.reading_kana, pt: it.meanings_pt.join('; ') });
        else if (it.content_type === 'KANJI') items.push({ id, type: 'Kanji', jp: it.character, reading: [...it.kun_readings, ...it.on_readings].join('、'), pt: it.meanings_pt.join(', ') });
        else if (it.content_type === 'GRAMMAR') items.push({ id, type: 'Gramática', jp: it.formation_rule, reading: null, pt: `${it.title}: ${it.meaning_pt}` });
        else if (it.content_type === 'TEXT') {
          const audio = it.audio_asset_id ? (this.content.find(it.audio_asset_id) as unknown as AudioAsset | undefined) : undefined;
          items.push({ id, type: 'Frase', jp: it.text_ja, reading: it.reading_kana, pt: it.translation_pt, ...(audio ? { audio_url: this.content.audioUrl(audio) } : {}) });
        }
      }
    }
    return { lessons_seen: started.length, items };
  }

  /** Letters the learner got wrong after learning them (FSRS lapses), most lapses first. */
  private async weakKana(userId: string) {
    const cards = (await this.srs.cards(userId)).filter((c) => c.skill_type === 'KANA' && (c.lapses > 0 || c.state === 'RELEARNING'));
    return cards.sort((a, b) => b.lapses - a.lapses).slice(0, 8).map((c) => this.content.find(c.content_item_id)).filter((k): k is Item => !!k).map((k) => (k as unknown as KanaItem).character);
  }

  /** One typed-sentence exercise from a finished lesson for the Today card; it changes every day. */
  private warmup(units: any[], today: string): string | null {
    const done = units.filter((u) => u.kind === 'LESSON' && u.status === 'COMPLETED').map((u) => this.content.find(u.id)).filter(Boolean) as unknown as LessonItem[];
    const pool = done.flatMap((l) => this.content.exercisesOf(l)).filter((e) => ['producao', 'livre', 'guiado'].includes(stageOf(e.canonical_key) ?? '') && e.input_modes.includes('IME_JAPANESE'));
    if (!pool.length) return null;
    const day = Number(today.replaceAll('-', ''));
    return pool[day % pool.length]!.id;
  }

  /** Per-letter state for the kana tables. */
  private kanaBoard(cards: Awaited<ReturnType<SrsService['cards']>>) {
    const byItem = new Map(cards.filter((c) => c.skill_type === 'KANA').map((c) => [c.content_item_id, c]));
    return (this.content.all('KANA') as unknown as KanaItem[]).map((k) => {
      const c = byItem.get(k.id);
      const status = !c ? 'NOT_STARTED' : c.state === 'REVIEW' && c.stability >= 21 ? 'MASTERED' : c.state === 'REVIEW' ? 'REVIEWING' : 'LEARNING';
      return { id: k.id, character: k.character, script: k.script, kind: k.kind, romaji_reference: k.romaji_reference ?? null, status };
    });
  }

  // ---------- Kanji track (groups of 50, outside the main trail) ----------

  private kanjiStatus(cards: Awaited<ReturnType<SrsService['cards']>>) {
    const by = new Map<string, string>();
    const rank = { NOT_STARTED: 0, LEARNING: 1, REVIEWING: 2, MASTERED: 3 } as const;
    for (const c of cards) {
      if (c.skill_type !== 'KANJI_RECOGNITION' && c.skill_type !== 'READING') continue;
      const st = c.state === 'REVIEW' && c.stability >= 21 ? 'MASTERED' : c.state === 'REVIEW' ? 'REVIEWING' : 'LEARNING';
      const cur = (by.get(c.content_item_id) ?? 'NOT_STARTED') as keyof typeof rank;
      if (rank[st] > rank[cur]) by.set(c.content_item_id, st);
    }
    return (id: string) => by.get(id) ?? 'NOT_STARTED';
  }

  private kanjiLessons() {
    return this.content.lessons().filter((l) => l.module_code === 'KANJI');
  }

  /** Kanji page: the groups with how many kanji are in study or mastered. */
  async kanjiGroups(userId: string) {
    const status = this.kanjiStatus(await this.srs.cards(userId));
    return {
      groups: this.kanjiLessons().map((l) => {
        const ks = l.content_item_ids.map((id) => this.content.find(id)).filter((i): i is Item => i?.content_type === 'KANJI');
        const st = ks.map((k) => status(k.id));
        return { id: l.id, n: l.sequence, title: l.title, total: ks.length, studying: st.filter((x) => x !== 'NOT_STARTED').length, mastered: st.filter((x) => x === 'MASTERED').length };
      }),
    };
  }

  /** One kanji group: each kanji with readings, example words (and their sentence) and the group's exercises. */
  async kanjiGroup(userId: string, id: string) {
    const l = this.kanjiLessons().find((x) => x.id === id);
    if (!l) throw new NotFoundException({ code: 'NOT_FOUND', message: 'Grupo de kanji não encontrado.' });
    const status = this.kanjiStatus(await this.srs.cards(userId, l.content_item_ids));
    const kanji = l.content_item_ids.map((i) => this.content.find(i)).filter((i): i is Item => i?.content_type === 'KANJI') as unknown as KanjiItem[];
    return {
      id: l.id, n: l.sequence, title: l.title,
      kanji: kanji.map((k) => ({
        id: k.id, character: k.character, meanings_pt: k.meanings_pt, on_readings: k.on_readings, kun_readings: k.kun_readings, stroke_count: k.stroke_count ?? null,
        status: status(k.id), review_badge: this.content.visible(k as unknown as Item).badge,
        words: k.word_examples.map((w) => {
          const v = this.content.find(w.vocabulary_id) as unknown as VocabularyItem | undefined;
          return { written_form: w.written_form, reading_kana: w.reading_kana, meaning_pt: w.meaning_pt, reading_type: w.reading_type, examples: v?.examples ?? [] };
        }),
      })),
      exercise_ids: l.exercise_ids,
    };
  }

  /** Kanji the learner masters: a reading or recognition card in REVIEW with stability ≥ 21 days. */
  async masteredKanji(userId: string): Promise<string[]> {
    const cards = (await this.srs.cards(userId)).filter((c) => (c.skill_type === 'KANJI_RECOGNITION' || c.skill_type === 'READING') && c.state === 'REVIEW' && c.stability >= 21);
    const out = new Set<string>();
    for (const c of cards) {
      const it = this.content.find(c.content_item_id);
      if (it?.content_type === 'KANJI') out.add(it.character);
    }
    return [...out];
  }

  // ---------- Human review queue and export ----------

  async reviewQueue(userId: string) {
    const needs = await this.db.select().from(attempts).where(and(eq(attempts.userId, userId), eq(attempts.resultCode, 'NEEDS_REVIEW'))).orderBy(desc(attempts.createdAt)).limit(200);
    const flags = await this.db.select({ flag: attemptFlags, attempt: attempts }).from(attemptFlags).innerJoin(attempts, eq(attempts.id, attemptFlags.attemptId))
      .where(and(eq(attempts.userId, userId), eq(attemptFlags.status, 'OPEN'))).orderBy(desc(attemptFlags.createdAt));
    const view = (a: typeof attempts.$inferSelect) => {
      const ex = this.content.version<Item>(a.exerciseId, a.exerciseVersion);
      return { attempt_id: a.id, exercise_id: a.exerciseId, exercise_version: a.exerciseVersion, prompt_pt: ex?.prompt_pt ?? null, canonical_answer: ex?.canonical_answer ?? null, raw_input: (a.result as any).raw_input, result_code: a.resultCode, created_at: a.createdAt.toISOString() };
    };
    return {
      needs_review: needs.map(view),
      flags: flags.map((f) => ({ flag_id: f.flag.id, kind: f.flag.kind, note: f.flag.note, ...view(f.attempt), flagged_at: f.flag.createdAt.toISOString() })),
    };
  }

  async export(userId: string) {
    const by = <T extends { userId: any }>(t: any) => this.db.select().from(t).where(eq(t.userId, userId)) as Promise<T[]>;
    const [user] = await this.db.select({ id: users.id, email: users.email, created_at: users.createdAt, daily_goal_minutes: users.dailyGoalMinutes }).from(users).where(eq(users.id, userId));
    const cards = await by<any>(srsCards);
    const cardIds = new Set(cards.map((c) => c.id));
    const reviews = (await this.db.select().from(srsReviews)).filter((r) => cardIds.has(r.cardId));
    const myAttempts = await by<any>(attempts);
    const attemptIds = new Set(myAttempts.map((a) => a.id));
    return {
      exported_at: new Date().toISOString(),
      format: 'michi-export-v1',
      user,
      lesson_progress: await by(lessonProgress),
      attempts: myAttempts,
      attempt_flags: (await this.db.select().from(attemptFlags)).filter((f) => attemptIds.has(f.attemptId)),
      hint_log: await by(hintLog),
      srs_cards: cards,
      srs_reviews: reviews,
      exam_attempts: await by(examAttempts),
      tutor_messages: await by(tutorMessages),
    };
  }
}

/** Small stable string hash for a daily shuffle. */
function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
