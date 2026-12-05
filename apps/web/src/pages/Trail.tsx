// Trilha: levels and modules, as in the approved design. Each module opens its own page.
import { api } from '../api';
import { Link } from '../router';
import { Loading, useLoad } from '../components/ui';

export const MODULE_TAG: Record<string, string> = {
  COMPLETED: 'Concluído',
  IN_PROGRESS: 'Em andamento',
  AVAILABLE: 'A seguir',
  LOCKED: 'Bloqueada',
  PLANNED: 'Em preparação',
};

export const moduleSlug = (code: string) => code.toLowerCase().replace('_', '-');

export function Trail() {
  const { data, error } = useLoad(() => api.get('/v1/trail'));
  if (!data) return <Loading error={error} />;
  const byCode = new Map<string, any>(data.modules.map((m: any) => [m.code, m]));
  return (
    <>
      <div>
        <h1>Trilha</h1>
        <p className="mut">
          Escolha um módulo para abrir a página dele. Cada bloco termina em prova. Avançar exige 70%, uma regra interna do app que não equivale à nota do
          JLPT. Os níveis são aproximados: o JLPT não publica lista oficial.
        </p>
      </div>
      <nav className="col" aria-label="Módulos" style={{ gap: 10 }}>
        {data.levels.map((lv: any) => (
          <div key={lv.code} className="col" style={{ gap: 10 }}>
            <h2 style={{ marginTop: 14 }}>
              {lv.title} <span className="mut" style={{ fontWeight: 400, fontSize: 16, marginLeft: 8 }}>{lv.subtitle}</span>
            </h2>
            {lv.modules.map((code: string) => {
              const m = byCode.get(code);
              if (!m) return null;
              return (
                <Link key={code} to={`/trilha/${moduleSlug(code)}`} className="modrow">
                  <b className="modnum" style={{ borderColor: m.color, color: m.color }}>{m.number}</b>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <b style={{ display: 'block', fontSize: 20, color: 'var(--ink)' }}>{m.title}</b>
                    <span className="mut" style={{ display: 'block' }}>{m.subtitle}</span>
                  </span>
                  <span className="tag">{MODULE_TAG[m.status]}</span>
                  <span aria-hidden="true" style={{ fontSize: 24, color: 'var(--mut)' }}>›</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
    </>
  );
}
