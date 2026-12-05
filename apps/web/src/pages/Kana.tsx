import { useState } from 'react';
import { api } from '../api';
import { Ja, Loading, useLoad } from '../components/ui';

const ST: Record<string, string> = { NOT_STARTED: 'não começada', LEARNING: 'aprendendo', REVIEWING: 'revisando', MASTERED: 'dominada' };
const KINDS: [string, string][] = [['BASIC', 'Básicas'], ['DAKUTEN', 'Com ゛'], ['HANDAKUTEN', 'Com ゜'], ['YOON', 'Combinadas'], ['SOKUON', 'Pausa'], ['LONG_VOWEL', 'Vogal longa'], ['EXTENDED', 'Estendidas']];

export function Kana() {
  const { data, error } = useLoad(() => api.get('/v1/progress'));
  const [script, setScript] = useState<'HIRAGANA' | 'KATAKANA'>('HIRAGANA');
  if (!data) return <Loading error={error} />;
  const list = data.kana.filter((k: any) => k.script === script);
  const count = (s: string) => list.filter((k: any) => k.status === s).length;
  return (
    <>
      <h1>Kana</h1>
      <div className="wrap" role="group" aria-label="Escrita">
        {(['HIRAGANA', 'KATAKANA'] as const).map((s) => (
          <button key={s} type="button" className={`btn ${script === s ? 'sel' : ''}`} aria-pressed={script === s} onClick={() => setScript(s)}>
            {s === 'HIRAGANA' ? 'Hiragana' : 'Katakana'}
          </button>
        ))}
      </div>
      <p className="mut">
        {count('MASTERED')} dominadas · {count('REVIEWING')} revisando · {count('LEARNING')} aprendendo · {count('NOT_STARTED')} não começadas.
        As letras entram aqui quando você conclui as lições de kana na trilha.
      </p>
      {KINDS.map(([kind, title]) => {
        const items = list.filter((k: any) => k.kind === kind);
        if (!items.length) return null;
        return (
          <section key={kind} className="card stack">
            <h2>{title}</h2>
            <div className="kana-grid">
              {items.map((k: any) => (
                <div key={k.id} className={`kana-cell ${k.status}`} title={`${k.romaji_reference ?? ''}: ${ST[k.status]}`}>
                  <Ja>{k.character}</Ja>
                  <small>{k.romaji_reference}{k.status === 'MASTERED' ? ' ✓' : ''}</small>
                  <span className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{ST[k.status]}</span>
                </div>
              ))}
            </div>
          </section>
        );
      })}
      <section className="card stack">
        <h2>Como treinar a escrita</h2>
        <p>Pegue papel quadriculado. Escreva cada letra 10 vezes seguindo a ordem dos traços e leia em voz alta a cada vez. Depois escreva de memória e confira aqui.</p>
      </section>
    </>
  );
}
