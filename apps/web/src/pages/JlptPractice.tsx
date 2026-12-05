// Treino JLPT: choice and ordering questions by JLPT section, with a separate score per section (approved design).
import { useState } from 'react';
import { api } from '../api';
import { Exercise } from '../components/Exercise';
import { Loading, useLoad } from '../components/ui';

const NAMES: Record<string, string> = { voc: 'Vocabulário', gra: 'Gramática e leitura', esc: 'Escuta' };
const DESCS: Record<string, string> = {
  voc: 'Seção de vocabulário (20 min na prova): leitura de kanji, ortografia, expressões pelo contexto e paráfrases.',
  gra: 'Seção de gramática e leitura (40 min): forma gramatical, ordenar a frase, gramática do texto, textos curtos e médios, avisos.',
  esc: 'Seção de escuta (30 min): por tarefa, pontos importantes, expressões e resposta rápida. A transcrição só aparece depois da resposta.',
};

export function JlptPractice() {
  const { data, error } = useLoad(() => api.get('/v1/jlpt-practice'));
  const [tab, setTab] = useState('voc');
  const [done, setDone] = useState<Record<string, Record<string, boolean>>>({});
  if (!data) return <Loading error={error} />;
  const sec = data.sections.find((s: any) => s.key === tab);
  const ids: string[] = sec.exercise_ids;

  return (
    <>
      <div>
        <h1>Treino JLPT</h1>
        <p className="mut">Questões no formato do JLPT N5, separadas por seção. Nas lições você continua digitando frases; aqui você escolhe, completa, ordena, lê avisos e ouve.</p>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }} role="tablist">
        {Object.entries(NAMES).map(([k, n]) => (
          <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? 'btn sel' : 'btn'} onClick={() => setTab(k)}>{n}</button>
        ))}
      </div>
      <p className="mut small">{DESCS[tab]}</p>
      {ids.length === 0 ? (
        <section className="card col">
          <h2>Ainda não há questões desta seção</h2>
          <p className="mut">As questões vêm das lições que você já liberou. Elas aparecem aqui conforme você avança na trilha e o conteúdo novo é escrito.</p>
        </section>
      ) : (
        ids.map((id) => (
          <Exercise key={id} id={id} onResult={(r) => setDone((d) => ({ ...d, [tab]: { ...d[tab], [id]: r.correct } }))} />
        ))
      )}
      <section className="card col">
        <h2>Resultado por seção</h2>
        {data.sections.map((s: any) => {
          const r = Object.values(done[s.key] ?? {});
          return (
            <div key={s.key} style={{ display: 'flex', justifyContent: 'space-between', gap: 10, borderBottom: '1px solid var(--line)', paddingBottom: 8 }}>
              <span>{NAMES[s.key]}</span>
              <b>{r.length ? `${r.filter(Boolean).length} de ${r.length}` : s.exercise_ids.length ? '—' : 'sem questões'}</b>
            </div>
          );
        })}
        <p className="small mut">
          Cada seção é medida em separado, como no JLPT, que exige mínimo em conhecimento linguístico e leitura e em escuta. A porcentagem daqui não vira
          nota oficial.
        </p>
      </section>
    </>
  );
}
