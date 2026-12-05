// Vocabulary and grammar of M2 topics 11–15 (と, で, て form, joining sentences, ています).
// Topics follow Nihongo Easy 2; every sentence here is original.
import type { W, GrammarData } from './lexicon-m1b.ts';
import { ex } from './lib.ts';

export const WORDS_M2A: W[] = [
  // Topic 11: と
  { key: 'kazoku', w: 'かぞく', r: 'かぞく', pt: ['família'], pos: 'NOUN', note: 'Falando da própria família, não precisa de わたしの.' },
  { key: 'tomodachi', w: 'ともだち', r: 'ともだち', pt: ['amigo', 'amigos'], pos: 'NOUN' },
  // Topic 12: で
  { key: 'doko', w: 'どこ', r: 'どこ', pt: ['onde'], pos: 'PRONOUN', note: 'どこでべんきょうしますか = onde você estuda?' },
  { key: 'gakkou', w: 'がっこう', r: 'がっこう', pt: ['escola'], pos: 'NOUN', note: 'Com っ pequeno: がっこう.' },
  { key: 'kaisha', w: 'かいしゃ', r: 'かいしゃ', pt: ['empresa'], pos: 'NOUN' },
  { key: 'ie', w: 'いえ', r: 'いえ', pt: ['casa'], pos: 'NOUN', note: 'うち também quer dizer casa, mais pessoal (o meu lar).' },
  { key: 'jimu', w: 'ジム', r: 'ジム', pt: ['academia'], pos: 'NOUN' },
  { key: 'hikouki', w: 'ひこうき', r: 'ひこうき', pt: ['avião'], pos: 'NOUN' },
  { key: 'basu', w: 'バス', r: 'バス', pt: ['ônibus'], pos: 'NOUN' },
  { key: 'pasokon', w: 'パソコン', r: 'パソコン', pt: ['computador'], pos: 'NOUN' },
  { key: 'sumaho', w: 'スマホ', r: 'スマホ', pt: ['celular (smartphone)'], pos: 'NOUN' },
  { key: 'yomimasu', w: 'よみます', r: 'よみます', pt: ['ler'], pos: 'VERB', verb: 'GODAN', note: 'Grupo 5. Dicionário: よむ. Forma て: よんで.' },
  { key: 'hashirimasu', w: 'はしります', r: 'はしります', pt: ['correr'], pos: 'VERB', verb: 'GODAN', note: 'Termina em る, mas é do grupo 5: はしります, はしって.' },
  // Topic 13: て form
  { key: 'kakimasu', w: 'かきます', r: 'かきます', pt: ['escrever'], pos: 'VERB', verb: 'GODAN', note: 'Grupo 5. Dicionário: かく. Forma て: かいて.' },
  { key: 'oyogimasu', w: 'およぎます', r: 'およぎます', pt: ['nadar'], pos: 'VERB', verb: 'GODAN', note: 'Grupo 5. Dicionário: およぐ. Forma て: およいで.' },
  { key: 'hanashimasu', w: 'はなします', r: 'はなします', pt: ['conversar', 'falar'], pos: 'VERB', verb: 'GODAN', note: 'Grupo 5. Dicionário: はなす. Forma て: はなして.' },
  // Topic 14: joining sentences
  { key: 'aimasu', w: 'あいます', r: 'あいます', pt: ['encontrar (alguém)'], pos: 'VERB', verb: 'GODAN', note: 'A pessoa leva に: ともだちにあいます. Forma て: あって.' },
  { key: 'ofuro', w: 'おふろにはいります', r: 'おふろにはいります', pt: ['tomar banho (de banheira)'], pos: 'EXPRESSION', note: 'はいる é do grupo 5: はいります, はいって.' },
  { key: 'takusan', w: 'たくさん', r: 'たくさん', pt: ['bastante', 'muito'], pos: 'ADVERB' },
  { key: 'pan', w: 'パン', r: 'パン', pt: ['pão'], pos: 'NOUN' },
  { key: 'soshite', w: 'そして', r: 'そして', pt: ['e', 'e então'], pos: 'CONJUNCTION', note: 'Começa uma frase nova: …ました。そして、…' },
  { key: 'sorekara', w: 'それから', r: 'それから', pt: ['depois disso', 'e aí'], pos: 'CONJUNCTION' },
  // Topic 15: ています
  { key: 'ima', w: 'いま', r: 'いま', pt: ['agora'], pos: 'NOUN', note: 'O kanji é 今.' },
  { key: 'tsukaremasu', w: 'つかれます', r: 'つかれます', pt: ['cansar'], pos: 'VERB', verb: 'ICHIDAN', note: 'つかれています = estou cansado (estado).' },
];

