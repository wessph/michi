import { useEffect, useState } from 'react';
import { api } from '../api';
import { Link, useRouter } from '../router';
import { Exercise } from '../components/Exercise';
import { Audio, Badge, Ja, Loading, useLoad } from '../components/ui';

const EXERCISE_STEPS = ['guiado', 'livre', 'producao', 'avaliacao'];

export function Lesson({ id }: { id: string }) {
  const { data, error } = useLoad(() => api.get(`/v1/lessons/${id}`), [id]);
  const { go } = useRouter();
  const [step, setStep] = useState(0);
  const [exIndex, setExIndex] = useState(0);
  const [score, setScore] = useState<boolean[]>([]);
  const [finished, setFinished] = useState<any>(null);

  useEffect(() => {
    if (data) setStep(data.progress.completed_at ? 0 : data.progress.current_step);
  }, [data]);
  useEffect(() => setExIndex(0), [step]);

  if (!data) return <Loading error={error} />;
  const steps = data.steps;
  const s = steps[step];
  const last = step === steps.length - 1;

  async function goTo(n: number, completed = false) {
    const r = await api.put(`/v1/lessons/${id}/progress`, { step: n, completed });
    if (completed) setFinished(r);
    else setStep(n);
  }

  if (finished) {
    const ok = score.filter(Boolean).length;
    return (
      <>
        <h1>Lição concluída</h1>
        <section className="card stack res good" role="status">
          <h2>✓ {data.lesson.title}</h2>
          {score.length > 0 && <p>Você acertou {ok} de {score.length} exercícios.</p>}
          {finished.cards_created > 0 && <p>{finished.cards_created} itens entraram na sua revisão espaçada.</p>}
          <div className="wrap">
            <Link className="btn pri" to="/trilha">Voltar à trilha</Link>
            <Link className="btn" to="/revisao">Revisar agora</Link>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <div className="stack">
        <div className="between">
          <span className="small mut">Lição {data.lesson.sequence}</span>
          <Badge badge={data.lesson.review_badge} />
        </div>
        <h1>{data.lesson.title}</h1>
      </div>
      <nav aria-label="Passos da lição">
        <ol className="steps">
          {steps.map((x: any, i: number) => (
            <li key={x.key}>
              <button type="button" className={i === step ? 'on' : i < step ? 'done' : ''} aria-current={i === step ? 'step' : undefined} title={x.title} aria-label={`Passo ${i + 1}: ${x.title}`} onClick={() => goTo(i)}>
                {i + 1}
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <h2>{step + 1}. {s.title}</h2>

      <StepBody s={s} lessonObjectives={data.lesson.learning_objectives_pt} exIndex={exIndex}
        onExercise={(correct) => { setScore((a) => [...a, correct]); setExIndex((i) => i + 1); }} />

      {(!EXERCISE_STEPS.includes(s.key) || exIndex >= s.exercise_ids.length) && (
        <div className="wrap">
          {step > 0 && <button type="button" className="btn" onClick={() => goTo(step - 1)}>Voltar</button>}
          {last ? (
            <button type="button" className="btn pri" onClick={() => goTo(step, true)}>Concluir lição</button>
          ) : (
            <button type="button" className="btn pri" onClick={() => goTo(step + 1)}>Próximo passo</button>
          )}
          <button type="button" className="btn" onClick={() => go('/trilha')}>Sair</button>
        </div>
      )}
    </>
  );
}

function StepBody({ s, exIndex, onExercise, lessonObjectives }: { s: any; exIndex: number; onExercise: (ok: boolean) => void; lessonObjectives: string[] }) {
  switch (s.key) {
    case 'revisao':
      return (
        <section className="card stack">
          {s.due_count > 0 ? (
            <>
              <p>Você tem <strong>{s.due_count}</strong> revisões para hoje. Revisar antes ajuda a fixar o que vem a seguir.</p>
              <div><Link className="btn" to="/revisao">Fazer as revisões</Link></div>
            </>
          ) : (
            <p>Nenhuma revisão pendente. Vamos em frente!</p>
          )}
          <h2>O que você vai aprender</h2>
          <ul>{lessonObjectives.map((o, i) => <li key={i}>{o}</li>)}</ul>
        </section>
      );
    case 'situacao':
      return s.texts.length ? (
        <div className="stack">
          {s.texts.map((t: any) => (
            <section key={t.id} className="card stack">
              <h2>{t.title}</h2>
              <Ja>{t.text_ja}</Ja>
              {t.audio_url && <div><Audio url={t.audio_url} label="Ouvir" /> {t.recording_type === 'TTS' && <span className="small mut">voz sintética</span>}</div>}
              <details><summary>Tradução</summary><p>{t.translation_pt}</p></details>
            </section>
          ))}
        </div>
      ) : <Empty />;
    case 'explicacao':
      return s.grammar.length || s.kana.length ? (
        <div className="stack">
          {s.grammar.map((g: any) => (
            <section key={g.id} className="card stack">
              <h2>{g.title}</h2>
              <p><Ja className="jp">{g.formation_rule}</Ja></p>
              <p>{g.meaning_pt}</p>
              <p className="mut">{g.usage_conditions}</p>
              {g.contrast_points.length > 0 && <ul>{g.contrast_points.map((c: string, i: number) => <li key={i}>{c}</li>)}</ul>}
              {g.common_errors.length > 0 && (<><h3 style={{ margin: 0 }}>Cuidado</h3><ul>{g.common_errors.map((c: string, i: number) => <li key={i}>{c}</li>)}</ul></>)}
            </section>
          ))}
          {s.kana.length > 0 && (
            <section className="card stack">
              <div className="kana-grid">
                {s.kana.map((k: any) => (
                  <div key={k.id} className="kana-cell" title={k.sound_reference_pt}>
                    <Ja>{k.character}</Ja>
                    <small>{k.romaji_reference}</small>
                  </div>
                ))}
              </div>
              <details><summary>Como cada som é</summary><ul>{s.kana.map((k: any) => <li key={k.id}><Ja className="">{k.character}</Ja>: {k.sound_reference_pt}</li>)}</ul></details>
            </section>
          )}
        </div>
      ) : <Empty />;
    case 'exemplos':
      return s.examples.length ? (
        <section className="card stack">
          {s.examples.map((e: any, i: number) => (
            <p key={i}><Ja className="jp">{e.ja}</Ja><br /><span className="mut">{e.pt}</span></p>
          ))}
        </section>
      ) : <Empty />;
    case 'vocabulario':
      return s.vocabulary.length || s.kanji.length ? (
        <div className="stack">
          {s.vocabulary.length > 0 && (
            <section className="card" style={{ overflowX: 'auto' }}>
              <table>
                <thead><tr><th>Palavra</th><th>Leitura</th><th>Significado</th></tr></thead>
                <tbody>
                  {s.vocabulary.map((v: any) => (
                    <tr key={v.id}><td><Ja className="jp">{v.written_form}</Ja></td><td lang="ja">{v.reading_kana}</td><td>{v.meanings_pt.join('; ')}{v.usage_notes && <div className="small mut">{v.usage_notes}</div>}</td></tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
          {s.kanji.map((k: any) => (
            <section key={k.id} className="card wrap">
              <Ja className="kj">{k.character}</Ja>
              <div className="stack" style={{ gap: 4 }}>
                <strong>{k.meanings_pt.join(', ')}</strong>
                <span className="small">on: <span lang="ja">{k.on_readings.join('、')}</span> · kun: <span lang="ja">{k.kun_readings.join('、')}</span></span>
                <span className="small mut" lang="ja">{k.word_examples.map((w: any) => `${w.written_form}（${w.reading_kana}）`).join('　')}</span>
              </div>
            </section>
          ))}
        </div>
      ) : <Empty />;
    default: {
      const ids: string[] = s.exercise_ids;
      if (!ids.length) return <Empty />;
      if (exIndex >= ids.length) {
        return (
          <section className="card stack">
            <p>✓ Você terminou os {ids.length} exercícios deste passo.</p>
            {s.key === 'avaliacao' && (<><h2>Resumo</h2><ul>{s.summary_pt.map((o: string, i: number) => <li key={i}>{o}</li>)}</ul></>)}
          </section>
        );
      }
      return (
        <div className="stack">
          <p className="small mut" aria-live="polite">Exercício {exIndex + 1} de {ids.length}</p>
          <Exercise key={ids[exIndex]} id={ids[exIndex]} onDone={(r) => onExercise(r.correct)} />
        </div>
      );
    }
  }
}

const Empty = () => <p className="mut">Nada neste passo nesta lição. Siga para o próximo.</p>;
