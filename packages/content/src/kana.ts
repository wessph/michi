// Module M0: complete hiragana and katakana. Items, exercises, lessons and the two kana exams are generated here.
import type { ExamDefinition, KanaItem, LessonItem } from '@michi/contract';
import { RUBRIC_RECOGNITION, SRC, base, exercise, mc, policy, uid, type AuthoredExercise } from './lib.ts';

type Kind = KanaItem['kind'];
interface Kana { h: string; k: string; r: string; kind: Kind; block: number; pt: string }

// Portuguese approximations of each sound (Brazilian pronunciation). Romaji is only a reference.
const PT: Record<string, string> = {
  a: 'a, como em "casa"', i: 'i, como em "vida"', u: 'u com os lábios quase sem arredondar', e: 'ê, como em "você"', o: 'ô, como em "avô"',
  ka: 'cá', ki: 'qui', ku: 'cu', ke: 'quê', ko: 'cô',
  sa: 'sá', shi: 'xi (não "si")', su: 'su', se: 'sê', so: 'sô',
  ta: 'tá', chi: 'tchi, como "ti" no Rio', tsu: 'tsu: t e s juntos', te: 'tê (não "tchê")', to: 'tô',
  na: 'ná', ni: 'ni', nu: 'nu', ne: 'nê', no: 'nô',
  ha: 'rá com r aspirado e leve, como em "rato"', hi: 'ri aspirado e leve', fu: 'fu soprado, sem encostar os dentes no lábio', he: 'rê aspirado e leve', ho: 'rô aspirado e leve',
  ma: 'má', mi: 'mi', mu: 'mu', me: 'mê', mo: 'mô',
  ya: 'iá', yu: 'iú', yo: 'iô',
  ra: 'rá com r de "caro" (um toque só)', ri: 'ri com r de "caro"', ru: 'ru com r de "caro"', re: 'rê com r de "caro"', ro: 'rô com r de "caro"',
  wa: 'uá', wo: 'ô; hoje só aparece como a partícula を', n: 'n nasal, como no fim de "bem"',
  ga: 'gá', gi: 'gui', gu: 'gu', ge: 'guê', go: 'gô',
  za: 'zá', ji: 'dji, como "di" no Rio', zu: 'dzu', ze: 'zê', zo: 'zô',
  da: 'dá', di: 'dji (igual a じ; quase não se usa)', du: 'dzu (igual a ず; quase não se usa)', de: 'dê (não "djê")', do: 'dô',
  ba: 'bá', bi: 'bi', bu: 'bu', be: 'bê', bo: 'bô',
  pa: 'pá', pi: 'pi', pu: 'pu', pe: 'pê', po: 'pô',
};

const YOON_PT: Record<string, string> = {
  k: 'qui', g: 'gui', sh: 'x', j: 'dj', ch: 'tch', n: 'ni', h: 'ri aspirado + ', b: 'bi', p: 'pi', m: 'mi', r: 'ri (r de "caro") + ',
};

function yoonPt(r: string): string {
  const v = r.slice(-1);
  const vowel = v === 'a' ? 'á' : v === 'u' ? 'ú' : 'ô';
  const cons = r.slice(0, -1).replace(/y$/, '');
  if (cons === 'sh' || cons === 'j' || cons === 'ch') return `${YOON_PT[cons]}${vowel} numa sílaba só`;
  return `${YOON_PT[cons]}${YOON_PT[cons]!.endsWith('+ ') ? 'i' : ''}${vowel === 'á' ? 'á' : vowel}`.replace('ri aspirado + iá', 'riá aspirado').replace('ri (r de "caro") + i', 'ri') + ' numa sílaba só';
}

