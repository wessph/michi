// Exercícios: a session of typed sentences from finished lessons, as in the approved design.
import { useState } from 'react';
import { api } from '../api';
import { Link } from '../router';
import { Exercise } from '../components/Exercise';
import { Loading, useLoad } from '../components/ui';

const RULES: [string, string][] = [
  ['Certa', 'Igual ao gabarito, ignorando espaços e o 。 final'],
  ['Alternativa válida', 'Outra forma correta, aceita, com a diferença explicada'],
  ['Gramatical, mas fora do contexto', 'A frase existe, mas não responde à situação; não conta como erro de gramática'],
  ['Erro de partícula, conjugação, palavra, grafia ou ordem', 'Mostra o tipo de erro e a correção; se a partícula é o alvo, ela é obrigatória'],
  ['Fora do que você estudou', 'Explica que é conteúdo novo, sem tratar como erro'],
  ['Incompleta', 'Mostra o que falta'],
  ['Precisa de revisão', 'Quando o app não tem certeza, não tira ponto e guarda para o professor conferir'],
];

export function Practice() {
  const { data, error, reload } = useLoad(() => api.get('/v1/practice'));
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  if (!data) return <Loading error={error} />;
  const ids: string[] = data.exercise_ids;
  const total = ids.length;
  const active = i < total;

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, alignItems: 'flex-end' }}>
        <div>
          <h1>Exercícios</h1>
          <p className="mut">
            Escreva a frase inteira com o seu teclado japonês. Use o kanji que souber; o resto pode ir em hiragana. Palavras de katakana podem ir em
            hiragana: a correção mostra o katakana. Romaji não é aceito.
          </p>
        </div>
        {active && total > 0 && <b>{i + 1} de {total}</b>}
      </div>
      <details className="card">
        <summary style={{ cursor: 'pointer', minHeight: 44, display: 'flex', alignItems: 'center' }}><b>Como a correção classifica a sua resposta</b></summary>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ marginTop: 10 }}>
            <thead><tr><th>Resultado</th><th>O que acontece</th></tr></thead>
            <tbody>{RULES.map(([a, b]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="small mut" style={{ marginTop: 8 }}>っ pequeno, vogais longas, ん e dakuten mudam a palavra: きて e きって não são iguais.</p>
      </details>

      {total === 0 ? (
        <section className="card col">
          <h2>Ainda não há exercícios livres</h2>
          <p className="mut">Os exercícios daqui vêm das lições que você já abriu. Comece a primeira lição da trilha.</p>
          <Link className="btn pri" to="/" style={{ alignSelf: 'flex-start' }}>Ir para Hoje</Link>
        </section>
      ) : (
        <>
          <div className="bar" aria-hidden="true"><div style={{ width: `${Math.round((Math.min(i, total) / total) * 100)}%` }} /></div>
          {data.source === 'CURRENT' && active && <p className="small mut">Você ainda não concluiu uma lição; estes exercícios são da lição atual.</p>}
          {active ? (
            <Exercise
              key={ids[i]}
              id={ids[i]}
              nextLabel={i + 1 < total ? 'Próxima' : 'Terminar'}
              actions={<button type="button" className="btn" onClick={() => setI(i + 1)}>Pular</button>}
              onDone={(r) => { if (r.correct) setScore((s) => s + 1); setI(i + 1); }}
            />
          ) : (
            <section className="card col" style={{ alignItems: 'flex-start' }}>
              <div className="jp" style={{ fontSize: 44 }}>おつかれさまでした</div>
              <p>Você acertou {score} de {total}. O que errou volta na revisão espaçada.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button type="button" className="btn" onClick={() => { setI(0); setScore(0); reload(); }}>Refazer</button>
                <Link className="btn pri" to="/trilha">Voltar à trilha</Link>
              </div>
            </section>
          )}
        </>
      )}
    </>
  );
}
