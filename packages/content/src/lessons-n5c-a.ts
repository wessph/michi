// N5 complement, lessons 1–5 (こそあど, question words, nouns in the past/negative, な adjectives, numbers and time)
// and the block 1 review (lessons 1–6). Lesson 6 (あります/います) is in lessons.ts. All sentences are original.
import type { TextItem } from '@michi/contract';
import { form, examItem, lessonItem, pick, read, sent, tf } from './authoring.ts';
import { q, text } from './lessons.ts';
import { grammarId as g, kanjiId, vocabId as v } from './lexicon.ts';
import { uid, type AuthoredExercise } from './lib.ts';

const M = 'N5_COMPLEMENT';

export const TEXTS_N5C_A: TextItem[] = [
  text('text-n5c-01-loja', 'Situação: na loja', 'DIALOGUE',
    'マリア：すみません、トイレはどこですか。\nてんいん：あそこです。\nマリア：ありがとうございます。あのかばんはいくらですか。\nてんいん：そのかばんですか。これは3000えんです。',
    'マリア：すみません、トイレはどこですか。\nてんいん：あそこです。\nマリア：ありがとうございます。あのかばんはいくらですか。\nてんいん：そのかばんですか。これはさんぜんえんです。',
    'Maria: Com licença, onde fica o banheiro?\nAtendente: É ali.\nMaria: Obrigada. Quanto custa aquela bolsa?\nAtendente: Essa bolsa? Esta custa 3000 ienes.',
    [q('q1', 'Onde fica o banheiro?', ['ali', 'aqui', 'no segundo andar'], 'あそこです。'),
     q('q2', 'Quanto custa a bolsa?', ['3000 ienes', '300 ienes', '30 000 ienes'], 'これは3000えんです。')]),
  text('text-n5c-02-entrevista', 'Situação: perguntas para a Maria', 'DIALOGUE',
    'たなか：マリアさんはいつ日本に来ましたか。\nマリア：きょねん来ました。\nたなか：どうして日本に来ましたか。\nマリア：日本ごをべんきょうしたかったからです。\nたなか：日本のせいかつはどうですか。\nマリア：たのしいです。',
    'たなか：マリアさんはいつにほんにきましたか。\nマリア：きょねんきました。\nたなか：どうしてにほんにきましたか。\nマリア：にほんごをべんきょうしたかったからです。\nたなか：にほんのせいかつはどうですか。\nマリア：たのしいです。',
    'Tanaka: Maria, quando você veio ao Japão?\nMaria: Vim no ano passado.\nTanaka: Por que veio ao Japão?\nMaria: Porque eu queria estudar japonês.\nTanaka: Como é a vida no Japão?\nMaria: É divertida.',
    [q('q1', 'Quando a Maria veio ao Japão?', ['no ano passado', 'este ano', 'há dez anos'], 'きょねん来ました。'),
     q('q2', 'Por que ela veio?', ['para estudar japonês', 'a trabalho', 'para viajar'], '日本ごをべんきょうしたかったからです。')]),
  text('text-n5c-03-ferias', 'Leitura: as férias', 'SHORT_80',
    'きのうはやすみでした。でも、いいてんきじゃありませんでした。あめでした。わたしのたんじょうびでしたから、ともだちがいえに来ました。',
    'きのうはやすみでした。でも、いいてんきじゃありませんでした。あめでした。わたしのたんじょうびでしたから、ともだちがいえにきました。',
    'Ontem foi folga. Mas o tempo não estava bom. Choveu. Como era o meu aniversário, amigos vieram em casa.',
    [q('q1', 'Como estava o tempo ontem?', ['chuvoso', 'bom', 'quente'], 'いいてんきじゃありませんでした。あめでした。'),
     q('q2', 'Por que os amigos vieram?', ['era o aniversário da pessoa', 'estava chovendo', 'era folga'], 'わたしのたんじょうびでしたから…')]),
  text('text-n5c-04-cidade', 'Leitura: a minha cidade', 'SHORT_80',
    'わたしのまちはしずかなまちです。にぎやかじゃありません。でも、えきがちかいですから、べんりです。まちの人はみんなしんせつです。',
    'わたしのまちはしずかなまちです。にぎやかじゃありません。でも、えきがちかいですから、べんりです。まちのひとはみんなしんせつです。',
    'A minha cidade é uma cidade tranquila. Não é movimentada. Mas a estação é perto, então é prática. As pessoas da cidade são todas gentis.',
    [q('q1', 'Como é a cidade?', ['tranquila', 'movimentada', 'grande'], 'しずかなまちです。'),
     q('q2', 'Por que a cidade é prática?', ['a estação é perto', 'tem muitas lojas', 'as pessoas são gentis'], 'えきがちかいですから、べんりです。')]),
  text('text-n5c-05-agenda', 'Leitura: a agenda', 'SHORT_80',
    'わたしのたんじょうびは5がつ3かです。まいにち7じにおきます。しごとは9じから5じはんまでです。どようびとにちようびはやすみです。',
    'わたしのたんじょうびはごがつみっかです。まいにちしちじにおきます。しごとはくじからごじはんまでです。どようびとにちようびはやすみです。',
    'Meu aniversário é dia 3 de maio. Acordo às 7 todos os dias. O trabalho é das 9 às 5 e meia. Sábado e domingo são folga.',
    [q('q1', 'Até que horas é o trabalho?', ['5 e meia', '5 horas', '9 horas'], '9じから5じはんまでです。'),
     q('q2', 'Quando é o aniversário?', ['3 de maio', '5 de março', '7 de maio'], '5がつ3か')]),
];

