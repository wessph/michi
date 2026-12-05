import { useEffect, useState } from 'react';
import { api } from '../api';
import { Link, useRouter } from '../router';

const NAV: [string, string, string][] = [
  ['/', 'Hoje', 'M3 11l9-7 9 7M5 10v10h14V10'],
  ['/trilha', 'Trilha', 'M6 20c0-5 12-4 12-9S6 9 6 4M6 4h.01M6 20h.01'],
  ['/exercicios', 'Exercícios', 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4'],
  ['/kana', 'Kana', 'M5 5h14v14H5zM12 5v14M5 12h14'],
  ['/kanji', 'Kanji', 'M6 4h12M12 4v16M7 9h10M8 14h8M5 20h14'],
  ['/revisao', 'Revisão', 'M20 11a8 8 0 0 0-15-3M5 4v4h4M4 13a8 8 0 0 0 15 3M19 20v-4h-4'],
  ['/provas', 'Provas', 'M7 3h10v18H7zM10 8h4M10 12h4M10 16h2'],
  ['/treino-jlpt', 'Treino JLPT', 'M4 4h16v16H4zM8 9l2 2 4-4M8 15h8'],
  ['/pratica', 'Prática', 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h4v6H4zM16 14h4v6h-4z'],
  ['/tutor', 'Tutor IA', 'M4 5h16v11H10l-5 4v-4H4z'],
  ['/biblioteca', 'Biblioteca', 'M5 4h5v16H5zM10 4h4v16h-4M15 5l4-1 2 15-4 1z'],
  ['/progresso', 'Progresso', 'M5 20v-6M12 20V5M19 20v-10'],
];
const PALS: [string, string, string][] = [
  ['sumi', 'Carvão', 'linear-gradient(135deg,#20252b 50%,#ff9a45 50%)'],
  ['mizu', 'Menta', 'linear-gradient(135deg,#17302b 50%,#6fd3bd 50%)'],
  ['sakura', 'Sakura', 'linear-gradient(135deg,#fdf5f8 50%,#9c2d62 50%)'],
];

export const Icon = ({ d }: { d: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: '0 0 auto' }}>
    <path d={d} />
  </svg>
);

export function usePalette() {
  // v2 key: the first build saved Menta as default; the approved design defaults to Carvão (sumi).
  const [pal, setPal] = useState(() => localStorage.getItem('michi-pal-v2') ?? 'sumi');
  useEffect(() => {
    localStorage.setItem('michi-pal-v2', pal);
    const bg = { mizu: '#17302b', sumi: '#20252b', sakura: '#fdf5f8' }[pal] ?? '#20252b';
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', bg);
    document.body.style.background = bg;
  }, [pal]);
  return [pal, setPal] as const;
}

export function Shell({ children, pal, setPal, onLogout }: { children: React.ReactNode; pal: string; setPal: (p: string) => void; onLogout: () => void }) {
  const { path } = useRouter();
  const [rail, setRail] = useState(() => localStorage.getItem('michi-rail') === '1');
  const [drawer, setDrawer] = useState(false);
  useEffect(() => setDrawer(false), [path]);
  const active = (to: string) => (to === '/' ? path === '/' : path.startsWith(to) || (to === '/trilha' && path.startsWith('/licao')) || (to === '/provas' && path.startsWith('/prova/')));

  return (
    <div className={`shell${rail ? ' rail' : ''}${drawer ? ' drawer' : ''}`}>
      <div className="side">
        <div className="top">
          <div className="logo"><img className="mark" src="/logo-mark.png" alt="" width={40} height={40} />michi</div>
          <button type="button" className="ib only-d" aria-label={rail ? 'Expandir menu' : 'Recolher menu'} aria-expanded={!rail}
            onClick={() => { localStorage.setItem('michi-rail', rail ? '0' : '1'); setRail(!rail); }}>
            <Icon d="M4 5h16v14H4zM9 5v14" />
          </button>
          <button type="button" className="ib only-m" aria-label="Abrir ou fechar menu" aria-expanded={drawer} onClick={() => setDrawer(!drawer)}>
            <Icon d="M4 7h16M4 12h16M4 17h16" />
          </button>
        </div>
        <nav className="navl" aria-label="Principal">
          {NAV.map(([to, label, d]) => (
            <Link key={to} to={to} className={active(to) ? 'on' : ''} title={label} aria-label={label} aria-current={active(to) ? 'page' : undefined}>
              <Icon d={d} /><span className="lbl">{label}</span>
            </Link>
          ))}
        </nav>
        <div className="pals">
          <span className="lbl small mut">Cores</span>
          <div className="sw">
            {PALS.map(([k, n, bg]) => (
              <button key={k} type="button" className="dot" aria-label={`Cores ${n}`} aria-pressed={pal === k} title={n} style={{ background: bg, borderColor: pal === k ? 'var(--acc)' : undefined }} onClick={() => setPal(k)} />
            ))}
          </div>
          <button type="button" className="btn" onClick={async () => { await api.post('/v1/auth/logout').catch(() => {}); onLogout(); }}>
            <Icon d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10" /><span className="lbl">Sair</span>
          </button>
        </div>
      </div>
      <main className="main" id="conteudo">{children}</main>
    </div>
  );
}
