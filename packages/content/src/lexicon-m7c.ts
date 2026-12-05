// Vocabulary and grammar of M7 lessons 12–15 (N2): business Japanese (phone, e-mail, apologies), softening opinions,
// aizuchi / fillers / polite interruptions, reading editorials. Every sentence here is original.
import type { W, GrammarData } from './lexicon-m1b.ts';
import { ex } from './lib.ts';

export const WORDS_M7C: W[] = [
  // Lesson 12
  { key: 'orikaeshi', w: '折り返し', r: 'おりかえし', pt: ['retorno (de ligação)'], pos: 'NOUN', kanji: ['折', '返'], note: '折り返しお電話します = retorno a ligação.' },
  { key: 'dengon', w: '伝言', r: 'でんごん', pt: ['recado'], pos: 'NOUN', kanji: ['伝', '言'] },
  { key: 'tantousha', w: '担当者', r: 'たんとうしゃ', pt: ['responsável (pelo assunto)'], pos: 'NOUN', kanji: ['担', '当', '者'] },
  { key: 'meiwaku', w: '迷惑', r: 'めいわく', pt: ['incômodo, transtorno'], pos: 'NOUN', kanji: ['迷', '惑'] },
  { key: 'kakunin', w: '確認', r: 'かくにん', pt: ['confirmação, verificação'], pos: 'NOUN', kanji: ['確', '認'] },
  { key: 'tenpu', w: '添付', r: 'てんぷ', pt: ['anexo (de e-mail)'], pos: 'NOUN', kanji: ['添', '付'] },
  // Lesson 13
  { key: 'kojinteki', w: '個人的', r: 'こじんてき', pt: ['pessoal'], pos: 'NA_ADJECTIVE', kanji: ['個', '人', '的'], note: '個人的には = na minha opinião pessoal.' },
  { key: 'teian', w: '提案', r: 'ていあん', pt: ['proposta, sugestão'], pos: 'NOUN', kanji: ['提', '案'] },
  { key: 'sansei', w: '賛成', r: 'さんせい', pt: ['concordância, ser a favor'], pos: 'NOUN', kanji: ['賛', '成'] },
  { key: 'hantai', w: '反対', r: 'はんたい', pt: ['oposição, ser contra'], pos: 'NOUN', kanji: ['反', '対'] },
  // Lesson 14
  { key: 'naruhodo', w: 'なるほど', r: 'なるほど', pt: ['entendi, faz sentido'], pos: 'EXPRESSION' },
  { key: 'aizuchi', w: '相づち', r: 'あいづち', pt: ['sinais de escuta (はい, ええ, なるほど)'], pos: 'NOUN', kanji: ['相'] },
  // Lesson 15
  { key: 'shasetsu', w: '社説', r: 'しゃせつ', pt: ['editorial (de jornal)'], pos: 'NOUN', kanji: ['社', '説'] },
  { key: 'shuchou', w: '主張', r: 'しゅちょう', pt: ['argumento, posição defendida'], pos: 'NOUN', kanji: ['主', '張'] },
  { key: 'konkyo', w: '根拠', r: 'こんきょ', pt: ['fundamento, base (de um argumento)'], pos: 'NOUN', kanji: ['根', '拠'] },
  { key: 'seido', w: '制度', r: 'せいど', pt: ['sistema, regime (instituição)'], pos: 'NOUN', kanji: ['制', '度'] },
];