// ---------- Lesson 1: こそあど ----------
const C1 = 'lesson-n5c-01';
const T1 = [g('kosoado')];
const C1_EX: AuthoredExercise[] = [
  pick(C1, 'guiado', 1, 'O livro está na mão de quem ouve. Como se diz "Isso é um livro"?', ['それは本です。', 'これは本です。', 'あれは本です。', 'その本です。'], T1, ['Perto de quem ouve: そ-.']),
  pick(C1, 'guiado', 2, 'Complete "Este livro é caro": （　）本はたかいです。', ['この', 'これ', 'ここ', 'こちら'], T1, ['Antes de substantivo: この.']),
  pick(C1, 'guiado', 3, 'Como se pergunta "Onde fica o banheiro?"', ['トイレはどこですか。', 'トイレはどれですか。', 'トイレはどうですか。', 'トイレはだれですか。'], [...T1, v('toire')], ['Lugar: どこ.']),
  sent(C1, 'livre', 1, 'Escreva em japonês: "Aquilo é uma escola."', 'あれはがっこうです。', 'あれはがっこうです。', {
    alts: ['あれは学校です。'], wrong: ['あのはがっこうです。'], targets: T1, hints: ['Longe dos dois: あれ.'],
  }),
  sent(C1, 'livre', 2, 'Escreva em japonês: "Aquela pessoa é a professora."', 'あの人は先生です。', 'あのひとはせんせいです。', {
    kanji: ['人', '先', '生'], wrong: ['あれ人は先生です。', 'あれひとはせんせいです。'], targets: T1, hints: ['あの + 人.'],
  }),
  sent(C1, 'producao', 1, 'Escreva em japonês: "O banheiro é ali."', 'トイレはあそこです。', 'トイレはあそこです。', {
    wrong: ['トイレはあれです。'], targets: [...T1, v('asoko')], hints: ['Lugar: ここ, そこ, あそこ.'],
  }),
  sent(C1, 'producao', 2, 'Pergunte em japonês: "Qual é a sua bolsa?" (entre várias)', 'あなたのかばんはどれですか。', 'あなたのかばんはどれですか。', {
    alts: ['かばんはどれですか。', 'どれがあなたのかばんですか。'], wrong: ['あなたのかばんはどこですか。'], targets: [...T1, v('dore')], hints: ['Qual (entre vários): どれ.'],
  }),
  sent(C1, 'producao', 3, 'Escreva em japonês: "Esse café (que você tem) é gostoso?"', 'そのコーヒーはおいしいですか。', 'そのコーヒーはおいしいですか。', {
    wrong: ['それコーヒーはおいしいですか。'], targets: T1, hints: ['その + コーヒー.'],
  }),
  read(C1, 'avaliacao', 1, 'text-n5c-01-loja', 'Leia o diálogo. Onde fica o banheiro?', ['ali', 'aqui', 'aí', 'não diz'], ['Procure トイレ.']),
];

