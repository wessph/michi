// Progresso e ajustes (approved design): week activity, mastery per skill, language, daily goal, preferences,
// plus the teacher queue and data export.
import { useState } from 'react';
import { api } from '../api';
import { Ja, Loading, useLoad } from '../components/ui';
import { RESULT_PT } from '../components/Exercise';

const SKILL: Record<string, string> = { KANA: 'Kana', KANJI_RECOGNITION: 'Kanji', READING: 'Leitura', MEANING: 'Vocabulário', GRAMMAR: 'Gramática', PRODUCTION: 'Produção', LISTENING: 'Escuta' };
const GOALS = [15, 20, 30, 45, 60, 90];
export const PREFS = { romaji: 'michi-pref-romaji', converter: 'michi-romaji' };

function Pref({ name, storage }: { name: string; storage: string }) {
  const [on, setOn] = useState(() => localStorage.getItem(storage) === '1');
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
      <span>{name}</span>
      <button type="button" className={on ? 'btn sel' : 'btn'} aria-pressed={on} onClick={() => { localStorage.setItem(storage, on ? '0' : '1'); setOn(!on); }}>{on ? 'Ligado' : 'Desligado'}</button>
    </div>
  );
}

export function Progress() {
  const p = useLoad(() => api.get('/v1/progress'));
  const q = useLoad(() => api.get('/v1/review-queue'));
  const [goal, setGoal] = useState<number | null>(null);
  if (!p.data) return <Loading error={p.error} />;
  const week = p.data.week as { weekday: string; attempts: number }[];
  const max = Math.max(1, ...week.map((d) => d.attempts));
  const currentGoal = goal ?? p.data.daily_goal_minutes;

  return (
    <>
      <h1>Progresso e ajustes</h1>
      <div className="row">
        <section className="card col" style={{ flex: '1 1 320px' }}>
          <h2>Exercícios na semana</h2>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end', minHeight: 150 }} role="img" aria-label={week.map((d) => `${d.weekday}: ${d.attempts}`).join(', ')}>
            {week.map((d, i) => (
              <div key={i} style={{ flex: 1, textAlign: 'center' }}>
                <div className="small">{d.attempts}</div>
                <div style={{ height: Math.round((d.attempts / max) * 110) + 4, background: 'var(--pri)', borderRadius: '6px 6px 0 0' }} />
                <div className="mut small">{d.weekday}</div>
              </div>
            ))}
          </div>
          <p className="small mut">Respostas de exercícios por dia, sem contar provas.</p>
        </section>
        <section className="card col" style={{ flex: '1 1 320px' }}>
          <h2>Domínio por habilidade</h2>
          {p.data.skills.map((s: any) => {
            const pct = s.mastery_index === null ? null : Math.round(s.mastery_index * 100);
            return (
              <div key={s.skill_type}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                  <span>{SKILL[s.skill_type]}</span>
                  <b>{pct === null ? 'Dados insuficientes' : `${pct}%`}</b>
                </div>
                <div className="bar"><div style={{ width: `${pct ?? 0}%` }} /></div>
                <span className="small mut">
                  {s.attempts === 0 ? 'nenhuma tentativa'
                    : pct === null ? `${s.attempts} ${s.attempts === 1 ? 'tentativa' : 'tentativas'}; o índice aparece a partir de 10`
                    : `acerto recente ${Math.round(s.recent_accuracy * 100)}%${s.retention_estimate != null ? `, retenção ${Math.round(s.retention_estimate * 100)}%` : ''}, ${s.attempts} tentativas`}
                </span>
              </div>
            );
          })}
          <p className="small mut">Índice interno e experimental: mistura acerto recente e retenção. Não é nota do JLPT. Escuta e leitura nunca ficam escondidas na média.</p>
        </section>
      </div>
      <section className="card col">
        <h2>Idioma</h2>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="btn sel"><span lang="ja">日本語</span>&nbsp;· Japonês</button>
          <button type="button" className="btn" disabled>English · em breve</button>
        </div>
      </section>
      <section className="card col">
        <h2>Meta diária</h2>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {GOALS.map((m) => (
            <button key={m} type="button" className={currentGoal === m ? 'btn sel' : 'btn'} aria-pressed={currentGoal === m}
              onClick={async () => { await api.put('/v1/settings/goal', { daily_goal_minutes: m }); setGoal(m); }}>{m} min</button>
          ))}
        </div>
      </section>
      <section className="card col">
        <h2>Preferências</h2>
        <Pref name="Mostrar romaji no vocabulário das lições" storage={PREFS.romaji} />
        <Pref name="Converter romaji em kana no campo de resposta" storage={PREFS.converter} />
        <p className="small mut">Ficam salvas neste aparelho.</p>
      </section>
      <section className="card col">
        <h2>Para o professor conferir</h2>
        {!q.data ? <Loading error={q.error} /> : q.data.needs_review.length + q.data.flags.length === 0 ? (
          <p className="mut">Nada pendente.</p>
        ) : (
          <ul className="stack" style={{ paddingLeft: 18 }}>
            {q.data.flags.map((f: any) => (
              <li key={f.flag_id}>
                {f.kind === 'TYPO' ? 'Erro de digitação' : 'Minha resposta também está certa'}: <Ja className="">{f.raw_input}</Ja>
                <span className="small mut"> (referência: <span lang="ja">{f.canonical_answer}</span>; {f.prompt_pt})</span>
              </li>
            ))}
            {q.data.needs_review.map((a: any) => (
              <li key={a.attempt_id}>
                {RESULT_PT[a.result_code]}: <Ja className="">{a.raw_input}</Ja>
                <span className="small mut"> (referência: <span lang="ja">{a.canonical_answer}</span>; {a.prompt_pt})</span>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="card col">
        <h2>Seus dados</h2>
        <p className="mut">Baixe tudo o que você fez no app (tentativas, revisões, provas) em um arquivo JSON.</p>
        <a className="btn" href="/v1/export" download="michi-export.json" style={{ alignSelf: 'flex-start' }}>Exportar meus dados</a>
      </section>
    </>
  );
}
