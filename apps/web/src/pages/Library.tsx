// Biblioteca: everything from the lessons you opened, searchable, plus your source materials (approved design).
import { useState } from 'react';
import { api } from '../api';
import { Link } from '../router';
import { Loading, say, useLoad } from '../components/ui';
import { kanaToRomaji } from '../romaji';

const FILTERS = ['Tudo', 'Palavra', 'Kanji', 'Gramática', 'Frase'];
const MATERIALS: [string, string][] = [
  ['Nihongo Easy 1 a 4', 'Módulos 1 a 4'],
  ['Provas de revisão e resumos', 'Modelo das provas'],
  ['Tabela de Hiragana, kana', 'Módulo 0'],
  ['Lista Kanji N5', 'Trilha de kanji'],
  ['Partículas, adjetivos, números', 'Guias de consulta'],
  ['Viagem, hotel, frases úteis', 'Módulo de viagem e cenários do tutor'],
  ['Marugoto A2 e MP3', 'Escuta e conversação'],
];
const plain = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function Library() {
  const { data, error } = useLoad(() => api.get('/v1/library'));
  const [q, setQ] = useState('');
  const [f, setF] = useState('Tudo');
  if (!data) return <Loading error={error} />;
  const term = plain(q.trim());
  const items = data.items.filter((i: any) => (f === 'Tudo' || i.type === f) && (!term || plain(`${i.jp} ${i.reading ?? ''} ${i.pt} ${i.reading ? kanaToRomaji(i.reading) : ''}`).includes(term)));

  return (
    <>
      <div><h1>Biblioteca</h1><p className="mut">Tudo que você já viu, pesquisável, mais os seus materiais.</p></div>
      <input className="inp" aria-label="Buscar" placeholder="Buscar em japonês ou português" value={q} onChange={(e) => setQ(e.target.value)} />
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {FILTERS.map((n) => <button key={n} type="button" className={f === n ? 'btn sel' : 'btn'} aria-pressed={f === n} onClick={() => setF(n)}>{n}</button>)}
      </div>
      {data.items.length === 0 ? (
        <section className="card col">
          <h2>Sua biblioteca começa na primeira lição</h2>
          <p className="mut">As palavras, os kanji, as gramáticas e as frases de cada lição que você abrir aparecem aqui.</p>
          <Link className="btn pri" to="/trilha" style={{ alignSelf: 'flex-start' }}>Abrir a trilha</Link>
        </section>
      ) : items.length === 0 ? (
        <p className="mut">Nada encontrado para essa busca.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 12 }}>
          {items.map((i: any) => (
            <div key={i.id} className="card col">
              <span className="tag" style={{ alignSelf: 'flex-start' }}>{i.type}</span>
              <div className="jp" lang="ja">{i.jp}</div>
              {i.reading && i.reading !== i.jp && <div className="small mut" lang="ja">{i.reading}</div>}
              <div className="mut">{i.pt}</div>
              <button type="button" className="btn" onClick={() => (i.audio_url ? void new Audio(i.audio_url).play() : say(i.reading || i.jp))}>Ouvir</button>
            </div>
          ))}
        </div>
      )}
      <section className="card col">
        <h2>Meus materiais</h2>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead><tr><th>Arquivo</th><th>Entra na plataforma como</th></tr></thead>
            <tbody>{MATERIALS.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="small mut">Os materiais servem de referência: as frases do app são escritas do zero e citam a fonte.</p>
      </section>
    </>
  );
}