// ---------- Lesson 2: question words ----------
const C2 = 'lesson-n5c-02';
const T2 = [g('question-words')];
const C2_EX: AuthoredExercise[] = [
  pick(C2, 'guiado', 1, 'Qual palavra pergunta "quando"?', ['いつ', 'どこ', 'どう', 'いくら'], [...T2, v('itsu')], []),
  pick(C2, 'guiado', 2, 'Qual palavra pergunta o preço?', ['いくら', 'いくつ', 'なに', 'どれ'], [...T2, v('ikura')], []),
  pick(C2, 'guiado', 3, 'Qual está certa?', ['だれが来ましたか。', 'だれは来ましたか。', 'だれを来ましたか。', 'だれに来ましたか。'], T2, ['Depois da palavra de pergunta: が.']),
  sent(C2, 'livre', 1, 'Pergunte em japonês: "Quando você vai ao Japão?"', 'いつ日本に行きますか。', 'いつにほんにいきますか。', {
    kanji: ['日', '本', '行'], wrong: ['いつに日本に行きますか。', 'いつににほんにいきますか。'], targets: T2, hints: ['いつ não leva に.'],
  }),
  sent(C2, 'livre', 2, 'Pergunte em japonês: "Quanto custa este livro?"', 'この本はいくらですか。', 'このほんはいくらですか。', {
    kanji: ['本'], wrong: ['これ本はいくらですか。', 'これほんはいくらですか。'], targets: T2, hints: ['この本は + いくらですか.'],
  }),
  sent(C2, 'producao', 1, 'Pergunte em japonês: "O que você vai fazer amanhã?"', 'あしたなにをしますか。', 'あしたなにをしますか。', {
    alts: ['あしたはなにをしますか。'], wrong: ['あしたなんをしますか。'], targets: [...T2, v('nani')], hints: ['なに + を.'],
  }),
  sent(C2, 'producao', 2, 'Pergunte em japonês: "Por que você estuda japonês?" (use どうして)', 'どうして日本ごをべんきょうしますか。', 'どうしてにほんごをべんきょうしますか。', {
    kanji: ['日', '本'], alts: ['どうして日本語をべんきょうしますか。', 'どうして日本ごをべんきょうしていますか。', 'どうしてにほんごをべんきょうしていますか。'], wrong: ['いつ日本ごをべんきょうしますか。'], targets: [...T2, v('doushite')], hints: ['どうして + frase + か.'],
  }),
  sent(C2, 'producao', 3, 'Pergunte em japonês: "Que tipo de pessoa é o Tanaka?"', 'たなかさんはどんな人ですか。', 'たなかさんはどんなひとですか。', {
    kanji: ['人'], wrong: ['たなかさんはどう人ですか。', 'たなかさんはどうひとですか。'], targets: [...T2, v('donna')], hints: ['Que tipo de + substantivo: どんな.'],
  }),
  read(C2, 'avaliacao', 1, 'text-n5c-02-entrevista', 'Leia o diálogo. Por que a Maria veio ao Japão?', ['para estudar japonês', 'a trabalho', 'para viajar', 'para morar com a família'], ['Procure からです.']),
];

// ---------- Lesson 3: nouns in the past and negative ----------
const C3 = 'lesson-n5c-03';
const T3 = [g('noun-past-neg')];
const C3_EX: AuthoredExercise[] = [
  pick(C3, 'guiado', 1, 'Como se diz "Ontem foi folga"?', ['きのうはやすみでした。', 'きのうはやすみかったです。', 'きのうはやすみです。', 'きのうはやすみじゃありません。'], [...T3, v('yasumi')], ['Substantivo: です → でした.']),
  pick(C3, 'guiado', 2, 'Qual é o passado negativo de 学生です?', ['学生じゃありませんでした', '学生じゃないでした', '学生くなかったです', '学生じゃありません'], T3, []),
  form(C3, 'guiado', 3, 'Escreva o negativo educado de 先生です.', 'せんせいじゃありません', ['せんせいくないです', 'せんせいじゃないでした'], T3, ['じゃありません.'], { kanji: '先生じゃありません' }),
  sent(C3, 'livre', 1, 'Escreva em japonês: "Eu não sou japonês."', 'わたしは日本人じゃありません。', 'わたしはにほんじんじゃありません。', {
    kanji: ['日', '本', '人'], alts: ['わたしは日本人ではありません。', 'わたしはにほんじんではありません。', '日本人じゃありません。'], wrong: ['わたしは日本人くないです。'], targets: T3, hints: ['じゃありません.'],
  }),
  sent(C3, 'livre', 2, 'Escreva em japonês: "Ontem foi o meu aniversário."', 'きのうはわたしのたんじょうびでした。', 'きのうはわたしのたんじょうびでした。', {
    wrong: ['きのうはわたしのたんじょうびです。'], targets: [...T3, v('tanjoubi')], hints: ['Passado: でした.'],
  }),
  sent(C3, 'producao', 1, 'Escreva em japonês: "Ontem o tempo não estava bom."', 'きのうはいいてんきじゃありませんでした。', 'きのうはいいてんきじゃありませんでした。', {
    alts: ['きのうはいいてんきではありませんでした。'], wrong: ['きのうはいいてんきじゃないでした。'], targets: [...T3, v('tenki')], hints: ['じゃありませんでした.'],
  }),
  sent(C3, 'producao', 2, 'Escreva em japonês: "O Tanaka era estudante."', 'たなかさんは学生でした。', 'たなかさんはがくせいでした。', {
    kanji: ['学', '生'], wrong: ['たなかさんは学生かったです。', 'たなかさんはがくせいかったです。'], targets: T3, hints: ['学生 + でした.'],
  }),
  read(C3, 'avaliacao', 1, 'text-n5c-03-ferias', 'Leia o texto. Como estava o tempo ontem?', ['chuvoso', 'bom', 'quente', 'com neve'], ['Procure てんき.']),
];

