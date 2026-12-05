// Kanji: the 1000 most used kanji in groups of 50 (N5 and N4 first, then by frequency), with mastery from the review
// cards, readings, example words and one example sentence per word. Ported from the Kanji design screen (v8).
import { useMemo, useState } from 'react';
import { api } from '../api';
import { Exercise } from '../components/Exercise';
import { Badge, Loading, say, useLoad } from '../components/ui';

const LEVEL_TXT: Record<string, string> = { NOT_STARTED: 'sem estudo', LEARNING: 'vendo', REVIEWING: 'quase', MASTERED: 'dominado' };
const READ_TXT: Record<string, string> = { ON: 'leitura on', KUN: 'leitura kun', SPECIAL: 'leitura especial' };
const PRACTICE_SIZE = 12;
const shuffle = <T,>(a: T[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((p) => p[1]);

export function Kanji() {
  const { data, error } = useLoad(() => api.get('/v1/kanji'));
  const [groupId, setGroupId] = useState<string | null>(null);
  const gid = groupId ?? data?.groups?.[0]?.id ?? null;
  if (!data) return <Loading error={error} />;
  if (!gid) {
    return (
      <>
        <div><h1>Kanji</h1></div>
        <section className="card col"><h2>Os grupos de kanji ainda não foram importados</h2><p className="mut">Rode a importação do conteúdo para ver os 1000 kanji aqui.</p></section>
      </>
    );
  }
  return <KanjiGroup key={gid} groups={data.groups} gid={gid} onGroup={setGroupId} />;
}

function KanjiGroup({ groups, gid, onGroup }: { groups: any[]; gid: string; onGroup: (id: string) => void }) {
  const { data, error } = useLoad(() => api.get(`/v1/kanji/groups/${gid}`), [gid]);
  const [i, setI] = useState(0);
  const [showReading, setShowReading] = useState(false);
  const [practice, setPractice] = useState<string[] | null>(null);
  const [pi, setPi] = useState(0);
  const g = groups.find((x) => x.id === gid);
  const k = data?.kanji?.[i];
  const sentence = useMemo(() => k?.words.flatMap((w: any) => w.examples)[0] ?? null, [k]);

  return (
    <>
      <div>
        <h1>Kanji</h1>
        <p className="mut">Os 1000 kanji mais usados e os que aparecem nas lições, em {groups.length} grupos de até 50: primeiro os do N5 e do N4, depois por frequência. Cada kanji traz significados, leituras, palavras do dia a dia e, quando há, uma frase de exemplo.</p>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <label className="small mut" htmlFor="grupo">Grupo</label>
        <select id="grupo" className="btn" value={gid} onChange={(e) => { setPractice(null); onGroup(e.target.value); }} style={{ minWidth: 220 }}>
          {groups.map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}
        </select>
        <span className="tag">{g ? `${g.studying} de ${g.total} em estudo` : ''}</span>
        <button type="button" className="btn pri" disabled={!data?.exercise_ids?.length}
          onClick={() => { setPractice(shuffle<string>(data.exercise_ids).slice(0, PRACTICE_SIZE)); setPi(0); }}>Praticar este grupo</button>
      </div>
      {practice && (
        <section className="card col" aria-label="Treino do grupo">
          {pi < practice.length ? (
            <>
              <span className="small mut">Questão {pi + 1} de {practice.length}</span>
              <Exercise key={practice[pi]} id={practice[pi]!} nextLabel={pi + 1 < practice.length ? 'Próxima' : 'Terminar'} onDone={() => setPi(pi + 1)} />
            </>
          ) : (
            <>
              <h2>Treino concluído</h2>
              <p className="mut">Os kanji que você praticou entram na sua revisão.</p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button type="button" className="btn pri" onClick={() => { setPractice(shuffle<string>(data.exercise_ids).slice(0, PRACTICE_SIZE)); setPi(0); }}>Praticar de novo</button>
                <button type="button" className="btn" onClick={() => setPractice(null)}>Fechar o treino</button>
              </div>
            </>
          )}
        </section>
      )}
      {!data ? <Loading error={error} /> : (
        <div className="row">
          <section className="card col" style={{ flex: '1 1 340px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(48px,1fr))', gap: 6 }}>
              {data.kanji.map((x: any, j: number) => {
                const sel = j === i;
                const bg = x.status === 'LEARNING' || x.status === 'REVIEWING' ? 'var(--soft)' : 'var(--paper)';
                return (
                  <button key={x.id} type="button" className="btn" aria-label={`${x.character}, ${LEVEL_TXT[x.status]}`} aria-pressed={sel}
                    onClick={() => { setI(j); setShowReading(false); }}
                    style={{ flexDirection: 'column', gap: 0, padding: '4px 0', background: bg, border: sel ? '3px solid var(--acc)' : '1px solid var(--line)', borderBottom: x.status === 'MASTERED' ? '5px solid var(--ok)' : sel ? '3px solid var(--acc)' : '1px solid var(--line)' }}>
                    <span className="kj" style={{ fontSize: 26, lineHeight: 1.3 }}>{x.character}</span>
                    <span className="mut" style={{ fontSize: 11, maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', padding: '0 2px' }}>{x.meanings_pt[0]}</span>
                  </button>
                );
              })}
            </div>
            <p className="mut small">Linha verde embaixo: dominado. Fundo tingido: em estudo. Os kanji entram na sua revisão quando você pratica o grupo.</p>
          </section>
          {k && (
            <section className="card col" style={{ flex: '1 1 340px' }}>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
                <span className="kj" style={{ fontSize: 88, lineHeight: 1 }}>{k.character}</span>
                <div className="col" style={{ gap: 4 }}>
                  <h2>{k.meanings_pt.join(', ')}</h2>
                  <span className="small mut">{k.stroke_count ? `${k.stroke_count} traços · ` : ''}{data.title}</span>
                  <Badge badge={k.review_badge} />
                  <button type="button" className="btn" onClick={() => say(k.words.map((w: any) => w.reading_kana).join('、'))} style={{ alignSelf: 'flex-start' }}>Ouvir as palavras</button>
                </div>
              </div>
              <div className="row" style={{ gap: 12 }}>
                <div className="col" style={{ flex: '1 1 140px', gap: 2 }}><span className="small mut">Leitura on (de origem chinesa)</span><span className="jp">{k.on_readings.join('、') || 'nenhuma'}</span></div>
                <div className="col" style={{ flex: '1 1 140px', gap: 2 }}><span className="small mut">Leitura kun (japonesa)</span><span className="jp">{k.kun_readings.join('、') || 'nenhuma'}</span></div>
              </div>
              <h3>Palavras</h3>
              {k.words.map((w: any) => (
                <div key={w.written_form} style={{ display: 'flex', gap: 12, alignItems: 'baseline', flexWrap: 'wrap', padding: '6px 0', borderTop: '1px solid var(--line)' }}>
                  <span className="jp" style={{ fontSize: 20 }}>{w.written_form}</span>
                  <span className="jp mut">{w.reading_kana}</span>
                  <span>{w.meaning_pt}</span>
                  <span className="tag">{READ_TXT[w.reading_type]}</span>
                </div>
              ))}
              <h3>Frase de exemplo</h3>
              {sentence ? (
                <div className="card col" style={{ background: 'var(--bg)', gap: 4 }}>
                  <span className="jp" style={{ fontSize: 18 }}>{sentence.ja}</span>
                  {showReading && <span className="jp small mut">{sentence.reading_kana}</span>}
                  <span>{sentence.pt}</span>
                  {sentence.notes_pt && <span className="small mut">{sentence.notes_pt}</span>}
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button type="button" className="btn" onClick={() => setShowReading(!showReading)}>{showReading ? 'Esconder a leitura' : 'Mostrar a leitura'}</button>
                    <button type="button" className="btn" onClick={() => say(sentence.ja)}>Ouvir a frase</button>
                  </div>
                </div>
              ) : <p className="mut small">Ainda não há uma frase revisada com este kanji. As palavras acima mostram o uso.</p>}
            </section>
          )}
        </div>
      )}
      <p className="small mut">Kanji e palavras: KANJIDIC2 e JMdict (EDRDG, CC BY-SA 4.0). Frases: Tatoeba (CC BY 2.0 FR), com o número e o autor de cada frase. Significados em português revisados por IA, aguardando o professor.</p>
    </>
  );
}
