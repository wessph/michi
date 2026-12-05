import { useState } from 'react';
import { api } from '../api';
import { Link } from '../router';
import { Exercise } from '../components/Exercise';
import { Ja, Loading, useLoad } from '../components/ui';

const SKILL: Record<string, string> = { KANA: 'Kana', KANJI_RECOGNITION: 'Kanji', READING: 'Leitura', MEANING: 'Significado', GRAMMAR: 'Gramática', PRODUCTION: 'Produção', LISTENING: 'Escuta' };

export function Review() {
  const { data, error, reload } = useLoad(() => api.get('/v1/reviews'));
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);
  const [done, setDone] = useState(0);
  if (!data) return <Loading error={error} />;
  const item = data.items[i];
  const next = () => {
    setShown(false);
    setDone((d) => d + 1);
    if (i + 1 >= data.items.length) { setI(0); reload(); } else setI(i + 1);
  };

  if (!item) {
    return (
      <>
        <h1>Revisão</h1>
        <section className="card stack">
          <p>{done ? `✓ Pronto! Você revisou ${done} ${done === 1 ? 'item' : 'itens'}.` : 'Nada para revisar agora.'}</p>
          <p className="mut">Os itens voltam no dia certo para você não esquecer. Conclua lições para ganhar novos itens.</p>
          <div><Link className="btn pri" to="/trilha">Ir para a trilha</Link></div>
        </section>
      </>
    );
  }

  const rate = async (rating: string) => {
    await api.post('/v1/reviews/self', { card_id: item.card_id, rating, was_answer_revealed: false });
    next();
  };

  return (
    <>
      <div className="between">
        <h1>Revisão</h1>
        <span className="mut" aria-live="polite">{data.total_due - done} restantes</span>
      </div>
      <p className="small mut">Habilidade: {SKILL[item.skill_type]} · {item.item_title}</p>
      {item.mode === 'EXERCISE' ? (
        <Exercise key={item.card_id} id={item.exercise_id} onDone={next} />
      ) : (
        <section className="card flash">
          <Ja className={item.front.lang === 'ja' ? 'kj' : ''}>{item.front.text}</Ja>
          {shown ? (
            <>
              {item.back.lines.map((l: string, k: number) => <p key={k} lang={k === 0 ? 'ja' : undefined}>{l}</p>)}
              <p className="small mut">Como foi lembrar?</p>
              <div className="wrap" role="group" aria-label="Como foi">
                <button type="button" className="btn wrong" onClick={() => rate('AGAIN')}>Errei</button>
                <button type="button" className="btn" onClick={() => rate('HARD')}>Difícil</button>
                <button type="button" className="btn good" onClick={() => rate('GOOD')}>Bom</button>
                <button type="button" className="btn" onClick={() => rate('EASY')}>Fácil</button>
              </div>
            </>
          ) : (
            <button type="button" className="btn pri" autoFocus onClick={() => setShown(true)}>Mostrar resposta</button>
          )}
        </section>
      )}
    </>
  );
}
