// Vocabulary, kanji and grammar points of the MVP lessons (M1 topics 1–2 and the あります/います complement).
import type { GrammarPoint, KanjiItem, VocabularyItem } from '@michi/contract';
import { SRC, base, ex, levelOf, uid, type Level } from './lib.ts';
import { TRACK_CHARS } from './kanji-track.ts';
import { GRAMMAR_M1B, WORDS_M1B } from './lexicon-m1b.ts';
import { GRAMMAR_M1C, WORDS_M1C } from './lexicon-m1c.ts';
import { GRAMMAR_M2A, WORDS_M2A } from './lexicon-m2a.ts';
import { GRAMMAR_M2B, WORDS_M2B } from './lexicon-m2b.ts';
import { GRAMMAR_M3, WORDS_M3 } from './lexicon-m3.ts';
import { GRAMMAR_M4, WORDS_M4 } from './lexicon-m4.ts';
import { GRAMMAR_N5C, WORDS_N5C } from './lexicon-n5c.ts';
import { GRAMMAR_M5A, WORDS_M5A } from './lexicon-m5a.ts';
import { GRAMMAR_M5B, WORDS_M5B } from './lexicon-m5b.ts';
import { GRAMMAR_M5C, WORDS_M5C } from './lexicon-m5c.ts';
import { GRAMMAR_M5D, WORDS_M5D } from './lexicon-m5d.ts';
import { GRAMMAR_M6A, WORDS_M6A } from './lexicon-m6a.ts';
import { GRAMMAR_M6B, WORDS_M6B } from './lexicon-m6b.ts';
import { GRAMMAR_M6C, WORDS_M6C } from './lexicon-m6c.ts';
import { GRAMMAR_M7A, WORDS_M7A } from './lexicon-m7a.ts';
import { GRAMMAR_M7B, WORDS_M7B } from './lexicon-m7b.ts';
import { GRAMMAR_M7C, WORDS_M7C } from './lexicon-m7c.ts';

const SOURCES = [SRC.michi, SRC.nihongoEasy];

// ---------- Vocabulary ----------

type Pos = VocabularyItem['part_of_speech'];
interface W { key: string; w: string; r: string; pt: string[]; pos: Pos; kanji?: string[]; verb?: VocabularyItem['verb_class']; note?: string; ex?: [string, string, string] }

