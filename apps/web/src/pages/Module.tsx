// Module page: progress, "continue here" card and the timeline of lessons and exams, as in the approved design.
import { api } from '../api';
import { Link } from '../router';
import { Loading, useLoad } from '../components/ui';
import { moduleSlug } from './Trail';

const unitLink = (u: any) => (u.kind === 'EXAM' ? `/prova/${u.id}` : `/licao/${u.id}`);
const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);

export function LinkRow({ l }: { l: { title: string; note: string; url: string; action: string } }) {
  return (
    <div className="linkrow">
      <span style={{ flex: '1 1 240px', minWidth: 0 }}>
        <b style={{ display: 'block' }}>{l.title}</b>
        <span className="small mut">{l.note}</span>
      </span>
      <a className="btn pri" href={l.url} target="_blank" rel="noopener noreferrer">{l.action}</a>
    </div>
  );
}

export function Module({ slug }: { slug: string }) {
  const { data, error } = useLoad(() => api.get('/v1/trail'), [slug]);
  if (!data) return <Loading error={error} />;
  const m = data.modules.find((x: any) => moduleSlug(x.code) === slug);
  if (!m) return <p className="err" role="alert">Módulo não encontrado. <Link to="/trilha">Voltar à trilha</Link></p>;

  const all = data.modules.flatMap((x: any) => x.units);
  const current = all.find((u: any) => u.status === 'IN_PROGRESS') ?? all.find((u: any) => u.status === 'AVAILABLE');
  const here = m.units.find((u: any) => u.id === current?.id);
  const firstLocked = m.units.find((u: any) => u.status === 'LOCKED');
  const heading = m.number === '＋' ? m.title : `Módulo ${m.number}: ${m.title}`;

  return (
    <div className="col" style={{ gap: 28, width: '100%', maxWidth: 780, margin: '0 auto' }}>
      <Link className="volta" to="/trilha">Voltar à trilha</Link>
      <div className="col" style={{ gap: 10 }}>
        <h1>{heading}</h1>
        <p className="mut">{m.subtitle}</p>
        <div className="bar" style={{ height: 10 }} role="img" aria-label={`${m.lessons_done} de ${m.lessons_total} lições concluídas`}>
          <div style={{ width: `${pct(m.lessons_done, m.lessons_total)}%` }} />
        </div>
        <span className="small mut">{m.lessons_done} de {m.lessons_total} lições concluídas</span>
      </div>

      {here ? (
        <section className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'center', border: '2px solid var(--pri)' }}>
          <div style={{ flex: '1 1 280px' }}>
            <span className="mut">{here.status === 'IN_PROGRESS' ? 'Continue daqui' : 'Comece por aqui'}</span>
            <h2 style={{ fontSize: 26 }}>{here.title}</h2>
            <span className="mut">{here.kind === 'EXAM' ? 'Prova cronometrada. Mínimo interno de 70%.' : here.objective_pt ?? 'Explicação, exemplos e exercícios'}</span>
          </div>
          <Link className="btn pri" to={unitLink(here)} style={{ minHeight: 54, padding: '0 28px', fontSize: 18 }}>
            {here.status === 'IN_PROGRESS' ? 'Continuar' : here.kind === 'EXAM' ? 'Abrir prova' : 'Começar a lição'}
          </Link>
        </section>
      ) : m.status === 'PLANNED' ? (
        <section className="card">
          <h2>Módulo em preparação</h2>
          <p className="mut">As lições deste módulo ainda vão ser escritas. A lista abaixo mostra os tópicos previstos, na ordem das suas apostilas.</p>
        </section>
      ) : m.status === 'LOCKED' && firstLocked ? (
        <section className="card">
          <h2>Módulo ainda fechado</h2>
          <p className="mut">{firstLocked.after.length ? `Ele abre quando você concluir: ${firstLocked.after.join(', ')}.` : 'Ele abre quando você concluir o módulo anterior.'}</p>
        </section>
      ) : null}

      {m.sections.map((s: any) => {
        const lessons = s.units.filter((u: any) => u.kind === 'LESSON');
        return (
          <section key={s.title} className="col" style={{ gap: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', marginBottom: 6 }}>
              <h2>{s.title}</h2>
              <span className="mut">{lessons.filter((u: any) => u.status === 'COMPLETED').length} de {lessons.length} concluídas</span>
            </div>
            {s.units.map((u: any, i: number) => (
              <Step key={u.id} u={u} current={u.id === current?.id} last={i === s.units.length - 1} />
            ))}
          </section>
        );
      })}

      {m.links && (
        <section className={m.code === 'M0' ? 'card col' : 'col'}>
          <h2>{m.links.heading}</h2>
          {m.links.intro && <p className="mut">{m.links.intro}</p>}
          {m.links.items.map((l: any) => <LinkRow key={l.url} l={l} />)}
          {m.links.note && <p className="small mut">{m.links.note}</p>}
        </section>
      )}

      {m.parallel.length > 0 && (
        <section className="card col">
          <h2>Em paralelo desde o Módulo 1</h2>
          {m.parallel.map((p: any) => (
            <div key={p.title} style={{ borderTop: '1px solid var(--line)', paddingTop: 12 }}>
              <b style={{ display: 'block' }}>{p.title}</b>
              <span className="small mut">{p.text}</span>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

function Step({ u, current, last }: { u: any; current: boolean; last: boolean }) {
  const exam = u.kind === 'EXAM';
  const done = u.status === 'COMPLETED';
  const open = u.status === 'AVAILABLE' || u.status === 'IN_PROGRESS';
  const cls = ['passo', done ? 'feito' : current ? 'atual' : open ? 'aberto' : 'fechado', exam ? 'prova' : '', last ? 'ult' : ''].filter(Boolean).join(' ');
  const best = exam && u.best_percent !== null && u.best_percent !== undefined ? ` · melhor nota ${Math.round(u.best_percent * 100)}%` : '';
  const sub = u.status === 'PLANNED' ? 'Em preparação'
    : done ? (exam ? `Aprovada${best}` : 'Concluída')
    : u.status === 'LOCKED' ? (u.after.length ? `Libera depois de: ${u.after.join(', ')}` : 'Libera depois das lições desta parte')
    : exam ? `Mínimo interno de 70%${best}`
    : u.status === 'IN_PROGRESS' ? 'Você está aqui' : current ? 'Próxima lição' : 'Disponível';
  return (
    <div className={cls}>
      <span className="no kj" aria-hidden="true">{done && !exam ? '✓' : u.marker}</span>
      <div className="caixa">
        <div style={{ flex: '1 1 220px', minWidth: 0 }}>
          <b>{u.title}</b>
          <span className="small mut">{sub}</span>
        </div>
        {(open || done) && (
          <Link className={`btn${current ? ' pri' : ''}`} to={unitLink(u)}>
            {done ? (exam ? 'Refazer' : 'Revisar') : exam ? 'Abrir prova' : 'Abrir'}
          </Link>
        )}
        {!open && !done && u.videos?.map((v: any) => (
          <a key={v.url} className="btn" href={v.url} target="_blank" rel="noopener noreferrer">{v.action}</a>
        ))}
      </div>
    </div>
  );
}
