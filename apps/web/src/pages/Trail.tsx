import { api } from '../api';
import { Link } from '../router';
import { Loading, useLoad } from '../components/ui';
import { Icon } from '../components/Shell';

const MOD: Record<string, string> = { M0: 'Módulo 0 · Kana', M1: 'Módulo 1 · Fundamentos', N5_COMPLEMENT: 'Complemento N5' };
const ST: Record<string, string> = { LOCKED: 'Bloqueada', AVAILABLE: 'Disponível', IN_PROGRESS: 'Em andamento', COMPLETED: 'Concluída' };
const ICON: Record<string, string> = { LOCKED: 'M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z', COMPLETED: 'M5 12l5 5 9-10', EXAM: 'M7 3h10v18H7zM10 8h4M10 12h4M10 16h2', LESSON: 'M12 8v8M8 12h8' };
const COLORS = ['var(--m1)', 'var(--m2)', 'var(--m3)', 'var(--m4)'];

export function Trail() {
  const { data, error } = useLoad(() => api.get('/v1/trail'));
  if (!data) return <Loading error={error} />;
  const all = data.modules.flatMap((m: any) => m.units);
  const current = all.find((u: any) => u.status === 'IN_PROGRESS') ?? all.find((u: any) => u.status === 'AVAILABLE');
  return (
    <>
      <h1>Trilha</h1>
      {all.some((u: any) => u.review_badge === 'NOT_REVIEWED') && (
        <p className="small mut"><span className="tag">não revisado</span> O conteúdo foi escrito com IA e ainda não passou pelo professor.</p>
      )}
      {data.modules.map((m: any, i: number) => (
        <section key={m.code} className="stack mod" style={{ borderLeftColor: COLORS[i % 4] }}>
          <h2>{MOD[m.code] ?? m.code}</h2>
          <ol className="stack" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {m.units.map((u: any) => {
              const done = u.status === 'COMPLETED';
              const label = (
                <>
                  <span className="ico"><Icon d={(u.status === 'LOCKED' ? ICON.LOCKED : done ? ICON.COMPLETED : ICON[u.kind])!} /></span>
                  <span className="ttl">
                    {u.kind === 'EXAM' ? 'Prova: ' : ''}{u.title}
                    {u.kind === 'EXAM' && u.best_percent !== null && <span className="small mut"> · melhor {Math.round(u.best_percent * 100)}%</span>}
                  </span>
                  <span className="st">{u.kind === 'EXAM' && done ? 'Aprovada' : ST[u.status]}</span>
                </>
              );
              return (
                <li key={u.id}>
                  {u.status === 'LOCKED' ? (
                    <div className="unit" aria-disabled="true">{label}</div>
                  ) : (
                    <Link className={`unit${current?.id === u.id ? ' cur' : ''}${u.status === 'COMPLETED' ? ' done' : ''}`} to={u.kind === 'EXAM' ? `/prova/${u.id}` : `/licao/${u.id}`}>{label}</Link>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </>
  );
}
