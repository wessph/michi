// Vocabulary and grammar of M2 topics 16–20 (ましょう and wishes, plain form, けど and から, こと/の, comparison).
// Topics follow Nihongo Easy 2; every sentence here is original.
import type { W, GrammarData } from './lexicon-m1b.ts';
import { ex } from './lib.ts';

export const WORDS_M2B: W[] = [
  // Topic 16
  { key: 'hoshii', w: 'ほしい', r: 'ほしい', pt: ['querer (uma coisa)'], pos: 'I_ADJECTIVE', note: 'A coisa leva が: スマホがほしいです. Funciona como adjetivo い.' },
  { key: 'atarashii', w: 'あたらしい', r: 'あたらしい', pt: ['novo'], pos: 'I_ADJECTIVE' },
  { key: 'issho', w: 'いっしょに', r: 'いっしょに', pt: ['juntos'], pos: 'ADVERB' },
  { key: 'resutoran', w: 'レストラン', r: 'レストラン', pt: ['restaurante'], pos: 'NOUN' },
  // Topic 18
  { key: 'demo', w: 'でも', r: 'でも', pt: ['mas (no começo da frase)'], pos: 'CONJUNCTION' },
  { key: 'dakara', w: 'だから', r: 'だから', pt: ['por isso (no começo da frase)'], pos: 'CONJUNCTION' },
  { key: 'naze', w: 'なぜ', r: 'なぜ', pt: ['por quê'], pos: 'ADVERB', note: 'Na conversa também se diz なんで. A resposta termina em からです.' },
  { key: 'chiketto', w: 'チケット', r: 'チケット', pt: ['passagem', 'ingresso'], pos: 'NOUN' },
  { key: 'intaanetto', w: 'インターネット', r: 'インターネット', pt: ['internet'], pos: 'NOUN' },
  // Topic 19
  { key: 'suki', w: 'すき', r: 'すき', pt: ['gostar de (adjetivo な)'], pos: 'NA_ADJECTIVE', note: 'O que se gosta leva が: すしがすきです. O kanji é 好き.' },
  { key: 'dekimasu', w: 'できます', r: 'できます', pt: ['conseguir', 'ser capaz'], pos: 'VERB', verb: 'ICHIDAN', note: 'O que se consegue leva が: ことができます.' },
  { key: 'yume', w: 'ゆめ', r: 'ゆめ', pt: ['sonho'], pos: 'NOUN' },
  { key: 'souji', w: 'そうじ', r: 'そうじ', pt: ['limpeza'], pos: 'NOUN', note: 'そうじします = limpar.' },
  { key: 'taihen', w: 'たいへん', r: 'たいへん', pt: ['difícil', 'trabalhoso'], pos: 'NA_ADJECTIVE' },
  { key: 'kanji', w: 'かんじ', r: 'かんじ', pt: ['kanji'], pos: 'NOUN', note: 'O kanji é 漢字.' },
  // Topic 20
  { key: 'eki', w: 'えき', r: 'えき', pt: ['estação'], pos: 'NOUN' },
  { key: 'chikai', w: 'ちかい', r: 'ちかい', pt: ['perto'], pos: 'I_ADJECTIVE' },
  { key: 'hayai', w: 'はやい', r: 'はやい', pt: ['rápido', 'cedo'], pos: 'I_ADJECTIVE' },
  { key: 'jitensha', w: 'じてんしゃ', r: 'じてんしゃ', pt: ['bicicleta'], pos: 'NOUN' },
  { key: 'suupaa', w: 'スーパー', r: 'スーパー', pt: ['supermercado'], pos: 'NOUN' },
];

