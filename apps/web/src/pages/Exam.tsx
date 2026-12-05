import { useEffect, useState } from 'react';
import { api, ApiError } from '../api';
import { Link } from '../router';
import { Exercise, RESULT_PT } from '../components/Exercise';
import { Badge, Ja, Loading, useLoad } from '../components/ui';

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export function Exam({ id }: { id: string }) {
  const { data: overview, error } = useLoad(() => api.get(`/v1/exams/${id}`), [id]);
  const [att, setAtt] = useState<any>(null);
  const [err, setErr] = useState<string | null>(null);
  const [left, setLeft] = useState(0);
  const [sec, setSec] = useState(0);
  const [q, setQ] = useState(0);

  useEffect(() => {
    if (!att || att.result) return;
    const end = Date.now() + att.seconds_left * 1000;
    const t = setInterval(() => setLeft(Math.max(0, Math.round((end - Date.now()) / 1000))), 1000);
    setLeft(att.seconds_left);
    return () => clearInterval(t);
  }, [att?.exam_attempt_id, att?.result]);

  if (!overview) return <Loading error={error} />;

  async function start() {
    try {
      setErr(null);
      const a = await api.post(`/v1/exams/${id}/start`);
      setAtt(a);
      // resume at the first unanswered question
      for (let s = 0; s < a.sections.length; s++) {
        const k = a.sections[s].exercises.findIndex((e: any) => !e.answered);
        if (k >= 0) { setSec(s); setQ(k); return; }
      }
      setSec(a.sections.length - 1); setQ(a.sections.at(-1).exercises.length);
    } catch (e) {
      setErr(e instanceof ApiError ? e.message : 'Não foi possível começar.');
    }
  }
  async function submit() {
    setAtt(await api.post(`/v1/exam-attempts/${att.exam_attempt_id}/submit`));
  }

  if (!att) {
    return (
      <>
        <div className="between"><h1>{overview.title}</h1><Badge badge={overview.review_badge} /></div>
        <section className="card stack">
          <p>{overview.total_minutes} minutos no total. Mínimo interno: {Math.round(overview.internal_pass_threshold * 100)}% em cada parte.</p>
          <ul>{overview.sections.map((s: any) => <li key={s.section_id}>{s.title_pt}: {s.questions} questões, {s.time_limit_minutes} min{s.reported_separately ? ' (nota separada)' : ''}</li>)}</ul>
          <p className="small mut">Sem dicas. As respostas ficam salvas e a correção aparece quando você entregar. {overview.official_score_disclaimer_pt}</p>
          {err && <p className="err" role="alert">{err}</p>}
          <div className="wrap"><button type="button" className="btn pri" onClick={start}>Começar a prova</button><Link className="btn" to="/trilha">Voltar</Link></div>
        </section>
      </>
    );
  }

  if (att.result) {
    const r = att.result;
    return (
      <>
        <h1>{overview.title}</h1>
        <section className={`card stack res ${r.passed_internal ? 'good' : 'bad'}`} role="status">
          <h2>{r.passed_internal ? '✓ Aprovada' : '✗ Ainda não'}: {Math.round(r.overall_internal_percent * 100)}%</h2>
          <ul>
            {r.section_results.map((s: any) => {
              const meta = overview.sections.find((x: any) => x.section_id === s.section_id);
              return <li key={s.section_id}>{meta?.title_pt}: {s.raw_score} de {s.max_score} ({Math.round(s.percent * 100)}%) {s.passed_internal ? '✓' : '✗'}</li>;
            })}
          </ul>
          <p className="small">{r.readiness_note_pt}</p>
        </section>
        <section className="card stack">
          <h2>Gabarito comentado</h2>
          <ol className="stack">
            {r.questions.map((x: any) => (
              <li key={x.exercise_id}>
                <p>{x.prompt_pt}</p>
                <p>{x.is_correct ? '✓' : '✗'} Sua resposta: <Ja className="">{x.your_answer ?? '(em branco)'}</Ja> <span className="small mut">{RESULT_PT[x.result_code]}</span></p>
                {!x.is_correct && <p>Resposta: <Ja className="">{x.canonical_answer}</Ja></p>}
                {!x.is_correct && x.hints_pt.length > 0 && <p className="small mut">{x.hints_pt.at(-1)}</p>}
              </li>
            ))}
          </ol>
          <div className="wrap"><Link className="btn pri" to="/trilha">Voltar à trilha</Link><button type="button" className="btn" onClick={() => setAtt(null)}>Fazer de novo</button></div>
        </section>
      </>
    );
  }

  const section = att.sections[sec];
  const ex = section?.exercises[q];
  const lastSection = sec === att.sections.length - 1;
  return (
    <>
      <div className="between">
        <h1>{overview.title}</h1>
        <span className={`timer ${left < 60 ? 'bad-t' : ''}`} role="timer" aria-label={`Tempo restante ${fmt(left)}`}>{fmt(left)}</span>
      </div>
      <p className="mut">{section.title_pt} · questão {Math.min(q + 1, section.exercises.length)} de {section.exercises.length}</p>
      {left === 0 ? (
        <section className="card stack"><p>O tempo acabou. Entregue a prova para ver o resultado.</p><div><button type="button" className="btn pri" onClick={submit}>Entregar prova</button></div></section>
      ) : ex ? (
        <Exercise key={ex.exercise_id} dto={ex} examAttemptId={att.exam_attempt_id} onDone={() => setTimeout(() => setQ(q + 1), 400)} />
      ) : (
        <section className="card stack">
          <p>Fim desta parte.</p>
          <div className="wrap">
            {!lastSection && <button type="button" className="btn pri" onClick={() => { setSec(sec + 1); setQ(0); }}>Próxima parte</button>}
            {lastSection && <button type="button" className="btn pri" onClick={submit}>Entregar prova</button>}
          </div>
        </section>
      )}
      {ex && left > 0 && (
        <div className="wrap">
          <button type="button" className="btn" onClick={() => setQ(q + 1)}>Pular questão</button>
          <button type="button" className="btn" onClick={submit}>Entregar agora</button>
        </div>
      )}
    </>
  );
}
