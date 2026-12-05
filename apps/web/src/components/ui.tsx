import { useEffect, useState } from 'react';
import { ApiError } from '../api';

export function useLoad<T>(load: () => Promise<T>, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    let alive = true;
    setError(null);
    load().then((d) => alive && setData(d)).catch((e) => alive && setError(e instanceof ApiError ? e.message : 'Não foi possível carregar.'));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, n]);
  return { data, error, reload: () => setN((x) => x + 1), setData };
}

export function Loading({ error }: { error?: string | null }) {
  if (error) return <p className="err" role="alert">{error}</p>;
  return <p className="mut" aria-live="polite">Carregando…</p>;
}

export const Ja = ({ children, className = 'jp' }: { children: React.ReactNode; className?: string }) => (
  <span lang="ja" className={className}>{children}</span>
);

export function Badge({ badge }: { badge?: string }) {
  return badge === 'NOT_REVIEWED' ? <span className="tag" title="Escrito com IA, ainda não revisado pelo professor">não revisado</span> : null;
}

export function Audio({ url, label = 'Ouvir', maxReplays }: { url: string; label?: string; maxReplays?: number }) {
  const [plays, setPlays] = useState(0);
  const left = maxReplays ? maxReplays - plays : null;
  return (
    <button
      type="button"
      className="btn"
      disabled={left !== null && left <= 0}
      onClick={() => {
        setPlays((p) => p + 1);
        void new window.Audio(url).play();
      }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>
      {label}
      {left !== null && <span className="small mut">({left} restantes)</span>}
    </button>
  );
}

/** Browser speech synthesis in Japanese (no recorded audio yet). Only study text is spoken. */
export function say(text: string) {
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ja-JP';
    u.rate = 0.85;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  } catch {
    /* no speech support */
  }
}
