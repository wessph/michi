// Projeções seguras para o aluno (seção 3.2): nada de gabarito, opção correta, tradução ou transcrição antes da resposta.
import type {
  AudioAsset, ExerciseDefinition, LearnerAudioDTO, LearnerExerciseDTO, LearnerTextDTO, PublicationEnvironment, TextItem,
} from './generated/types.ts';
import { learnerVisibility } from './governance.ts';

export function toLearnerAudioDTO(a: AudioAsset, audioUrl: string, maxReplays?: number): LearnerAudioDTO {
  return {
    audio_id: a.id, content_version: a.content_version, audio_url: audioUrl, duration_ms: a.duration_ms,
    speed_label: a.speed_label, recording_type: a.recording_type, ...(maxReplays ? { max_replays: maxReplays } : {}),
  };
}

export function toLearnerTextDTO(t: TextItem, audioUrl?: string): LearnerTextDTO {
  return {
    text_id: t.id, content_version: t.content_version, text_ja: t.text_ja, character_count: t.character_count,
    difficulty_band: t.difficulty_band, ...(audioUrl ? { audio_url: audioUrl } : {}),
    questions: t.questions.map((q) => ({ id: q.id, question_pt: q.question_pt, options: q.options.map((o) => ({ id: o.id, text: o.text })) })),
  };
}

/** Embaralha de forma determinística por id, para o mesmo exercício sempre mostrar a mesma ordem. */
function shuffle<T>(xs: T[], seed: string): T[] {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.codePointAt(0)!, 16777619);
  const out = [...xs];
  for (let i = out.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 13), 0x5bd1e995);
    const j = Math.abs(h) % (i + 1);
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  if (out.join('\u0000') === xs.join('\u0000') && out.length > 1) out.push(out.shift()!);
  return out;
}

export interface ExerciseProjectionDeps {
  env: PublicationEnvironment;
  audio?: { asset: AudioAsset; url: string };
  text?: { item: TextItem; audioUrl?: string };
}

export function toLearnerExerciseDTO(ex: ExerciseDefinition, deps: ExerciseProjectionDeps): LearnerExerciseDTO {
  const vis = learnerVisibility(ex, deps.env);
  if (!vis.visible) throw new Error(`Exercício ${ex.id} não pode ser mostrado: ${vis.reason_pt}`);
  return {
    exercise_id: ex.id,
    content_version: ex.content_version,
    lesson_id: ex.lesson_id,
    exercise_type: ex.exercise_type,
    prompt_direction: ex.prompt_direction,
    ...(ex.prompt_pt ? { prompt_pt: ex.prompt_pt } : {}),
    ...(ex.prompt_ja ? { prompt_ja: ex.prompt_ja } : {}),
    ...(ex.context_pt ? { context_pt: ex.context_pt } : {}),
    target_skill: ex.target_skill,
    allowed_input_modes: [...ex.input_modes],
    allow_romaji_hint: false,
    ...(ex.options ? { options: shuffle(ex.options.map((o) => ({ id: o.id, text: o.text })), ex.id) } : {}),
    ...(ex.order_tokens ? { shuffled_tokens: shuffle(ex.order_tokens, ex.id) } : {}),
    ...(deps.audio ? { audio: toLearnerAudioDTO(deps.audio.asset, deps.audio.url, ex.max_audio_replays) } : {}),
    ...(deps.text ? { text: toLearnerTextDTO(deps.text.item, deps.text.audioUrl) } : {}),
    total_hints_available: ex.hints_pt.length,
    review_badge: vis.badge,
  };
}