export const WORDS: W[] = [
  // Lesson 1
  { key: 'watashi', w: 'わたし', r: 'わたし', pt: ['eu'], pos: 'PRONOUN', note: 'Forma neutra e educada de dizer "eu".' },
  { key: 'gakusei', w: '学生', r: 'がくせい', pt: ['estudante'], pos: 'NOUN', kanji: ['学', '生'], ex: ['わたしは学生です。', 'わたしはがくせいです。', 'Eu sou estudante.'] },
  { key: 'sensei', w: '先生', r: 'せんせい', pt: ['professor(a)'], pos: 'NOUN', kanji: ['先', '生'], note: 'Também é usado depois do nome: やまだ先生. Não se usa para falar de si mesmo.', ex: ['やまださんは先生です。', 'やまださんはせんせいです。', 'O(a) Yamada é professor(a).'] },
  { key: 'nihon', w: '日本', r: 'にほん', pt: ['Japão'], pos: 'NOUN', kanji: ['日', '本'] },
  { key: 'nihonjin', w: '日本人', r: 'にほんじん', pt: ['japonês, japonesa (pessoa)'], pos: 'NOUN', kanji: ['日', '本', '人'], note: 'País + 人 (じん) = pessoa daquele país.', ex: ['たなかさんは日本人です。', 'たなかさんはにほんじんです。', 'O(a) Tanaka é japonês(a).'] },
  { key: 'burajirujin', w: 'ブラジル人', r: 'ブラジルじん', pt: ['brasileiro, brasileira (pessoa)'], pos: 'NOUN', kanji: ['人'], note: 'ブラジル é palavra estrangeira: vai em katakana.' },
  { key: 'hon', w: '本', r: 'ほん', pt: ['livro'], pos: 'NOUN', kanji: ['本'] },
  { key: 'kuruma', w: 'くるま', r: 'くるま', pt: ['carro'], pos: 'NOUN', note: 'O kanji é 車; por enquanto, escreva em hiragana.' },
  { key: 'neko', w: 'ねこ', r: 'ねこ', pt: ['gato'], pos: 'NOUN' },
  { key: 'koohii', w: 'コーヒー', r: 'コーヒー', pt: ['café'], pos: 'NOUN', note: 'Palavra estrangeira: katakana, com ー nas duas vogais longas.' },
  { key: 'sushi', w: 'すし', r: 'すし', pt: ['sushi'], pos: 'NOUN', note: 'Muitas vezes com お na frente: おすし.' },
  { key: 'ookii', w: 'おおきい', r: 'おおきい', pt: ['grande'], pos: 'I_ADJECTIVE' },
  { key: 'chiisai', w: 'ちいさい', r: 'ちいさい', pt: ['pequeno'], pos: 'I_ADJECTIVE' },
  { key: 'takai', w: 'たかい', r: 'たかい', pt: ['caro', 'alto'], pos: 'I_ADJECTIVE', note: 'Sem っ: たかい (não たっかい).' },
  { key: 'yasui', w: 'やすい', r: 'やすい', pt: ['barato'], pos: 'I_ADJECTIVE' },
  { key: 'oishii', w: 'おいしい', r: 'おいしい', pt: ['gostoso'], pos: 'I_ADJECTIVE' },
  { key: 'kore', w: 'これ', r: 'これ', pt: ['isto (perto de quem fala)'], pos: 'PRONOUN' },
  { key: 'sore', w: 'それ', r: 'それ', pt: ['isso (perto de quem ouve)'], pos: 'PRONOUN' },
  // Lesson 2
  { key: 'nan', w: 'なん', r: 'なん', pt: ['o quê'], pos: 'PRONOUN', note: 'Antes de です se diz なん: なんですか. Sozinho, なに.' },
  { key: 'dare', w: 'だれ', r: 'だれ', pt: ['quem'], pos: 'PRONOUN' },
  { key: 'anohito', w: 'あの人', r: 'あのひと', pt: ['aquela pessoa'], pos: 'EXPRESSION', kanji: ['人'], note: 'Aqui 人 se lê ひと.' },
  { key: 'hai', w: 'はい', r: 'はい', pt: ['sim'], pos: 'EXPRESSION' },
  { key: 'iie', w: 'いいえ', r: 'いいえ', pt: ['não'], pos: 'EXPRESSION' },
  { key: 'soudesu', w: 'そうです', r: 'そうです', pt: ['é isso', 'isso mesmo'], pos: 'EXPRESSION' },
  { key: 'chigaimasu', w: 'ちがいます', r: 'ちがいます', pt: ['não é', 'está errado'], pos: 'EXPRESSION', note: 'Resposta educada para corrigir: いいえ、ちがいます。' },
  { key: 'ocha', w: 'おちゃ', r: 'おちゃ', pt: ['chá (verde)'], pos: 'NOUN', note: 'ちゃ com ゃ pequeno.' },
  { key: 'pen', w: 'ペン', r: 'ペン', pt: ['caneta'], pos: 'NOUN' },
  { key: 'kaban', w: 'かばん', r: 'かばん', pt: ['bolsa', 'mochila'], pos: 'NOUN' },
  // Complement 6
  { key: 'tsukue', w: 'つくえ', r: 'つくえ', pt: ['mesa (de estudo)', 'escrivaninha'], pos: 'NOUN' },
  { key: 'isu', w: 'いす', r: 'いす', pt: ['cadeira'], pos: 'NOUN' },
  { key: 'heya', w: 'へや', r: 'へや', pt: ['quarto', 'sala'], pos: 'NOUN' },
  { key: 'terebi', w: 'テレビ', r: 'テレビ', pt: ['televisão'], pos: 'NOUN' },
  { key: 'inu', w: 'いぬ', r: 'いぬ', pt: ['cachorro'], pos: 'NOUN' },
  { key: 'ue', w: '上', r: 'うえ', pt: ['em cima', 'parte de cima'], pos: 'NOUN', kanji: ['上'], ex: ['つくえの上に本があります。', 'つくえのうえにほんがあります。', 'Tem um livro em cima da mesa.'] },
  { key: 'shita', w: '下', r: 'した', pt: ['embaixo', 'parte de baixo'], pos: 'NOUN', kanji: ['下'], ex: ['いすの下にねこがいます。', 'いすのしたにねこがいます。', 'Tem um gato embaixo da cadeira.'] },
  { key: 'naka', w: '中', r: 'なか', pt: ['dentro', 'parte de dentro'], pos: 'NOUN', kanji: ['中'], ex: ['かばんの中にペンがあります。', 'かばんのなかにペンがあります。', 'Tem uma caneta dentro da bolsa.'] },
  { key: 'tonari', w: 'となり', r: 'となり', pt: ['ao lado'], pos: 'NOUN' },
  { key: 'mae', w: 'まえ', r: 'まえ', pt: ['na frente'], pos: 'NOUN' },
  { key: 'ushiro', w: 'うしろ', r: 'うしろ', pt: ['atrás'], pos: 'NOUN' },
  { key: 'arimasu', w: 'あります', r: 'あります', pt: ['há, existe (coisas e plantas)'], pos: 'VERB', verb: 'GODAN', note: 'Forma de dicionário: ある. Para coisas que não se mexem sozinhas.' },
  ...WORDS_M1B,
  ...WORDS_M1C,
  ...WORDS_M2A,
  ...WORDS_M2B,
  ...WORDS_M3,
  ...WORDS_M4,
  ...WORDS_N5C,
  ...WORDS_M5A,
  ...WORDS_M5B,
  ...WORDS_M5C,
  ...WORDS_M5D,
  ...WORDS_M6A,
  ...WORDS_M6B,
  ...WORDS_M6C,
  ...WORDS_M7A,
  ...WORDS_M7B,
  ...WORDS_M7C,
  { key: 'imasu', w: 'います', r: 'います', pt: ['há, está (pessoas e animais)'], pos: 'VERB', verb: 'ICHIDAN', note: 'Forma de dicionário: いる. Para seres vivos que se mexem.' },
];

