// Kana: letter table with mastery from the review cards, optional tracing (10 times, reading aloud) and ear training.
// Ported from the approved design. Tracing is practice only: nothing is graded, the count stays on this device.
import { useRef, useState } from 'react';
import { api } from '../api';
import { Loading, say, useLoad } from '../components/ui';
import { kanaToRomaji } from '../romaji';

const toKata = (s: string) => s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
const GRIDS: { key: string; name: string; cols: number; cells: string[] }[] = [
  { key: 'basic', name: 'Básicas', cols: 5, cells: [...'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもや-ゆ-よらりるれろわ---をん'] },
  { key: 'daku', name: 'Dakuten', cols: 5, cells: [...'がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ'] },
  { key: 'yoon', name: 'Combinados', cols: 3, cells: 'きゃ きゅ きょ しゃ しゅ しょ ちゃ ちゅ ちょ にゃ にゅ にょ ひゃ ひゅ ひょ みゃ みゅ みょ りゃ りゅ りょ ぎゃ ぎゅ ぎょ じゃ じゅ じょ びゃ びゅ びょ ぴゃ ぴゅ ぴょ'.split(' ') },
];
const PAIRS: [string, string, string, string, string][] = [
  ['おばさん', 'tia', 'おばあさん', 'avó', 'vogal longa'],
  ['きて', 'venha', 'きって', 'selo', 'っ pequeno'],
  ['びょういん', 'hospital', 'びよういん', 'salão de beleza', 'ょ pequeno ou grande'],
  ['かき', 'caqui', 'かぎ', 'chave', 'dakuten'],
];
const TRACE_KEY = 'michi-trace';
const loadCounts = (): Record<string, number> => { try { return JSON.parse(localStorage.getItem(TRACE_KEY) ?? '{}'); } catch { return {}; } };

