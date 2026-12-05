import { api } from '../api';
import { Link } from '../router';
import { Badge, Ja, Loading, useLoad } from '../components/ui';

const unitLink = (u: any) => (u.kind === 'EXAM' ? `/prova/${u.id}` : `/licao/${u.id}`);

export function Today() {
  const { data, error } = useLoad(() => api.get('/v1/today'));
  if (!data) return <Loading error={error} />;
  const w = data.daily_word;
  return (
    <>
      <h1>Hoje</h1>
      <div className="grid2">
        <section className="card stack">
          <h2>Continuar</h2>
          {data.continue ? (
            <>
              <p>{data.continue.title}</p>
              <div><Link className="btn pri" to={unitLink(data.continue)}>{data.continue.status === 'IN_PROGRESS' ? 'Continuar' : 'Começar'}</Link></div>
            </>
          ) : (
            <p className="mut">Você concluiu tudo o que está disponível. Que tal revisar?</p>
          )}
        </section>
        <section className="card stack">
          <h2>Revisões</h2>
          <p><span className="big">{data.reviews.total_due}</span> <span className="mut">para hoje</span></p>
          <div><Link className={`btn ${data.reviews.total_due ? 'pri' : ''}`} to="/revisao">Revisar</Link></div>
        </section>
        <section className="card stack">
          <h2>Sequência</h2>
          <p><span className="big">{data.streak_days}</span> <span className="mut">{data.streak_days === 1 ? 'dia' : 'dias'} seguidos</span></p>
          <p className="small mut">Meta diária: {data.daily_goal_minutes} minutos.</p>
        </section>
      </div>
      {w && (
        <section className="card stack" aria-label="Palavra do dia">
          <div className="between"><h2>Palavra do dia</h2><Badge badge={w.review_badge} /></div>
          <div className="wrap" style={{ alignItems: 'baseline' }}>
            <Ja className="kj">{w.written_form}</Ja>
            <Ja className="jp">{w.reading_kana}</Ja>
          </div>
          <p><strong>{w.meanings_pt.join('; ')}</strong></p>
          {w.usage_notes && <p className="mut">{w.usage_notes}</p>}
          {w.examples.map((e: any, i: number) => (
            <p key={i}><Ja className="jp">{e.ja}</Ja><br /><span className="mut">{e.pt}</span></p>
          ))}
        </section>
      )}
    </>
  );
}