export const GRAMMAR_M7C: GrammarData[] = [
  ['business', 'Japonês de trabalho: telefone, e-mail e desculpas', {
    formation_rule: 'Telefone: [empresa] の [nome] でございます / 少々お待ちください / ただいま席を外しております / 折り返しお電話いたします. E-mail: abre com お世話になっております, fecha com よろしくお願いいたします; pedidos com ご確認のほど / ご〜いただけますでしょうか. Desculpa: このたびはご迷惑をおかけし、大変申し訳ございませんでした.',
    meaning_pt: 'São fórmulas fixas do mundo de trabalho. お世話になっております ("agradecemos a parceria") abre quase todo e-mail de trabalho, mesmo sem intimidade. 席を外しております = "não está na mesa agora". ご迷惑をおかけしました = "pedimos desculpas pelo transtorno".',
    usage_conditions: 'Com clientes, fale da própria empresa e dos colegas com humildade, sem さん: 田中は席を外しております. Para pedidos, prefira formas indiretas: 〜ていただけますでしょうか.',
    register: 'CONTEXTUAL',
    contrast_points: ['田中さんはいません (casual, errado com clientes) × 田中はただいま席を外しております (certo).', 'すみません (desculpa leve) × 大変申し訳ございません (desculpa formal).'],
    common_errors: ['Chamar o colega de 田中さん ao falar com um cliente: use só 田中.', 'Começar e-mail de trabalho com こんにちは: use お世話になっております.'],
    examples: [
      ex('g-biz-1', 'お電話ありがとうございます。ミチ商事の山田でございます。', 'おでんわありがとうございます。ミチしょうじのやまだでございます。', 'Obrigado por ligar. Aqui é Yamada, da Michi Comércio.'),
      ex('g-biz-2', '申し訳ございません。田中はただいま席を外しております。', 'もうしわけございません。たなかはただいませきをはずしております。', 'Desculpe, o Tanaka não está na mesa no momento.'),
      ex('g-biz-3', 'お世話になっております。資料を添付いたしましたので、ご確認のほどよろしくお願いいたします。', 'おせわになっております。しりょうをてんぷいたしましたので、ごかくにんのほどよろしくおねがいいたします。', 'Agradecemos a parceria. Segue o material em anexo; pedimos a gentileza de conferir.'),
      ex('g-biz-4', 'このたびはご迷惑をおかけし、大変申し訳ございませんでした。', 'このたびはごめいわくをおかけし、たいへんもうしわけございませんでした。', 'Pedimos sinceras desculpas pelo transtorno causado.'),
    ],
  }],
  ['yawarageru', 'Suavizar opiniões: んじゃないかと思う, というか, 気がする', {
    formation_rule: 'Forma curta (substantivo e adjetivo な + な) + んじゃないかと思います / のではないかと思います. Forma curta + 気がします. Começo: 個人的には / もしかしたら / ちょっと…. Corrigir a si mesmo: 〜というか.',
    meaning_pt: 'Em japonês, opiniões diretas (〜です, 〜は間違いです) podem soar duras. Estas formas deixam espaço para o outro: 高いんじゃないかと思います = "acho que talvez seja caro". 気がする = "tenho a impressão de que". というか = "ou melhor, quer dizer".',
    usage_conditions: 'Em reuniões e com pessoas de fora, discordar costuma começar concordando em parte: おっしゃることはわかりますが…. No escrito formal, のではないかと思われる.',
    register: 'STANDARD_POLITE',
    contrast_points: ['それは高いです (direto) × それはちょっと高いんじゃないかと思います (suave).', 'と思います (opinião) × 気がします (impressão, ainda mais suave).'],
    common_errors: ['静かじゃないかと思う quando se quer "acho que é tranquilo": use 静かなんじゃないかと思う.'],
    examples: [
      ex('g-yawara-1', 'その計画は、ちょっと難しいんじゃないかと思います。', 'そのけいかくは、ちょっとむずかしいんじゃないかとおもいます。', 'Acho que esse plano talvez seja um pouco difícil.'),
      ex('g-yawara-2', 'おっしゃることはわかりますが、個人的には反対です。', 'おっしゃることはわかりますが、こじんてきにははんたいです。', 'Entendo o que o senhor diz, mas pessoalmente sou contra.'),
      ex('g-yawara-3', '前より少し安くなった気がします。', 'まえよりすこしやすくなったきがします。', 'Tenho a impressão de que ficou um pouco mais barato do que antes.'),
      ex('g-yawara-4', '疲れたというか、ちょっと眠いだけです。', 'つかれたというか、ちょっとねむいだけです。', 'Cansado… quer dizer, só estou com um pouco de sono.'),
    ],
  }],
  ['aizuchi', 'あいづち, preenchimentos e interrupções educadas', {
    formation_rule: 'あいづち: はい / ええ / うん (casual) / そうですね / なるほど / へえ / そうなんですか. Preenchimentos: えっと / あの / そうですね… / なんか (casual). Interromper: お話し中すみません / ちょっとよろしいですか / 一つ伺ってもよろしいでしょうか.',
    meaning_pt: 'Quem ouve em japonês dá sinais curtos o tempo todo; ficar calado pode parecer desinteresse. なるほど = "faz sentido". そうなんですか = "ah, é mesmo?" (informação nova). Para interromper, peça licença antes.',
    usage_conditions: 'なるほど sozinho para um superior pode soar como avaliação; prefira そうなんですね ou おっしゃるとおりです. うん e なんか só com amigos.',
    register: 'CONTEXTUAL',
    contrast_points: ['そうですね (concordo / estou pensando) × そうなんですか (não sabia).', 'えっと (pensando, casual-neutro) × あのう (chamar atenção, hesitar).'],
    common_errors: ['Repetir なるほど com o chefe: varie com そうなんですね, おっしゃるとおりです.', 'Interromper sem pedir licença: comece com お話し中すみません.'],
    examples: [
      ex('g-aizuchi-1', 'へえ、そうなんですか。知りませんでした。', 'へえ、そうなんですか。しりませんでした。', 'Nossa, é mesmo? Eu não sabia.'),
      ex('g-aizuchi-2', 'えっと、そうですね…。来週の火曜日はどうでしょうか。', 'えっと、そうですね…。らいしゅうのかようびはどうでしょうか。', 'Hum, deixa eu ver… Que tal terça da semana que vem?'),
      ex('g-aizuchi-3', 'お話し中すみません。一つ伺ってもよろしいでしょうか。', 'おはなしちゅうすみません。ひとつうかがってもよろしいでしょうか。', 'Desculpe interromper. Posso fazer uma pergunta?'),
    ],
  }],
  ['ronsetsu', 'Ler editoriais: と考えられる, と言える, のではないだろうか, とは限らない', {
    formation_rule: 'Forma curta + と考えられる / と言える / とは限らない. Forma curta (substantivo e adjetivo な + な) + のではないだろうか. Forma de dicionário + べきではないだろうか.',
    meaning_pt: 'Marcas de texto de opinião. と考えられる: "pode-se considerar que" (conclusão com cautela). と言える: "pode-se dizer que". のではないだろうか: "não seria o caso de…?" — é a opinião do autor, em forma de pergunta. とは限らない: "não necessariamente". べきではないだろうか: proposta do autor.',
    usage_conditions: 'Num editorial, a opinião do autor quase sempre está em のではないだろうか ou べきだ no fim de um parágrafo. 一方, しかし, つまり marcam a estrutura (ver M6, lição 16).',
    register: 'STANDARD_POLITE',
    contrast_points: ['〜のではないだろうか (opinião do autor, suave) × 〜だろうか (dúvida real).', '高いものがいいとは限らない (não necessariamente) × 高いものはよくない (nunca).'],
    common_errors: ['Ler のではないだろうか como dúvida: na verdade é uma afirmação suavizada.'],
    examples: [
      ex('g-ronsetsu-1', '値段が高いものが、いいものだとは限らない。', 'ねだんがたかいものが、いいものだとはかぎらない。', 'Nem sempre o que é caro é bom.'),
      ex('g-ronsetsu-2', '若者の車離れは、収入の減少が原因だと考えられる。', 'わかもののくるまばなれは、しゅうにゅうのげんしょうがげんいんだとかんがえられる。', 'Pode-se considerar que o desinteresse dos jovens por carros se deve à queda da renda.'),
      ex('g-ronsetsu-3', '今の制度を見直すべきではないだろうか。', 'いまのせいどをみなおすべきではないだろうか。', 'Não seria o caso de rever o sistema atual?'),
    ],
  }],
];