export function Kana() {
  const { data, error } = useLoad(() => api.get('/v1/progress'));
  const [kata, setKata] = useState(false);
  const [grid, setGrid] = useState('basic');
  const [ch, setCh] = useState('あ');
  if (!data) return <Loading error={error} />;
  const byChar = new Map<string, any>(data.kana.map((k: any) => [k.character, k]));
  const g = GRIDS.find((x) => x.key === grid)!;
  const conv = (c: string) => (kata ? toKata(c) : c);
  const cur = kata ? toKata(ch) : ch;
  const romaji = (c: string) => byChar.get(c)?.romaji_reference ?? kanaToRomaji(c);
  const learned = data.kana.filter((k: any) => k.status !== 'NOT_STARTED').length;

  return (
    <>
      <div>
        <h1>Kana</h1>
        <p className="mut">Primeiro reconhecer, ouvir e ler fora de ordem. Traçar cada letra 10 vezes, lendo em voz alta, fica como treino opcional.</p>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="button" className={!kata ? 'btn sel' : 'btn'} aria-pressed={!kata} onClick={() => setKata(false)}>Hiragana</button>
        <button type="button" className={kata ? 'btn sel' : 'btn'} aria-pressed={kata} onClick={() => setKata(true)}>Katakana</button>
        <span className="tag" style={{ alignSelf: 'center' }}>{learned ? `${learned} letras na sua revisão` : 'Domínio: aparece quando você concluir lições de kana'}</span>
      </div>
      <div className="row">
        <section className="card col" style={{ flex: '1 1 320px' }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {GRIDS.map((x) => <button key={x.key} type="button" className={grid === x.key ? 'btn sel' : 'btn'} aria-pressed={grid === x.key} onClick={() => setGrid(x.key)}>{x.name}</button>)}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${g.cols},minmax(0,1fr))`, gap: 6 }}>
            {g.cells.map((c, i) => {
              if (c === '-') return <div key={i} />;
              const k = byChar.get(conv(c));
              const st = k?.status ?? 'NOT_STARTED';
              const sel = c === ch;
              return (
                <div key={i} style={{ display: 'flex' }}>
                  <button type="button" className="btn" aria-label={`${romaji(conv(c))}, ${st === 'MASTERED' ? 'dominada' : st === 'NOT_STARTED' ? 'sem estudo' : 'em estudo'}`}
                    onClick={() => { setCh(c); say(conv(c)); }}
                    style={{ flex: 1, flexDirection: 'column', gap: 0, padding: '4px 0', background: st === 'NOT_STARTED' || st === 'MASTERED' ? 'var(--paper)' : 'var(--soft)', border: sel ? '3px solid var(--acc)' : '1px solid var(--line)', borderBottom: st === 'MASTERED' ? '5px solid var(--ok)' : sel ? '3px solid var(--acc)' : '1px solid var(--line)' }}>
                    <span lang="ja" style={{ fontSize: 24, lineHeight: 1.3 }}>{conv(c)}</span>
                    <span className="mut" style={{ fontSize: 11 }}>{romaji(conv(c))}</span>
                  </button>
                </div>
              );
            })}
          </div>
          <p className="mut small">Linha verde embaixo: dominada. Fundo tingido: em estudo. Toque para ouvir e treinar.</p>
        </section>
        <Trace key={cur} ch={cur} romaji={romaji(cur)} />
      </div>
      <EarTraining />
    </>
  );
}

function Trace({ ch, romaji }: { ch: string; romaji: string }) {
  const [strokes, setStrokes] = useState<string[][]>([]);
  const [counts, setCounts] = useState(loadCounts);
  const [guide, setGuide] = useState(true);
  const drawing = useRef(false);
  const n = counts[ch] ?? 0;
  const pt = (e: React.PointerEvent<SVGSVGElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    return `${Math.round(((e.clientX - b.left) / b.width) * 300)} ${Math.round(((e.clientY - b.top) / b.height) * 300)}`;
  };
  const once = () => {
    if (!strokes.length) return;
    const next = { ...counts, [ch]: Math.min(10, n + 1) };
    localStorage.setItem(TRACE_KEY, JSON.stringify(next));
    setCounts(next);
    setStrokes([]);
  };
  return (
    <section className="card col" style={{ flex: '1 1 320px', alignItems: 'center' }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
        <h2>Trace: <span lang="ja">{ch}</span> ({romaji})</h2>
        <span className="tag">Opcional</span>
        <button type="button" className="btn" onClick={() => say(ch)}>Ouvir</button>
      </div>
      <svg viewBox="0 0 300 300" role="img" aria-label="Área de traçado"
        onPointerDown={(e) => { drawing.current = true; e.currentTarget.setPointerCapture(e.pointerId); const p = pt(e); setStrokes((s) => [...s, [p, p]]); }}
        onPointerMove={(e) => { if (!drawing.current) return; const p = pt(e); setStrokes((s) => { if (!s.length) return s; const a = s.slice(); a[a.length - 1] = [...a[a.length - 1]!, p]; return a; }); }}
        onPointerUp={() => (drawing.current = false)} onPointerLeave={() => (drawing.current = false)}
        style={{ width: '100%', maxWidth: 340, aspectRatio: '1', touchAction: 'none', background: 'var(--bg)', border: '1px solid var(--line)', borderRadius: 16, cursor: 'crosshair' }}>
        <path d="M150 0 V300 M0 150 H300" stroke="var(--line)" strokeDasharray="6 6" fill="none" />
        <text x="150" y={ch.length > 1 ? 200 : 232} textAnchor="middle" fontSize={ch.length > 1 ? 140 : 230} fill="var(--ink)" opacity={guide ? 0.16 : 0} lang="ja" style={{ fontFamily: "'Klee One','Hiragino Sans','Noto Sans JP',sans-serif" }}>{ch}</text>
        <path d={strokes.map((s) => 'M' + s.join(' L')).join(' ')} stroke="var(--pri)" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
      <div className="bar" style={{ width: '100%', maxWidth: 340 }}><div style={{ width: `${n * 10}%` }} /></div>
      <b aria-live="polite">{n} de 10 vezes</b>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button type="button" className="btn" onClick={() => setStrokes([])}>Apagar</button>
        <button type="button" className="btn pri" onClick={once}>Escrevi uma vez</button>
        <button type="button" className="btn" onClick={() => setGuide(!guide)}>{guide ? 'Esconder guia (de memória)' : 'Mostrar guia'}</button>
      </div>
      {n >= 10 && <div className="card" style={{ background: 'var(--oks)', color: 'var(--ok)' }}><b>Letra concluída.</b> Agora esconda a guia e escreva de memória.</div>}
      <p className="mut small">O app não confere o desenho nem mostra a ordem dos traços ainda. A contagem fica só neste aparelho.</p>
    </section>
  );
}

function EarTraining() {
  const [q, setQ] = useState<{ pair: number; side: 0 | 1 } | null>(null);
  const [answer, setAnswer] = useState<0 | 1 | null>(null);
  const ask = () => {
    const next = { pair: Math.floor(Math.random() * PAIRS.length), side: (Math.random() < 0.5 ? 0 : 1) as 0 | 1 };
    setQ(next);
    setAnswer(null);
    const p = PAIRS[next.pair]!;
    say(next.side === 0 ? p[0] : p[2]);
  };
  return (
    <section className="card col">
      <h2>Treino de ouvido: sons parecidos</h2>
      <p className="mut">Ouça e diga qual palavra é. Um som a mais muda o sentido.</p>
      <div className="row" style={{ gap: 12 }}>
        {PAIRS.map(([a, ap, b, bp, note], i) => (
          <div key={a} className="card col" style={{ background: 'var(--bg)', flex: '1 1 220px', gap: 8, outline: q?.pair === i ? '2px solid var(--acc)' : undefined }}>
            {([[a, ap, 0], [b, bp, 1]] as const).map(([w, pt, side]) => (
              <div key={w} style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                <button type="button" className={q?.pair === i && answer !== null ? (side === q.side ? 'btn good' : answer === side ? 'btn wrong' : 'btn') : 'btn'}
                  onClick={() => (q?.pair === i && answer === null ? setAnswer(side) : say(w))}>
                  <span className="jp">{w}</span>
                </button>
                <span className="small mut">{pt}</span>
              </div>
            ))}
            <span className="small mut">{note}</span>
            {q?.pair === i && answer !== null && <b className={answer === q.side ? 'ok-t' : 'bad-t'}>{answer === q.side ? 'Certo.' : 'Ainda não.'}</b>}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
        <button type="button" className="btn pri" onClick={ask}>{q ? 'Outra palavra' : 'Tocar uma palavra'}</button>
        {q && answer === null && <><button type="button" className="btn" onClick={() => { const p = PAIRS[q.pair]!; say(q.side === 0 ? p[0] : p[2]); }}>Ouvir de novo</button><span className="small mut">Toque na palavra que você ouviu, no cartão destacado.</span></>}
      </div>
      <p className="small mut">Voz sintética do navegador. Fora do treino, toque numa palavra para ouvi-la.</p>
    </section>
  );
}