const ROWS: [string, string, string[], number][] = [
  // [hiragana, katakana, romaji, block]
  ['あいうえお', 'アイウエオ', ['a', 'i', 'u', 'e', 'o'], 1],
  ['かきくけこ', 'カキクケコ', ['ka', 'ki', 'ku', 'ke', 'ko'], 1],
  ['さしすせそ', 'サシスセソ', ['sa', 'shi', 'su', 'se', 'so'], 1],
  ['たちつてと', 'タチツテト', ['ta', 'chi', 'tsu', 'te', 'to'], 2],
  ['なにぬねの', 'ナニヌネノ', ['na', 'ni', 'nu', 'ne', 'no'], 2],
  ['はひふへほ', 'ハヒフヘホ', ['ha', 'hi', 'fu', 'he', 'ho'], 2],
  ['まみむめも', 'マミムメモ', ['ma', 'mi', 'mu', 'me', 'mo'], 3],
  ['やゆよ', 'ヤユヨ', ['ya', 'yu', 'yo'], 3],
  ['らりるれろ', 'ラリルレロ', ['ra', 'ri', 'ru', 're', 'ro'], 3],
  ['わを', 'ワヲ', ['wa', 'wo'], 3],
  ['ん', 'ン', ['n'], 3],
  ['がぎぐげご', 'ガギグゲゴ', ['ga', 'gi', 'gu', 'ge', 'go'], 4],
  ['ざじずぜぞ', 'ザジズゼゾ', ['za', 'ji', 'zu', 'ze', 'zo'], 4],
  ['だぢづでど', 'ダヂヅデド', ['da', 'di', 'du', 'de', 'do'], 4],
  ['ばびぶべぼ', 'バビブベボ', ['ba', 'bi', 'bu', 'be', 'bo'], 4],
  ['ぱぴぷぺぽ', 'パピプペポ', ['pa', 'pi', 'pu', 'pe', 'po'], 4],
];

const YOON: [string, string][] = [
  ['き', 'k'], ['し', 'sh'], ['ち', 'ch'], ['に', 'n'], ['ひ', 'h'], ['み', 'm'], ['り', 'r'], ['ぎ', 'g'], ['じ', 'j'], ['び', 'b'], ['ぴ', 'p'],
];

const toKata = (s: string) => s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));

function kindOf(romaji: string, block: number): Kind {
  if (romaji === 'n') return 'SYLLABIC_N';
  if (block < 4) return 'BASIC';
  return romaji.startsWith('p') ? 'HANDAKUTEN' : 'DAKUTEN';
}

export const KANA: Kana[] = [];
for (const [h, k, rs, block] of ROWS) {
  [...h].forEach((c, i) => KANA.push({ h: c, k: [...k][i]!, r: rs[i]!, kind: kindOf(rs[i]!, block), block, pt: PT[rs[i]!]! }));
}
for (const [base, cons] of YOON) {
  for (const [small, v] of [['ゃ', 'a'], ['ゅ', 'u'], ['ょ', 'o']] as const) {
    const r = cons === 'sh' || cons === 'ch' || cons === 'j' ? cons + v : cons + 'y' + v;
    KANA.push({ h: base + small, k: toKata(base + small), r, kind: 'YOON', block: 5, pt: yoonPt(r) });
  }
}