// ---------- Lesson 4: な adjectives ----------
const C4 = 'lesson-n5c-04';
const T4 = [g('na-adjectives')];
const C4_EX: AuthoredExercise[] = [
  pick(C4, 'guiado', 1, 'Como se diz "uma cidade tranquila"?', ['しずかなまち', 'しずかまち', 'しずかいまち', 'しずかのまち'], [...T4, v('shizuka')], ['な + substantivo.']),
  pick(C4, 'guiado', 2, 'Qual é o negativo de しずかです?', ['しずかじゃありません', 'しずかくないです', 'しずかないです', 'しずかいじゃありません'], T4, ['Como substantivo: じゃありません.']),
  pick(C4, 'guiado', 3, 'きれい é adjetivo…', ['な', 'い', 'substantivo', 'verbo'], [...T4, v('kirei')], ['Termina em い, mas…']),
  sent(C4, 'livre', 1, 'Escreva em japonês: "Esta cidade é movimentada."', 'このまちはにぎやかです。', 'このまちはにぎやかです。', {
    wrong: ['このまちはにぎやかいです。'], targets: [...T4, v('nigiyaka')], hints: ['にぎやか + です.'],
  }),
  sent(C4, 'livre', 2, 'Escreva em japonês: "É uma pessoa gentil."', 'しんせつな人です。', 'しんせつなひとです。', {
    kanji: ['人'], wrong: ['しんせつ人です。', 'しんせつひとです。'], targets: [...T4, v('shinsetsu')], hints: ['しんせつ + な + 人.'],
  }),
  sent(C4, 'producao', 1, 'Escreva em japonês: "Ontem eu não estava livre."', 'きのうはひまじゃありませんでした。', 'きのうはひまじゃありませんでした。', {
    alts: ['きのうはひまではありませんでした。'], wrong: ['きのうはひまくなかったです。'], targets: [...T4, v('hima')], hints: ['じゃありませんでした.'],
  }),
  sent(C4, 'producao', 2, 'Escreva em japonês: "Não gosto de legumes."', 'やさいがきらいです。', 'やさいがきらいです。', {
    alts: ['やさいがすきじゃありません。', 'わたしはやさいがきらいです。'], wrong: ['やさいをきらいです。'], targets: [...T4, v('kirai')], hints: ['きらい leva が.'],
  }),
  sent(C4, 'producao', 3, 'Escreva em japonês: "O celular é prático."', 'スマホはべんりです。', 'スマホはべんりです。', {
    wrong: ['スマホはべんりいです。'], targets: [...T4, v('benri')], hints: ['べんり + です.'],
  }),
  read(C4, 'avaliacao', 1, 'text-n5c-04-cidade', 'Leia o texto. Como é a cidade?', ['tranquila', 'movimentada', 'grande', 'perigosa'], ['Procure な + まち.']),
];

