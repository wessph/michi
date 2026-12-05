// Writes docs/conteudo-mvp.md: a readable report of all MVP content for the learner and the teacher (pt-BR).
import { writeFileSync } from 'node:fs';
import type { ExamDefinition, ExerciseDefinition, GrammarPoint, KanaItem, KanjiItem, LessonItem, TextItem, VocabularyItem } from '@michi/contract';
import type { OutFile } from './all.ts';
import { stageOf, type AuthoredExercise } from './lib.ts';

const STAGE_PT: Record<string, string> = { guiado: 'Guiado', livre: 'Sem apoio', producao: 'Produção', avaliacao: 'Avaliação', prova: 'Prova' };
const esc = (s: string) => s.replace(/\|/g, '\\|').replace(/\n/g, '<br>');

export function writeReport(path: string, c: { files: OutFile[]; exercises: AuthoredExercise[] }) {
  const all = c.files.flatMap((f) => f.items);
  const byId = new Map(all.map((i) => [i.id, i]));
  const cases = new Map(c.exercises.map((e) => [e.def.id, e.cases]));
  const of = <T>(type: string) => all.filter((i) => i.content_type === type) as unknown as T[];
  const out: string[] = [];
  const p = (...l: string[]) => out.push(...l);

  const lessons = of<LessonItem>('LESSON');
  const exams = of<ExamDefinition>('EXAM');
  p('# Conteúdo do MVP', '',
    '> Gerado por `pnpm --filter @michi/content build`. Não edite à mão: mude `packages/content/src` e gere de novo.', '',
    'Todo o conteúdo abaixo foi escrito com IA e está **não revisado** (`AI_GENERATED`). Para cada item, anote erros e sugestões; o professor aprova item por item.', '',
    '## Resumo', '',
    '| Tipo | Quantidade |', '|---|---|',
    ...Object.entries(all.reduce<Record<string, number>>((a, i) => ((a[i.content_type] = (a[i.content_type] ?? 0) + 1), a), {})).map(([k, n]) => `| ${k} | ${n} |`),
    `| Casos de teste do corretor | ${c.exercises.reduce((n, e) => n + e.cases.length, 0)} |`, '');

  // Kana
  const kana = of<KanaItem>('KANA');
  p('## Módulo 0: kana', '');
  for (const l of lessons.filter((x) => x.module_code === 'M0')) {
    const items = l.content_item_ids.map((id) => byId.get(id) as unknown as KanaItem);
    const exs = l.exercise_ids.map((id) => byId.get(id) as unknown as ExerciseDefinition);
    const words = exs.filter((e) => e.input_modes.includes('IME_JAPANESE')).map((e) => `${e.canonical_answer} (${(e.context_pt ?? '').replace(/^Significado: |\.$/g, '')})`);
    p(`### ${l.sequence}. ${l.title}`, '', ...l.learning_objectives_pt.map((o) => `* ${o}`), '',
      `**Letras (${items.length}):** ${items.map((k) => `${k.character} ${k.romaji_reference}`).join(' · ')}`, '',
      `**Exercícios:** ${exs.length} (${Object.entries(exs.reduce<Record<string, number>>((a, e) => { const s = STAGE_PT[stageOf(e.canonical_key) ?? ''] ?? '?'; a[s] = (a[s] ?? 0) + 1; return a; }, {})).map(([s, n]) => `${s} ${n}`).join(', ')})`, '',
      `**Palavras para ler:** ${words.join(', ')}`, '');
  }
  p('#### Como cada som é descrito', '', '| Letra | Romaji | Descrição em português |', '|---|---|---|',
    ...kana.filter((k) => k.script === 'HIRAGANA' || k.kind === 'LONG_VOWEL' || k.romaji_reference?.length === 2).filter((k, i, a) => a.findIndex((x) => x.romaji_reference === k.romaji_reference && x.script === k.script) === i)
      .filter((k) => k.script === 'HIRAGANA' || k.canonical_key.includes('ext-') || k.kind === 'LONG_VOWEL' || k.kind === 'SOKUON')
      .map((k) => `| ${k.character} | ${k.romaji_reference} | ${esc(k.sound_reference_pt)} |`), '');
  for (const e of exams.filter((x) => x.module_code === 'M0')) {
    const exs = e.sections.flatMap((s) => s.exercise_ids).map((id) => byId.get(id) as unknown as ExerciseDefinition);
    p(`### ${e.title}`, '', `${e.sections.map((s) => `${s.title_pt}, ${s.time_limit_minutes} min`).join('; ')}. Mínimo interno: ${e.internal_pass_threshold * 100}%.`, '',
      exs.map((x) => x.canonical_answer).join(' · '), '');
  }

  // Lessons
  const grammar = new Map(of<GrammarPoint>('GRAMMAR').map((g) => [g.id, g]));
  const vocab = new Map(of<VocabularyItem>('VOCABULARY').map((v) => [v.id, v]));
  const kanji = new Map(of<KanjiItem>('KANJI').map((k) => [k.id, k]));
  const texts = new Map(of<TextItem>('TEXT').map((t) => [t.id, t]));
  for (const l of lessons.filter((x) => x.module_code !== 'M0')) {
    p(`## ${l.module_code} · lição ${l.sequence}: ${l.title}`, '', ...l.learning_objectives_pt.map((o) => `* ${o}`), '');
    for (const id of l.content_item_ids) {
      const t = texts.get(id);
      if (t) p(`### ${t.title}`, '', '```text', t.text_ja, '```', '', `*${esc(t.translation_pt)}*`, '');
    }
    for (const id of l.content_item_ids) {
      const g = grammar.get(id);
      if (!g) continue;
      p(`### Gramática: ${g.title}`, '', `**Forma:** ${g.formation_rule}`, '', g.meaning_pt, '', `**Quando usar:** ${g.usage_conditions}`, '',
        ...g.contrast_points.map((x) => `* ${x}`), ...g.common_errors.map((x) => `* Erro comum: ${x}`), '',
        '| Japonês | Leitura | Português |', '|---|---|---|', ...g.examples.map((e) => `| ${e.ja} | ${e.reading_kana} | ${esc(e.pt)}${e.notes_pt ? ` (${e.notes_pt})` : ''} |`), '');
    }
    const vs = l.content_item_ids.map((id) => vocab.get(id)).filter((x): x is VocabularyItem => !!x);
    p('### Vocabulário', '', '| Palavra | Leitura | Significado | Observação |', '|---|---|---|---|',
      ...vs.map((v) => `| ${v.written_form} | ${v.reading_kana} | ${v.meanings_pt.join('; ')} | ${esc(v.usage_notes ?? '')} |`), '');
    const ks = l.content_item_ids.map((id) => kanji.get(id)).filter((x): x is KanjiItem => !!x);
    if (ks.length) p('### Kanji', '', '| Kanji | Significado | On | Kun | Palavras |', '|---|---|---|---|---|',
      ...ks.map((k) => `| ${k.character} | ${k.meanings_pt.join(', ')} | ${k.on_readings.join('、')} | ${k.kun_readings.join('、')} | ${k.word_examples.map((w) => `${w.written_form} (${w.reading_kana})`).join(', ')} |`), '');
    p('### Exercícios', '');
    l.exercise_ids.forEach((id) => writeExercise(byId.get(id) as unknown as ExerciseDefinition));
  }

  for (const e of exams.filter((x) => x.module_code !== 'M0')) {
    p(`## ${e.title}`, '', `Mínimo interno: ${e.internal_pass_threshold * 100}% por seção. ${e.official_score_disclaimer_pt}`, '');
    for (const s of e.sections) {
      p(`### ${s.title_pt} (${s.time_limit_minutes} min${s.reported_separately ? ', nota separada' : ''})`, '');
      s.exercise_ids.forEach((id) => writeExercise(byId.get(id) as unknown as ExerciseDefinition));
    }
  }

  function writeExercise(x: ExerciseDefinition) {
    const stage = STAGE_PT[stageOf(x.canonical_key) ?? ''] ?? '';
    p(`#### ${stage}: ${x.prompt_pt ?? x.title}`, '', `\`${x.canonical_key}\` · ${x.exercise_type} · habilidade ${x.target_skill}`, '');
    if (x.context_pt) p(`Contexto: ${x.context_pt}`, '');
    if (x.prompt_ja) p(`Enunciado: ${x.prompt_ja}`, '');
    if (x.options) p(`Opções: ${x.options.map((o) => (o.is_correct ? `**${o.text}**` : o.text)).join(' · ')}`, '');
    else if (x.order_tokens) p(`Blocos: ${x.order_tokens.join(' / ')} → **${x.canonical_answer}**`, '');
    else p(`Resposta de referência: **${x.canonical_answer}** (${x.canonical_reading_kana})`, '');
    const pol = x.answer_policy;
    if (pol?.accepted_variants.length) p('Também aceito:', '', ...pol.accepted_variants.map((v) => `* ${v.text ?? v.acceptance_condition.rule_type} — ${v.condition_pt}`), '');
    if (pol?.forbidden_variants.length) p(`Formas que não servem aqui: ${pol.forbidden_variants.join(' · ')}`, '');
    if (x.hints_pt.length) p(`Dicas: ${x.hints_pt.map((h, i) => `(${i + 1}) ${h}`).join(' ')}`, '');
    const cs = cases.get(x.id) ?? [];
    if (cs.length) p('', '| Se o aluno escrever | Resultado |', '|---|---|', ...cs.map((k) => `| ${k.input} | ${k.expect}${k.note ? ` (${k.note})` : ''} |`));
    p('');
  }

  writeFileSync(path, out.join('\n') + '\n');
}
