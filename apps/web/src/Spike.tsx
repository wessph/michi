// Etapa 0: tela provisória que prova React + tipos do contrato + API. Sai na etapa 4.
import { useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import type { CorrectionResult } from '@michi/contract';

export function Spike() {
  const [texto, setTexto] = useState('');
  const [resultado, setResultado] = useState<CorrectionResult | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const compondo = useRef(false);

  async function enviar(e?: FormEvent) {
    e?.preventDefault();
    if (compondo.current) return; // nunca envia no meio da composição do IME
    setErro(null);
    const r = await fetch('/v1/_spike/correct', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ raw_input: texto }),
    });
    if (!r.ok) {
      setErro(`Erro ${r.status}`);
      return;
    }
    setResultado((await r.json()) as CorrectionResult);
  }

  function tecla(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && (e.nativeEvent.isComposing || compondo.current)) e.preventDefault();
  }

  return (
    <main style={{ maxWidth: 560, margin: '48px auto', fontFamily: 'system-ui, sans-serif', padding: 16 }}>
      <h1>Michi: teste do corretor</h1>
      <p>Traduza: <b>Eu sou estudante.</b></p>
      <form onSubmit={enviar}>
        <input
          lang="ja"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onCompositionStart={() => (compondo.current = true)}
          onCompositionEnd={() => (compondo.current = false)}
          onKeyDown={tecla}
          style={{ fontSize: 24, width: '100%', padding: 8 }}
          aria-label="Resposta em japonês"
        />
        <button type="submit" style={{ marginTop: 12, fontSize: 18 }}>Corrigir</button>
      </form>
      {erro && <p role="alert">{erro}</p>}
      {resultado && (
        <section aria-live="polite" style={{ marginTop: 24 }}>
          <p><b>{resultado.is_correct ? 'Certo' : 'Ainda não'}</b> ({resultado.result_code})</p>
          {resultado.feedback_pt && <p>{resultado.feedback_pt}</p>}
          <p>Forma de referência: {resultado.canonical_answer}</p>
          <ul>
            {resultado.slot_results.map((s) => (
              <li key={s.slot_id}>{s.slot_id}: {s.status}</li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
