// Provas: every exam of the trail, in order, with its state. Real exams open the timed exam page.
import { api } from '../api';
import { Link } from '../router';
import { Loading, useLoad } from '../components/ui';

function state(u: any) {
  if (u.status === 'PLANNED') return 'Em preparação';
  if (u.status === 'COMPLETED') return `Aprovada${u.best_percent != null ? `: ${Math.round(u.best_percent * 100)}%` : ''}`;
  if (u.status === 'LOCKED') return 'Bloqueada';
  if (u.attempts > 0) return `Tentativas: ${u.attempts}${u.best_percent != null ? `, melhor ${Math.round(u.best_percent * 100)}%` : ''}`;
  return 'Liberada';
}

function describe(u: any, m: any) {
  const where = m.number === '＋' ? m.title : `Módulo ${m.number}`;
  if (u.status === 'PLANNED') return `${where}. As questões ainda vão ser escritas.`;
  const parts = [where, u.question_count ? `${u.question_count} questões` : '', u.time_limit_minutes ? `${u.time_limit_minutes} min` : ''].filter(Boolean);
  const after = u.status === 'LOCKED' && u.after.length ? ` Libera depois de: ${u.after.join(', ')}.` : '';
  return parts.join(', ') + '.' + after;
}

export function Exams() {
  const { data, error } = useLoad(() => api.get('/v1/trail'));
  if (!data) return <Loading error={error} />;
  const rows = data.modules.flatMap((m: any) => m.units.filter((u: any) => u.kind === 'EXAM').map((u: any) => ({ u, m })));
  return (
    <>
      <div>
        <h1>Provas</h1>
        <p className="mut">
          As provas dos módulos seguem as suas provas de revisão, com a frase inteira digitada. As provas A, B e C e o simulado usam o formato do JLPT. Os
          70% são regra interna do app; o JLPT usa pontuação própria e exige mínimo em cada seção.
        </p>
      </div>
      <div className="col">
        {rows.map(({ u, m }: any) => {
          const open = u.status === 'AVAILABLE' || u.status === 'IN_PROGRESS' || u.status === 'COMPLETED';
          return (
            <div key={u.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'center', borderBottom: '1px solid var(--line)', paddingBottom: 14 }}>
              <div style={{ flex: '1 1 260px', minWidth: 0 }}>
                <b style={{ fontSize: 18, color: u.status === 'PLANNED' || u.status === 'LOCKED' ? 'var(--mut)' : undefined }}>{u.title}</b>
                <div className="mut">{describe(u, m)}</div>
              </div>
              <span className="tag">{state(u)}</span>
              {open && <Link className={`btn${u.status === 'COMPLETED' ? '' : ' pri'}`} to={`/prova/${u.id}`}>{u.status === 'COMPLETED' ? 'Refazer' : 'Abrir prova'}</Link>}
            </div>
          );
        })}
      </div>
    </>
  );
}
