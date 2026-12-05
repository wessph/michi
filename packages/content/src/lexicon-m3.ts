// Vocabulary and grammar of M3 topics 21–30 (たことがある, たほうがいい, なる, に行く, と思う, つもり, たり, とき,
// ひつよう, adjective clauses). Topics follow Nihongo Easy 3; every sentence here is original.
import type { W, GrammarData } from './lexicon-m1b.ts';
import { ex } from './lib.ts';

export const WORDS_M3: W[] = [
  // Topic 21–22
  { key: 'yasai', w: 'やさい', r: 'やさい', pt: ['legumes', 'verduras'], pos: 'NOUN' },
  { key: 'osoku', w: 'おそく', r: 'おそく', pt: ['tarde (advérbio)'], pos: 'ADVERB', note: 'Vem de おそい (atrasado, lento): おそくねました = dormi tarde.' },
  { key: 'densha', w: 'でんしゃ', r: 'でんしゃ', pt: ['trem'], pos: 'NOUN' },
  { key: 'hayaku', w: 'はやく', r: 'はやく', pt: ['cedo', 'rápido (advérbio)'], pos: 'ADVERB', note: 'Vem de はやい: はやくねます = durmo cedo.' },
  // Topic 23
  { key: 'machi', w: 'まち', r: 'まち', pt: ['cidade', 'bairro'], pos: 'NOUN' },
  { key: 'isogashii', w: 'いそがしい', r: 'いそがしい', pt: ['ocupado', 'corrido'], pos: 'I_ADJECTIVE' },
  { key: 'genki', w: 'げんき', r: 'げんき', pt: ['bem de saúde', 'animado'], pos: 'NA_ADJECTIVE', note: 'Adjetivo な: げんきになりました.' },
  { key: 'kirei', w: 'きれい', r: 'きれい', pt: ['bonito', 'limpo'], pos: 'NA_ADJECTIVE', note: 'Termina em い, mas é adjetivo な: きれいになりました (não きれくなりました).' },
  { key: 'yuumei', w: 'ゆうめい', r: 'ゆうめい', pt: ['famoso'], pos: 'NA_ADJECTIVE' },
  // Topic 24
  { key: 'kimasu', w: '来ます', r: 'きます', pt: ['vir'], pos: 'VERB', verb: 'IRREGULAR', kanji: ['来'], note: 'Irregular. Dicionário: 来る (くる). Forma て: 来て (きて). Negativo: 来ない (こない).' },
  { key: 'yasumimasu', w: 'やすみます', r: 'やすみます', pt: ['descansar', 'faltar (ao trabalho)'], pos: 'VERB', verb: 'GODAN', note: 'Dicionário: やすむ. O kanji é 休.' },
  { key: 'doyoubi', w: 'どようび', r: 'どようび', pt: ['sábado'], pos: 'NOUN', note: 'Dias com に: どようびに行きました.' },
  { key: 'ginkou', w: 'ぎんこう', r: 'ぎんこう', pt: ['banco'], pos: 'NOUN' },
  { key: 'kafe', w: 'カフェ', r: 'カフェ', pt: ['café (o lugar)'], pos: 'NOUN', note: 'Também se diz きっさてん.' },
  // Topic 25
  { key: 'omoimasu', w: 'おもいます', r: 'おもいます', pt: ['achar', 'pensar'], pos: 'VERB', verb: 'GODAN', note: 'Dicionário: おもう. O kanji é 思.' },
  { key: 'iimasu', w: '言います', r: 'いいます', pt: ['dizer', 'falar'], pos: 'VERB', verb: 'GODAN', kanji: ['言'], note: 'Dicionário: 言う (いう). Passado: 言いました.' },
  { key: 'omoshiroi', w: 'おもしろい', r: 'おもしろい', pt: ['interessante', 'engraçado', 'legal'], pos: 'I_ADJECTIVE' },
  { key: 'muzukashii', w: 'むずかしい', r: 'むずかしい', pt: ['difícil'], pos: 'I_ADJECTIVE' },
  { key: 'tesuto', w: 'テスト', r: 'テスト', pt: ['prova', 'teste'], pos: 'NOUN' },
  { key: 'toshokan', w: 'としょかん', r: 'としょかん', pt: ['biblioteca'], pos: 'NOUN' },
  // Topic 26–27
  { key: 'ryuugaku', w: 'りゅうがく', r: 'りゅうがく', pt: ['intercâmbio (estudar no exterior)'], pos: 'NOUN', note: 'りゅうがくします = fazer intercâmbio.' },
  { key: 'rainen', w: 'らいねん', r: 'らいねん', pt: ['ano que vem'], pos: 'NOUN' },
  { key: 'nichiyoubi', w: 'にちようび', r: 'にちようび', pt: ['domingo'], pos: 'NOUN' },
  { key: 'ryouri', w: 'りょうり', r: 'りょうり', pt: ['comida', 'cozinhar'], pos: 'NOUN', note: 'りょうりします = cozinhar.' },
  { key: 'ongaku', w: 'おんがく', r: 'おんがく', pt: ['música'], pos: 'NOUN' },
  { key: 'kikimasu', w: 'ききます', r: 'ききます', pt: ['ouvir', 'escutar', 'perguntar'], pos: 'VERB', verb: 'GODAN', note: 'Dicionário: きく. Forma て: きいて. Perguntar a alguém: 先生にききます.' },
  // Topic 28–30
  { key: 'naraimasu', w: 'ならいます', r: 'ならいます', pt: ['aprender (com alguém)'], pos: 'VERB', verb: 'GODAN', note: 'Dicionário: ならう. Negativo: ならわない.' },
  { key: 'hitsuyou', w: 'ひつよう', r: 'ひつよう', pt: ['necessidade', 'necessário'], pos: 'NOUN' },
  { key: 'asatte', w: 'あさって', r: 'あさって', pt: ['depois de amanhã'], pos: 'NOUN' },
  { key: 'daijoubu', w: 'だいじょうぶ', r: 'だいじょうぶ', pt: ['tudo bem', 'sem problema'], pos: 'NA_ADJECTIVE' },
  { key: 'sumimasen', w: 'すみません', r: 'すみません', pt: ['desculpe', 'com licença'], pos: 'EXPRESSION' },
  { key: 'keeki', w: 'ケーキ', r: 'ケーキ', pt: ['bolo'], pos: 'NOUN' },
  { key: 'hito', w: '人', r: 'ひと', pt: ['pessoa'], pos: 'NOUN', kanji: ['人'], note: 'Sozinho, 人 se lê ひと.' },
];