// Minimal pairs: the learner's own error patterns (きよう/きょう, りよこう/りょこう, たっかい/たかい) come first.
const PAIRS = {
  sokuon: { word_a: 'きて', word_b: 'きって', meaning_a_pt: 'venha', meaning_b_pt: 'selo', contrast: 'SOKUON' as const },
  sokuon2: { word_a: 'たかい', word_b: 'たっかい (não existe)', meaning_a_pt: 'caro / alto', meaning_b_pt: 'erro comum: っ a mais', contrast: 'SOKUON' as const },
  long: { word_a: 'おばさん', word_b: 'おばあさん', meaning_a_pt: 'tia / senhora', meaning_b_pt: 'avó / senhora idosa', contrast: 'LONG_VOWEL' as const },
  long2: { word_a: 'ゆき', word_b: 'ゆうき', meaning_a_pt: 'neve', meaning_b_pt: 'coragem', contrast: 'LONG_VOWEL' as const },
  yoon: { word_a: 'きよう', word_b: 'きょう', meaning_a_pt: 'habilidoso (きよう)', meaning_b_pt: 'hoje (きょう)', contrast: 'YOON' as const },
  yoon2: { word_a: 'りよう', word_b: 'りょう', meaning_a_pt: 'uso', meaning_b_pt: 'dormitório / quantidade', contrast: 'YOON' as const },
  dakuten: { word_a: 'かき', word_b: 'かぎ', meaning_a_pt: 'caqui', meaning_b_pt: 'chave', contrast: 'DAKUTEN' as const },
  kataLong: { word_a: 'ビル', word_b: 'ビール', meaning_a_pt: 'prédio', meaning_b_pt: 'cerveja', contrast: 'LONG_VOWEL' as const },
  kataSokuon: { word_a: 'ベト', word_b: 'ベッド', meaning_a_pt: '(sem sentido)', meaning_b_pt: 'cama', contrast: 'SOKUON' as const },
};

const pairsFor = (k: Kana, script: 'h' | 'k') => {
  if (script === 'h') {
    if (k.h === 'きょ') return [PAIRS.yoon];
    if (k.h === 'りょ') return [PAIRS.yoon2];
    if (k.h === 'ぎ') return [PAIRS.dakuten];
  }
  return [];
};

// ---------- Lessons (blocks) ----------

interface Block { n: number; title: string; objectives: string[] }
const H_BLOCKS: Block[] = [
  { n: 1, title: 'Hiragana: あ, か e さ', objectives: ['Ler as vogais e as linhas か e さ do hiragana.', 'Ler palavras simples como あさ e すし.'] },
  { n: 2, title: 'Hiragana: た, な e は', objectives: ['Ler as linhas た, な e は.', 'Notar os sons especiais ち (tchi), つ (tsu) e ふ (fu).'] },
  { n: 3, title: 'Hiragana: ま, や, ら, わ e ん', objectives: ['Completar os 46 hiragana básicos.', 'Diferenciar ぬ/め, わ/れ/ね e る/ろ.'] },
  { n: 4, title: 'Hiragana: dakuten e handakuten', objectives: ['Ler が, ざ, だ, ば e ぱ.', 'Saber que ぢ e づ quase não aparecem.'] },
  { n: 5, title: 'Hiragana: sons combinados, っ e vogais longas', objectives: ['Ler きゃ, しゅ, ちょ e os outros sons combinados.', 'Distinguir きよう de きょう, きて de きって e おばさん de おばあさん.'] },
];
const K_BLOCKS: Block[] = [
  { n: 1, title: 'Katakana: ア, カ e サ', objectives: ['Ler as vogais e as linhas カ e サ do katakana.', 'Saber que o katakana escreve palavras estrangeiras.'] },
  { n: 2, title: 'Katakana: タ, ナ e ハ', objectives: ['Ler as linhas タ, ナ e ハ.', 'Diferenciar シ de ツ (o traço de シ sobe da esquerda; o de ツ desce de cima).'] },
  { n: 3, title: 'Katakana: マ, ヤ, ラ, ワ e ン', objectives: ['Completar os 46 katakana básicos.', 'Diferenciar ソ de ン e ヌ de ス.'] },
  { n: 4, title: 'Katakana: dakuten e handakuten', objectives: ['Ler ガ, ザ, ダ, バ e パ.', 'Ler palavras como テレビ e ブラジル.'] },
  { n: 5, title: 'Katakana: sons combinados, ッ e ー', objectives: ['Ler キャ, シュ, チョ e os outros sons combinados.', 'Usar ー para a vogal longa (コーヒー) e ッ (ベッド).'] },
  { n: 6, title: 'Katakana estendido', objectives: ['Ler combinações só do katakana: ファ, ティ, ウィ, シェ, チェ, ヴ.', 'Ler palavras como パーティー e フォーク.'] },
];

