// Lesson in 9 steps, one at a time, as in the approved design: step buttons, progress bar, Voltar / Próximo passo.
import { useEffect, useState } from 'react';
import { api } from '../api';
import { Link } from '../router';
import { Exercise } from '../components/Exercise';
import { Audio, Badge, Ja, Loading, say, useLoad } from '../components/ui';
import { kanaToRomaji } from '../romaji';
import { LinkRow } from './Module';
import { moduleSlug } from './Trail';

const NAMES = ['Revisão', 'Situação', 'Explicação', 'Exemplos', 'Vocabulário e kanji', 'Guiados', 'Sem apoio', 'Produção', 'Avaliação e resumo'];
const EXERCISE_INTRO: Record<string, { title: string; text: string; start: string }> = {
  guiado: { title: 'Exercícios guiados', text: 'Com o modelo e o vocabulário à vista. Você digita a frase inteira; a dica fica aberta.', start: 'Começar os guiados' },
  livre: { title: 'Exercícios sem apoio', text: 'Agora sem modelo nem dica aberta: traduzir, reescrever, responder e ditado, sempre com a frase inteira digitada. As questões no formato do JLPT ficam no Treino JLPT.', start: 'Começar os exercícios' },
  producao: { title: 'Produção e conversa', text: 'Escreva frases sobre a sua vida com o que aprendeu. Depois de verificar, você pode pedir uma explicação ao tutor.', start: 'Começar a produção' },
  avaliacao: { title: 'Avaliação e resumo', text: 'Mini-teste da lição. Se errar a mesma estrutura de novo, ela volta numa revisão dirigida antes da próxima lição.', start: 'Fazer o mini-teste' },
};