export const GRAMMAR_M2A: GrammarData[] = [
  ['to-companion', 'Partícula と: com alguém', {
    formation_rule: '[pessoa] と [verbo] · ordem mais comum: と, に, を, verbo.',
    meaning_pt: 'と diz com quem você faz algo: ともだちと行きました (fui com amigos).',
    usage_conditions: 'Para a própria família e amigos, não precisa de わたしの: かぞくとりょこうしました = viajei com a minha família.',
    register: 'STANDARD_POLITE',
    contrast_points: ['ともだちと (com amigos) × ともだちに (para os amigos / encontrar amigos).', 'と também liga substantivos (pão e café), mas isso vem depois.'],
    common_errors: ['Usar で para companhia: ともだちで行きました.'],
    examples: [
      ex('g-to-1', 'かぞくとりょこうしました。', 'かぞくとりょこうしました。', 'Viajei com a minha família.'),
      ex('g-to-2', 'ともだちとこうえんに行きました。', 'ともだちとこうえんにいきました。', 'Fui ao parque com amigos.'),
      ex('g-to-3', 'たなかさんと日本ごをべんきょうします。', 'たなかさんとにほんごをべんきょうします。', 'Estudo japonês com o Tanaka.'),
    ],
  }],
  ['de-place-means', 'Partícula で: onde a ação acontece e com o quê', {
    formation_rule: '[lugar] で [ação] · [meio] で [ação].',
    meaning_pt: 'で marca o lugar onde algo é feito (大学でべんきょうします) e o meio usado (バスで行きます, スマホで見ます).',
    usage_conditions: 'に é PARA onde se vai ou onde algo está; で é ONDE a ação acontece. こうえんにはしります = corro para o parque; こうえんではしります = corro no parque.',
    register: 'STANDARD_POLITE',
    contrast_points: ['いえにいます (estou em casa: existência, に) × いえでべんきょうします (estudo em casa: ação, で).', 'バスで行きます: で = de, por meio de.'],
    common_errors: ['Usar に para o lugar da ação: 大学にべんきょうします.', 'Usar に para o meio: バスに行きます.'],
    examples: [
      ex('g-de-1', '大学でべんきょうします。', 'だいがくでべんきょうします。', 'Estudo na faculdade.'),
      ex('g-de-2', 'いえでえいがを見ます。', 'いえでえいがをみます。', 'Assisto a filmes em casa.'),
      ex('g-de-3', 'バスでかいしゃに行きます。', 'バスでかいしゃにいきます。', 'Vou para a empresa de ônibus.'),
      ex('g-de-4', 'スマホでアニメを見ました。', 'スマホでアニメをみました。', 'Assisti anime no celular.'),
    ],
  }],
  ['te-form', 'Forma て', {
    formation_rule: 'Grupo 1: る → て (食べる → 食べて). Grupo 5: う/つ/る → って (かう → かって); む/ぶ/ぬ → んで (のむ → のんで); く → いて (かく → かいて); ぐ → いで (およぐ → およいで); す → して (はなす → はなして). する → して. Exceção: 行く → 行って.',
    meaning_pt: 'A forma て não tem tempo sozinha: ela liga frases e forma outras estruturas (ています, てください).',
    usage_conditions: 'Para chegar nela, parta da forma de dicionário. Dica: a forma ます ajuda a descobrir o dicionário (のみます → のむ).',
    register: 'CONTEXTUAL',
    contrast_points: ['のむ → のんで (não のみて).', '行く → 行って, apesar de terminar em く.', 'かえる (grupo 5) → かえって; たべる (grupo 1) → たべて.'],
    common_errors: ['のみて, かきて: aplicar a regra do grupo 1 a um verbo do grupo 5.', '行いて no lugar de 行って.'],
    examples: [
      ex('g-te-1', '食べる → 食べて', 'たべる → たべて', 'comer'),
      ex('g-te-2', 'のむ → のんで', 'のむ → のんで', 'beber'),
      ex('g-te-3', 'かく → かいて', 'かく → かいて', 'escrever'),
      ex('g-te-4', '行く → 行って', 'いく → いって', 'ir'),
    ],
  }],
  ['te-sequence', 'Juntar ações com a forma て', {
    formation_rule: '[ação 1 em て]、[ação 2 em て]、[última ação com o tempo da frase].',
    meaning_pt: 'Várias ações em sequência: "acordei, comi e fui". Só a última leva o tempo (ます, ました).',
    usage_conditions: 'Para começar uma frase nova com "e", use そして ou それから: …ました。それから、…',
    register: 'STANDARD_POLITE',
    contrast_points: ['おきて、食べて、行きました (passado só no fim).', 'そして/それから ligam frases; a forma て liga ações dentro da frase.'],
    common_errors: ['Pôr o tempo em todas as ações: おきました、食べました、行きました (não é errado, mas soa como lista solta).', 'Deixar a última ação na forma て: …行って。'],
    examples: [
      ex('g-seq-1', '7じにおきて、パンを食べました。', 'しちじにおきて、パンをたべました。', 'Acordei às 7 e comi pão.'),
      ex('g-seq-2', 'ジムに行って、うんどうしました。', 'ジムにいって、うんどうしました。', 'Fui à academia e fiz exercício.'),
      ex('g-seq-3', 'ともだちにあって、たくさんはなしました。', 'ともだちにあって、たくさんはなしました。', 'Encontrei amigos e conversamos bastante.'),
    ],
  }],
  ['te-iru', 'Estar fazendo: 〜ています', {
    formation_rule: '[forma て] います (estou fazendo) · ていました (estava fazendo) · ていません (não estou fazendo).',
    meaning_pt: 'Ação em andamento: すしを食べています = estou comendo sushi. Também um estado que continua: つかれています = estou cansado.',
    usage_conditions: 'Com verbos de mudança, ています descreve o estado: おきています = estou acordado (não "estou acordando").',
    register: 'STANDARD_POLITE',
    contrast_points: ['食べます (como / vou comer) × 食べています (estou comendo).', 'おきます (acordo) × おきています (estou acordado).'],
    common_errors: ['Esquecer o い: 食べてます aparece na fala, mas na lição escreva 食べています.', 'Usar a forma ます antes de います: 食べますいます.'],
    examples: [
      ex('g-iru-1', 'いま日本ごをべんきょうしています。', 'いまにほんごをべんきょうしています。', 'Agora estou estudando japonês.'),
      ex('g-iru-2', '11じにねていました。', 'じゅういちじにねていました。', 'Às 11 eu estava dormindo.'),
      ex('g-iru-3', 'きょうはつかれています。', 'きょうはつかれています。', 'Hoje estou cansado.'),
    ],
  }],
];