export const GRAMMAR_M2B: GrammarData[] = [
  ['mashou-tai-hoshii', 'Vamos (ましょう), quero fazer (たい), quero ter (ほしい)', {
    formation_rule: 'Vamos: [radical]ましょう (食べましょう). Quero fazer: [radical]たいです (食べたいです). Quero ter: [coisa] が ほしいです.',
    meaning_pt: 'ましょう convida: "vamos comer". たい é querer fazer algo. ほしい é querer uma coisa. Radical = a forma ます sem ます (食べ, 行き).',
    usage_conditions: 'たい e ほしい funcionam como adjetivos い: 行きたかったです (queria ir), ほしくないです (não quero). Com たい, を ou が antes do verbo; na lição use を.',
    register: 'STANDARD_POLITE',
    contrast_points: ['スマホがほしいです (quero um celular) × スマホをかいたいです (quero comprar um celular).', 'ましょう é convite ou sugestão, não desejo.'],
    common_errors: ['スマホをほしいです: com ほしい a coisa leva が.', '食べるたいです: たい vai no radical (食べ).', '行きたいでした: o passado vai no たい: 行きたかったです.'],
    examples: [
      ex('g-mashou-1', 'こうえんに行きましょう。', 'こうえんにいきましょう。', 'Vamos ao parque.'),
      ex('g-tai-1', '日本に行きたいです。', 'にほんにいきたいです。', 'Quero ir ao Japão.'),
      ex('g-hoshii-1', 'あたらしいスマホがほしいです。', 'あたらしいスマホがほしいです。', 'Quero um celular novo.'),
      ex('g-tai-2', 'ともだちとうみに行きたかったです。', 'ともだちとうみにいきたかったです。', 'Eu queria ir à praia com amigos.'),
    ],
  }],
  ['plain-form', 'Forma curta (dicionário, た, ない)', {
    formation_rule: 'Presente: 食べる. Passado (forma た): forma て com た no lugar de て: 食べた, のんだ. Negativo (forma ない): grupo 1 tira る + ない (食べない); grupo 5 troca "u" por "a" + ない (行かない, のまない); う vira わ (あう → あわない). Irregulares: する → しない; ある → ない. Passado negativo: ない → なかった.',
    meaning_pt: 'É a forma das conversas informais e a base de muitas estruturas (けど, から, こと). Adjetivo い na forma curta é só tirar o です.',
    usage_conditions: 'Com amigos e família: 食べた? (comeu?). Nas frases educadas das lições, a forma curta aparece dentro da frase, antes de けど, から e こと.',
    register: 'PLAIN',
    contrast_points: ['食べました (educado) = 食べた (curto).', 'あう → あわない (não あない).', 'ある → ない (sem あ).'],
    common_errors: ['行きない: no grupo 5 o "u" vira "a": 行かない.', 'のみた: a forma た segue a forma て: のんだ.'],
    examples: [
      ex('g-plain-1', '食べる・食べた・食べない・食べなかった', 'たべる・たべた・たべない・たべなかった', 'comer: presente, passado, negativo, passado negativo'),
      ex('g-plain-2', 'のむ・のんだ・のまない・のまなかった', 'のむ・のんだ・のまない・のまなかった', 'beber'),
      ex('g-plain-3', 'する・した・しない・しなかった', 'する・した・しない・しなかった', 'fazer'),
      ex('g-plain-4', 'たのしい・たのしかった・たのしくない・たのしくなかった', 'たのしい・たのしかった・たのしくない・たのしくなかった', 'divertido'),
    ],
  }],
  ['kedo-kara', 'けど (mas) e から (porque, então)', {
    formation_rule: '[frase em forma curta] けど、[contraste]。 · [causa em forma curta] から、[consequência]。',
    meaning_pt: 'けど liga duas ideias que se contrapõem: "está frio, mas vou". から dá o motivo: "está frio, então vou tomar algo quente".',
    usage_conditions: 'No começo de uma frase nova: でも / だけど (mas) e だから (por isso). Para responder "por quê?" (なぜ / なんで): …からです。',
    register: 'STANDARD_POLITE',
    contrast_points: ['あついけど、ラーメンを食べました (mesmo quente, comi lámen).', 'あついから、みずをのみます (como está quente, bebo água).', 'A causa vem antes de から; em português, "porque" costuma vir depois.'],
    common_errors: ['Pôr です antes de けど/から nas frases da lição: use a forma curta (さむいけど).', 'Trocar a ordem: ラーメンを食べたから、あつい.'],
    examples: [
      ex('g-kedo-1', 'きょうはさむいけど、こうえんに行きます。', 'きょうはさむいけど、こうえんにいきます。', 'Hoje está frio, mas vou ao parque.'),
      ex('g-kara-1', 'あしたしごとするから、きょうははやくねます。', 'あしたしごとするから、きょうははやくねます。', 'Como amanhã vou trabalhar, hoje durmo cedo.'),
      ex('g-kara-2', 'なぜすしがすきですか。おいしいからです。', 'なぜすしがすきですか。おいしいからです。', 'Por que você gosta de sushi? Porque é gostoso.'),
    ],
  }],
  ['koto-no', 'Transformar uma ação em substantivo: こと e の', {
    formation_rule: '[frase em forma curta] こと / の. Usos: …ことはたのしいです; …ことがすきです; …ことができます.',
    meaning_pt: 'こと transforma uma ação em "coisa": 日本ごをべんきょうすること = (o ato de) estudar japonês. Assim ela pode ser o assunto ou o objeto da frase.',
    usage_conditions: 'すき e できる levam が: えいがを見ることがすきです. Com すき, の também é comum (見るのがすきです). Com できる, use こと.',
    register: 'STANDARD_POLITE',
    contrast_points: ['かんじをかくことができます = consigo escrever kanji.', 'わたしのゆめは日本に行くことです = meu sonho é ir ao Japão.'],
    common_errors: ['Usar a forma ます antes de こと: 見ますこと → 見ること.', 'Usar を antes de すき/できる: ことをすきです → ことがすきです.'],
    examples: [
      ex('g-koto-1', 'えいがを見ることはたのしいです。', 'えいがをみることはたのしいです。', 'Assistir a filmes é divertido.'),
      ex('g-koto-2', 'ともだちにあうのがすきです。', 'ともだちにあうのがすきです。', 'Gosto de encontrar os amigos.'),
      ex('g-koto-3', 'かんじをかくことができます。', 'かんじをかくことができます。', 'Consigo escrever kanji.'),
    ],
  }],
  ['comparison', 'Comparação: のほうが e より', {
    formation_rule: '[A] のほうが [adjetivo] です (A é mais…). [A] は [B] より [adjetivo] です (A é mais… que B). [A] のほうが [B] より [adjetivo] です.',
    meaning_pt: 'より = "do que". のほうが = "o lado de A", isto é, A é mais. O adjetivo não muda: não existe uma palavra para "mais".',
    usage_conditions: 'Com のほうが, a ordem pode inverter: やきそばよりすしのほうがおいしいです.',
    register: 'STANDARD_POLITE',
    contrast_points: ['すしはやきそばよりおいしいです = すしのほうがやきそばよりおいしいです.', 'より fica colado no item que é menos.'],
    common_errors: ['Pôr より depois do item que é mais: やきそばはすしよりおいしい (diz o contrário).', 'Usar から no lugar de より.'],
    examples: [
      ex('g-cmp-1', 'すしのほうがおいしいです。', 'すしのほうがおいしいです。', 'O sushi é mais gostoso.'),
      ex('g-cmp-2', 'くるまはじてんしゃよりはやいです。', 'くるまはじてんしゃよりはやいです。', 'O carro é mais rápido que a bicicleta.'),
      ex('g-cmp-3', 'きのうよりきょうのほうがあついです。', 'きのうよりきょうのほうがあついです。', 'Hoje está mais quente que ontem.'),
    ],
  }],
];