// Extended katakana (sounds that exist only for foreign words).
const EXTENDED: [string, string, string][] = [
  ['ファ', 'fa', 'fá'], ['フィ', 'fi', 'fi'], ['フェ', 'fe', 'fê'], ['フォ', 'fo', 'fô'], ['ティ', 'ti', 'ti (sem "tchi")'], ['ディ', 'di', 'di (sem "dji")'],
  ['トゥ', 'tu', 'tu'], ['ドゥ', 'du', 'du'], ['ウィ', 'wi', 'uí'], ['ウェ', 'we', 'uê'], ['ウォ', 'wo', 'uô'], ['シェ', 'she', 'xê'], ['ジェ', 'je', 'djê'],
  ['チェ', 'che', 'tchê'], ['デュ', 'dyu', 'diú'], ['ヴ', 'vu', 'vu (às vezes lido "bu")'],
];

// Real words for reading practice, using only kana already seen in the block. Meanings are shown after answering.
const H_WORDS: Record<number, [string, string][]> = {
  1: [['あさ', 'manhã'], ['いえ', 'casa'], ['すし', 'sushi'], ['かお', 'rosto'], ['えき', 'estação'], ['いす', 'cadeira']],
  2: [['ねこ', 'gato'], ['いぬ', 'cachorro'], ['はな', 'flor'], ['さかな', 'peixe'], ['なつ', 'verão'], ['くち', 'boca']],
  3: [['やま', 'montanha'], ['くるま', 'carro'], ['ほん', 'livro'], ['よる', 'noite'], ['さくら', 'cerejeira'], ['ゆめ', 'sonho'], ['わたし', 'eu']],
  4: [['がくせい', 'estudante'], ['かばん', 'bolsa'], ['でんわ', 'telefone'], ['ひらがな', 'hiragana'], ['みず', 'água'], ['ごはん', 'arroz / refeição'], ['えんぴつ', 'lápis']],
  5: [['きょう', 'hoje'], ['りょこう', 'viagem'], ['しゃしん', 'foto'], ['おちゃ', 'chá'], ['きって', 'selo'], ['がっこう', 'escola'], ['ざっし', 'revista'], ['おかあさん', 'mãe'], ['せんせい', 'professor(a)'], ['ちょっと', 'um pouco']],
};
const K_WORDS: Record<number, [string, string][]> = {
  1: [['アイス', 'sorvete'], ['ココア', 'chocolate quente'], ['スイス', 'Suíça']],
  2: [['テニス', 'tênis'], ['ネクタイ', 'gravata'], ['ナイフ', 'faca']],
  3: [['ホテル', 'hotel'], ['カメラ', 'câmera'], ['メロン', 'melão'], ['アメリカ', 'Estados Unidos'], ['レモン', 'limão'], ['ワイン', 'vinho']],
  4: [['テレビ', 'televisão'], ['バナナ', 'banana'], ['ドラマ', 'novela / série'], ['パン', 'pão'], ['ペン', 'caneta'], ['ブラジル', 'Brasil'], ['アニメ', 'anime']],
  5: [['コーヒー', 'café'], ['ラーメン', 'lámen'], ['ケーキ', 'bolo'], ['ジュース', 'suco'], ['シャツ', 'camisa'], ['ベッド', 'cama'], ['サッカー', 'futebol'], ['ニュース', 'notícias'], ['チョコレート', 'chocolate']],
  6: [['フォーク', 'garfo'], ['パーティー', 'festa'], ['ソファ', 'sofá'], ['シェフ', 'chef'], ['チェック', 'checagem / xadrez'], ['ファン', 'fã']],
};

