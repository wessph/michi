// One exercise: prompt, answer (Japanese field, options or token order), server hints and the correction card.
import { useEffect, useMemo, useState } from 'react';
import { api, ApiError, newSessionId } from '../api';
import { CampoJapones } from './CampoJapones';
import { Link } from '../router';
import { Audio, Badge, Ja } from './ui';

export const RESULT_PT: Record<string, string> = {
  EXACT_MATCH: 'Certo!',
  VALID_VARIANT: 'Certo, de outro jeito',
  PARTICLE_ERROR: 'Partícula trocada',
  PARTICLE_OMITTED: 'Faltou a partícula',
  CONJUGATION_ERROR: 'Conjugação errada',
  LEXICAL_ERROR: 'Palavra errada',
  ORTHOGRAPHY_ERROR: 'Quase: confira a escrita',
  READING_ERROR: 'Leitura errada',
  WORD_ORDER_ERROR: 'Ordem errada',
  CONTEXT_MISMATCH: 'Não serve neste contexto',
  OUT_OF_SCOPE_FORM: 'Forma ainda não estudada',
  TYPO_ONLY: 'Erro de digitação',
  INCOMPLETE: 'Incompleto',
  NEEDS_REVIEW: 'Vai para revisão humana',
};

export interface ExerciseDTO {
  exercise_id: string;
  content_version: number;
  exercise_type: string;
  prompt_pt?: string;
  prompt_ja?: string;
  context_pt?: string;
  allowed_input_modes: string[];
  options?: { id: string; text: string }[];
  shuffled_tokens?: string[];
  audio?: { audio_url: string; max_replays?: number; recording_type: string; speed_label: string };
  text?: { text_ja: string; audio_url?: string };
  total_hints_available: number;
  review_badge: string;
  stage?: string | null;
  title?: string;
  exam_only?: boolean;
  answered?: boolean;
}

interface Props {
  id?: string;
  dto?: ExerciseDTO;
  examAttemptId?: string;
  onDone?: (r: { correct: boolean; code: string }) => void;
  nextLabel?: string;
  onResult?: (r: { correct: boolean; code: string }) => void; // fires as soon as the correction arrives
  hero?: boolean; // Today: big prompt, squared writing grid, no card
  actions?: React.ReactNode;
}

