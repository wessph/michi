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
      <h1>Tutor IA</h1>
      <p className="mut">Pergunte sobre o que você estudou. O tutor explica; quem corrige os exercícios é sempre o app.</p>
      {!status.data.enabled && <p className="card">O tutor está desligado nesta instalação. O resto do app funciona normalmente.</p>}
      <div className="stack" aria-live="polite">
        {turns.map((t, i) =>
          t.role === 'user' ? (
            <p key={i} className="card" style={{ alignSelf: 'flex-end', background: 'var(--soft)', maxWidth: '85%' }}>{t.text}</p>
          ) : t.role === 'off' ? (
            <p key={i} className="card mut">{t.text}</p>
          ) : (
            <Answer key={i} r={t.response} />
          ),
        )}
        <div ref={end} />
      </div>
      {err && <p className="err" role="alert">{err}</p>}
      {status.data.enabled && (
        <form className="stack" onSubmit={(e) => { e.preventDefault(); void send(); }}>
          <label className="f">
            Sua pergunta
            <textarea
              className="inp"
              rows={3}
              maxLength={800}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing && e.keyCode !== 229) { e.preventDefault(); void send(); }
              }}
              style={{ fontSize: 18, fontFamily: 'inherit' }}
            />
          </label>
          <div><button className="btn pri" disabled={busy || !q.trim()}>{busy ? 'Pensando…' : 'Perguntar'}</button></div>
        </form>
      )}
    </>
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
