// Vocabulary and grammar of M1 topics 3–5 (の, adjective い past, verb sentences with を).
// Topics follow Nihongo Easy 1 (the learner's course book); every sentence here is original.
import type { GrammarPoint, VocabularyItem } from '@michi/contract';
import { ex } from './lib.ts';

type Pos = VocabularyItem['part_of_speech'];
export interface W { key: string; w: string; r: string; pt: string[]; pos: Pos; kanji?: string[]; verb?: VocabularyItem['verb_class']; note?: string; ex?: [string, string, string] }

export const WORDS_M1B: W[] = [
  // Topic 3: の
  { key: 'yama', w: '山', r: 'やま', pt: ['montanha'], pos: 'NOUN', kanji: ['山'], ex: ['日本の山はおおきいです。', 'にほんのやまはおおきいです。', 'As montanhas do Japão são grandes.'] },
  { key: 'umi', w: 'うみ', r: 'うみ', pt: ['mar', 'praia'], pos: 'NOUN', note: 'O kanji é 海; por enquanto, escreva em hiragana.' },
  { key: 'anata', w: 'あなた', r: 'あなた', pt: ['você'], pos: 'PRONOUN', note: 'Existe, mas os japoneses evitam: é mais natural usar o nome da pessoa + さん.' },
  { key: 'kyou', w: 'きょう', r: 'きょう', pt: ['hoje'], pos: 'NOUN', note: 'O kanji é 今日 (leitura especial). Por enquanto, em hiragana.' },
  { key: 'tanoshii', w: 'たのしい', r: 'たのしい', pt: ['divertido', 'agradável'], pos: 'I_ADJECTIVE' },
  { key: 'anime', w: 'アニメ', r: 'アニメ', pt: ['anime', 'desenho animado'], pos: 'NOUN', note: 'Palavra estrangeira: katakana.' },
  // Topic 4: past of い adjectives
  { key: 'kinou', w: 'きのう', r: 'きのう', pt: ['ontem'], pos: 'NOUN', note: 'O kanji é 昨日 (leitura especial).' },
  { key: 'asagohan', w: 'あさごはん', r: 'あさごはん', pt: ['café da manhã'], pos: 'NOUN' },
  { key: 'hirugohan', w: 'ひるごはん', r: 'ひるごはん', pt: ['almoço'], pos: 'NOUN' },
  { key: 'bangohan', w: 'ばんごはん', r: 'ばんごはん', pt: ['jantar'], pos: 'NOUN', note: 'よるごはん também se usa, mais informal.' },
  { key: 'eiga', w: 'えいが', r: 'えいが', pt: ['filme'], pos: 'NOUN' },
  { key: 'atsui', w: 'あつい', r: 'あつい', pt: ['quente (clima)'], pos: 'I_ADJECTIVE' },
  { key: 'samui', w: 'さむい', r: 'さむい', pt: ['frio (clima)'], pos: 'I_ADJECTIVE' },
  { key: 'ii', w: 'いい', r: 'いい', pt: ['bom'], pos: 'I_ADJECTIVE', note: 'Irregular: o passado é よかったです (não いかった).' },
  // Topic 5: verb sentences and を
  { key: 'tabemasu', w: '食べます', r: 'たべます', pt: ['comer'], pos: 'VERB', verb: 'ICHIDAN', kanji: ['食'], note: 'Forma de dicionário: 食べる (たべる). O kanji 食 vem no tópico 7; até lá, em kana.', ex: ['わたしはすしをたべます。', 'わたしはすしをたべます。', 'Eu como sushi.'] },
  { key: 'mimasu', w: '見ます', r: 'みます', pt: ['ver', 'assistir'], pos: 'VERB', verb: 'ICHIDAN', kanji: ['見'], note: 'Forma de dicionário: 見る (みる). O kanji 見 vem no tópico 7; até lá, em kana.', ex: ['マリアさんはアニメをみます。', 'マリアさんはアニメをみます。', 'A Maria assiste anime.'] },
  { key: 'raamen', w: 'ラーメン', r: 'ラーメン', pt: ['lámen'], pos: 'NOUN', note: 'Katakana, com ー na vogal longa.' },
  { key: 'yakisoba', w: 'やきそば', r: 'やきそば', pt: ['yakisoba'], pos: 'NOUN' },
  { key: 'dorama', w: 'ドラマ', r: 'ドラマ', pt: ['novela', 'série (dorama)'], pos: 'NOUN' },
];

