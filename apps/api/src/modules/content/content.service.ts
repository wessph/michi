// In-memory view of the imported content: latest version of each item, plus every version (attempts point to exact versions).
// Content changes only through `pnpm content:import`; call reload() afterwards (the API also reloads on start).
import { Inject, Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import {
  learnerVisibility,
  toLearnerExerciseDTO,
  type AudioAsset,
  type BaseContentProperties,
  type ExamDefinition,
  type ExerciseDefinition,
  type LearnerExerciseDTO,
  type LessonItem,
  type TextItem,
} from '@michi/contract';
import { DB, type Db } from '../../db/db.module';
import { contentItems } from '../../db/schema';
import { loadConfig } from '../../config/env';

export type Item = BaseContentProperties & Record<string, any>;
export const MODULE_ORDER = ['M0', 'M1', 'M2', 'M3', 'M4', 'N5_COMPLEMENT', 'M5', 'M6', 'M7', 'KANJI'];
const STAGES = ['guiado', 'livre', 'producao', 'avaliacao', 'prova'] as const;
export type Stage = (typeof STAGES)[number];
export const stageOf = (key: string): Stage | null => (key.match(/-(guiado|livre|producao|avaliacao|prova)-\d+$/)?.[1] as Stage) ?? null;

@Injectable()
export class ContentService implements OnModuleInit {
  private latest = new Map<string, Item>();
  private versions = new Map<string, Item>();
  private byKey = new Map<string, Item>();
  readonly env = loadConfig().appEnv;

  constructor(@Inject(DB) private readonly db: Db) {}

  async onModuleInit() {
    await this.reload();
  }

  async reload() {
    const rows = await this.db.select({ id: contentItems.id, v: contentItems.contentVersion, payload: contentItems.payload }).from(contentItems);
    const latest = new Map<string, Item>();
    const versions = new Map<string, Item>();
    for (const r of rows) {
      const p = r.payload as Item;
      versions.set(`${r.id}@${r.v}`, p);
      const cur = latest.get(r.id);
      if (!cur || cur.content_version < r.v) latest.set(r.id, p);
    }
    this.latest = latest;
    this.versions = versions;
    this.byKey = new Map([...latest.values()].map((i) => [i.canonical_key, i]));
    return { items: latest.size, versions: versions.size };
  }

  visible(i: Item) {
    return learnerVisibility(i, this.env);
  }

  /** Latest visible version, or 404. */
  get<T = Item>(id: string, type?: string): T {
    const i = this.latest.get(id);
    if (!i || (type && i.content_type !== type) || !this.visible(i).visible) throw new NotFoundException({ code: 'NOT_FOUND', message: 'Conteúdo não encontrado.' });
    return i as unknown as T;
  }

  find(id: string): Item | undefined {
    const i = this.latest.get(id);
    return i && this.visible(i).visible ? i : undefined;
  }

  version<T = Item>(id: string, v: number): T | undefined {
    return this.versions.get(`${id}@${v}`) as T | undefined;
  }

  byCanonicalKey(key: string): Item | undefined {
    const i = this.byKey.get(key);
    return i && this.visible(i).visible ? i : undefined;
  }

  all(type: string): Item[] {
    return [...this.latest.values()].filter((i) => i.content_type === type && this.visible(i).visible);
  }

  lessons(): LessonItem[] {
    return (this.all('LESSON') as unknown as LessonItem[]).sort(
      (a, b) => MODULE_ORDER.indexOf(a.module_code) - MODULE_ORDER.indexOf(b.module_code) || a.sequence - b.sequence,
    );
  }

  exams(): ExamDefinition[] {
    return this.all('EXAM') as unknown as ExamDefinition[];
  }

  exercisesOf(lesson: LessonItem): ExerciseDefinition[] {
    return lesson.exercise_ids.map((id) => this.find(id)).filter((x): x is Item => !!x) as unknown as ExerciseDefinition[];
  }

  audioUrl(a: AudioAsset) {
    return `/v1/media/${a.storage_uri}`;
  }

  exerciseDTO(ex: ExerciseDefinition): LearnerExerciseDTO & { stage: Stage | null; title: string } {
    const audio = ex.audio_asset_id ? (this.find(ex.audio_asset_id) as unknown as AudioAsset | undefined) : undefined;
    const text = ex.text_id ? (this.find(ex.text_id) as unknown as TextItem | undefined) : undefined;
    const dto = toLearnerExerciseDTO(ex, {
      env: this.env,
      ...(audio ? { audio: { asset: audio, url: this.audioUrl(audio) } } : {}),
      ...(text ? { text: { item: text, ...(text.audio_asset_id && this.find(text.audio_asset_id) ? { audioUrl: this.audioUrl(this.find(text.audio_asset_id) as unknown as AudioAsset) } : {}) } } : {}),
    });
    return { ...dto, stage: stageOf(ex.canonical_key), title: ex.title };
  }

  /** Exercises that train (item × skill), outside exams: used to present a review card. */
  exercisesFor(itemId: string, skill: string): ExerciseDefinition[] {
    return (this.all('EXERCISE') as unknown as ExerciseDefinition[]).filter(
      (e) => e.target_skill === skill && stageOf(e.canonical_key) !== 'prova' && (e.id === itemId || e.target_content_ids.includes(itemId)),
    );
  }
}
