import { api } from '../api';
import { Ja, Loading, useLoad } from '../components/ui';
import { RESULT_PT } from '../components/Exercise';

const SKILL: Record<string, string> = { KANA: 'Kana', KANJI_RECOGNITION: 'Kanji', READING: 'Leitura', MEANING: 'Significado', GRAMMAR: 'Gramática', PRODUCTION: 'Produção', LISTENING: 'Escuta' };
const ST: Record<string, string> = { INSUFFICIENT_DATA: 'poucos dados', LEARNING: 'aprendendo', CONSOLIDATING: 'consolidando', MASTERED: 'dominado' };

export function Progress() {
  const p = useLoad(() => api.get('/v1/progress'));
  const q = useLoad(() => api.get('/v1/review-queue'));
  if (!p.data) return <Loading error={p.error} />;
  return (
    <>
      <h1>Progresso</h1>
      <section className="card stack">
        <h2>Por habilidade</h2>
        <p className="small mut">Índice interno do app (acerto recente e retenção estimada). Não é nota do JLPT. Com menos de 10 tentativas aparece “poucos dados”.</p>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead><tr><th>Habilidade</th><th>Tentativas</th><th>Acerto recente</th><th>Situação</th></tr></thead>
            <tbody>
              {p.data.skills.map((s: any) => (
                <tr key={s.skill_type}>
                  <td>{SKILL[s.skill_type]}</td>
                  <td>{s.attempts}</td>
                  <td>
                    {s.recent_accuracy === null ? '—' : `${Math.round(s.recent_accuracy * 100)}%`}
                    {s.recent_accuracy !== null && <div className="bar" aria-hidden="true"><div style={{ width: `${s.recent_accuracy * 100}%` }} /></div>}
                  </td>
                  <td>{ST[s.status]}{s.mastery_index !== null && <span className="small mut"> ({Math.round(s.mastery_index * 100)})</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="card stack">
        <h2>Para o professor conferir</h2>
        {!q.data ? <Loading error={q.error} /> : q.data.needs_review.length + q.data.flags.length === 0 ? (
          <p className="mut">Nada pendente.</p>
        ) : (
          <ul className="stack" style={{ paddingLeft: 18 }}>
            {q.data.flags.map((f: any) => (
              <li key={f.flag_id}>
                {f.kind === 'TYPO' ? 'Erro de digitação' : 'Minha resposta também está certa'}: <Ja className="">{f.raw_input}</Ja>
                <span className="small mut"> (referência: <span lang="ja">{f.canonical_answer}</span>; {f.prompt_pt})</span>
              </li>
            ))}
            {q.data.needs_review.map((a: any) => (
              <li key={a.attempt_id}>
                {RESULT_PT[a.result_code]}: <Ja className="">{a.raw_input}</Ja>
                <span className="small mut"> (referência: <span lang="ja">{a.canonical_answer}</span>; {a.prompt_pt})</span>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="card stack">
        <h2>Seus dados</h2>
        <p className="mut">Baixe tudo o que você fez no app (tentativas, revisões, provas) em um arquivo JSON.</p>
        <div><a className="btn" href="/v1/export" download="michi-export.json">Exportar meus dados</a></div>
      </section>
    </>
  );
}