export type GrammarData = [key: string, title: string, p: Pick<GrammarPoint, 'formation_rule' | 'meaning_pt' | 'usage_conditions' | 'register' | 'contrast_points' | 'common_errors' | 'examples'>];

export const GRAMMAR_M1B: GrammarData[] = [
  ['no-possessive', 'Partícula の (de, do, da)', {
    formation_rule: '[A] の [B] → "B de A".',
    meaning_pt: 'の liga dois substantivos: o primeiro diz de quem é, de onde é ou de quando é o segundo. わたしの本 = o meu livro.',
    usage_conditions: 'Posse (わたしの本), origem (日本の山), tempo (きょうのすし). A ordem é a inversa do português: o dono vem antes.',
    register: 'STANDARD_POLITE',
    contrast_points: ['わたしの = meu, minha; あなたの = seu, sua; たなかさんの = do Tanaka.', 'Em japonês não muda com gênero nem número: わたしの本 serve para "meu livro" e "meus livros".'],
    common_errors: ['Inverter a ordem: 本のわたし ("eu do livro").', 'Esquecer o の: わたし本.'],
    examples: [
      ex('g-no-1', 'これはわたしの本です。', 'これはわたしのほんです。', 'Este é o meu livro.'),
      ex('g-no-2', '日本の山はおおきいです。', 'にほんのやまはおおきいです。', 'As montanhas do Japão são grandes.'),
      ex('g-no-3', 'きょうのすしはおいしいです。', 'きょうのすしはおいしいです。', 'O sushi de hoje está gostoso.'),
      ex('g-no-4', 'マリアさんのかばんはちいさいです。', 'マリアさんのかばんはちいさいです。', 'A bolsa da Maria é pequena.'),
    ],
  }],
  ['i-adj-past', 'Adjetivo い no passado: 〜かったです', {
    formation_rule: 'Tire o い final e ponha かった: おいしい → おいしかったです。',
    meaning_pt: 'Descreve como algo era ou estava: "estava gostoso", "foi divertido", "estava frio".',
    usage_conditions: 'O passado fica no adjetivo, não no です: おいしかったです (e não おいしいでした). いい é irregular: よかったです.',
    register: 'STANDARD_POLITE',
    contrast_points: ['おいしいです (está gostoso) × おいしかったです (estava gostoso).', 'いい → よかったです, porque o passado vem da forma antiga よい.'],
    common_errors: ['おいしいでした: o passado não vai no です.', 'いかったです no lugar de よかったです.', 'Esquecer o っ: おいしかたです.'],
    examples: [
      ex('g-past-1', 'きのうはさむかったです。', 'きのうはさむかったです。', 'Ontem estava frio.'),
      ex('g-past-2', 'あさごはんはおいしかったです。', 'あさごはんはおいしかったです。', 'O café da manhã estava gostoso.'),
      ex('g-past-3', 'きのうのえいがはたのしかったです。', 'きのうのえいがはたのしかったです。', 'O filme de ontem foi divertido.'),
      ex('g-past-4', 'きのうのえいがはよかったです。', 'きのうのえいがはよかったです。', 'O filme de ontem foi bom.'),
    ],
  }],
  ['wo-verb', 'Frase com verbo e partícula を', {
    formation_rule: '[assunto] は [objeto] を [verbo]ます。',
    meaning_pt: 'O verbo fica sempre no fim da frase. を marca o objeto: aquilo que se come, se assiste, se bebe.',
    usage_conditions: 'を se escreve を mas se lê "o". A forma 〜ます é educada e vale para o presente e o futuro.',
    register: 'STANDARD_POLITE',
    contrast_points: ['すしをたべます (como sushi): すし é o objeto.', 'A ordem é assunto, objeto, verbo: o verbo não vai no meio como em português.'],
    common_errors: ['Escrever お no lugar de を.', 'Pôr o verbo no meio: わたしはたべますすしを.', 'Usar は no lugar de を: すしはたべます (muda o sentido).'],
    examples: [
      ex('g-wo-1', 'わたしはラーメンをたべます。', 'わたしはラーメンをたべます。', 'Eu como lámen.'),
      ex('g-wo-2', 'たなかさんはアニメをみます。', 'たなかさんはアニメをみます。', 'O Tanaka assiste anime.'),
      ex('g-wo-3', 'マリアさんはやきそばをたべます。', 'マリアさんはやきそばをたべます。', 'A Maria come yakisoba.'),
    ],
  }],
];
