// Every authored exercise case runs through the real corrector (kuromoji), as the API will.
import { randomUUID } from 'node:crypto';
import { beforeAll, describe, expect, it } from 'vitest';
import { correct, createAnalyzer, type Analyzer, type CorrectionRequest } from '@michi/contract';
import { collect } from '../src/all.ts';

const { exercises } = collect();
let analyzer: Analyzer;
beforeAll(async () => {
  analyzer = await createAnalyzer();
});

const withCases = exercises.filter((e) => e.cases.length > 0);

describe('exercise cases (real corrector)', () => {
  it('there are cases to run', () => expect(withCases.length).toBeGreaterThan(0));

  for (const { def, cases } of withCases) {
    for (const c of cases) {
      it(`${def.canonical_key}: 「${c.input}」 → ${c.expect}${c.note ? ` (${c.note})` : ''}`, () => {
        const request: CorrectionRequest = {
          attempt_id: randomUUID(), exercise_session_id: 'test', exercise_id: def.id, content_version: def.content_version,
          input_mode: 'IME_JAPANESE', raw_input: c.input, composition_completed: true, client_submitted_at: new Date().toISOString(),
        };
        const r = correct({ exercise: def, request, learner: { mastered_kanji: [] }, server_hint_count: 0, analyzer });
        expect(r.result_code, JSON.stringify({ errors: r.errors.map((e) => e.explanation_pt), slots: r.slot_results.map((s) => s.status) })).toBe(c.expect);
      });
    }
  }
});
