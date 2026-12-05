// Revisão (approved design): due cards one at a time. Exercise cards are corrected by the app; recall cards are
// written from memory, then the answer is shown and the learner rates how it went.
import { useState } from 'react';
import { api } from '../api';
import { Link } from '../router';
import { Exercise } from '../components/Exercise';
import { CampoJapones } from '../components/CampoJapones';
import { Loading, say, useLoad } from '../components/ui';

const SKILL: Record<string, string> = { KANA: 'Kana', KANJI_RECOGNITION: 'Kanji', READING: 'Leitura', MEANING: 'Vocabulário', GRAMMAR: 'Gramática', PRODUCTION: 'Produção', LISTENING: 'Escuta' };

export function Review() {
  const { data, error, reload } = useLoad(() => api.get('/v1/reviews'));
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(0);
  if (!data) return <Loading error={error} />;
  const item = data.items[i];
  const total = data.total_due + done;
  const next = () => {
    setShown(false);
    setTyped('');
    setDone((d) => d + 1);
    if (i + 1 >= data.items.length) { setI(0); reload(); } else setI(i + 1);
  };

  if (!item) {
    return (
      <>
        <div><h1>Revisão</h1><p className="mut">Nenhum cartão vence agora.</p></div>
        <section className="card col">
          {done > 0 && <div className="jp" style={{ fontSize: 44 }}>おつかれさまでした</div>}
          <p>{done ? `Você revisou ${done} ${done === 1 ? 'cartão' : 'cartões'}.` : 'Nada para revisar agora.'}</p>
          <p className="mut">Os cartões voltam no dia certo para você não esquecer. Conclua lições para ganhar novos cartões.</p>
          <Link className="btn pri" to="/trilha" style={{ alignSelf: 'flex-start' }}>Ir para a trilha</Link>
        </section>
      </>
    );
  }

  const rate = async (rating: string) => {
    await api.post('/v1/reviews/self', { card_id: item.card_id, rating, was_answer_revealed: false });
    next();
  };
  const left = data.total_due - done;

  return (
    <>
      <div><h1>Revisão</h1><p className="mut" aria-live="polite">{left} {left === 1 ? 'cartão vence' : 'cartões vencem'} hoje. Escreva de memória antes de ver a resposta.</p></div>
      <div className="bar"><div style={{ width: `${total ? Math.round((done / total) * 100) : 0}%` }} /></div>
      {item.mode === 'EXERCISE' ? (
        <Exercise key={item.card_id} id={item.exercise_id} onDone={next} />
      ) : (
        <section className="col" style={{ gap: 20 }}>
          <div>
            <span className="mut">{SKILL[item.skill_type]}: {item.item_title}</span>
            <div className={item.front.lang === 'ja' ? 'kj' : ''} lang={item.front.lang === 'ja' ? 'ja' : undefined} style={{ fontSize: 40, fontWeight: 600 }}>{item.front.text}</div>
          </div>
          {!shown && (
            <>
              <div className="genko" aria-hidden="true">
                {[...typed].concat(Array(Math.max(0, 12 - [...typed].length)).fill('')).map((c, k) => <span key={k}>{c}</span>)}
              </div>
              <CampoJapones label="Sua resposta (opcional)" value={typed} onChange={setTyped} onSubmit={() => setShown(true)} submitLabel="Comparar com a resposta"
                actions={<button type="button" className="btn" onClick={() => setShown(true)}>Ver resposta</button>} />
            </>
          )}
          {shown && (
            <div className="col" aria-live="polite">
              <div className="card col" style={{ gap: 4 }}>
                {item.back.lines.map((l: string, k: number) => <div key={k} className={k === 0 ? 'jp' : 'mut'} lang={k === 0 ? 'ja' : undefined}>{l}</div>)}
                {typed && <div className="small">Você escreveu: <span lang="ja">{typed}</span></div>}
                <button type="button" className="btn" onClick={() => say(item.back.lines[0] ?? item.front.text)} style={{ alignSelf: 'flex-start' }}>Ouvir</button>
              </div>
              <span>Como foi lembrar?</span>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }} role="group" aria-label="Como foi">
                <button type="button" className="btn wrong" onClick={() => rate('AGAIN')}>Errei</button>
                <button type="button" className="btn" onClick={() => rate('HARD')}>Difícil</button>
                <button type="button" className="btn sel" onClick={() => rate('GOOD')}>Bom</button>
                <button type="button" className="btn good" onClick={() => rate('EASY')}>Fácil</button>
              </div>
              <p className="small mut">O app calcula a próxima data. Se você não lembrou o que o cartão treina, a nota é Errei.</p>
            </div>
          )}
        </section>
      )}
    </>
  );
}
