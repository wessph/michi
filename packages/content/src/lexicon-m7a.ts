// Vocabulary and grammar of M7 lessons 1–5 (N2): をきっかけに / に基づいて / に際して, をめぐって / にかけては / に応じて,
// っこない / どころではない / どころか, ざるを得ない / ずにはいられない / かねない / かねる, にもかかわらず / ものの.
// Every sentence here is original.
import type { W, GrammarData } from './lexicon-m1b.ts';
import { ex } from './lib.ts';

export const WORDS_M7A: W[] = [
  // Lesson 1
  { key: 'kikkake', w: 'きっかけ', r: 'きっかけ', pt: ['motivo, ponto de partida'], pos: 'NOUN' },
  { key: 'jijitsu', w: '事実', r: 'じじつ', pt: ['fato'], pos: 'NOUN', kanji: ['事', '実'] },
  { key: 'keiyaku', w: '契約', r: 'けいやく', pt: ['contrato'], pos: 'NOUN', kanji: ['契', '約'] },
  { key: 'shuppatsu', w: '出発', r: 'しゅっぱつ', pt: ['partida, saída'], pos: 'NOUN', kanji: ['出', '発'] },
  // Lesson 2
  { key: 'giron', w: '議論', r: 'ぎろん', pt: ['discussão, debate'], pos: 'NOUN', kanji: ['議', '論'] },
  { key: 'isan', w: '遺産', r: 'いさん', pt: ['herança'], pos: 'NOUN', kanji: ['遺', '産'] },
  { key: 'nouryoku', w: '能力', r: 'のうりょく', pt: ['capacidade, habilidade'], pos: 'NOUN', kanji: ['能', '力'] },
  { key: 'kibou', w: '希望', r: 'きぼう', pt: ['desejo, preferência', 'esperança'], pos: 'NOUN', kanji: ['希', '望'] },
  // Lesson 3
  { key: 'takarakuji', w: '宝くじ', r: 'たからくじ', pt: ['loteria'], pos: 'NOUN', kanji: ['宝'] },
  { key: 'ataru', w: '当たる', r: 'あたる', pt: ['acertar, ser sorteado'], pos: 'VERB', verb: 'GODAN', kanji: ['当'] },
  { key: 'kanzen', w: '完全', r: 'かんぜん', pt: ['completo, perfeito'], pos: 'NA_ADJECTIVE', kanji: ['完', '全'] },
  { key: 'kossetsu', w: '骨折', r: 'こっせつ', pt: ['fratura (de osso)'], pos: 'NOUN', kanji: ['骨', '折'] },
  // Lesson 4
  { key: 'kandou', w: '感動', r: 'かんどう', pt: ['emoção, ficar comovido'], pos: 'NOUN', kanji: ['感', '動'] },
  { key: 'muri', w: '無理', r: 'むり', pt: ['impossível, excesso de esforço'], pos: 'NA_ADJECTIVE', kanji: ['無', '理'] },
  // Lesson 5
  { key: 'doryoku', w: '努力', r: 'どりょく', pt: ['esforço'], pos: 'NOUN', kanji: ['努', '力'] },
  { key: 'mokuhyou', w: '目標', r: 'もくひょう', pt: ['meta, objetivo'], pos: 'NOUN', kanji: ['目', '標'] },
  { key: 'tassei', w: '達成', r: 'たっせい', pt: ['realização, conquista (de uma meta)'], pos: 'NOUN', kanji: ['達', '成'] },
  { key: 'kanou', w: '可能', r: 'かのう', pt: ['possível'], pos: 'NA_ADJECTIVE', kanji: ['可', '能'] },
];