// Look-alike groups (the classic confusions).
const LOOKALIKES: { script: 'h' | 'k'; block: number; target: string; others: string[] }[] = [
  { script: 'h', block: 3, target: 'ぬ', others: ['め', 'あ', 'の'] },
  { script: 'h', block: 3, target: 'ね', others: ['れ', 'わ', 'ぬ'] },
  { script: 'h', block: 3, target: 'る', others: ['ろ', 'ら', 'そ'] },
  { script: 'h', block: 2, target: 'さ', others: ['ち', 'き', 'そ'] },
  { script: 'h', block: 2, target: 'は', others: ['ほ', 'け', 'な'] },
  { script: 'k', block: 3, target: 'シ', others: ['ツ', 'ソ', 'ン'] },
  { script: 'k', block: 3, target: 'ツ', others: ['シ', 'ソ', 'ン'] },
  { script: 'k', block: 3, target: 'ソ', others: ['ン', 'シ', 'ツ'] },
  { script: 'k', block: 3, target: 'ン', others: ['ソ', 'シ', 'ツ'] },
  { script: 'k', block: 3, target: 'ヌ', others: ['ス', 'フ', 'メ'] },
  { script: 'k', block: 2, target: 'チ', others: ['テ', 'ナ', 'キ'] },
];

const scriptName = (s: 'h' | 'k') => (s === 'h' ? 'hiragana' : 'katakana');

