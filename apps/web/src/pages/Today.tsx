// Hoje: a sentence to write, today's plan, where you are and the letters you confuse (approved design).
import { api } from '../api';
import { Link } from '../router';
import { Exercise } from '../components/Exercise';
import { Badge, Ja, Loading, say, useLoad } from '../components/ui';
import { moduleSlug } from './Trail';

const unitLink = (u: any) => (u.kind === 'EXAM' ? `/prova/${u.id}` : `/licao/${u.id}`);

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
}

const PlanRow = ({ to, label, mins }: { to: string; label: string; mins: string }) => (
  <Link to={to} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', padding: '16px 0', borderBottom: '1px solid var(--line)', textDecoration: 'none' }}>
    <b>{label}</b><span className="mut">{mins}</span>
  </Link>
);

export function Today() {
  const { data, error } = useLoad(() => api.get('/v1/today'));
  if (!data) return <Loading error={error} />;
  const w = data.daily_word;
  const next = data.continue;
  const due = data.reviews.total_due;
  const streak = data.streak_days;
  const where = data.where;

  return (
    <>
      <section className="col" style={{ gap: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
          <span className="mut">
            {greeting()}. {streak > 0 ? `${streak} ${streak === 1 ? 'dia seguido' : 'dias seguidos'}` : 'Hoje começa a sua sequência'}. Meta de {data.daily_goal_minutes} minutos por dia.
          </span>
        </div>
        {data.warmup_exercise_id ? (
          <Exercise id={data.warmup_exercise_id} hero actions={<Link className="btn" to="/exercicios">Mais exercícios</Link>} />
        ) : w ? (
          <div className="col" style={{ gap: 12 }} aria-label="Palavra do dia">
            <span className="mut">Palavra do dia</span>
            <h1 style={{ display: 'flex', gap: 16, alignItems: 'baseline', flexWrap: 'wrap' }}>
              <Ja className="kj">{w.written_form}</Ja>
              <Ja className="jp">{w.reading_kana}</Ja>
              <span>{w.meanings_pt.join('; ')}</span>
            </h1>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" className="btn" onClick={() => say(w.reading_kana)}>Ouvir a palavra</button>
              {next && <Link className="btn pri" to={unitLink(next)}>{next.status === 'IN_PROGRESS' ? 'Continuar a lição' : 'Começar a lição'}</Link>}
            </div>
            <p className="small mut">A frase para escrever aparece aqui depois que você concluir a primeira lição.</p>
          </div>
        ) : (
          <h1>Vamos começar</h1>
        )}
      </section>

      <section className="col">
        <h2>Seu plano de hoje</h2>
        <div className="col" style={{ gap: 0 }}>
          {due > 0 && <PlanRow to="/revisao" label={`Revisar ${due} ${due === 1 ? 'cartão' : 'cartões'}`} mins={`${Math.max(1, Math.round(due / 4))} min`} />}
          {next && <PlanRow to={unitLink(next)} label={`${next.status === 'IN_PROGRESS' ? 'Continuar' : next.kind === 'EXAM' ? 'Fazer a prova' : 'Lição nova'}: ${next.title}`} mins={next.estimated_minutes ? `${next.estimated_minutes} min` : '20 min'} />}
          <PlanRow to="/kana" label="Kana: ler e reconhecer as letras" mins="5 min" />
          {!next && due === 0 && <p className="mut" style={{ padding: '16px 0' }}>Nada pendente. Você concluiu o que está disponível na trilha.</p>}
        </div>
      </section>

      <div className="row">
        <section className="card col" style={{ flex: '1 1 280px' }}>
          <h2>Onde você está</h2>
          <p>{where.number === '＋' ? where.title : `Módulo ${where.number}, ${where.title}`}: {where.lessons_done} de {where.lessons_total} lições concluídas.</p>
          <div className="bar"><div style={{ width: `${where.lessons_total ? Math.round((where.lessons_done / where.lessons_total) * 100) : 0}%` }} /></div>
          <Link className="btn" to={`/trilha/${moduleSlug(where.module_code)}`} style={{ alignSelf: 'flex-start' }}>Ver o módulo</Link>
        </section>
        <section className="card col" style={{ flex: '1 1 280px' }}>
          <h2>Letras que você confunde</h2>
          {data.weak_kana.length ? (
            <div className="jp">{data.weak_kana.join(' ')}</div>
          ) : (
            <p className="mut">Nenhuma ainda. Quando você errar uma letra na revisão, ela aparece aqui.</p>
          )}
          <Link className="btn" to="/kana" style={{ alignSelf: 'flex-start' }}>Treinar o kana</Link>
        </section>
      </div>

      {w && data.warmup_exercise_id && (
        <section className="card col" aria-label="Palavra do dia">
          <div className="between"><h2>Palavra do dia</h2><Badge badge={w.review_badge} /></div>
          <div className="wrap" style={{ alignItems: 'baseline' }}>
            <Ja className="kj">{w.written_form}</Ja>
            <Ja className="jp">{w.reading_kana}</Ja>
            <button type="button" className="btn" onClick={() => say(w.reading_kana)}>Ouvir</button>
          </div>
          <p><strong>{w.meanings_pt.join('; ')}</strong></p>
          {w.usage_notes && <p className="mut">{w.usage_notes}</p>}
          {w.examples.map((e: any, i: number) => (
            <p key={i}><Ja className="jp">{e.ja}</Ja><br /><span className="mut">{e.pt}</span></p>
          ))}
        </section>
      )}
      {w && !data.warmup_exercise_id && (
        <section className="card col">
          <h2>Exemplos da palavra do dia</h2>
          {w.usage_notes && <p className="mut">{w.usage_notes}</p>}
          {w.examples.map((e: any, i: number) => (
            <p key={i}><Ja className="jp">{e.ja}</Ja><br /><span className="mut">{e.pt}</span></p>
          ))}
        </section>
      )}
    </>
  );
}
