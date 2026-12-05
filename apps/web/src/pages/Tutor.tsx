import { useEffect, useRef, useState } from 'react';
import { api, ApiError } from '../api';
import { Ja, Loading, useLoad } from '../components/ui';

interface Turn { role: 'user' | 'assistant' | 'off'; text?: string; response?: any }

export function Tutor() {
  const status = useLoad(() => api.get('/v1/tutor/status'));
  const attempt = useRef(new URLSearchParams(location.search).get('tentativa'));
  const [conversation, setConversation] = useState<string | undefined>();
  const [turns, setTurns] = useState<Turn[]>([]);
  const [q, setQ] = useState(attempt.current ? 'Por que minha resposta está errada?' : '');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => end.current?.scrollIntoView({ block: 'end' }), [turns.length]);

  if (!status.data) return <Loading error={status.error} />;

  async function send() {
    const question = q.trim();
    if (!question || busy) return;
    setBusy(true);
    setErr(null);
    setTurns((t) => [...t, { role: 'user', text: question }]);
    setQ('');
    try {
      const r = await api.post('/v1/tutor/ask', { question, conversation_id: conversation, ...(attempt.current ? { attempt_id: attempt.current } : {}) });
      attempt.current = null;
      setConversation(r.conversation_id);
      setTurns((t) => [...t, r.available ? { role: 'assistant', response: r.response } : { role: 'off', text: r.message }]);
    } catch (e) {
      setErr(e instanceof ApiError ? e.message : 'Não foi possível perguntar.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div>
        <h1>Tutor IA</h1>
        <p className="mut">Dúvidas sobre o que você estudou e comentários sobre as frases que você inventa. O tutor explica com base nas lições; quem corrige os exercícios é sempre o app.</p>
      </div>
      {!status.data.enabled && <p className="card">O tutor está desligado nesta instalação. O resto do app funciona normalmente.</p>}
      <div className="row">
        <section className="card col" style={{ flex: '1 1 420px' }}>
          <h2>Pergunte ao tutor</h2>
          <div className="col" aria-live="polite">
            {turns.length === 0 && <p className="mut">Exemplos: “Quando uso は e quando uso が?”, “Qual a diferença entre あります e います?”</p>}
            {turns.map((t, i) =>
              t.role === 'user' ? (
                <p key={i} className="card" style={{ alignSelf: 'flex-end', background: 'var(--soft)', maxWidth: '85%' }}>{t.text}</p>
              ) : t.role === 'off' ? (
                <p key={i} className="card mut" style={{ background: 'var(--bg)' }}>{t.text}</p>
              ) : (
                <Answer key={i} r={t.response} />
              ),
            )}
            <div ref={end} />
          </div>
          {err && <p className="err" role="alert">{err}</p>}
          {status.data.enabled && (
            <form className="col" onSubmit={(e) => { e.preventDefault(); void send(); }}>
              <textarea
                className="inp"
                aria-label="Sua pergunta"
                placeholder="Escreva sua pergunta"
                rows={2}
                maxLength={800}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing && e.keyCode !== 229) { e.preventDefault(); void send(); }
                }}
                style={{ fontFamily: 'inherit' }}
              />
              <button className="btn pri" disabled={busy || !q.trim()} style={{ alignSelf: 'flex-start' }}>{busy ? 'Pensando…' : 'Enviar'}</button>
            </form>
          )}
        </section>
        {status.data.enabled && <Sentence />}
      </div>
    </>
  );
}

/** "Comentar minha frase": the tutor comments a sentence the learner wrote. Its version is a suggestion, never a grade. */
function Sentence() {
  const [s, setS] = useState('');
  const [busy, setBusy] = useState(false);
  const [out, setOut] = useState<any>(null);
  async function ask() {
    if (!s.trim() || busy) return;
    setBusy(true);
    setOut(null);
    try {
      const r = await api.post('/v1/tutor/ask', { question: `Comente esta frase que eu escrevi em japonês: 「${s.trim()}」. Ela está natural? Como ficaria melhor?` });
      setOut(r.available ? r.response : { off: r.message });
    } catch (e) {
      setOut({ off: e instanceof ApiError ? e.message : 'Não foi possível pedir o comentário.' });
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="card col" style={{ flex: '1 1 300px' }}>
      <h2>Comentar minha frase</h2>
      <textarea className="inp jp" lang="ja" aria-label="Sua frase em japonês" placeholder="きのう すしを たべます。" rows={2} maxLength={200} value={s}
        onChange={(e) => setS(e.target.value)} style={{ background: 'var(--bg)', fontSize: 24 }} />
      <button type="button" className="btn pri" disabled={busy || !s.trim()} onClick={ask}>{busy ? 'Pensando…' : 'Pedir comentário'}</button>
      {out?.off && <p className="mut">{out.off}</p>}
      {out && !out.off && (
        <>
          {out.corrected_japanese && <div className="card" style={{ background: 'var(--soft)' }}><span className="small mut">Sugestão do tutor (não é a correção oficial)</span><div className="jp" lang="ja">{out.corrected_japanese}</div></div>}
          <p><b>Por quê:</b> {out.explanation_pt || out.answer_pt}</p>
          {out.grammar_status === 'INSUFFICIENT_EVIDENCE' && <p className="small"><span className="tag">sem base</span> O tutor não achou isso no conteúdo do curso. Confirme com o professor.</p>}
        </>
      )}
      <p className="small mut">É um comentário, não a correção oficial. Se a frase usar algo que você ainda não estudou, o tutor avisa; quando não tiver certeza, diz isso em vez de inventar uma regra.</p>
    </section>
  );
}

function Answer({ r }: { r: any }) {
  return (
    <section className="card stack" aria-label="Resposta do tutor">
      <p><strong>{r.answer_pt}</strong></p>
      <p>{r.explanation_pt}</p>
      {r.corrected_japanese && <p>Sugestão do tutor (não é a correção oficial): <Ja className="jp">{r.corrected_japanese}</Ja></p>}
      {r.scope_status === 'OUT_OF_SCOPE' && <p className="small"><span className="tag">fora do N5</span> Assunto para mais tarde.</p>}
      {r.grammar_status === 'INSUFFICIENT_EVIDENCE' && <p className="small"><span className="tag">sem base</span> O tutor não achou isso no conteúdo do curso. Confirme com o professor.</p>}
      {r.unreviewed_evidence && <p className="small"><span className="tag">não revisado</span> A explicação usa conteúdo que o professor ainda não revisou.</p>}
      {r.suggested_next_step && <p className="small mut">Próximo passo: {r.suggested_next_step}</p>}
      {r.evidence_refs?.length > 0 && <p className="small mut">Base: {r.evidence_refs.map((e: any) => e.title).join('; ')}</p>}
    </section>
  );
}
