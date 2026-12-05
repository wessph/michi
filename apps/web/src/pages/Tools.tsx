// Prática: free tools outside the trail order (approved design). Speech uses the browser voice; recordings stay on the device.
import { useRef, useState } from 'react';
import { api } from '../api';
import { Link } from '../router';
import { say, useLoad } from '../components/ui';

const TABS = ['Escuta e shadowing', 'Leitura', 'Conjugador', 'Partículas', 'Contadores e números'];
const VERBS: Record<string, [string, string[]]> = {
  たべる: ['grupo 1', ['たべます', 'たべました', 'たべません', 'たべて', 'たべない', 'たべたい', 'たべられる', 'たべよう', 'たべたら']],
  のむ: ['grupo 5', ['のみます', 'のみました', 'のみません', 'のんで', 'のまない', 'のみたい', 'のめる', 'のもう', 'のんだら']],
  いく: ['grupo 5 · exceção na forma て', ['いきます', 'いきました', 'いきません', 'いって', 'いかない', 'いきたい', 'いける', 'いこう', 'いったら']],
  する: ['irregular', ['します', 'しました', 'しません', 'して', 'しない', 'したい', 'できる', 'しよう', 'したら']],
};
const FORMS = ['Educado', 'Passado', 'Negativo', 'Forma て', 'Negativo curto', 'Querer', 'Potencial (módulo 4)', 'Volitiva (módulo 4)', 'Condicional たら (módulo 4)'];
const PARTICLES: Record<string, [string, string]> = {
  で: ['こうえん で はしります。', 'Corro no parque (local da ação).'],
  に: ['こうえん に いきます。', 'Vou para o parque (destino).'],
  と: ['ともだち と いきます。', 'Vou com um amigo (companhia).'],
  を: ['すし を たべます。', 'Como sushi (objeto).'],
};
const COUNTERS: [string, string, string][] = [
  ['〜つ', 'coisas', 'ひとつ ふたつ みっつ よっつ'],
  ['〜人', 'pessoas', 'ひとり ふたり さんにん よにん'],
  ['〜本', 'objetos longos', 'いっぽん にほん さんぼん'],
  ['〜まい', 'objetos finos', 'いちまい にまい さんまい'],
  ['〜さつ', 'livros', 'いっさつ にさつ さんさつ'],
  ['〜かい', 'vezes', 'いっかい にかい さんかい'],
  ['〜じ', 'horas do relógio', 'いちじ にじ さんじ よじ'],
];
const FALLBACK = { jp: 'すみません、えきは どこですか。', pt: 'Com licença, onde fica a estação?' };

export function Tools() {
  const [tab, setTab] = useState(0);
  return (
    <>
      <div><h1>Prática</h1><p className="mut">Ferramentas livres, fora da ordem da trilha.</p></div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {TABS.map((n, i) => <button key={n} type="button" className={tab === i ? 'btn sel' : 'btn'} aria-pressed={tab === i} onClick={() => setTab(i)}>{n}</button>)}
      </div>
      {tab === 0 && <Shadowing />}
      {tab === 1 && <Reading />}
      {tab === 2 && <Conjugator />}
      {tab === 3 && <Particles />}
      {tab === 4 && <Counters />}
      <section className="card col">
        <h2>Módulo de viagem</h2>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['Hotel', 'Restaurante', 'Trem e estação', 'Compras', 'Emergências', 'Números e dinheiro'].map((t) => <span key={t} className="tag">{t}</span>)}
        </div>
        <p className="small mut">Em preparação. Os cenários vão usar as suas frases de viagem e do hotel.</p>
      </section>
    </>
  );
}

function Shadowing() {
  const { data } = useLoad(() => api.get('/v1/library'));
  const phrases = (data?.items ?? []).filter((i: any) => i.type === 'Frase');
  const [n, setN] = useState(0);
  const [show, setShow] = useState(false);
  const [rec, setRec] = useState<'idle' | 'rec' | 'done' | 'off'>('idle');
  const [url, setUrl] = useState<string | null>(null);
  const mr = useRef<MediaRecorder | null>(null);
  const p = phrases.length ? phrases[n % phrases.length] : { ...FALLBACK, audio_url: null };

  function play() {
    if (p.audio_url) void new Audio(p.audio_url).play();
    else say(p.jp);
  }
  async function record() {
    if (rec === 'rec') { mr.current?.stop(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (url) URL.revokeObjectURL(url);
        setUrl(URL.createObjectURL(new Blob(chunks, { type: r.mimeType })));
        setRec('done');
      };
      mr.current = r;
      r.start();
      setRec('rec');
    } catch {
      setRec('off');
    }
  }

  return (
    <section className="card col">
      <h2>Escute, repita por cima, compare</h2>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="button" className="btn pri" onClick={play}>Tocar frase</button>
        <button type="button" className="btn" onClick={record}>{rec === 'rec' ? 'Parar a gravação' : 'Gravar minha voz'}</button>
        {url && <button type="button" className="btn" onClick={() => void new Audio(url).play()}>Ouvir minha voz</button>}
        <button type="button" className="btn" onClick={() => setShow(!show)}>{show ? 'Esconder texto' : 'Mostrar texto'}</button>
        {phrases.length > 1 && <button type="button" className="btn" onClick={() => { setN(n + 1); setShow(false); }}>Outra frase</button>}
      </div>
      {show && (<><div className="jp">{p.jp}</div><p className="mut">{p.pt}</p></>)}
      {rec === 'off' && <p className="err">Não foi possível usar o microfone. Confira a permissão do navegador.</p>}
      <p className="mut small">
        A gravação fica só neste aparelho; nada é enviado. {p.audio_url ? 'Áudio gravado com voz sintética.' : 'Sem áudio gravado para esta frase: toca a voz do navegador.'} As
        frases vêm das lições que você já abriu.
      </p>
    </section>
  );
}