export const vocabId = (k: string) => uid('vocab-' + k);
const WORD_LEVEL = new Map<string, Level>([...[...WORDS_M5A, ...WORDS_M5B, ...WORDS_M5C, ...WORDS_M5D].map((w) => [w.key, 'N4'] as const), ...[...WORDS_M6A, ...WORDS_M6B, ...WORDS_M6C].map((w) => [w.key, 'N3'] as const), ...[...WORDS_M7A, ...WORDS_M7B, ...WORDS_M7C].map((w) => [w.key, 'N2'] as const)]);

// ---------- Kanji ----------

interface K { c: string; pt: string[]; on: string[]; kun: string[]; strokes: number; words: [string, 'ON' | 'KUN' | 'SPECIAL'][] }
const KANJI_DATA: K[] = [
  { c: '日', pt: ['sol', 'dia'], on: ['ニチ', 'ニ'], kun: ['ひ', 'か'], strokes: 4, words: [['nihon', 'ON'], ['nihonjin', 'ON']] },
  { c: '本', pt: ['livro', 'origem'], on: ['ホン'], kun: ['もと'], strokes: 5, words: [['hon', 'ON'], ['nihon', 'ON']] },
  { c: '人', pt: ['pessoa'], on: ['ジン', 'ニン'], kun: ['ひと'], strokes: 2, words: [['nihonjin', 'ON'], ['burajirujin', 'ON'], ['anohito', 'KUN']] },
  { c: '学', pt: ['estudar', 'aprendizado'], on: ['ガク'], kun: ['まな(ぶ)'], strokes: 8, words: [['gakusei', 'ON']] },
  { c: '生', pt: ['vida', 'nascer'], on: ['セイ', 'ショウ'], kun: ['い(きる)', 'う(まれる)', 'なま'], strokes: 5, words: [['gakusei', 'ON'], ['sensei', 'ON']] },
  { c: '先', pt: ['antes', 'à frente'], on: ['セン'], kun: ['さき'], strokes: 6, words: [['sensei', 'ON']] },
  { c: '上', pt: ['em cima', 'subir'], on: ['ジョウ'], kun: ['うえ', 'あ(げる)', 'のぼ(る)'], strokes: 3, words: [['ue', 'KUN']] },
  { c: '下', pt: ['embaixo', 'descer'], on: ['カ', 'ゲ'], kun: ['した', 'さ(げる)', 'くだ(さい)'], strokes: 3, words: [['shita', 'KUN']] },
  { c: '中', pt: ['dentro', 'meio'], on: ['チュウ'], kun: ['なか'], strokes: 4, words: [['naka', 'KUN']] },
  { c: '山', pt: ['montanha'], on: ['サン'], kun: ['やま'], strokes: 3, words: [['yama', 'KUN']] },
  { c: '食', pt: ['comer', 'comida'], on: ['ショク'], kun: ['た(べる)'], strokes: 9, words: [['tabemasu', 'KUN']] },
  { c: '見', pt: ['ver'], on: ['ケン'], kun: ['み(る)'], strokes: 7, words: [['mimasu', 'KUN']] },
  { c: '行', pt: ['ir'], on: ['コウ', 'ギョウ'], kun: ['い(く)', 'おこな(う)'], strokes: 6, words: [['ikimasu', 'KUN']] },
  { c: '花', pt: ['flor'], on: ['カ'], kun: ['はな'], strokes: 7, words: [['hana', 'KUN']] },
  { c: '来', pt: ['vir'], on: ['ライ'], kun: ['く(る)', 'き(ます)', 'こ(ない)'], strokes: 7, words: [['kimasu', 'KUN']] },
  { c: '言', pt: ['dizer', 'palavra'], on: ['ゲン', 'ゴン'], kun: ['い(う)', 'こと'], strokes: 7, words: [['iimasu', 'KUN']] },
  { c: '出', pt: ['sair'], on: ['シュツ'], kun: ['で(る)', 'だ(す)'], strokes: 5, words: [['dekakemasu', 'KUN']] },
  { c: '一', pt: ['um'], on: ['イチ'], kun: ['ひと(つ)'], strokes: 1, words: [['hitotsu', 'KUN'], ['hitori', 'SPECIAL']] },
  { c: '二', pt: ['dois'], on: ['ニ'], kun: ['ふた(つ)'], strokes: 2, words: [['futatsu', 'KUN'], ['futari', 'SPECIAL']] },
  { c: '三', pt: ['três'], on: ['サン'], kun: ['みっ(つ)'], strokes: 3, words: [['mittsu', 'KUN'], ['sannin', 'ON']] },
  { c: '十', pt: ['dez'], on: ['ジュウ'], kun: ['とお'], strokes: 2, words: [['juu', 'ON']] },
  { c: '円', pt: ['iene', 'círculo'], on: ['エン'], kun: ['まる(い)'], strokes: 4, words: [['en', 'ON']] },
  { c: '大', pt: ['grande'], on: ['ダイ', 'タイ'], kun: ['おお(きい)'], strokes: 3, words: [['daigaku', 'ON']] },
];
const KANJI_SLUG: Record<string, string> = { 日: 'nichi', 本: 'hon', 人: 'hito', 学: 'gaku', 生: 'sei', 先: 'sen', 上: 'ue', 下: 'shita', 中: 'naka', 山: 'yama', 食: 'shoku', 見: 'miru', 行: 'iku', 花: 'hana', 大: 'dai', 来: 'kuru', 言: 'iu', 出: 'deru', 一: 'ichi', 二: 'ni', 三: 'san', 十: 'juu', 円: 'en' };
export const HANDWRITTEN_KANJI = new Set(KANJI_DATA.map((k) => k.c));
export const kanjiKey = (c: string) => 'kanji-' + (KANJI_SLUG[c] ?? 'u' + c.codePointAt(0)!.toString(16));
export const kanjiId = (c: string) => uid(kanjiKey(c));