// ---------- Lesson 5: numbers, prices, time, dates ----------
const C5 = 'lesson-n5c-05';
const T5 = [g('numbers-time')];
const C5_EX: AuthoredExercise[] = [
  pick(C5, 'guiado', 1, 'Como se lê 4じ (4 horas)?', ['よじ', 'よんじ', 'しじ', 'よっじ'], T5, ['Leitura especial.']),
  pick(C5, 'guiado', 2, 'Como se lê 300えん?', ['さんびゃくえん', 'さんひゃくえん', 'さんぴゃくえん', 'みっつひゃくえん'], [...T5, v('hyaku'), v('en')], ['ひゃく vira びゃく com 3.']),
  pick(C5, 'guiado', 3, 'Como se lê 十 (10)?', ['じゅう', 'とう', 'じゅ', 'しゅう'], [...T5, kanjiId('十'), v('juu')], []),
  form(C5, 'livre', 1, 'Escreva em hiragana: 9じ (9 horas).', 'くじ', ['きゅうじ', 'きゅじ'], T5, ['Leitura especial: く.']),
  form(C5, 'livre', 2, 'Escreva em hiragana: 7がつ (julho).', 'しちがつ', ['ななつがつ', 'なながつ'], T5, ['Mês 7: しち.']),
  sent(C5, 'producao', 1, 'Escreva em japonês: "Este pão custa 300 ienes." (número em hiragana)', 'このパンはさんびゃくえんです。', 'このパンはさんびゃくえんです。', {
    alts: ['このパンは300えんです。', 'このパンは300円です。', 'このパンはさんびゃく円です。'], wrong: ['このパンはさんひゃくえんです。'], targets: T5, hints: ['300 = さんびゃく.'],
  }),
  sent(C5, 'producao', 2, 'Escreva em japonês: "Agora são três e meia." (número em hiragana)', 'いまはさんじはんです。', 'いまはさんじはんです。', {
    alts: ['いまは3じはんです。', 'いまさんじはんです。', 'いま3じはんです。'], wrong: ['いまはさんじはんぶんです。'], targets: [...T5, v('han')], hints: ['e meia = はん.'],
  }),
  sent(C5, 'producao', 3, 'Pergunte em japonês: "Que horas são agora?"', 'いまなんじですか。', 'いまなんじですか。', {
    alts: ['いまはなんじですか。'], wrong: ['いまなにじですか。'], targets: [...T5, v('nanji')], hints: ['なんじ.'],
  }),
  read(C5, 'avaliacao', 1, 'text-n5c-05-agenda', 'Leia o texto. Até que horas é o trabalho?', ['5 e meia', '5 horas', '9 horas', '7 horas'], ['Procure まで.']),
];

// ---------- Block 1 review (lessons 1–6) ----------
const P = 'exam-n5c-bloco-1';
const P_GRAMMAR = [
  pick(P, 'prova', 1, 'Complete: （　）かばんはわたしのです。 (Aquela bolsa é minha.)', ['あの', 'あれ', 'あそこ', 'あっち'], [g('kosoado')]),
  pick(P, 'prova', 2, 'Qual palavra completa? トイレは（　）ですか。', ['どこ', 'どれ', 'だれ', 'いくら'], [g('question-words')]),
  pick(P, 'prova', 3, 'Qual é o passado de やすみです?', ['やすみでした', 'やすみかったです', 'やすみだったです', 'やすんでした'], [g('noun-past-neg')]),
  pick(P, 'prova', 4, 'Complete: （　）人です。 (É uma pessoa gentil.)', ['しんせつな', 'しんせつ', 'しんせつい', 'しんせつの'], [g('na-adjectives')]),
  pick(P, 'prova', 5, 'Como se lê 3000えん?', ['さんぜんえん', 'さんせんえん', 'みっせんえん', 'さんびゃくえん'], [g('numbers-time')]),
  pick(P, 'prova', 6, 'Complete: いすの下にねこが（　）。', ['います', 'あります', 'です', 'いります'], [g('arimasu-imasu')]),
  tf(P, 7, 'この sempre vem antes de um substantivo: この本.', true, [g('kosoado')]),
  tf(P, 8, 'いつ leva に: いつに行きますか.', false, [g('question-words')]),
  tf(P, 9, 'きれい é um adjetivo な.', true, [g('na-adjectives')]),
];
const P_WRITE = [
  sent(P, 'prova', 10, 'Escreva em japonês: "Isso é o meu café." (perto de quem ouve)', 'それはわたしのコーヒーです。', 'それはわたしのコーヒーです。', { wrong: ['そのはわたしのコーヒーです。'], targets: [g('kosoado')] }),
  sent(P, 'prova', 11, 'Pergunte em japonês: "Quanto custa aquele livro?"', 'あの本はいくらですか。', 'あのほんはいくらですか。', { kanji: ['本'], wrong: ['あれ本はいくらですか。'], targets: [g('question-words')] }),
  sent(P, 'prova', 12, 'Escreva em japonês: "Ontem não foi folga."', 'きのうはやすみじゃありませんでした。', 'きのうはやすみじゃありませんでした。', {
    alts: ['きのうはやすみではありませんでした。'], wrong: ['きのうはやすみじゃないでした。'], targets: [g('noun-past-neg')],
  }),
  sent(P, 'prova', 13, 'Escreva em japonês: "Esta cidade não é tranquila."', 'このまちはしずかじゃありません。', 'このまちはしずかじゃありません。', {
    alts: ['このまちはしずかではありません。'], wrong: ['このまちはしずかくないです。'], targets: [g('na-adjectives')],
  }),
  sent(P, 'prova', 14, 'Escreva em japonês: "Acordo às sete." (número em hiragana)', 'しちじにおきます。', 'しちじにおきます。', {
    alts: ['7じにおきます。', '7時におきます。', 'わたしはしちじにおきます。'], wrong: ['しちじでおきます。'], targets: [g('numbers-time')],
  }),
  sent(P, 'prova', 15, 'Escreva em japonês: "Tem um livro em cima da mesa."', 'つくえの上に本があります。', 'つくえのうえにほんがあります。', { kanji: ['上', '本'], wrong: ['つくえの上に本がいます。', 'つくえのうえにほんがいます。'], targets: [g('arimasu-imasu')] }),
  read(P, 'prova', 16, 'text-n5c-04-cidade', 'Leia o texto. As pessoas da cidade são…', ['gentis', 'barulhentas', 'ocupadas', 'famosas']),
];