export function Lesson({ id }: { id: string }) {
  const { data, error } = useLoad(() => api.get(`/v1/lessons/${id}`), [id]);
  const [step, setStep] = useState(0);
  const [finished, setFinished] = useState<any>(null);
  const [score, setScore] = useState<boolean[]>([]);

  useEffect(() => {
    if (data) setStep(data.progress.completed_at ? 0 : data.progress.current_step);
  }, [data]);

  if (!data) return <Loading error={error} />;
  const { lesson, place, steps } = data;
  const s = steps[step];
  const last = step === steps.length - 1;
  const moduleLink = place ? `/trilha/${moduleSlug(place.module_code)}` : '/trilha';
  const moduleName = place ? (place.module_number === '＋' ? place.module_title : `Módulo ${place.module_number}`) : 'Trilha';

  async function goTo(n: number, completed = false) {
    const r = await api.put(`/v1/lessons/${id}/progress`, { step: n, completed });
    if (completed) setFinished(r);
    else {
      setStep(n);
      scrollTo(0, 0);
    }
  }

  if (finished) {
    const ok = score.filter(Boolean).length;
    return (
      <section className="card col" role="status">
        <h1 className="jp">おつかれさまでした</h1>
        <h2>{lesson.title}: lição concluída</h2>
        {score.length > 0 && <p>Você acertou {ok} de {score.length} exercícios. O que errou volta na revisão.</p>}
        {finished.cards_created > 0 && <p>{finished.cards_created} itens entraram na sua revisão espaçada.</p>}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link className="btn pri" to={moduleLink}>Voltar ao módulo</Link>
          <Link className="btn" to="/revisao">Revisar agora</Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <Link to={moduleLink} className="volta">{!place ? 'Voltar à trilha' : place.module_number === '＋' ? 'Voltar ao Completar o N5' : `Voltar ao módulo ${place.module_number}`}</Link>
      <div>
        <Badge badge={lesson.review_badge} />{' '}
        {place && (
          <span className="tag" style={{ color: place.color }}>
            {moduleName}{/^\d+$/.test(place.marker) ? ` · ${place.module_code === 'N5_COMPLEMENT' ? 'Lição' : 'Tópico'} ${place.marker}` : ''}
          </span>
        )}
        <h1>{lesson.title}</h1>
      </div>
      <div className="bar" aria-hidden="true"><div style={{ width: `${Math.round(((step + 1) / steps.length) * 100)}%` }} /></div>
      <nav aria-label="Passos da lição" style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
        {steps.map((x: any, i: number) => (
          <button key={x.key} type="button" className={i === step ? 'btn sel' : i < step ? 'btn good' : 'btn'} aria-current={i === step ? 'step' : undefined}
            style={{ whiteSpace: 'nowrap', flex: '0 0 auto' }} onClick={() => goTo(i)}>
            {i + 1}. {NAMES[i]}
          </button>
        ))}
      </nav>

      <StepBody key={s.key} s={s} place={place} objectives={lesson.learning_objectives_pt} onExercise={(c) => setScore((a) => [...a, c])} />

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
        <button type="button" className="btn" disabled={step === 0} onClick={() => goTo(step - 1)}>Voltar</button>
        {last ? (
          <button type="button" className="btn pri" onClick={() => goTo(step, true)}>Concluir lição</button>
        ) : (
          <button type="button" className="btn pri" onClick={() => goTo(step + 1)}>Próximo passo</button>
        )}
      </div>
      <p className="mut small">Conteúdo escrito com IA a partir dos tópicos das suas apostilas, ainda sem revisão do professor. O romaji começa oculto e serve só de apoio de leitura.</p>
    </>
  );
}

const Empty = ({ title }: { title: string }) => (
  <section className="card col"><h2>{title}</h2><p className="mut">Nada neste passo nesta lição. Siga para o próximo.</p></section>
);

function StepBody({ s, place, objectives, onExercise }: { s: any; place: any; objectives: string[]; onExercise: (ok: boolean) => void }) {
  const [romaji, setRomaji] = useState(() => localStorage.getItem('michi-pref-romaji') === '1');
  switch (s.key) {
    case 'revisao':
      return (
        <section className="card col">
          <h2>Revisão do que você já estudou</h2>
          {s.due_count > 0 ? (
            <>
              <p>Antes do conteúdo novo, lembre sem olhar. Você tem <b>{s.due_count}</b> {s.due_count === 1 ? 'cartão' : 'cartões'} para revisar hoje.</p>
              <Link className="btn pri" to="/revisao" style={{ alignSelf: 'flex-start' }}>Fazer as revisões</Link>
            </>
          ) : (
            <p>Nenhuma revisão pendente agora. Pode seguir para o conteúdo novo.</p>
          )}
          <h2 style={{ marginTop: 8 }}>O que você vai conseguir dizer</h2>
          <ul>{objectives.map((o, i) => <li key={i}>{o}</li>)}</ul>
        </section>
      );
    case 'situacao':
      return s.texts.length ? (
        <section className="card col">
          <h2>Situação</h2>
          {s.texts.map((t: any) => (
            <div key={t.id} className="col" style={{ gap: 8 }}>
              <b>{t.title}</b>
              <Ja>{t.text_ja}</Ja>
              <details><summary className="mut" style={{ cursor: 'pointer' }}>Ver a tradução</summary><p>{t.translation_pt}</p></details>
              {t.audio_url && <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}><Audio url={t.audio_url} label="Ouvir" />{t.recording_type === 'TTS' && <span className="small mut">voz sintética</span>}</div>}
            </div>
          ))}
        </section>
      ) : <Empty title="Situação" />;
    case 'explicacao':
      return (
        <>
          {s.grammar.map((g: any) => (
            <section key={g.id} className="card col">
              <h2>Explicação</h2>
              <p className="small mut">O que você vai conseguir dizer</p>
              <p>{g.meaning_pt}</p>
              <p className="jp">{g.formation_rule}</p>
              <p>{g.usage_conditions}</p>
              {g.contrast_points.map((c: string, i: number) => <div key={i} className="card" style={{ background: 'var(--soft)' }}><b>Dica de contraste:</b> {c}</div>)}
              {g.common_errors.length > 0 && (<><b>Cuidado</b><ul>{g.common_errors.map((c: string, i: number) => <li key={i}>{c}</li>)}</ul></>)}
            </section>
          ))}
          {s.kana.length > 0 && (
            <section className="card col">
              <h2>As letras desta lição</h2>
              <div className="kana-grid">
                {s.kana.map((k: any) => (
                  <button key={k.id} type="button" className="kana-cell" title={k.sound_reference_pt} onClick={() => say(k.character)}>
                    <Ja>{k.character}</Ja><small>{k.romaji_reference}</small>
                  </button>
                ))}
              </div>
              <p className="small mut">Toque numa letra para ouvir. Trace cada uma 10 vezes no papel, lendo em voz alta.</p>
              <details><summary style={{ cursor: 'pointer' }}>Como cada som é</summary><ul>{s.kana.map((k: any) => <li key={k.id}><Ja className="">{k.character}</Ja>: {k.sound_reference_pt}</li>)}</ul></details>
            </section>
          )}
          {!s.grammar.length && !s.kana.length && <Empty title="Explicação" />}
          {place && (place.videos.length > 0 || place.channels.length > 0) && (
            <section className="card col">
              {place.videos.length > 0 && <h2>Aula em vídeo (opcional)</h2>}
              {place.videos.map((v: any) => <LinkRow key={v.url} l={v} />)}
              {place.channels.length > 0 && <h2 style={{ marginTop: 10 }}>Para procurar outros temas</h2>}
              {place.channels.map((v: any) => <LinkRow key={v.url} l={v} />)}
              <p className="small mut">Links encontrados por busca. O conteúdo dos vídeos ainda precisa ser conferido.</p>
            </section>
          )}
        </>
      );
    case 'exemplos':
      return s.examples.length ? (
        <section className="card col">
          <h2>Exemplos: ouça e repita</h2>
          {s.examples.map((e: any, i: number) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'center', borderBottom: '1px solid var(--line)', paddingBottom: 10 }}>
              <div><div className="jp">{e.ja}</div><div className="mut">{e.pt}</div></div>
              <button type="button" className="btn" onClick={() => say(e.ja)}>Ouvir</button>
            </div>
          ))}
        </section>
      ) : <Empty title="Exemplos" />;
    case 'vocabulario':
      return (
        <>
          {s.vocabulary.length > 0 && (
            <section className="card col">
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <h2>Vocabulário e kanji</h2>
                <button type="button" className="btn" onClick={() => setRomaji(!romaji)}>{romaji ? 'Esconder romaji' : 'Mostrar romaji'}</button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: 10 }}>
                {s.vocabulary.map((v: any) => (
                  <button key={v.id} type="button" className="btn" onClick={() => say(v.reading_kana)} style={{ flexDirection: 'column', gap: 0, padding: 12 }}>
                    <span className="jp">{v.written_form}</span>
                    {v.written_form !== v.reading_kana && <span className="small mut" lang="ja">{v.reading_kana}</span>}
                    {romaji && <span className="mut small">{kanaToRomaji(v.reading_kana)}</span>}
                    <span style={{ fontWeight: 400 }}>{v.meanings_pt.join('; ')}</span>
                  </button>
                ))}
              </div>
              <p className="mut small">Toque numa palavra para ouvir (voz do navegador). Todas entram na sua revisão espaçada.</p>
            </section>
          )}
          {s.kanji.length > 0 && (
            <section className="card col">
              <h2>Kanji da lição</h2>
              <div className="row">
                {s.kanji.map((k: any) => (
                  <div key={k.id} className="card col" style={{ flex: '1 1 160px', textAlign: 'center' }}>
                    <div lang="ja" style={{ fontSize: 64, fontWeight: 900 }}>{k.character}</div>
                    <div>{k.meanings_pt.join(', ')}</div>
                    <div className="small mut" lang="ja">{k.word_examples.map((w: any) => `${w.written_form}（${w.reading_kana}）`).join('　')}</div>
                  </div>
                ))}
              </div>
              <Link className="btn" to="/kana" style={{ alignSelf: 'flex-start' }}>Treinar o kana</Link>
            </section>
          )}
          {!s.vocabulary.length && !s.kanji.length && <Empty title="Vocabulário e kanji" />}
        </>
      );
    default:
      return <ExerciseStep s={s} objectives={objectives} onExercise={onExercise} />;
  }
}

