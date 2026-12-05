// Schema do banco (Drizzle). Os payloads de conteúdo e de correção são o JSON validado pelo @michi/contract.
import { sql } from 'drizzle-orm';
import {
  bigserial,
  boolean,
  foreignKey,
  index,
  integer,
  jsonb,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from 'drizzle-orm/pg-core';

const createdAt = () => timestamp('created_at', { withTimezone: true }).notNull().defaultNow();

export const appMeta = pgTable('app_meta', {
  key: text('key').primaryKey(),
  value: text('value').notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

// ---------- Contas ----------

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  dailyGoalMinutes: integer('daily_goal_minutes').notNull().default(15),
  createdAt: createdAt(),
});

/** O cookie leva um token aleatório; o banco guarda só o hash SHA-256 dele. */
export const sessions = pgTable(
  'sessions',
  {
    tokenHash: text('token_hash').primaryKey(),
    userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
    createdAt: createdAt(),
  },
  (t) => [index('sessions_user_idx').on(t.userId)],
);

// ---------- Conteúdo ----------

export const sources = pgTable('sources', {
  id: text('id').primaryKey(),
  usageScope: text('usage_scope').notNull(),
  payload: jsonb('payload').notNull(),
  contentHash: text('content_hash').notNull(),
  importedAt: timestamp('imported_at', { withTimezone: true }).notNull().defaultNow(),
});

/** Uma linha por versão. Versão aprovada nunca é sobrescrita: mudança vira versão nova. */
export const contentItems = pgTable(
  'content_items',
  {
    id: uuid('id').notNull(),
    contentVersion: integer('content_version').notNull(),
    contentType: text('content_type').notNull(),
    canonicalKey: text('canonical_key').notNull(),
    moduleCode: text('module_code'),
    workflowStatus: text('workflow_status').notNull(),
    publicationAuthorized: boolean('publication_authorized').notNull(),
    payload: jsonb('payload').notNull(),
    /** Texto pesquisável (japonês e português) para o tutor, com índice trigram. */
    searchText: text('search_text').notNull().default(''),
    contentHash: text('content_hash').notNull(),
    importedAt: timestamp('imported_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    primaryKey({ columns: [t.id, t.contentVersion] }),
    index('content_items_key_idx').on(t.canonicalKey),
    index('content_items_type_idx').on(t.contentType),
    index('content_items_search_trgm').using('gin', sql`${t.searchText} gin_trgm_ops`),
  ],
);

export const contentPrerequisites = pgTable(
  'content_prerequisites',
  {
    itemId: uuid('item_id').notNull(),
    itemVersion: integer('item_version').notNull(),
    prerequisiteId: uuid('prerequisite_id').notNull(),
  },
  (t) => [
    primaryKey({ columns: [t.itemId, t.itemVersion, t.prerequisiteId] }),
    foreignKey({ columns: [t.itemId, t.itemVersion], foreignColumns: [contentItems.id, contentItems.contentVersion] }).onDelete('cascade'),
  ],
);

// ---------- Estudo ----------

export const lessonProgress = pgTable(
  'lesson_progress',
  {
    userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    lessonId: uuid('lesson_id').notNull(),
    currentStep: integer('current_step').notNull().default(0),
    startedAt: createdAt(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
    completedAt: timestamp('completed_at', { withTimezone: true }),
  },
  (t) => [primaryKey({ columns: [t.userId, t.lessonId] })],
);

export const examAttempts = pgTable(
  'exam_attempts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    examId: uuid('exam_id').notNull(),
    examVersion: integer('exam_version').notNull(),
    startedAt: timestamp('started_at', { withTimezone: true }).notNull().defaultNow(),
    deadlineAt: timestamp('deadline_at', { withTimezone: true }).notNull(),
    submittedAt: timestamp('submitted_at', { withTimezone: true }),
    result: jsonb('result'),
  },
  (t) => [
    foreignKey({ columns: [t.examId, t.examVersion], foreignColumns: [contentItems.id, contentItems.contentVersion] }),
    index('exam_attempts_user_idx').on(t.userId),
  ],
);

/** A tentativa guarda a entrada original e a correção completa, com a versão exata do exercício. */
export const attempts = pgTable(
  'attempts',
  {
    id: uuid('id').primaryKey(),
    userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    exerciseId: uuid('exercise_id').notNull(),
    exerciseVersion: integer('exercise_version').notNull(),
    examAttemptId: uuid('exam_attempt_id').references(() => examAttempts.id, { onDelete: 'set null' }),
    skillType: text('skill_type').notNull(),
    request: jsonb('request').notNull(),
    result: jsonb('result').notNull(),
    resultCode: text('result_code').notNull(),
    isCorrect: boolean('is_correct').notNull(),
    normalizationProfile: text('normalization_profile').notNull(),
    analyzerProfile: text('analyzer_profile').notNull(),
    createdAt: createdAt(),
  },
  (t) => [
    foreignKey({ columns: [t.exerciseId, t.exerciseVersion], foreignColumns: [contentItems.id, contentItems.contentVersion] }),
    index('attempts_user_idx').on(t.userId, t.createdAt),
    index('attempts_user_exercise_idx').on(t.userId, t.exerciseId),
  ],
);

export const attemptFlags = pgTable('attempt_flags', {
  id: uuid('id').primaryKey().defaultRandom(),
  attemptId: uuid('attempt_id').notNull().references(() => attempts.id, { onDelete: 'cascade' }),
  /** TYPO (erro de digitação) ou MY_ANSWER_IS_RIGHT (minha resposta também está certa). */
  kind: text('kind').notNull(),
  note: text('note'),
  /** OPEN, ACCEPTED ou REJECTED. */
  status: text('status').notNull().default('OPEN'),
  createdAt: createdAt(),
  resolvedAt: timestamp('resolved_at', { withTimezone: true }),
});

export const hintLog = pgTable(
  'hint_log',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    exerciseSessionId: text('exercise_session_id').notNull(),
    exerciseId: uuid('exercise_id').notNull(),
    hintIndex: integer('hint_index').notNull(),
    openedAt: timestamp('opened_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex('hint_log_unique').on(t.userId, t.exerciseSessionId, t.exerciseId, t.hintIndex)],
);

/** Um cartão por (aluno, item, habilidade). O estado FSRS completo fica em `card` (SrsCard do contrato). */
export const srsCards = pgTable(
  'srs_cards',
  {
    id: uuid('id').primaryKey(),
    userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    itemId: uuid('item_id').notNull(),
    skillType: text('skill_type').notNull(),
    card: jsonb('card').notNull(),
    dueAt: timestamp('due_at', { withTimezone: true }).notNull(),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex('srs_cards_unique').on(t.userId, t.itemId, t.skillType), index('srs_cards_due_idx').on(t.userId, t.dueAt)],
);

export const srsReviews = pgTable(
  'srs_reviews',
  {
    id: uuid('id').primaryKey(),
    cardId: uuid('card_id').notNull().references(() => srsCards.id, { onDelete: 'cascade' }),
    attemptId: uuid('attempt_id').references(() => attempts.id, { onDelete: 'set null' }),
    rating: text('rating').notNull(),
    ratingSource: text('rating_source').notNull(),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }).notNull(),
    log: jsonb('log').notNull(),
  },
  (t) => [index('srs_reviews_card_idx').on(t.cardId)],
);

// ---------- Tutor e auditoria ----------

export const tutorMessages = pgTable(
  'tutor_messages',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    conversationId: uuid('conversation_id').notNull(),
    role: text('role').notNull(),
    content: jsonb('content').notNull(),
    provider: text('provider'),
    model: text('model'),
    unreviewedEvidence: boolean('unreviewed_evidence').notNull().default(false),
    createdAt: createdAt(),
  },
  (t) => [index('tutor_messages_conv_idx').on(t.conversationId, t.createdAt)],
);

export const auditLog = pgTable('audit_log', {
  id: bigserial('id', { mode: 'number' }).primaryKey(),
  actor: text('actor').notNull(),
  action: text('action').notNull(),
  entityType: text('entity_type').notNull(),
  entityId: text('entity_id').notNull(),
  entityVersion: integer('entity_version'),
  detail: jsonb('detail'),
  at: timestamp('at', { withTimezone: true }).notNull().defaultNow(),
});
