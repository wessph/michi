// Spaced review (FSRS-6 via the contract). One card per (learner × item × skill).
import { BadRequestException, ConflictException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { and, asc, eq, inArray, lte, sql } from 'drizzle-orm';
import {
  newCard,
  review,
  type ExerciseDefinition,
  type PromptDirection,
  type ResultCode,
  type SkillType,
  type SrsCard,
  type SrsRating,
} from '@michi/contract';
import { DB, type Db } from '../../db/db.module';
import { srsCards, srsReviews } from '../../db/schema';
import { ContentService, type Item } from '../content/content.service';

const DIRECTION: Record<SkillType, PromptDirection> = {
  KANA: 'KANJI_TO_READING', KANJI_RECOGNITION: 'KANJI_TO_MEANING', READING: 'KANJI_TO_READING', MEANING: 'JP_TO_PT',
  GRAMMAR: 'JP_TRANSFORM', PRODUCTION: 'MEANING_TO_JP', LISTENING: 'AUDIO_TO_MEANING',
};

/** FSRS-6 forgetting curve, default decay. */
export function retrievability(card: SrsCard, now: Date): number | null {
  if (card.state === 'NEW' || !card.last_reviewed_at || card.stability <= 0) return null;
  const t = (now.getTime() - new Date(card.last_reviewed_at).getTime()) / 86_400_000;
  const decay = 0.1542;
  const factor = 0.9 ** (-1 / decay) - 1;
  return (1 + (factor * t) / card.stability) ** -decay;
}

export interface ReviewPresentation {
  card_id: string;
  skill_type: SkillType;
  item_id: string;
  item_title: string;
  state: SrsCard['state'];
  due_at: string;
  mode: 'EXERCISE' | 'SELF';
  exercise_id?: string;
  front?: { text: string; lang: 'ja' | 'pt' };
  back?: { lines: string[] };
}

@Injectable()
export class SrsService {
  constructor(@Inject(DB) private readonly db: Db, private readonly content: ContentService) {}

  /** Creates the card if it does not exist yet; returns the stored card. */
  async ensureCard(userId: string, itemId: string, skill: SkillType, now = new Date()): Promise<SrsCard> {
    const [cur] = await this.db.select().from(srsCards).where(and(eq(srsCards.userId, userId), eq(srsCards.itemId, itemId), eq(srsCards.skillType, skill)));
    if (cur) return cur.card as SrsCard;
    const card = await newCard({ learner_id: userId, content_item_id: itemId, skill_type: skill, prompt_direction: DIRECTION[skill], now });
    await this.db.insert(srsCards).values({ id: card.id, userId, itemId, skillType: skill, card, dueAt: new Date(card.due_at) }).onConflictDoNothing();
    const [row] = await this.db.select().from(srsCards).where(and(eq(srsCards.userId, userId), eq(srsCards.itemId, itemId), eq(srsCards.skillType, skill)));
    return row!.card as SrsCard;
  }

  /** Default skill trained by a content item when a lesson is completed. */
  static skillForItem(i: Item): SkillType | null {
    switch (i.content_type) {
      case 'KANA': return 'KANA';
      case 'VOCABULARY': return 'MEANING';
      case 'KANJI': return 'KANJI_RECOGNITION';
      case 'GRAMMAR': return 'GRAMMAR';
      default: return null;
    }
  }

  private async apply(card: SrsCard, p: { rating: SrsRating; source: 'SERVER_SUGGESTED' | 'LEARNER_SELF'; now: Date; responseMs: number; hints: number; revealed: boolean; attemptId?: string; resultCode?: ResultCode }) {
    const r = await review({
      card, rating: p.rating, rating_source: p.source, now: p.now, response_time_ms: p.responseMs, server_hints_used_count: p.hints,
      was_answer_revealed: p.revealed, ...(p.attemptId ? { attempt_id: p.attemptId } : {}), ...(p.resultCode ? { result_code: p.resultCode } : {}),
    });
    await this.db.update(srsCards).set({ card: r.card, dueAt: new Date(r.card.due_at) }).where(eq(srsCards.id, card.id));
    await this.db.insert(srsReviews).values({
      id: r.review.id, cardId: card.id, attemptId: p.attemptId ?? null, rating: r.review.rating, ratingSource: r.review.rating_source,
      reviewedAt: new Date(r.review.reviewed_at), log: r.review,
    });
    return r;
  }

  /**
   * After a corrected attempt: the server's rating (never EASY) goes to the card of each target item, for the exercise's skill only.
   * NEEDS_REVIEW (not srs_eligible) changes nothing.
   */
  async afterAttempt(userId: string, ex: ExerciseDefinition, a: { attemptId: string; rating?: 'AGAIN' | 'HARD' | 'GOOD'; eligible: boolean; resultCode: ResultCode; hints: number; now: Date }) {
    if (!a.eligible || !a.rating) return [];
    const items = ex.target_content_ids.length ? ex.target_content_ids : [ex.id];
    const out: { item_id: string; skill_type: SkillType; due_at: string; state: string }[] = [];
    for (const itemId of items) {
      const card = await this.ensureCard(userId, itemId, ex.target_skill, a.now);
      const r = await this.apply(card, { rating: a.rating, source: 'SERVER_SUGGESTED', now: a.now, responseMs: 0, hints: a.hints, revealed: false, attemptId: a.attemptId, resultCode: a.resultCode });
      out.push({ item_id: itemId, skill_type: ex.target_skill, due_at: r.card.due_at, state: r.card.state });
    }
    return out;
  }

  presentation(row: { id: string; itemId: string; skillType: string; card: unknown; dueAt: Date }): ReviewPresentation | null {
    const card = row.card as SrsCard;
    const item = this.content.find(row.itemId);
    if (!item) return null;
    const base = { card_id: row.id, skill_type: card.skill_type, item_id: row.itemId, item_title: item.title, state: card.state, due_at: row.dueAt.toISOString() };
    const exs = item.content_type === 'EXERCISE' ? [item as unknown as ExerciseDefinition] : this.content.exercisesFor(row.itemId, card.skill_type);
    if (exs.length) {
      // Rotate through the available exercises so the same prompt does not always come back.
      const ex = exs[card.reps % exs.length]!;
      return { ...base, mode: 'EXERCISE', exercise_id: ex.id };
    }
    const self = selfCard(item);
    return self ? { ...base, mode: 'SELF', ...self } : null;
  }

  async queue(userId: string, now = new Date(), limit = 50) {
    const rows = await this.db.select().from(srsCards).where(and(eq(srsCards.userId, userId), lte(srsCards.dueAt, now))).orderBy(asc(srsCards.dueAt)).limit(500);
    const items = rows.map((r) => this.presentation(r)).filter((x): x is ReviewPresentation => !!x);
    const bySkill: Record<string, number> = {};
    for (const i of items) bySkill[i.skill_type] = (bySkill[i.skill_type] ?? 0) + 1;
    return { total_due: items.length, by_skill: bySkill, items: items.slice(0, limit) };
  }

  async dueCount(userId: string, now = new Date()) {
    const [r] = await this.db.select({ n: sql<number>`count(*)::int` }).from(srsCards).where(and(eq(srsCards.userId, userId), lte(srsCards.dueAt, now)));
    return r?.n ?? 0;
  }

  /** Self-rated review (flashcard). Cards presented as exercises are rated through POST /v1/attempts. */
  async selfReview(userId: string, body: { card_id?: unknown; rating?: unknown; response_time_ms?: unknown; was_answer_revealed?: unknown }, now = new Date()) {
    if (typeof body?.card_id !== 'string' || !['AGAIN', 'HARD', 'GOOD', 'EASY'].includes(body.rating as string)) {
      throw new BadRequestException({ code: 'INVALID_BODY', errors: ['card_id e rating (AGAIN, HARD, GOOD, EASY) são obrigatórios'] });
    }
    const [row] = await this.db.select().from(srsCards).where(and(eq(srsCards.id, body.card_id), eq(srsCards.userId, userId)));
    if (!row) throw new NotFoundException({ code: 'NOT_FOUND', message: 'Cartão não encontrado.' });
    const pres = this.presentation(row);
    if (pres?.mode === 'EXERCISE') throw new ConflictException({ code: 'USE_ATTEMPTS', message: 'Este cartão é revisado com um exercício corrigido.', exercise_id: pres.exercise_id });
    const r = await this.apply(row.card as SrsCard, {
      rating: body.rating as SrsRating, source: 'LEARNER_SELF', now, responseMs: Number(body.response_time_ms) || 0, hints: 0, revealed: body.was_answer_revealed === true,
    });
    return { card: { id: r.card.id, state: r.card.state, due_at: r.card.due_at } };
  }

  async cards(userId: string, itemIds?: string[]) {
    const where = itemIds ? and(eq(srsCards.userId, userId), inArray(srsCards.itemId, itemIds)) : eq(srsCards.userId, userId);
    return (await this.db.select().from(srsCards).where(where)).map((r) => r.card as SrsCard);
  }
}

function selfCard(item: Item): Pick<ReviewPresentation, 'front' | 'back'> | null {
  switch (item.content_type) {
    case 'VOCABULARY':
      return { front: { text: item.written_form, lang: 'ja' }, back: { lines: [item.reading_kana, item.meanings_pt.join('; '), ...(item.usage_notes ? [item.usage_notes] : [])] } };
    case 'KANJI':
      return { front: { text: item.character, lang: 'ja' }, back: { lines: [item.meanings_pt.join(', '), `on: ${item.on_readings.join('、')}`, `kun: ${item.kun_readings.join('、')}`] } };
    case 'GRAMMAR':
      return { front: { text: item.title, lang: 'pt' }, back: { lines: [item.formation_rule, item.meaning_pt, ...(item.examples[0] ? [`${item.examples[0].ja} — ${item.examples[0].pt}`] : [])] } };
    case 'KANA':
      return { front: { text: item.character, lang: 'ja' }, back: { lines: [item.romaji_reference ?? '', item.sound_reference_pt] } };
    default:
      return null;
  }
}