export const GRAMMAR_M7A: GrammarData[] = [
  ['kikkake-ni', 'をきっかけに, に基づいて, に際して', {
    formation_rule: 'Substantivo + をきっかけに(して). Substantivo + に基づいて (antes de substantivo: に基づいた / に基づく). Substantivo ou verbo na forma de dicionário + に際して (antes de substantivo: に際しての).',
    meaning_pt: 'をきっかけに: "a partir de, motivado por" — um acontecimento que deu início a uma mudança. に基づいて: "com base em" (dados, regras, fatos). に際して: "por ocasião de, ao (fazer algo importante)" — formal.',
    usage_conditions: 'をきっかけに conta como algo começou (留学をきっかけに日本語を始めた). に基づいて aparece em relatórios e regras. に際して é para momentos formais: 出発に際して, 契約に際して; na fala comum, 〜とき.',
    register: 'CONTEXTUAL',
    contrast_points: ['をきっかけに (o fato que disparou uma mudança) × に基づいて (a base de uma decisão ou texto).', 'に際して (formal, momento especial) × とき (comum).'],
    common_errors: ['事実を基づいて: a partícula é に: 事実に基づいて.', 'Usar に際して para coisas do dia a dia: ×朝ご飯に際して.'],
    examples: [
      ex('g-kikkake-1', '日本のアニメをきっかけに、日本語の勉強を始めました。', 'にほんのアニメをきっかけに、にほんごのべんきょうをはじめました。', 'Comecei a estudar japonês por causa dos animes japoneses.'),
      ex('g-motozuite-1', 'この映画は事実に基づいて作られた。', 'このえいがはじじつにもとづいてつくられた。', 'Este filme foi feito com base em fatos reais.'),
      ex('g-saishite-1', '契約に際して、身分証明書が必要です。', 'けいやくにさいして、みぶんしょうめいしょがひつようです。', 'Para assinar o contrato, é preciso um documento de identidade.'),
    ],
  }],
  ['wo-megutte', 'をめぐって, にかけては, に応じて', {
    formation_rule: 'Substantivo + をめぐって (antes de substantivo: をめぐる). Substantivo + にかけては. Substantivo + に応じて (antes de substantivo: に応じた).',
    meaning_pt: 'をめぐって: "em torno de" — o assunto de uma disputa ou debate. にかけては: "em matéria de, quando se trata de" — elogia a habilidade de alguém num campo. に応じて: "de acordo com, conforme" (muda conforme a situação).',
    usage_conditions: 'をめぐって pede verbos de debate ou conflito (議論する, 争う, 対立する). にかけては vem com elogio forte (だれにも負けない). に応じて mostra ajuste: 能力に応じて給料が決まる.',
    register: 'STANDARD_POLITE',
    contrast_points: ['をめぐって (assunto disputado) × について (qualquer assunto, neutro).'],
    common_errors: ['をめぐって com verbos neutros: ×天気をめぐって話した. Use について.'],
    examples: [
      ex('g-megutte-1', '親の遺産をめぐって、兄弟がけんかしている。', 'おやのいさんをめぐって、きょうだいがけんかしている。', 'Os irmãos estão brigando por causa da herança dos pais.'),
      ex('g-nikaketewa-1', '料理にかけては、父はだれにも負けない。', 'りょうりにかけては、ちちはだれにもまけない。', 'Em matéria de cozinha, meu pai não perde para ninguém.'),
      ex('g-ouji-1', 'お客様の希望に応じて、料理の量を変えます。', 'おきゃくさまのきぼうにおうじて、りょうりのりょうをかえます。', 'Mudamos a quantidade da comida conforme o pedido do cliente.'),
    ],
  }],
  ['kkonai', 'っこない, どころではない, どころか', {
    formation_rule: 'Radical do verbo + っこない (勝ちっこない, わかりっこない). Substantivo ou forma de dicionário + どころではない. Forma curta (substantivo e adjetivo な sem だ) + どころか.',
    meaning_pt: 'っこない: "de jeito nenhum vai…" — impossibilidade, na fala casual. どころではない: "não é hora para…, não dá para pensar em…". どころか: "longe de…, pelo contrário" — o real é o oposto ou muito mais.',
    usage_conditions: 'っこない é casual e emocional; na escrita, わけがない. どころではない mostra que uma situação urgente impede outra coisa: 忙しくて旅行どころではない.',
    register: 'CASUAL',
    contrast_points: ['勝ちっこない (casual) × 勝つわけがない (neutro).', '休むどころか、もっと忙しくなった (o oposto) × 休むどころではない (não dá nem para pensar em descansar).'],
    common_errors: ['勝つっこない: use o radical: 勝ちっこない.'],
    examples: [
      ex('g-kkonai-1', '宝くじなんて、当たりっこないよ。', 'たからくじなんて、あたりっこないよ。', 'Loteria? Não vai ganhar nunca.'),
      ex('g-dokorodewanai-1', '足を骨折して、旅行どころではなくなった。', 'あしをこっせつして、りょこうどころではなくなった。', 'Quebrei a perna e nem dá mais para pensar em viagem.'),
      ex('g-dokoroka-1', '薬を飲んだのに、よくなるどころか、もっと悪くなった。', 'くすりをのんだのに、よくなるどころか、もっとわるくなった。', 'Tomei o remédio e, longe de melhorar, piorei.'),
    ],
  }],
  ['zaru-wo-enai', 'ざるを得ない, ずにはいられない, かねない, かねる', {
    formation_rule: 'Forma ない sem ない + ざるを得ない (行かざるを得ない; する → せざるを得ない). Forma ない sem ない + ずにはいられない (笑わずにはいられない; する → せずには). Radical + かねない / かねる (言いかねない, 決めかねる).',
    meaning_pt: 'ざるを得ない: "não tenho escolha senão…". ずにはいられない: "não consigo deixar de…" (impulso). かねない: "é capaz de (algo ruim) acontecer". かねる: "não posso… (recusa educada)" — お答えしかねます = não posso responder.',
    usage_conditions: 'かねる aparece muito em atendimento: わかりかねます (não sei informar). Cuidado: かねない é positivo na forma e negativo no sentido (= pode acontecer), かねる é o contrário (= não pode).',
    register: 'CONTEXTUAL',
    contrast_points: ['事故を起こしかねない (pode causar um acidente) × お答えしかねます (não posso responder).', 'ざるを得ない (obrigação externa) × ずにはいられない (impulso interno).'],
    common_errors: ['するざるを得ない: a forma de する é せざるを得ない.', 'しないかねない: かねない já é "pode acontecer"; use o radical: しかねない.'],
    examples: [
      ex('g-zaru-1', '台風で、試合は中止せざるを得なかった。', 'たいふうで、しあいはちゅうしせざるをえなかった。', 'Por causa do tufão, não houve escolha senão cancelar o jogo.'),
      ex('g-zuniwa-1', 'あの映画を見て、泣かずにはいられなかった。', 'あのえいがをみて、なかずにはいられなかった。', 'Vendo aquele filme, não consegui segurar o choro.'),
      ex('g-kanenai-1', 'そんなに無理をすると、病気になりかねない。', 'そんなにむりをすると、びょうきになりかねない。', 'Se você se esforçar tanto assim, é capaz de ficar doente.'),
      ex('g-kaneru-1', '申し訳ございませんが、その質問にはお答えしかねます。', 'もうしわけございませんが、そのしつもんにはおこたえしかねます。', 'Lamentamos, mas não podemos responder a essa pergunta.'),
    ],
  }],
  ['nimo-kakawarazu', 'にもかかわらず, ものの', {
    formation_rule: 'Forma curta (substantivo e adjetivo な: である ou direto) + にもかかわらず. Forma curta (adjetivo な + な / である) + ものの.',
    meaning_pt: 'にもかかわらず: "apesar de" — o resultado contraria o esperado; formal. ものの: "embora, se bem que" — admite um fato e acrescenta uma limitação.',
    usage_conditions: 'Ambos são mais escritos que のに. ものの costuma vir com algo que ficou pela metade: 買ったものの、使っていない. Depois deles não vêm pedidos nem ordens.',
    register: 'STANDARD_POLITE',
    contrast_points: ['雨にもかかわらず、たくさん来た (contra a expectativa) × 買ったものの、使っていない (admite e limita).', 'のに (fala, com queixa) × にもかかわらず (escrito, neutro).'],
    common_errors: ['にもかかわらず + pedido: ×雨にもかかわらず、来てください.', '便利ものの: adjetivo な + な: 便利なものの.'],
    examples: [
      ex('g-kakawarazu-1', '雨にもかかわらず、たくさんの人が集まった。', 'あめにもかかわらず、たくさんのひとがあつまった。', 'Apesar da chuva, muita gente se reuniu.'),
      ex('g-kakawarazu-2', '努力したにもかかわらず、目標を達成できなかった。', 'どりょくしたにもかかわらず、もくひょうをたっせいできなかった。', 'Apesar do esforço, não consegui atingir a meta.'),
      ex('g-monono-1', 'ギターを買ったものの、ほとんど弾いていない。', 'ギターをかったものの、ほとんどひいていない。', 'Comprei um violão, mas quase não toco.'),
    ],
  }],
];
