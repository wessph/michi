// Domínio por habilidade e resultado de prova (seções 3.8 e 3.9 do CONTRATO.md).
import type { ExamDefinition, ExamResult, ExamSectionKind, SkillMastery, SkillType } from './generated/types.ts';
import { randomUUID } from 'node:crypto';

export const MIN_ATTEMPTS_FOR_MASTERY = 10;
const RECENT_WINDOW = 20;

export interface SkillAttempt { skill_type: SkillType; is_correct: boolean; at: string }

/** Índice interno e experimental: 60% acerto recente + 40% retenção estimada. Abaixo de 10 tentativas: dados insuficientes. */
export function computeMastery(learnerId: string, skill: SkillType, attempts: SkillAttempt[], retention: number | null, now: Date): SkillMastery {
  const mine = attempts.filter((a) => a.skill_type === skill).sort((a, b) => a.at.localeCompare(b.at));
  const base = { learner_id: learnerId, skill_type: skill, attempts: mine.length, computed_at: now.toISOString() };
  if (mine.length < MIN_ATTEMPTS_FOR_MASTERY) {
    const recent = mine.length ? mine.filter((a) => a.is_correct).length / mine.length : null;
    return { ...base, recent_accuracy: recent, retention_estimate: retention, mastery_index: null, status: 'INSUFFICIENT_DATA' };
  }
  const recent = mine.slice(-RECENT_WINDOW);
  const acc = recent.filter((a) => a.is_correct).length / recent.length;
  const idx = Math.round((0.6 * acc + 0.4 * (retention ?? acc)) * 1000) / 1000;
  return { ...base, recent_accuracy: acc, retention_estimate: retention, mastery_index: idx, status: idx >= 0.85 ? 'MASTERED' : idx >= 0.6 ? 'CONSOLIDATING' : 'LEARNING' };
}

export interface SectionScore { section_id: string; raw_score: number; max_score: number; time_used_seconds: number }

/**
 * Nota por seção. v1.2: aprovar exige o mínimo interno em CADA seção, como o JLPT exige mínimo por seção.
 * Nunca converte em nota oficial.
 */
export function scoreExam(def: ExamDefinition, scores: SectionScore[], p: { learner_id: string; started_at: Date; finished_at: Date; attempt_ids: string[] }): ExamResult {
  const bySection = new Map(scores.map((s) => [s.section_id, s]));
  const section_results = def.sections.map((sec) => {
    const s = bySection.get(sec.section_id);
    if (!s) throw new Error(`Seção sem nota: ${sec.section_id}`);
    const percent = Math.round((s.raw_score / s.max_score) * 1000) / 1000;
    return { section_id: sec.section_id, section_kind: sec.section_kind as ExamSectionKind, raw_score: s.raw_score, max_score: s.max_score, percent, passed_internal: percent >= def.internal_pass_threshold, time_used_seconds: s.time_used_seconds };
  });
  const raw = section_results.reduce((a, s) => a + s.raw_score, 0);
  const max = section_results.reduce((a, s) => a + s.max_score, 0);
  return {
    id: randomUUID(), exam_id: def.id, content_version: def.content_version, learner_id: p.learner_id,
    started_at: p.started_at.toISOString(), finished_at: p.finished_at.toISOString(), section_results,
    overall_internal_percent: Math.round((raw / max) * 1000) / 1000, passed_internal: section_results.every((s) => s.passed_internal),
    readiness_note_pt: 'Resultado interno do app. Não equivale à nota do JLPT.', attempt_ids: p.attempt_ids,
  };
}