export const GRAMMAR_M3: GrammarData[] = [
  ['ta-koto-ga-aru', 'Já fiz: [forma た] ことがあります', {
    formation_rule: '[verbo na forma た] ことがあります (já fiz) · ことがありません (nunca fiz).',
    meaning_pt: 'Conta uma experiência: "existe a vez em que eu fiz". すしを食べたことがあります = já comi sushi.',
    usage_conditions: 'Para experiências de vida, não para o que aconteceu ontem. Pergunta: …たことがありますか.',
    register: 'STANDARD_POLITE',
    contrast_points: ['きのうすしを食べました (comi ontem) × すしを食べたことがあります (já comi alguma vez).', 'ありません = nunca.'],
    common_errors: ['Usar o dicionário: 食べることがあります quer dizer "às vezes como".', 'Esquecer o が: 食べたことあります aparece na fala, mas na lição use が.'],
    examples: [
      ex('g-keiken-1', '日本に行ったことがあります。', 'にほんにいったことがあります。', 'Já fui ao Japão.'),
      ex('g-keiken-2', 'ドラマを見たことがありません。', 'ドラマをみたことがありません。', 'Nunca assisti a um dorama.'),
      ex('g-keiken-3', 'すしを食べたことがありますか。', 'すしをたべたことがありますか。', 'Você já comeu sushi?'),
    ],
  }],
  ['ta-hou-ga-ii', 'É melhor: [forma た] ほうがいいです', {
    formation_rule: '[verbo na forma た] ほうがいいです (é melhor fazer) · ほうがよかったです (era melhor ter feito).',
    meaning_pt: 'Conselho: "é melhor dormir". Vem da comparação (のほうが): esta opção é a melhor.',
    usage_conditions: 'No passado, só o いい muda: いい → よかった. Para "é melhor não fazer", use a forma ない: 行かないほうがいいです.',
    register: 'STANDARD_POLITE',
    contrast_points: ['ねたほうがいいです (é melhor dormir) × ねたほうがよかったです (era melhor ter dormido).'],
    common_errors: ['いかったです: o passado de いい é よかった.', 'Usar o dicionário: ねるほうがいい existe, mas no conselho use ねたほうがいい.'],
    examples: [
      ex('g-hou-1', 'やさいを食べたほうがいいです。', 'やさいをたべたほうがいいです。', 'É melhor comer legumes.'),
      ex('g-hou-2', 'でんしゃで行ったほうがいいです。', 'でんしゃでいったほうがいいです。', 'É melhor ir de trem.'),
      ex('g-hou-3', 'はやくねたほうがよかったです。', 'はやくねたほうがよかったです。', 'Era melhor ter dormido cedo.'),
    ],
  }],
  ['naru', 'Mudança: なる (ficar, virar)', {
    formation_rule: 'Adjetivo い: tire o い + くなります (さむくなります). Adjetivo な e substantivo: + になります (げんきになります, 先生になります).',
    meaning_pt: 'なる mostra uma mudança de estado: ficou frio, ficou famoso, virou professor.',
    usage_conditions: 'Passado: なりました (ficou). いい vira よくなります.',
    register: 'STANDARD_POLITE',
    contrast_points: ['さむいです (está frio) × さむくなりました (ficou frio).', 'きれい é adjetivo な: きれいになりました.'],
    common_errors: ['さむいになりました: adjetivo い usa く.', 'きれくなりました: きれい é な, use きれいに.'],
    examples: [
      ex('g-naru-1', 'きょうはさむくなりました。', 'きょうはさむくなりました。', 'Hoje ficou frio.'),
      ex('g-naru-2', 'へやはきれいになりました。', 'へやはきれいになりました。', 'O quarto ficou limpo.'),
      ex('g-naru-3', 'たなかさんは先生になりました。', 'たなかさんはせんせいになりました。', 'O Tanaka virou professor.'),
    ],
  }],
  ['ni-iku', 'Ir fazer algo: [radical] に行きます / 来ます', {
    formation_rule: '[lugar] に [radical] に 行きます / 来ます. Radical = forma ます sem ます (食べ, 見, べんきょうし).',
    meaning_pt: 'Diz a finalidade do movimento: "fui ao restaurante comer". O segundo に marca o objetivo.',
    usage_conditions: 'Com verbos de movimento: 行く, 来る, かえる. Com substantivos de ação também vale: こうえんにうんどうに行きました.',
    register: 'STANDARD_POLITE',
    contrast_points: ['レストランに食べに行きました: o primeiro に é o lugar, o segundo é o objetivo.', '行きます (ir) × 来ます (vir, até onde está quem fala).'],
    common_errors: ['食べるに行きました: use o radical (食べ).', 'レストランで食べに行きました: o lugar de destino leva に.'],
    examples: [
      ex('g-niiku-1', 'レストランに食べに行きました。', 'レストランにたべにいきました。', 'Fui ao restaurante comer.'),
      ex('g-niiku-2', 'としょかんにべんきょうしに行きます。', 'としょかんにべんきょうしにいきます。', 'Vou à biblioteca estudar.'),
      ex('g-niiku-3', 'ともだちはいえにえいがを見に来ました。', 'ともだちはいえにえいがをみにきました。', 'Meu amigo veio em casa assistir a um filme.'),
    ],
  }],
  ['to-omou', 'Opinião: [forma curta] とおもいます / と言いました', {
    formation_rule: '[frase em forma curta] とおもいます (acho que…) · と言いました (disse que…).',
    meaning_pt: 'とおもいます dá uma opinião ou um palpite. と言いました repete o que alguém disse.',
    usage_conditions: 'Antes de と, use a forma curta: 行くとおもいます, たのしかったとおもいます. Com adjetivo な ou substantivo, use だ: ゆうめいだとおもいます.',
    register: 'STANDARD_POLITE',
    contrast_points: ['あしたはさむいとおもいます (acho que amanhã vai fazer frio) × たなかさんはさむいと言いました (o Tanaka disse que está frio).', 'とおもいます também suaviza uma intenção: 行くとおもいます ≈ acho que vou.'],
    common_errors: ['行きますとおもいます: antes de と vai a forma curta.', 'Esquecer o と: 行くおもいます.'],
    examples: [
      ex('g-omou-1', 'あしたうみに行くとおもいます。', 'あしたうみにいくとおもいます。', 'Acho que vou à praia amanhã.'),
      ex('g-omou-2', 'テストはむずかしかったとおもいます。', 'テストはむずかしかったとおもいます。', 'Acho que a prova foi difícil.'),
      ex('g-omou-3', '先生はあしたテストがあると言いました。', 'せんせいはあしたテストがあるといいました。', 'O professor disse que amanhã tem prova.'),
    ],
  }],
  ['tsumori', 'Intenção: [dicionário] つもりです', {
    formation_rule: '[verbo no dicionário] つもりです (pretendo) · つもりでした (pretendia) · つもりはありません (não pretendo).',
    meaning_pt: 'Diz um plano já decidido: 日本に行くつもりです = pretendo ir ao Japão.',
    usage_conditions: 'Para falar de si. No negativo, o は entra: 行くつもりはありません. Para soar menos direto, muitos japoneses dizem 行くとおもいます.',
    register: 'STANDARD_POLITE',
    contrast_points: ['行きたいです (quero ir) × 行くつもりです (pretendo ir: já decidi).'],
    common_errors: ['行きますつもりです: use a forma de dicionário.', 'つもりがありません: no negativo use は.'],
    examples: [
      ex('g-tsumori-1', '大学で日本ごをべんきょうするつもりです。', 'だいがくでにほんごをべんきょうするつもりです。', 'Pretendo estudar japonês na faculdade.'),
      ex('g-tsumori-2', 'ともだちとカフェに行くつもりでした。', 'ともだちとカフェにいくつもりでした。', 'Eu pretendia ir a um café com um amigo.'),
      ex('g-tsumori-3', 'きょうはしごとするつもりはありません。', 'きょうはしごとするつもりはありません。', 'Hoje não pretendo trabalhar.'),
    ],
  }],
  ['tari', 'Listar ações: 〜たり〜たりします', {
    formation_rule: '[forma た] り、[forma た] りします. Ex.: 食べたり、のんだりしました.',
    meaning_pt: 'Lista algumas ações como exemplo, com a ideia de "e outras coisas". O tempo da frase fica no します do fim.',
    usage_conditions: 'Também com uma ação só: りょうりをしたりしました (cozinhei, entre outras coisas). Com たい: 行ったりしたいです.',
    register: 'STANDARD_POLITE',
    contrast_points: ['食べて、のみました (sequência: comi e depois bebi) × 食べたり、のんだりしました (comi, bebi etc., sem ordem).'],
    common_errors: ['Esquecer o します no fim: 食べたり、のんだり.', 'Pôr o passado no たり: 食べましたり.'],
    examples: [
      ex('g-tari-1', 'レストランで食べたり、のんだりしました。', 'レストランでたべたり、のんだりしました。', 'No restaurante comemos, bebemos etc.'),
      ex('g-tari-2', 'きのうは本をよんだり、べんきょうしたりしました。', 'きのうはほんをよんだり、べんきょうしたりしました。', 'Ontem li livros, estudei etc.'),
      ex('g-tari-3', 'おんがくをきいたりしました。', 'おんがくをきいたりしました。', 'Ouvi música, entre outras coisas.'),
    ],
  }],
  ['toki', 'Quando: [forma curta] とき', {
    formation_rule: '[forma curta] とき、[frase]. Adjetivo い: さむいとき. Adjetivo な: げんきなとき. Substantivo: 学生のとき.',
    meaning_pt: 'とき = "quando, na hora em que". Muitas vezes vem com は: うみに行ったときは….',
    usage_conditions: 'Dicionário antes de とき: a ação ainda não terminou (行くとき = na ida). Forma た: já terminou (行ったとき = quando estive lá).',
    register: 'STANDARD_POLITE',
    contrast_points: ['日本に行くとき、かばんをかいました (comprei antes de ir) × 日本に行ったとき、かばんをかいました (comprei lá).'],
    common_errors: ['Usar a forma ます: 行きますとき.', 'Esquecer o の com substantivo: 学生とき.'],
    examples: [
      ex('g-toki-1', 'すしを食べるとき、おちゃをのみます。', 'すしをたべるとき、おちゃをのみます。', 'Quando como sushi, tomo chá.'),
      ex('g-toki-2', 'うみに行ったときは、たのしかったです。', 'うみにいったときは、たのしかったです。', 'Quando fui à praia, foi divertido.'),
      ex('g-toki-3', 'さむいとき、おちゃをのみます。', 'さむいとき、おちゃをのみます。', 'Quando está frio, tomo chá.'),
    ],
  }],
  ['hitsuyou', 'Precisar: [dicionário] ひつようがあります', {
    formation_rule: '[verbo no dicionário] ひつようがあります (preciso) · ひつようがありました (precisava) · ひつようはありません (não preciso).',
    meaning_pt: 'ひつよう = necessidade. "Existe a necessidade de estudar" = preciso estudar.',
    usage_conditions: 'No negativo, は no lugar de が: 行くひつようはありません.',
    register: 'STANDARD_POLITE',
    contrast_points: ['べんきょうするひつようがあります (preciso estudar) × べんきょうしたほうがいいです (é melhor estudar: conselho).'],
    common_errors: ['べんきょうしますひつよう: use a forma de dicionário.', 'ひつようがありません: no negativo prefira は.'],
    examples: [
      ex('g-hitsu-1', '日本ごをべんきょうするひつようがあります。', 'にほんごをべんきょうするひつようがあります。', 'Preciso estudar japonês.'),
      ex('g-hitsu-2', 'きのういえでしごとするひつようがありました。', 'きのういえでしごとするひつようがありました。', 'Ontem eu precisava trabalhar de casa.'),
      ex('g-hitsu-3', 'あしたは学校に行くひつようはありません。', 'あしたはがっこうにいくひつようはありません。', 'Amanhã não preciso ir à escola.'),
    ],
  }],
  ['relative-clause', 'Oração adjetiva: [forma curta] + substantivo', {
    formation_rule: '[frase em forma curta] [substantivo]. Ex.: きのう食べた + ケーキ = o bolo que comi ontem.',
    meaning_pt: 'Em japonês, a descrição vem sempre antes do substantivo. Não existe palavra para "que": a frase curta encosta no substantivo.',
    usage_conditions: 'Na oração, o sujeito leva が (não は): ともだちがよんでいた本. Adjetivo な leva な: ラーメンがすきな人.',
    register: 'STANDARD_POLITE',
    contrast_points: ['ケーキをきのう食べました (frase) × きのう食べたケーキ (o bolo que comi ontem).', 'いまよんでいる本 = o livro que estou lendo agora.'],
    common_errors: ['Pôr a descrição depois: ケーキきのう食べた.', 'Usar a forma ます: 食べましたケーキ.', 'Usar は dentro da oração: ともだちはよんでいた本.'],
    examples: [
      ex('g-rel-1', 'きのう食べたケーキはおいしかったです。', 'きのうたべたケーキはおいしかったです。', 'O bolo que comi ontem estava gostoso.'),
      ex('g-rel-2', 'いまよんでいる本はおもしろいです。', 'いまよんでいるほんはおもしろいです。', 'O livro que estou lendo agora é interessante.'),
      ex('g-rel-3', 'ねこがすきな人はだれですか。', 'ねこがすきなひとはだれですか。', 'Quem é a pessoa que gosta de gatos?'),
    ],
  }],
];