function ExerciseStep({ s, objectives, onExercise }: { s: any; objectives: string[]; onExercise: (ok: boolean) => void }) {
  const intro = EXERCISE_INTRO[s.key]!;
  const ids: string[] = s.exercise_ids;
  const [i, setI] = useState(-1);
  if (!ids.length) return <Empty title={intro.title} />;
  return (
    <>
      <section className="card col">
        <h2>{intro.title}</h2>
        <p>{intro.text}</p>
        {i < 0 && <button type="button" className="btn pri" style={{ alignSelf: 'flex-start' }} onClick={() => setI(0)}>{intro.start}</button>}
        {i >= 0 && i < ids.length && <span className="small mut" aria-live="polite">Exercício {i + 1} de {ids.length}</span>}
        {i >= ids.length && <p className="ok-t" role="status">Você terminou os {ids.length} exercícios deste passo.</p>}
        {s.key === 'avaliacao' && i >= ids.length && (
          <>
            <h2>Resumo</h2>
            <ul>{objectives.map((o, k) => <li key={k}>{o}</li>)}</ul>
          </>
        )}
      </section>
      {i >= 0 && i < ids.length && (
        <Exercise key={ids[i]} id={ids[i]} nextLabel={i + 1 < ids.length ? 'Próxima' : 'Terminar'} onDone={(r) => { onExercise(r.correct); setI(i + 1); }} />
      )}
    </>
  );
}