function Reading() {
  const [furi, setFuri] = useState(true);
  const R = ({ k, r }: { k: string; r: string }) => (furi ? <ruby>{k}<rt>{r}</rt></ruby> : <>{k}</>);
  return (
    <section className="card col">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
        <h2>Leitura graduada: Meu dia</h2>
        <button type="button" className="btn" onClick={() => setFuri(!furi)}>{furi ? 'Esconder furigana' : 'Mostrar furigana'}</button>
      </div>
      <div className="jp" lang="ja" style={{ lineHeight: 2.4 }}>
        <R k="今日" r="きょう" />は ７じに おきました。<R k="朝" r="あさ" />ごはんを <R k="食" r="た" />べて、<R k="大学" r="だいがく" />に <R k="行" r="い" />きました。
      </div>
      <details>
        <summary style={{ cursor: 'pointer' }}><b>Pergunta:</b> aonde a pessoa foi depois do café da manhã?</summary>
        <p>Para a universidade (大学に 行きました).</p>
      </details>
      <button type="button" className="btn" style={{ alignSelf: 'flex-start' }} onClick={() => say('きょうは しちじに おきました。あさごはんを たべて、だいがくに いきました。')}>Ouvir o texto</button>
      <p className="small mut">Texto de amostra. Mais textos graduados chegam com os módulos 2 a 4.</p>
    </section>
  );
}

function Conjugator() {
  const [v, setV] = useState('たべる');
  const [group, forms] = VERBS[v]!;
  return (
    <section className="card col">
      <h2>Conjugador</h2>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {Object.keys(VERBS).map((x) => <button key={x} type="button" className={v === x ? 'btn sel jp' : 'btn jp'} onClick={() => setV(x)}>{x}</button>)}
      </div>
      <span className="tag" style={{ alignSelf: 'flex-start' }}>{group}</span>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(170px,1fr))', gap: 10 }}>
        {forms.map((f, i) => (
          <button key={f} type="button" className="btn" onClick={() => say(f)} style={{ flexDirection: 'column', gap: 0, padding: 10 }}>
            <span className="mut small">{FORMS[i]}</span><span className="jp">{f}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function Particles() {
  const [p, setP] = useState('で');
  const [jp, pt] = PARTICLES[p]!;
  return (
    <section className="card col">
      <h2>Laboratório de partículas</h2>
      <p className="small mut">Para consultar e ouvir. As questões de partícula no formato do JLPT ficam no Treino JLPT.</p>
      <Link className="btn" to="/treino-jlpt" style={{ alignSelf: 'flex-start' }}>Abrir o Treino JLPT</Link>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {Object.keys(PARTICLES).map((x) => <button key={x} type="button" className={p === x ? 'btn sel jp' : 'btn jp'} style={{ minWidth: 64 }} onClick={() => setP(x)}>{x}</button>)}
      </div>
      <div className="jp">{jp}</div>
      <p>{pt}</p>
      <button type="button" className="btn" style={{ alignSelf: 'flex-start' }} onClick={() => say(jp)}>Ouvir</button>
    </section>
  );
}

function Counters() {
  return (
    <section className="card col">
      <h2>Contadores</h2>
      {COUNTERS.map(([c, u, l]) => (
        <div key={c} style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', borderBottom: '1px solid var(--line)', paddingBottom: 8 }}>
          <span className="jp" style={{ minWidth: 90 }}>{c}</span>
          <span style={{ flex: '1 1 130px' }}>{u}</span>
          <button type="button" className="btn" lang="ja" onClick={() => say(l)} style={{ whiteSpace: 'normal', padding: '6px 14px' }}>{l}</button>
        </div>
      ))}
    </section>
  );
}