export function buildKana() {
  const items: KanaItem[] = [];
  const exercises: AuthoredExercise[] = [];
  const lessons: LessonItem[] = [];
  const exams: ExamDefinition[] = [];

  const kanaKey = (script: 'h' | 'k', r: string) => `kana-${scriptName(script)}-${r}`;
  const kanaItem = (script: 'h' | 'k', ch: string, r: string, kind: Kind, pt: string, extra: Partial<KanaItem> = {}): KanaItem => ({
    ...base(kanaKey(script, r), `${ch} (${r})`, [SRC.michi, SRC.nhkKana], { level_scope: ['BASIC_SUPPORT'], jlpt_alignment: 'BASIC_NOT_CLASSIFIED' }),
    content_type: 'KANA', character: ch, script: script === 'h' ? 'HIRAGANA' : 'KATAKANA', kind, sound_reference_pt: pt, romaji_reference: r,
    minimal_pairs: [], ...extra,
  });

  const lessonKey = (script: 'h' | 'k', n: number) => `lesson-m0-${scriptName(script)}-${n}`;
  let sequence = 0;
  let prevLesson: string | null = null;

  const addBlock = (script: 'h' | 'k', block: Block, blockItems: KanaItem[], words: [string, string][]) => {
    const lk = lessonKey(script, block.n);
    const exs: AuthoredExercise[] = [];
    const pool = blockItems.filter((i) => i.kind !== 'SOKUON' && i.kind !== 'LONG_VOWEL');
    // 1. Recognition: show the letter, choose the sound (romaji is only the sound reference here).
    blockItems.forEach((it, i) => {
      const distractors = pool.filter((o) => o.id !== it.id).map((o) => o.romaji_reference!);
      const pick = [0, 3, 7].map((d) => distractors[(i * 5 + d) % distractors.length]!).filter((x, j, a) => a.indexOf(x) === j && x !== it.romaji_reference);
      while (pick.length < 3) pick.push(['a', 'ka', 'sa', 'ta', 'na'].find((x) => x !== it.romaji_reference && !pick.includes(x))!);
      exs.push(exercise(lk, 'guiado', i + 1, {
        title: `Som de ${it.character}`, exercise_type: 'KANA_RECOGNITION', prompt_direction: 'KANJI_TO_READING',
        prompt_pt: 'Qual é o som desta letra?', prompt_ja: it.character, target_skill: 'KANA', target_content_ids: [it.id],
        input_modes: ['MULTIPLE_CHOICE'], canonical_answer: it.romaji_reference!, options: mc([it.romaji_reference!, ...pick.slice(0, 3)] as [string, ...string[]]),
        hints_pt: [`Pense na linha (coluna) de ${it.character} na tabela.`, `Som: ${it.sound_reference_pt}.`],
      }));
    });
    // 2. Look-alikes for this block.
    LOOKALIKES.filter((l) => l.script === script && l.block === block.n).forEach((l, i) => {
      const r = KANA.find((k) => (script === 'h' ? k.h : k.k) === l.target)!.r;
      exs.push(exercise(lk, 'livre', i + 1, {
        title: `Parecidas: ${l.target}`, exercise_type: 'KANA_RECOGNITION', prompt_direction: 'KANJI_TO_READING',
        prompt_pt: `Qual destas letras se lê "${r}"?`, target_skill: 'KANA', target_content_ids: [uid(kanaKey(script, r))],
        input_modes: ['MULTIPLE_CHOICE'], canonical_answer: l.target, options: mc([l.target, ...l.others] as [string, ...string[]]),
        hints_pt: ['Olhe a direção dos traços com calma.', `${l.target} se lê "${r}".`],
      }));
    });
    // 3. Read real words: type the word you see (with the Japanese keyboard you must know how to read it).
    words.forEach(([w, meaning], i) => {
      const isKata = script === 'k';
      exs.push(exercise(lk, 'producao', i + 1, {
        title: `Ler ${w}`, exercise_type: 'KANA_RECOGNITION', prompt_direction: 'KANJI_TO_READING',
        prompt_pt: isKata ? 'Leia a palavra e digite-a em katakana.' : 'Leia a palavra e digite-a em hiragana.', prompt_ja: w,
        context_pt: `Significado: ${meaning}.`, target_skill: 'KANA', target_content_ids: [], input_modes: ['IME_JAPANESE'],
        canonical_answer: w, canonical_reading_kana: w,
        answer_policy: policy({ orthography_mode: 'STRICT', allowed_scripts: ['HIRAGANA', 'KATAKANA'], punctuation_mode: 'IGNORE_TERMINAL', allowed_terminal_punctuation: [], rubric: RUBRIC_RECOGNITION }),
        hints_pt: isKata
          ? ['Leia sílaba por sílaba.', 'No Windows, depois de digitar, aperte F7 para virar katakana. No celular, escolha a opção em katakana.']
          : ['Leia sílaba por sílaba.', 'Sons pequenos (ゃ, ゅ, ょ, っ) mudam a palavra.'],
      }, [{ input: w, expect: 'EXACT_MATCH' }]));
    });
    // 4. Minimal pairs (blocks 5).
    if (block.n === 5) {
      const pairs = script === 'h'
        ? [PAIRS.yoon, PAIRS.sokuon, PAIRS.long, PAIRS.long2, PAIRS.yoon2]
        : [PAIRS.kataLong, PAIRS.kataSokuon];
      pairs.forEach((p, i) => {
        exs.push(exercise(lk, 'avaliacao', i + 1, {
          title: `Par: ${p.word_a} × ${p.word_b}`, exercise_type: 'KANA_RECOGNITION', prompt_direction: 'JP_TO_PT',
          prompt_pt: `Qual palavra significa "${p.meaning_b_pt}"?`, target_skill: 'KANA', target_content_ids: [],
          input_modes: ['MULTIPLE_CHOICE'], canonical_answer: p.word_b.replace(/ \(.*\)$/, ''),
          options: mc([p.word_b.replace(/ \(.*\)$/, ''), p.word_a.replace(/ \(.*\)$/, '')]),
          hints_pt: ['Compare o tamanho das letras e as vogais repetidas.', 'っ pequeno é uma pausa; ゃゅょ pequenos juntam duas letras num som só.'],
        }));
      });
    }
    exercises.push(...exs);
    lessons.push({
      ...base(lk, block.title, [SRC.michi, SRC.nhkKana], { prerequisite_ids: prevLesson ? [uid(prevLesson)] : [], level_scope: ['BASIC_SUPPORT'], jlpt_alignment: 'BASIC_NOT_CLASSIFIED' }),
      content_type: 'LESSON', module_code: 'M0', sequence: ++sequence, learning_objectives_pt: block.objectives, estimated_minutes: 20,
      content_item_ids: blockItems.map((i) => i.id), exercise_ids: exs.map((e) => e.def.id),
    });
    prevLesson = lk;
  };

  // Hiragana
  for (const b of H_BLOCKS) {
    const its = KANA.filter((k) => k.block === b.n).map((k) => kanaItem('h', k.h, k.r, k.kind, k.pt, { minimal_pairs: pairsFor(k, 'h') }));
    if (b.n === 5) {
      its.push(kanaItem('h', 'っ', 'sokuon', 'SOKUON', 'っ pequeno: uma pausa curta antes da consoante seguinte (きって = "kit-te").', { romaji_reference: 'pausa (dobra a consoante)', minimal_pairs: [PAIRS.sokuon, PAIRS.sokuon2] }));
      its.push(kanaItem('h', 'おう', 'chouon', 'LONG_VOWEL', 'Vogal longa: dura o dobro. おう e おお se leem "ô" longo; えい quase sempre "ê" longo (せんせい = "sensê").', { romaji_reference: 'vogal longa', minimal_pairs: [PAIRS.long, PAIRS.long2] }));
    }
    items.push(...its);
    addBlock('h', b, its, H_WORDS[b.n]!);
  }
  const hiraLessons = lessons.map((l) => l.id);
  // Katakana
  for (const b of K_BLOCKS) {
    let its: KanaItem[];
    if (b.n === 6) {
      its = EXTENDED.map(([c, r, pt]) => kanaItem('k', c, `ext-${r}`, r === 'vu' ? 'DAKUTEN' : 'YOON', pt, { romaji_reference: r, title: `${c} (${r})` }));
    } else {
      its = KANA.filter((k) => k.block === b.n).map((k) => kanaItem('k', k.k, k.r, k.kind, k.pt));
      if (b.n === 5) {
        its.push(kanaItem('k', 'ッ', 'sokuon', 'SOKUON', 'ッ pequeno: pausa curta, como no hiragana (ベッド = "bed-do").', { romaji_reference: 'pausa (dobra a consoante)', minimal_pairs: [PAIRS.kataSokuon] }));
        its.push(kanaItem('k', 'ー', 'chouon', 'LONG_VOWEL', 'ー alonga a vogal anterior (コーヒー = "côorrii"). No katakana a vogal longa quase sempre usa ー.', { romaji_reference: 'vogal longa', minimal_pairs: [PAIRS.kataLong] }));
      }
    }
    items.push(...its);
    addBlock('k', b, its, K_WORDS[b.n]!);
  }

  // ---------- Kana exams ----------
  const examWords = (script: 'h' | 'k', lessonKeyForEx: string, words: [string, string][], key: string) =>
    words.map(([w, meaning], i) => exercise(lessonKeyForEx, 'prova', i + 1, {
      title: `Prova: ${w}`, exercise_type: 'KANA_RECOGNITION', prompt_direction: 'KANJI_TO_READING',
      prompt_pt: script === 'k' ? 'Digite a palavra em katakana.' : 'Digite a palavra em hiragana.', prompt_ja: w, context_pt: `Significado: ${meaning}.`,
      target_skill: 'KANA', target_content_ids: [], input_modes: ['IME_JAPANESE'], canonical_answer: w, canonical_reading_kana: w,
      answer_policy: policy({ orthography_mode: 'STRICT', allowed_scripts: ['HIRAGANA', 'KATAKANA'], punctuation_mode: 'IGNORE_TERMINAL', allowed_terminal_punctuation: [], rubric: RUBRIC_RECOGNITION }),
      hints_pt: [],
    }, [{ input: w, expect: 'EXACT_MATCH' }]));

  const hiraExamWords: [string, string][] = [
    ['あき', 'outono'], ['うし', 'boi'], ['せき', 'assento'], ['ふね', 'barco'], ['ひと', 'pessoa'], ['ちかてつ', 'metrô'], ['みみ', 'orelha'],
    ['あめ', 'chuva'], ['よむ', 'ler'], ['にほん', 'Japão'], ['かぜ', 'vento / resfriado'], ['たまご', 'ovo'], ['ぶた', 'porco'], ['ぺこぺこ', 'faminto'],
    ['きゅう', 'nove'], ['じゅぎょう', 'aula'], ['びょういん', 'hospital'], ['いっしょ', 'junto'], ['おとうさん', 'pai'], ['おにいさん', 'irmão mais velho'],
  ];
  const kataExamWords: [string, string][] = [
    ['カメラ', 'câmera'], ['ノート', 'caderno'], ['スキー', 'esqui'], ['タクシー', 'táxi'], ['メニュー', 'cardápio'], ['ゲーム', 'jogo'], ['ギター', 'violão'],
    ['ピアノ', 'piano'], ['トマト', 'tomate'], ['ズボン', 'calça'], ['デパート', 'loja de departamentos'], ['スプーン', 'colher'], ['キャンプ', 'acampamento'],
    ['ショップ', 'loja'], ['チャンス', 'chance'], ['コップ', 'copo'], ['ポケット', 'bolso'], ['ハンバーガー', 'hambúrguer'], ['ジャズ', 'jazz'], ['ミルク', 'leite'],
    ['フィルム', 'filme (rolo)'], ['ウェイター', 'garçom'], ['ティッシュ', 'lenço de papel'], ['ヴァイオリン', 'violino'],
    // sounds (hiragana) at the end of the katakana exam
    ['しょうがつ', 'Ano-Novo'], ['ちょきん', 'poupança'], ['きっぷ', 'bilhete'], ['ざっか', 'utilidades'], ['おじいさん', 'avô'], ['りゅうがく', 'intercâmbio'],
  ];
  const hiraEx = examWords('h', lessonKey('h', 5), hiraExamWords, 'prova-hiragana');
  const kataEx = examWords('k', lessonKey('k', 6), kataExamWords, 'prova-katakana');
  exercises.push(...hiraEx, ...kataEx);
  const disclaimer = 'Prova interna do Michi. O mínimo de 70% é uma regra do curso, não uma nota do JLPT.';
  exams.push({
    ...base('exam-m0-hiragana', 'Prova de hiragana', [SRC.michi], { prerequisite_ids: [hiraLessons.at(-1)!], level_scope: ['BASIC_SUPPORT'], jlpt_alignment: 'BASIC_NOT_CLASSIFIED' }),
    content_type: 'EXAM', exam_kind: 'BLOCK_REVIEW', module_code: 'M0', internal_pass_threshold: 0.7,
    sections: [{ section_id: 'hiragana', section_kind: 'KANA', title_pt: 'Leitura de hiragana (20 palavras digitadas)', time_limit_minutes: 10, exercise_ids: hiraEx.map((e) => e.def.id), reported_separately: false }],
    official_score_disclaimer_pt: disclaimer,
  });
  exams.push({
    ...base('exam-m0-katakana', 'Prova de katakana e sons', [SRC.michi], { prerequisite_ids: [lessons.at(-1)!.id], level_scope: ['BASIC_SUPPORT'], jlpt_alignment: 'BASIC_NOT_CLASSIFIED' }),
    content_type: 'EXAM', exam_kind: 'BLOCK_REVIEW', module_code: 'M0', internal_pass_threshold: 0.7,
    sections: [{ section_id: 'katakana', section_kind: 'KANA', title_pt: 'Leitura de katakana e sons (30 palavras digitadas)', time_limit_minutes: 15, exercise_ids: kataEx.map((e) => e.def.id), reported_separately: false }],
    official_score_disclaimer_pt: disclaimer,
  });

  return { items, exercises, lessons, exams };
}