export function Exercise({ id, dto: given, examAttemptId, onDone, nextLabel = 'Próximo', hero, actions, onResult }: Props) {
  const [dto, setDto] = useState<ExerciseDTO | null>(given ?? null);
  const [loadErr, setLoadErr] = useState<string | null>(null);
  const session = useMemo(newSessionId, [id, given?.exercise_id]);
  const [value, setValue] = useState('');
  const [tokens, setTokens] = useState<string[]>([]);
  const [hints, setHints] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [out, setOut] = useState<any>(null);
  const [flagged, setFlagged] = useState<string | null>(null);

  useEffect(() => {
    setValue(''); setTokens([]); setHints([]); setOut(null); setErr(null); setFlagged(null);
    if (given) { setDto(given); return; }
    if (!id) return;
    setDto(null);
    api.get<ExerciseDTO>(`/v1/exercises/${id}`).then(setDto).catch((e) => setLoadErr(e.message));
  }, [id, given]);

  if (loadErr) return <p className="err" role="alert">{loadErr}</p>;
  if (!dto) return <p className="mut">Carregando…</p>;

  const mode = ['IME_JAPANESE', 'TEXT_LATIN_ALLOWED', 'MULTIPLE_CHOICE', 'TOKEN_ORDER'].find((m) => dto.allowed_input_modes.includes(m))!;
  const done = !!out;

  async function send(extra: Record<string, unknown>) {
    setBusy(true);
    setErr(null);
    try {
      const r = await api.post('/v1/attempts', {
        exercise_id: dto!.exercise_id, content_version: dto!.content_version, exercise_session_id: session, input_mode: mode,
        ...extra, ...(examAttemptId ? { exam_attempt_id: examAttemptId } : {}),
      });
      setOut(r);
      if (r.result) onResult?.({ correct: !!r.result.is_correct, code: r.result.result_code });
      if (r.saved) onDone?.({ correct: false, code: 'SAVED' });
    } catch (e) {
      setErr(e instanceof ApiError ? e.message : 'Não foi possível enviar.');
    } finally {
      setBusy(false);
    }
  }

  async function hint() {
    try {
      const r = await api.post(`/v1/exercises/${dto!.exercise_id}/hints`, { exercise_session_id: session, hint_index: hints.length });
      setHints((h) => [...h, r.hint_pt]);
    } catch (e) {
      setErr(e instanceof ApiError ? e.message : 'Não foi possível abrir a dica.');
    }
  }

  async function flag(kind: 'MY_ANSWER_IS_RIGHT' | 'TYPO') {
    await api.post(`/v1/attempts/${out.result.attempt_id}/flags`, { kind });
    setFlagged(kind === 'TYPO' ? 'Anotado como erro de digitação.' : 'Enviado para o professor conferir.');
  }

  const res = out?.result;
  const good = res?.is_correct;
  const cls = !res ? '' : good ? 'good' : res.result_code === 'NEEDS_REVIEW' ? 'rev' : 'bad';

  return (
    <section className={hero ? 'col' : 'card stack'} style={hero ? { gap: 18 } : undefined} aria-label="Exercício">
      {!hero && (
        <div className="between">
          <span className="small mut">{dto.title !== dto.prompt_pt ? dto.title : ''}</span>
          <Badge badge={dto.review_badge} />
        </div>
      )}
      {dto.context_pt && <p className="mut">{dto.context_pt}</p>}
      {dto.prompt_pt && (hero ? <h1>{dto.prompt_pt}</h1> : <h2>{dto.prompt_pt}</h2>)}
      {dto.prompt_ja && <Ja>{dto.prompt_ja}</Ja>}
      {hero && (mode === 'IME_JAPANESE') && (
        <div className="genko" aria-hidden="true">
          {[...value].concat(Array(Math.max(0, 12 - [...value].length)).fill('')).map((c, i) => <span key={i}>{c}</span>)}
        </div>
      )}
      {dto.text && (
        <div className="stack">
          <Ja>{dto.text.text_ja}</Ja>
          {dto.text.audio_url && <Audio url={dto.text.audio_url} label="Ouvir o texto" />}
        </div>
      )}
      {dto.audio && <Audio url={dto.audio.audio_url} maxReplays={dto.audio.max_replays} label={dto.audio.speed_label === 'SLOW' ? 'Ouvir devagar' : 'Ouvir'} />}

      {dto.exam_only ? (
        <p className="mut">Esta questão é da prova e só pode ser respondida durante a prova.</p>
      ) : out?.saved ? (
        <p className="ok-t" role="status">✓ Resposta salva. A correção aparece quando você entregar a prova.</p>
      ) : (
        <>
          {(mode === 'IME_JAPANESE' || mode === 'TEXT_LATIN_ALLOWED') && (
            <CampoJapones
              label="Sua resposta"
              latin={mode === 'TEXT_LATIN_ALLOWED'}
              value={value}
              onChange={setValue}
              disabled={busy || done}
              onSubmit={(v, ok) => send(mode === 'IME_JAPANESE' ? { raw_input: v, composition_completed: ok } : { raw_input: v })}
              actions={actions}
            />
          )}
          {mode === 'MULTIPLE_CHOICE' && (
            <div className="wrap" role="group" aria-label="Opções">
              {dto.options!.map((o) => {
                const picked = res && res.raw_input === o.text;
                return (
                  <button key={o.id} type="button" lang="ja" className={`btn ${picked ? (good ? 'good' : 'wrong') : ''}`} disabled={busy || done} onClick={() => send({ selected_option_id: o.id })}>
                    <span className="jp" style={{ fontSize: 22 }}>{o.text}</span>
                  </button>
                );
              })}
            </div>
          )}
          {mode === 'TOKEN_ORDER' && (
            <div className="stack">
              <div className="inp" lang="ja" aria-live="polite" aria-label="Frase montada">{tokens.join('') || <span className="mut small">Toque nos blocos na ordem certa</span>}</div>
              <div className="tokens">
                {dto.shuffled_tokens!.map((t, i) => {
                  const used = tokens.filter((x) => x === t).length >= dto.shuffled_tokens!.slice(0, i + 1).filter((x) => x === t).length;
                  return <button key={i} type="button" className="btn" lang="ja" disabled={used || done} onClick={() => setTokens((a) => [...a, t])}>{t}</button>;
                })}
              </div>
              <div className="wrap">
                <button type="button" className="btn" disabled={!tokens.length || done} onClick={() => setTokens((a) => a.slice(0, -1))}>Desfazer</button>
                <button type="button" className="btn pri" disabled={tokens.length !== dto.shuffled_tokens!.length || busy || done} onClick={() => send({ ordered_tokens: tokens })}>Verificar</button>
              </div>
            </div>
          )}
        </>
      )}

      {!done && !examAttemptId && !dto.exam_only && dto.total_hints_available > 0 && (
        <div className="stack">
          {hints.map((h, i) => <p key={i} className="small"><strong>Dica {i + 1}:</strong> {h}</p>)}
          {hints.length < dto.total_hints_available && (
            <div><button type="button" className="btn" onClick={hint}>Ver dica ({hints.length + 1} de {dto.total_hints_available})</button></div>
          )}
        </div>
      )}
      {err && <p className="err" role="alert">{err}</p>}

      {res && (
        <div className={`card res ${cls}`} role="status" aria-live="polite">
          <h2>{good ? '✓ ' : res.result_code === 'NEEDS_REVIEW' ? '? ' : '✗ '}{RESULT_PT[res.result_code] ?? res.result_code}</h2>
          {res.feedback_pt && <p>{res.feedback_pt}</p>}
          {res.errors?.map((e: any, i: number) => <p key={i}>{e.explanation_pt}</p>)}
          {res.result_code === 'NEEDS_REVIEW' && <p className="small">O corretor não teve certeza. Sua resposta não conta como erro e fica na fila para o professor conferir.</p>}
          {!good && <p>Resposta de referência: <Ja className="jp">{res.canonical_answer}</Ja></p>}
          {good && res.result_code === 'VALID_VARIANT' && <p className="small">Forma de referência: <Ja className="jp">{res.canonical_answer}</Ja></p>}
          {out.hints_pt?.length > 0 && (
            <details>
              <summary>Por quê?</summary>
              <ul>{out.hints_pt.map((h: string, i: number) => <li key={i}>{h}</li>)}</ul>
            </details>
          )}
          {!good && res.result_code !== 'NEEDS_REVIEW' && !flagged && (
            <div className="wrap">
              <button type="button" className="btn" onClick={() => flag('MY_ANSWER_IS_RIGHT')}>Minha resposta também está certa</button>
              <button type="button" className="btn" onClick={() => flag('TYPO')}>Foi erro de digitação</button>
            </div>
          )}
          {flagged && <p className="small">{flagged}</p>}
          {!examAttemptId && <div><Link className="btn" to={`/tutor?tentativa=${res.attempt_id}`}>Perguntar ao tutor</Link></div>}
          {onDone && (
            <div><button type="button" className="btn pri" autoFocus onClick={() => onDone({ correct: !!good, code: res.result_code })}>{nextLabel}</button></div>
          )}
        </div>
      )}
    </section>
  );
}