export function buildLexicon() {
  const byKey = new Map(WORDS.map((w) => [w.key, w]));
  const vocabulary: VocabularyItem[] = WORDS.map((w) => ({
    ...base('vocab-' + w.key, `${w.w} (${w.pt[0]})`, SOURCES, levelOf(WORD_LEVEL.get(w.key) ?? 'N5')),
    content_type: 'VOCABULARY', written_form: w.w, reading_kana: w.r, meanings_pt: w.pt, part_of_speech: w.pos,
    ...(w.verb ? { verb_class: w.verb } : {}), ...(w.note ? { usage_notes: w.note } : {}),
    kanji_ids: (w.kanji ?? []).filter((c) => HANDWRITTEN_KANJI.has(c) || TRACK_CHARS.has(c)).map(kanjiId),
    examples: w.ex ? [ex('vocab-' + w.key, ...w.ex)] : [],
  }));
  const kanji: KanjiItem[] = KANJI_DATA.map((k) => ({
    ...base(kanjiKey(k.c), `${k.c} (${k.pt[0]})`, SOURCES),
    content_type: 'KANJI', character: k.c, meanings_pt: k.pt, on_readings: k.on, kun_readings: k.kun, stroke_count: k.strokes,
    word_examples: k.words.map(([wk, type]) => {
      const w = byKey.get(wk)!;
      return { vocabulary_id: vocabId(wk), written_form: w.w, reading_kana: w.r, meaning_pt: w.pt[0]!, reading_type: type };
    }),
  }));
  return { vocabulary, kanji };
}