export function buildN5cA() {
  const lessons = [
    lessonItem(M, C1, 1, 'Isto, isso, aqui e ali', ['Apontar coisas com これ, それ, あれ, どれ.', 'Usar この, その, あの antes de substantivos.', 'Perguntar e dizer lugares com ここ, そこ, あそこ, どこ.'],
      [uid('text-n5c-01-loja'), g('kosoado'), ...['are', 'dore', 'kono', 'sono', 'ano', 'koko', 'soko', 'asoko', 'toire', 'tenin', 'arigatou'].map(v)], C1_EX, [uid('exam-m4-final')]),
    lessonItem(M, C2, 2, 'Perguntas: o quê, quem, onde, como, por quê', ['Fazer perguntas com なに, いつ, どう, どんな, いくら e どうして.', 'Usar が depois de palavras de pergunta.'],
      [uid('text-n5c-02-entrevista'), g('question-words'), ...['nani', 'itsu', 'dou', 'donna', 'ikura', 'doushite', 'kyonen', 'seikatsu'].map(v)], C2_EX, [uid(C1)]),
    lessonItem(M, C3, 3, 'Substantivos no passado e negativo', ['Dizer "não é", "era" e "não era" com substantivos.'],
      [uid('text-n5c-03-ferias'), g('noun-past-neg'), ...['yasumi', 'tenki', 'tanjoubi'].map(v)], C3_EX, [uid(C2)]),
    lessonItem(M, C4, 4, 'Adjetivos な', ['Descrever com adjetivos な (しずか, にぎやか, しんせつ).', 'Conjugar adjetivos な e usá-los antes de substantivos.'],
      [uid('text-n5c-04-cidade'), g('na-adjectives'), ...['shizuka', 'nigiyaka', 'kirai', 'shinsetsu', 'hima', 'benri', 'minna'].map(v)], C4_EX, [uid(C3)]),
    lessonItem(M, C5, 5, 'Números, preços, horas e datas', ['Dizer preços, horas e datas.', 'Lembrar as leituras especiais (よじ, くじ, さんびゃく).', 'Ler os kanji 十 e 円.'],
      [uid('text-n5c-05-agenda'), g('numbers-time'), ...['en', 'juu', 'hyaku', 'sen', 'fun', 'han', 'nanji', 'gatsu', 'getsuyoubi'].map(v), kanjiId('十'), kanjiId('円')], C5_EX, [uid(C4)]),
  ];
  const exam = examItem(P, 'Revisão do bloco 1: lições 1 a 6', M, [uid(C5), uid('lesson-n5c-06')], [
    ['gramatica', 'GRAMMAR_READING', 'Gramática', 8, P_GRAMMAR],
    ['escrita', 'PRODUCTION', 'Escrita e leitura', 12, P_WRITE],
  ], 'Revisão interna do Michi. O mínimo de 70% por seção é uma regra do curso, não uma nota do JLPT.', 'BLOCK_REVIEW');
  const exercises = [...C1_EX, ...C2_EX, ...C3_EX, ...C4_EX, ...C5_EX, ...P_GRAMMAR, ...P_WRITE];
  return { lessons, exercises, exam, texts: TEXTS_N5C_A };
}
