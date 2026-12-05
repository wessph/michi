// Revisão espaçada por habilidade com ts-fsrs 6.0.1, modelo FSRS-6 (seção 5.3).
import { DefaultScheduler, Rating } from 'ts-fsrs';
import { randomUUID } from 'node:crypto';
import type { PromptDirection, ResultCode, SkillType, SrsCard, SrsCardState, SrsRating, SrsRatingSource, SrsReview } from './generated/types.ts';

export const SCHEDULER_VERSION = 'ts-fsrs@6.0.1/FSRS-6' as const;
const STATES: SrsCardState[] = ['NEW', 'LEARNING', 'REVIEW', 'RELEARNING'];
const GRADE: Record<SrsRating, number> = { AGAIN: Rating.Again, HARD: Rating.Hard, GOOD: Rating.Good, EASY: Rating.Easy };

async function scheduler(desiredRetention: number) {
  return DefaultScheduler({ version: 'FSRS-6', desiredRetention, enableFuzz: false } as never);
}

export async function newCard(p: { learner_id: string; content_item_id: string; skill_type: SkillType; prompt_direction: PromptDirection; now: Date; desired_retention?: number }): Promise<SrsCard> {
  const s = await scheduler(p.desired_retention ?? 0.9);
  const c = s.newCard({ now: p.now }) as any;
  return {
    id: randomUUID(), learner_id: p.learner_id, content_item_id: p.content_item_id, skill_type: p.skill_type, prompt_direction: p.prompt_direction,
    scheduler: 'FSRS', scheduler_version: SCHEDULER_VERSION, desired_retention: p.desired_retention ?? 0.9,
    due_at: new Date(c.dueAt).toISOString(), stability: c.stability, difficulty: c.difficulty, elapsed_days: 0, scheduled_days: c.scheduledDays,
    learning_steps: c.learningStep, reps: c.reps, lapses: c.lapses, state: STATES[c.state]!,
  };
}

export interface ReviewInput {
  card: SrsCard;
  rating: SrsRating;
  rating_source: SrsRatingSource;
  now: Date;
  response_time_ms: number;
  server_hints_used_count: number;
  was_answer_revealed: boolean;
  input_error_override?: boolean;
  attempt_id?: string;
  result_code?: ResultCode;
}

export class SrsRuleError extends Error {
  constructor(public code: 'EASY_NOT_SERVER_SUGGESTED' | 'REVEALED_MUST_BE_AGAIN' | 'CORRECTION_REQUIRES_ATTEMPT', message: string) { super(message); }
}

/**
 * Aplica a nota. Regras v1.2: o servidor nunca sugere EASY (só a autoavaliação usa); ver a resposta antes vale AGAIN;
 * nota sugerida pelo servidor exige a tentativa corrigida.
 */
export async function review(input: ReviewInput): Promise<{ card: SrsCard; review: SrsReview }> {
  if (input.rating_source === 'SERVER_SUGGESTED' && input.rating === 'EASY') throw new SrsRuleError('EASY_NOT_SERVER_SUGGESTED', 'O servidor não sugere Fácil.');
  if (input.rating_source === 'SERVER_SUGGESTED' && (!input.attempt_id || !input.result_code)) throw new SrsRuleError('CORRECTION_REQUIRES_ATTEMPT', 'Nota do servidor precisa da tentativa corrigida.');
  if (input.was_answer_revealed && input.rating !== 'AGAIN') throw new SrsRuleError('REVEALED_MUST_BE_AGAIN', 'Ver a resposta antes não conta como acerto.');
  const s = await scheduler(input.card.desired_retention);
  const fsCard = {
    stability: input.card.stability, difficulty: input.card.difficulty, state: STATES.indexOf(input.card.state),
    scheduleStatus: input.card.state.toLowerCase(), dueAt: new Date(input.card.due_at), lastReviewAt: input.card.last_reviewed_at ? new Date(input.card.last_reviewed_at) : null,
    cardId: input.card.id, reps: input.card.reps, lapses: input.card.lapses, scheduledDays: input.card.scheduled_days, learningStep: input.card.learning_steps,
  };
  const r = s.review({ card: fsCard as never, grade: GRADE[input.rating] as never, now: input.now }) as any;
  const elapsed = input.card.last_reviewed_at ? (input.now.getTime() - new Date(input.card.last_reviewed_at).getTime()) / 86_400_000 : 0;
  const card: SrsCard = {
    ...input.card, due_at: new Date(r.card.dueAt).toISOString(), stability: r.card.stability, difficulty: r.card.difficulty,
    elapsed_days: Math.max(0, elapsed), scheduled_days: r.card.scheduledDays, learning_steps: r.card.learningStep, reps: r.card.reps,
    lapses: r.card.lapses, state: STATES[r.card.state]!, last_reviewed_at: input.now.toISOString(),
  };
  const rev: SrsReview = {
    id: randomUUID(), card_id: input.card.id, ...(input.attempt_id ? { attempt_id: input.attempt_id } : {}), reviewed_at: input.now.toISOString(),
    rating: input.rating, rating_source: input.rating_source, response_time_ms: input.response_time_ms, server_hints_used_count: input.server_hints_used_count,
    was_answer_revealed: input.was_answer_revealed, input_error_override: input.input_error_override ?? false,
    ...(input.result_code ? { result_code: input.result_code } : {}), state_before: input.card.state, state_after: card.state, scheduled_due_at: card.due_at,
  };
  return { card, review: rev };
}