// ---------- Grammar ----------

const g = (key: string, title: string, p: Omit<GrammarPoint, keyof ReturnType<typeof base> | 'content_type'>, level: Level = 'N5'): GrammarPoint => ({
  ...base('grammar-' + key, title, SOURCES, levelOf(level)), content_type: 'GRAMMAR', ...p,
});

export const GRAMMAR: GrammarPoint[] = [
  g('wa-desu', 'A は B です (A é B)', {
    formation_rule: '[assunto] は [substantivo] です。',
    meaning_pt: 'Diz o que o assunto é. は marca o tópico: "falando de A, é B". です deixa a frase educada.',
    usage_conditions: 'Frases afirmativas no presente, em situação educada. Quando o assunto já está claro, ele pode ser omitido: 学生です。',
    register: 'STANDARD_POLITE',
    contrast_points: [
      'は marca o tópico (do que se fala). Não é exatamente "o sujeito": esse papel é da partícula が, que vem depois.',
      'Como partícula, は se escreve は mas se lê "wa".',
    ],
    common_errors: [
      'Esquecer です no fim: わたしは学生 soa informal; na lição use わたしは学生です。',
      'Escrever わ no lugar de は (a pronúncia é "wa", a letra é は).',
      'Escrever palavra estrangeira em hiragana: こーひー → コーヒー.',
    ],
    examples: [
      ex('g-wa-1', 'わたしは学生です。', 'わたしはがくせいです。', 'Eu sou estudante.'),
      ex('g-wa-2', 'たなかさんは日本人です。', 'たなかさんはにほんじんです。', 'O(a) Tanaka é japonês(a).'),
      ex('g-wa-3', 'これは本です。', 'これはほんです。', 'Isto é um livro.'),
      ex('g-wa-4', 'それはコーヒーです。', 'それはコーヒーです。', 'Isso é café.'),
    ],
  }),
  g('i-adj-desu', 'Adjetivo い + です', {
    formation_rule: '[assunto] は [adjetivo い] です。',
    meaning_pt: 'Descreve o assunto: grande, pequeno, caro, gostoso. O adjetivo termina em い e vem antes de です.',
    usage_conditions: 'Presente afirmativo educado. O い faz parte do adjetivo e não cai: おおきいです.',
    register: 'STANDARD_POLITE',
    contrast_points: ['Sem です a frase fica informal (くるまはおおきい).', 'たかい significa caro e também alto.'],
    common_errors: ['Pôr っ onde não tem: たっかい → たかい.', 'Esquecer です.'],
    examples: [
      ex('g-iadj-1', 'くるまはおおきいです。', 'くるまはおおきいです。', 'O carro é grande.'),
      ex('g-iadj-2', 'すしはおいしいです。', 'すしはおいしいです。', 'O sushi é gostoso.'),
      ex('g-iadj-3', '本はやすいです。', 'ほんはやすいです。', 'O livro é barato.'),
    ],
  }),
  g('ka-question', 'Perguntas com か; はい e いいえ', {
    formation_rule: '[frase com です] + か。 → pergunta. Resposta: はい、そうです。 / いいえ、ちがいます。',
    meaning_pt: 'か no fim transforma a frase em pergunta. A ordem das palavras não muda.',
    usage_conditions: 'Em japonês escrito, a pergunta educada termina com か e 。 (o ？ também aparece em textos informais).',
    register: 'STANDARD_POLITE',
    contrast_points: ['はい、そうです confirma; いいえ、ちがいます corrige de forma educada.', 'A entonação sobe no か.'],
    common_errors: ['Esquecer o か e a pergunta virar afirmação.'],
    examples: [
      ex('g-ka-1', 'マリアさんは学生ですか。', 'マリアさんはがくせいですか。', 'A Maria é estudante?'),
      ex('g-ka-2', 'はい、そうです。', 'はい、そうです。', 'Sim, é.'),
      ex('g-ka-3', 'いいえ、ちがいます。', 'いいえ、ちがいます。', 'Não, não é.'),
    ],
  }),
  g('nan-dare', 'なん e だれ (o quê / quem)', {
    formation_rule: '[assunto] は なん ですか。 / [assunto] は だれ ですか。',
    meaning_pt: 'Palavras de pergunta ficam no lugar da resposta: これは本です → これはなんですか.',
    usage_conditions: 'なん para coisas, だれ para pessoas. Antes de です usa-se なん (não なに).',
    register: 'STANDARD_POLITE',
    contrast_points: ['なにですか não se usa; diga なんですか.', 'Para pessoas, だれ (ou どなた, mais formal, mais adiante).'],
    common_errors: ['Usar なん para pessoas (あの人はなんですか).', 'Escrever なにですか.'],
    examples: [
      ex('g-nan-1', 'これはなんですか。', 'これはなんですか。', 'O que é isto?'),
      ex('g-nan-2', 'あの人はだれですか。', 'あのひとはだれですか。', 'Quem é aquela pessoa?'),
      ex('g-nan-3', 'それはおちゃです。', 'それはおちゃです。', 'Isso é chá.'),
    ],
  }),
  g('arimasu-imasu', 'あります e います (existir, estar)', {
    formation_rule: 'Existência: [lugar] に [coisa] が あります / [ser vivo] が います。 Localização: [coisa] は [lugar] に あります / [ser vivo] は [lugar] に います。',
    meaning_pt: 'あります: coisas e plantas. います: pessoas e animais. に marca o lugar onde algo está; が apresenta o que existe (informação nova).',
    usage_conditions: 'Use existência para dizer "tem X em tal lugar" e localização para dizer "X está em tal lugar". に e が aparecem aqui só dentro destes padrões; as outras funções vêm depois.',
    register: 'STANDARD_POLITE',
    contrast_points: [
      'つくえの上に本があります (tem um livro em cima da mesa) × 本はつくえの上にあります (o livro está em cima da mesa).',
      'ねこがいます (gato: vivo) × 本があります (livro: coisa).',
      'Lugar de existência usa に, não で.',
    ],
    common_errors: ['Usar あります para animais (ねこがあります).', 'Usar で no lugar de に (へやでテレビがあります).', 'Usar を (本をあります).'],
    examples: [
      ex('g-aru-1', 'つくえの上に本があります。', 'つくえのうえにほんがあります。', 'Tem um livro em cima da mesa.'),
      ex('g-aru-2', 'いすの下にねこがいます。', 'いすのしたにねこがいます。', 'Tem um gato embaixo da cadeira.'),
      ex('g-aru-3', 'テレビはへやにあります。', 'テレビはへやにあります。', 'A televisão está no quarto.'),
      ex('g-aru-4', 'いぬはつくえのとなりにいます。', 'いぬはつくえのとなりにいます。', 'O cachorro está ao lado da mesa.'),
    ],
  }),
  g('position', 'Posição: [lugar] の 上 / 下 / 中 / となり / まえ / うしろ', {
    formation_rule: '[objeto de referência] の [posição] に …',
    meaning_pt: 'Para dizer onde: つくえの上 (em cima da mesa), かばんの中 (dentro da bolsa). の liga o objeto à posição.',
    usage_conditions: 'Junto com あります/います e a partícula に.',
    register: 'STANDARD_POLITE',
    contrast_points: ['A ordem é a inversa do português: つくえの上 = "da mesa, em cima".'],
    common_errors: ['Esquecer o の: つくえ上.'],
    examples: [
      ex('g-pos-1', 'かばんの中にペンがあります。', 'かばんのなかにペンがあります。', 'Tem uma caneta dentro da bolsa.'),
      ex('g-pos-2', 'へやのまえにいぬがいます。', 'へやのまえにいぬがいます。', 'Tem um cachorro na frente do quarto.'),
    ],
  }),
  ...GRAMMAR_M1B.map(([key, title, p]) => g(key, title, p)),
  ...GRAMMAR_M1C.map(([key, title, p]) => g(key, title, p)),
  ...GRAMMAR_M2A.map(([key, title, p]) => g(key, title, p)),
  ...GRAMMAR_M2B.map(([key, title, p]) => g(key, title, p)),
  ...GRAMMAR_M3.map(([key, title, p]) => g(key, title, p)),
  ...GRAMMAR_M4.map(([key, title, p]) => g(key, title, p)),
  ...GRAMMAR_N5C.map(([key, title, p]) => g(key, title, p)),
  ...GRAMMAR_M5A.map(([key, title, p]) => g(key, title, p, 'N4')),
  ...GRAMMAR_M5B.map(([key, title, p]) => g(key, title, p, 'N4')),
  ...GRAMMAR_M5C.map(([key, title, p]) => g(key, title, p, 'N4')),
  ...GRAMMAR_M5D.map(([key, title, p]) => g(key, title, p, 'N4')),
  ...GRAMMAR_M6A.map(([key, title, p]) => g(key, title, p, 'N3')),
  ...GRAMMAR_M6B.map(([key, title, p]) => g(key, title, p, 'N3')),
  ...GRAMMAR_M6C.map(([key, title, p]) => g(key, title, p, 'N3')),
  ...GRAMMAR_M7A.map(([key, title, p]) => g(key, title, p, 'N2')),
  ...GRAMMAR_M7B.map(([key, title, p]) => g(key, title, p, 'N2')),
  ...GRAMMAR_M7C.map(([key, title, p]) => g(key, title, p, 'N2')),
];
export const grammarId = (k: string) => uid('grammar-' + k);
