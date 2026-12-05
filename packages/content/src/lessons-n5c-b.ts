// N5 complement, lessons 7–12 (が/も/へ/や, から〜まで/ね/よ, てください, てもいい/てはいけない, なくてはいけない,
// ませんか/ましょう/ましょうか) and the block 2 review. All sentences are original.
import type { TextItem } from '@michi/contract';
import { form, examItem, lessonItem, pick, read, sent, tf } from './authoring.ts';
import { q, text } from './lessons.ts';
import { grammarId as g, vocabId as v } from './lexicon.ts';
import { uid, type AuthoredExercise } from './lib.ts';

const M = 'N5_COMPLEMENT';

export const TEXTS_N5C_B: TextItem[] = [
  text('text-n5c-07-compras', 'Leitura: compras no supermercado', 'SHORT_80',
    'きのう、スーパーへ行きました。りんごやバナナなどのくだものをかいました。パンもかいました。たなかさんもスーパーにいました。',
    'きのう、スーパーへいきました。りんごやバナナなどのくだものをかいました。パンもかいました。たなかさんもスーパーにいました。',
    'Ontem fui ao supermercado. Comprei frutas como maçã e banana. Comprei pão também. O Tanaka também estava no supermercado.',
    [q('q1', 'Que frutas a pessoa comprou?', ['maçã, banana e outras', 'só maçã', 'só banana'], 'りんごやバナナなどのくだもの'),
     q('q2', 'Quem também estava no supermercado?', ['o Tanaka', 'a Maria', 'ninguém'], 'たなかさんもスーパーにいました。')]),
  text('text-n5c-08-horario', 'Situação: o horário da biblioteca', 'DIALOGUE',
    'マリア：としょかんはなんじからですか。\nたなか：ごぜん9じからごご6じまでですよ。\nマリア：そうですか。にちようびもあいていますか。\nたなか：いいえ、にちようびはやすみですよ。\nマリア：ざんねんですね。',
    'マリア：としょかんはなんじからですか。\nたなか：ごぜんくじからごごろくじまでですよ。\nマリア：そうですか。にちようびもあいていますか。\nたなか：いいえ、にちようびはやすみですよ。\nマリア：ざんねんですね。',
    'Maria: A biblioteca abre a partir de que horas?\nTanaka: Das 9 da manhã às 6 da tarde.\nMaria: Ah, é? Abre no domingo também?\nTanaka: Não, no domingo fecha.\nMaria: Que pena, né.',
    [q('q1', 'Qual é o horário da biblioteca?', ['das 9 da manhã às 6 da tarde', 'das 6 às 9', 'o dia todo'], 'ごぜん9じからごご6じまでですよ。'),
     q('q2', 'A biblioteca abre no domingo?', ['não', 'sim', 'só de manhã'], 'にちようびはやすみですよ。')]),
  text('text-n5c-09-sala', 'Situação: na sala de aula', 'DIALOGUE',
    '先生：みなさん、すわってください。\n先生：まどをあけてください。\n先生：テストのとき、スマホを見ないでください。\nマリア：先生、ちょっとまってください。ペンがありません。',
    'せんせい：みなさん、すわってください。\nせんせい：まどをあけてください。\nせんせい：テストのとき、スマホをみないでください。\nマリア：せんせい、ちょっとまってください。ペンがありません。',
    'Professor: Pessoal, sentem-se, por favor.\nProfessor: Abram a janela, por favor.\nProfessor: Durante a prova, não olhem o celular.\nMaria: Professor, espere um pouco, por favor. Estou sem caneta.',
    [q('q1', 'O que não se pode fazer durante a prova?', ['olhar o celular', 'abrir a janela', 'sentar'], 'スマホを見ないでください。'),
     q('q2', 'Por que a Maria pede para esperar?', ['está sem caneta', 'quer ir ao banheiro', 'não entendeu'], 'ペンがありません。')]),
  text('text-n5c-10-regras', 'Leitura: as regras do museu', 'SHORT_80',
    'このびじゅつかんでは、しゃしんをとってもいいです。でも、たばこをすってはいけません。たべものも食べてはいけません。',
    'このびじゅつかんでは、しゃしんをとってもいいです。でも、たばこをすってはいけません。たべものもたべてはいけません。',
    'Neste museu, pode tirar fotos. Mas não pode fumar. Também não pode comer.',
    [q('q1', 'O que pode fazer no museu?', ['tirar fotos', 'fumar', 'comer'], 'しゃしんをとってもいいです。'),
     q('q2', 'Pode fumar?', ['não', 'sim', 'só lá fora'], 'たばこをすってはいけません。')]),
  text('text-n5c-11-medico', 'Situação: no médico', 'DIALOGUE',
    'いしゃ：かぜですね。このくすりをのまなくてはいけません。\nマリア：あしたしごとに行かなくてはいけませんか。\nいしゃ：いいえ、行かなくてもいいです。いえでやすんでください。',
    'いしゃ：かぜですね。このくすりをのまなくてはいけません。\nマリア：あしたしごとにいかなくてはいけませんか。\nいしゃ：いいえ、いかなくてもいいです。いえでやすんでください。',
    'Médico: É um resfriado. Você tem que tomar este remédio.\nMaria: Amanhã tenho que ir ao trabalho?\nMédico: Não, não precisa ir. Descanse em casa.',
    [q('q1', 'O que a Maria tem que fazer?', ['tomar o remédio', 'ir ao trabalho', 'voltar amanhã'], 'このくすりをのまなくてはいけません。'),
     q('q2', 'Ela precisa trabalhar amanhã?', ['não', 'sim', 'só de tarde'], '行かなくてもいいです。')]),
  text('text-n5c-12-convite', 'Situação: um convite', 'DIALOGUE',
    'たなか：マリアさん、どようびにいっしょにえいがを見ませんか。\nマリア：いいですね。見ましょう。\nたなか：チケットをかいましょうか。\nマリア：ありがとうございます。おねがいします。',
    'たなか：マリアさん、どようびにいっしょにえいがをみませんか。\nマリア：いいですね。みましょう。\nたなか：チケットをかいましょうか。\nマリア：ありがとうございます。おねがいします。',
    'Tanaka: Maria, não quer ver um filme comigo no sábado?\nMaria: Boa! Vamos ver.\nTanaka: Quer que eu compre os ingressos?\nMaria: Obrigada. Por favor.',
    [q('q1', 'O que o Tanaka oferece?', ['comprar os ingressos', 'pagar o jantar', 'buscar a Maria'], 'チケットをかいましょうか。'),
     q('q2', 'Quando eles vão ao cinema?', ['no sábado', 'no domingo', 'hoje'], 'どようびに…')]),
];

// ---------- Lesson 7: が, も, へ, や ----------
const C7 = 'lesson-n5c-07';
const T7 = [g('ga-mo-he-ya')];
const C7_EX: AuthoredExercise[] = [
  pick(C7, 'guiado', 1, 'Como se diz "Eu também sou estudante"?', ['わたしも学生です。', 'わたしはも学生です。', 'わたしもは学生です。', 'わたしと学生です。'], T7, ['も substitui は.']),
  pick(C7, 'guiado', 2, 'Como se lê a partícula へ em 日本へ行きます?', ['e', 'he', 'ni', 'wa'], T7, []),
  pick(C7, 'guiado', 3, 'Qual frase diz "maçã, banana e outras coisas"?', ['りんごやバナナなど', 'りんごとバナナ', 'りんごもバナナ', 'りんごのバナナ'], [...T7, v('nado')], ['や + など.']),
  sent(C7, 'livre', 1, 'Escreva em japonês: "Eu também vou."', 'わたしも行きます。', 'わたしもいきます。', {
    kanji: ['行'], wrong: ['わたしはも行きます。', 'わたしはもいきます。'], targets: T7, hints: ['わたし + も.'],
  }),
  sent(C7, 'livre', 2, 'Escreva em japonês: "Vou para o Japão." (use へ)', '日本へ行きます。', 'にほんへいきます。', {
    kanji: ['日', '本', '行'], alts: ['日本に行きます。', 'にほんにいきます。'], wrong: ['日本を行きます。', 'にほんをいきます。'], targets: T7, hints: ['Direção: へ.'],
  }),
  sent(C7, 'producao', 1, 'Escreva em japonês: "Comprei maçã, banana etc."', 'りんごやバナナなどをかいました。', 'りんごやバナナなどをかいました。', {
    alts: ['りんごやバナナをかいました。', 'りんごやバナナなどを買いました。'], wrong: ['りんごもバナナをかいました。'], targets: [...T7, v('banana')], hints: ['や … など.'],
  }),
  sent(C7, 'producao', 2, 'Pergunte em japonês: "Quem veio?"', 'だれが来ましたか。', 'だれがきましたか。', {
    kanji: ['来'], wrong: ['だれは来ましたか。', 'だれはきましたか。'], targets: T7, hints: ['だれ + が.'],
  }),
  sent(C7, 'producao', 3, 'Escreva em japonês: "Também fui ao parque." (além de outros lugares)', 'こうえんにも行きました。', 'こうえんにもいきました。', {
    kanji: ['行'], alts: ['こうえんへも行きました。', 'こうえんへもいきました。'], wrong: ['こうえんもに行きました。', 'こうえんもにいきました。'], targets: T7, hints: ['に + も.'],
  }),
  read(C7, 'avaliacao', 1, 'text-n5c-07-compras', 'Leia o texto. Quem também estava no supermercado?', ['o Tanaka', 'a Maria', 'ninguém', 'o professor'], ['Procure も.']),
];

// ---------- Lesson 8: から〜まで, ね, よ ----------
const C8 = 'lesson-n5c-08';
const T8 = [g('kara-made-ne-yo')];
const C8_EX: AuthoredExercise[] = [
  pick(C8, 'guiado', 1, 'Complete "das 9 às 5": 9じ（　）5じ（　）', ['から / まで', 'まで / から', 'に / で', 'で / に'], T8, []),
  pick(C8, 'guiado', 2, 'Você quer avisar o amigo, que não sabe: "Amanhã tem prova". Qual termina melhor?', ['あしたはテストですよ。', 'あしたはテストですね。', 'あしたはテストですか。', 'あしたはテストでしょうか。'], T8, ['Informação nova: よ.']),
  pick(C8, 'guiado', 3, 'Os dois sentem o frio. Qual termina melhor?', ['さむいですね。', 'さむいですよ。', 'さむいですか。', 'さむいでした。'], T8, ['Concordância: ね.']),
  sent(C8, 'livre', 1, 'Escreva em japonês: "O trabalho é das 9 às 5." (números em hiragana)', 'しごとはくじからごじまでです。', 'しごとはくじからごじまでです。', {
    alts: ['しごとは9じから5じまでです。', 'しごとは9時から5時までです。'], wrong: ['しごとはくじまでごじからです。'], targets: T8, hints: ['くじ (9h) + から, ごじ (5h) + まで.'],
  }),
  sent(C8, 'livre', 2, 'Escreva em japonês: "Hoje está quente, né."', 'きょうはあついですね。', 'きょうはあついですね。', {
    wrong: ['きょうはあついですよ。'], targets: T8, hints: ['Concordância: ね.'],
  }),
  sent(C8, 'producao', 1, 'Avise em japonês: "Aquele restaurante é gostoso, viu."', 'あのレストランはおいしいですよ。', 'あのレストランはおいしいですよ。', {
    wrong: ['あのレストランはおいしいですね。'], targets: T8, hints: ['Informação: よ.'],
  }),
  sent(C8, 'producao', 2, 'Escreva em japonês: "Fui de casa até a estação a pé." (a pé = あるいて)', 'いえからえきまであるいて行きました。', 'いえからえきまであるいていきました。', {
    kanji: ['行'], alts: ['うちからえきまであるいて行きました。', 'うちからえきまであるいていきました。'], wrong: ['いえまでえきからあるいて行きました。'], targets: T8, hints: ['いえから + えきまで.'],
  }),
  read(C8, 'avaliacao', 1, 'text-n5c-08-horario', 'Leia o diálogo. A biblioteca abre no domingo?', ['não', 'sim', 'só de manhã', 'não diz'], ['Procure にちようび.']),
];

// ---------- Lesson 9: てください, ないでください ----------
const C9 = 'lesson-n5c-09';
const T9 = [g('te-kudasai')];
const C9_EX: AuthoredExercise[] = [
  pick(C9, 'guiado', 1, 'Como se diz "Espere, por favor"?', ['まってください。', 'まちてください。', 'まつください。', 'まちますください。'], [...T9, v('machimasu')], ['まつ → まって.']),
  pick(C9, 'guiado', 2, 'Como se diz "Não olhe, por favor"?', ['見ないでください。', '見なくてください。', '見てないください。', '見ませんください。'], T9, ['ない + でください.']),
  form(C9, 'guiado', 3, 'Escreva o pedido educado "sente-se, por favor" a partir de すわる.', 'すわってください', ['すわりてください', 'すわるください'], [...T9, v('suwarimasu')], ['すわる → すわって.']),
  sent(C9, 'livre', 1, 'Escreva em japonês: "Abra a janela, por favor."', 'まどをあけてください。', 'まどをあけてください。', {
    wrong: ['まどをあけないでください。'], targets: [...T9, v('mado'), v('akemasu')], hints: ['あける → あけて.'],
  }),
  sent(C9, 'livre', 2, 'Escreva em japonês: "Não feche a porta, por favor." (porta = ドア)', 'ドアをしめないでください。', 'ドアをしめないでください。', {
    wrong: ['ドアをしめてください。', 'ドアをしめなくてください。'], targets: [...T9, v('shimemasu')], hints: ['しめない + でください.'],
  }),
  sent(C9, 'producao', 1, 'Escreva em japonês: "Não tire fotos aqui, por favor."', 'ここでしゃしんをとらないでください。', 'ここでしゃしんをとらないでください。', {
    wrong: ['ここでしゃしんをとってください。'], targets: [...T9, v('shashin'), v('torimasu')], hints: ['とる → とらない.'],
  }),
  sent(C9, 'producao', 2, 'Escreva em japonês: "Fale devagar, por favor." (devagar = ゆっくり)', 'ゆっくりはなしてください。', 'ゆっくりはなしてください。', {
    alts: ['ゆっくり話してください。'], wrong: ['ゆっくりはなさないでください。'], targets: T9, hints: ['はなす → はなして.'],
  }),
  sent(C9, 'producao', 3, 'Escreva em japonês: "Espere um pouco, por favor."', 'ちょっとまってください。', 'ちょっとまってください。', {
    alts: ['すこしまってください。'], wrong: ['ちょっとまちてください。'], targets: [...T9, v('chotto')], hints: ['ちょっと + まってください.'],
  }),
  read(C9, 'avaliacao', 1, 'text-n5c-09-sala', 'Leia o diálogo. O que não se pode fazer durante a prova?', ['olhar o celular', 'abrir a janela', 'sentar', 'usar caneta'], ['Procure ないでください.']),
];

// ---------- Lesson 10: てもいいです, てはいけません ----------
const C10 = 'lesson-n5c-10';
const T10 = [g('te-mo-ii')];
const C10_EX: AuthoredExercise[] = [
  pick(C10, 'guiado', 1, 'Como se pergunta "Posso sentar aqui?"', ['ここにすわってもいいですか。', 'ここにすわってはいけませんか。', 'ここにすわってください。', 'ここにすわりましょうか。'], T10, ['て + もいいですか.']),
  pick(C10, 'guiado', 2, 'Como se diz "Não pode fumar aqui"?', ['ここでたばこをすってはいけません。', 'ここでたばこをすってもいいです。', 'ここでたばこをすってもいけません。', 'ここでたばこをすわないでいけません。'], [...T10, v('tabako'), v('suimasu')], ['て + はいけません.']),
  sent(C10, 'livre', 1, 'Escreva em japonês: "Pode tirar fotos."', 'しゃしんをとってもいいです。', 'しゃしんをとってもいいです。', {
    wrong: ['しゃしんをとってはいけません。'], targets: T10, hints: ['とって + もいいです.'],
  }),
  sent(C10, 'livre', 2, 'Pergunte em japonês: "Posso abrir a janela?"', 'まどをあけてもいいですか。', 'まどをあけてもいいですか。', {
    wrong: ['まどをあけてはいけませんか。'], targets: T10, hints: ['あけて + もいいですか.'],
  }),
  sent(C10, 'producao', 1, 'Escreva em japonês: "Não pode conversar na biblioteca."', 'としょかんではなしてはいけません。', 'としょかんではなしてはいけません。', {
    alts: ['としょかんで話してはいけません。'], wrong: ['としょかんではなしてもいけません。'], targets: T10, hints: ['はなして + はいけません.'],
  }),
  sent(C10, 'producao', 2, 'Pergunte em japonês: "Posso usar este computador?"', 'このパソコンをつかってもいいですか。', 'このパソコンをつかってもいいですか。', {
    alts: ['このパソコンを使ってもいいですか。'], wrong: ['このパソコンをつかいてもいいですか。'], targets: T10, hints: ['つかう → つかって.'],
  }),
  sent(C10, 'producao', 3, 'Escreva em japonês: "Não pode comer aqui."', 'ここで食べてはいけません。', 'ここでたべてはいけません。', {
    kanji: ['食'], wrong: ['ここで食べてもいいです。', 'ここでたべてもいいです。'], targets: T10, hints: ['食べて + はいけません.'],
  }),
  read(C10, 'avaliacao', 1, 'text-n5c-10-regras', 'Leia o texto. O que pode fazer no museu?', ['tirar fotos', 'fumar', 'comer', 'correr'], ['Procure もいいです.']),
];

// ---------- Lesson 11: なくてはいけません, なくてもいいです ----------
const C11 = 'lesson-n5c-11';
const T11 = [g('nakute-wa')];
const C11_EX: AuthoredExercise[] = [
  pick(C11, 'guiado', 1, 'Como se diz "Tenho que ir"?', ['行かなくてはいけません。', '行かなくてもいいです。', '行ってはいけません。', '行かないでください。'], T11, ['Obrigação: なくてはいけません.']),
  pick(C11, 'guiado', 2, 'Como se diz "Não precisa ir"?', ['行かなくてもいいです。', '行かなくてはいけません。', '行ってもいいです。', '行かないくてもいいです。'], T11, ['なくてもいいです.']),
  form(C11, 'guiado', 3, 'Escreva "tenho que tomar" a partir de のむ (forma educada).', 'のまなくてはいけません', ['のむなくてはいけません', 'のまないくてはいけません'], T11, ['のむ → のまない → のまなくて.']),
  sent(C11, 'livre', 1, 'Escreva em japonês: "Tenho que tomar o remédio."', 'くすりをのまなくてはいけません。', 'くすりをのまなくてはいけません。', {
    wrong: ['くすりをのまなくてもいいです。'], targets: [...T11, v('kusuri')], hints: ['のまなくて + はいけません.'],
  }),
  sent(C11, 'livre', 2, 'Escreva em japonês: "No sábado não preciso trabalhar."', 'どようびはしごとしなくてもいいです。', 'どようびはしごとしなくてもいいです。', {
    alts: ['どようびはしごとをしなくてもいいです。'], wrong: ['どようびはしごとしなくてはいけません。'], targets: T11, hints: ['しなくて + もいいです.'],
  }),
  sent(C11, 'producao', 1, 'Escreva em japonês: "Amanhã tenho que acordar cedo."', 'あしたははやくおきなくてはいけません。', 'あしたははやくおきなくてはいけません。', {
    alts: ['あしたはやくおきなくてはいけません。'], wrong: ['あしたははやくおきなくてもいいです。'], targets: T11, hints: ['おきなくて + はいけません.'],
  }),
  sent(C11, 'producao', 2, 'Escreva em japonês: "Não precisa vir amanhã."', 'あしたは来なくてもいいです。', 'あしたはこなくてもいいです。', {
    kanji: ['来'], alts: ['あした来なくてもいいです。', 'あしたこなくてもいいです。'], wrong: ['あしたは来なくてはいけません。', 'あしたはこなくてはいけません。'], targets: T11, hints: ['来る → 来ない (こない).'],
  }),
  read(C11, 'avaliacao', 1, 'text-n5c-11-medico', 'Leia o diálogo. A Maria precisa trabalhar amanhã?', ['não', 'sim', 'só de tarde', 'não diz'], ['Procure なくてもいいです.']),
];

// ---------- Lesson 12: ませんか, ましょう, ましょうか ----------
const C12 = 'lesson-n5c-12';
const T12 = [g('masenka')];
const C12_EX: AuthoredExercise[] = [
  pick(C12, 'guiado', 1, 'Qual é um convite delicado?', ['いっしょに行きませんか。', 'いっしょに行かないですか。', 'いっしょに行きましたか。', 'いっしょに行きませんでした。'], T12, ['ませんか.']),
  pick(C12, 'guiado', 2, 'Você vê alguém com uma mala pesada. O que diz?', ['もちましょうか。', 'もちませんか。', 'もってください。', 'もちたいです。'], [...T12, v('mochimasu')], ['Oferecer ajuda: ましょうか.']),
  sent(C12, 'livre', 1, 'Convide em japonês: "Não quer ver um filme comigo?"', 'いっしょにえいがを見ませんか。', 'いっしょにえいがをみませんか。', {
    kanji: ['見'], wrong: ['いっしょにえいがを見ないですか。', 'いっしょにえいがをみないですか。'], targets: T12, hints: ['見 + ませんか.'],
  }),
  sent(C12, 'livre', 2, 'Aceite em japonês: "Boa! Vamos ver."', 'いいですね。見ましょう。', 'いいですね。みましょう。', {
    kanji: ['見'], alts: ['ええ、見ましょう。', 'ええ、みましょう。'], wrong: ['いいですね。見ませんか。'], targets: T12, hints: ['ましょう.'],
  }),
  sent(C12, 'producao', 1, 'Ofereça em japonês: "Quer que eu ajude?"', 'てつだいましょうか。', 'てつだいましょうか。', {
    wrong: ['てつだいませんか。'], targets: [...T12, v('tetsudaimasu')], hints: ['てつだい + ましょうか.'],
  }),
  sent(C12, 'producao', 2, 'Convide em japonês: "No sábado, não quer ir à praia comigo?"', 'どようびにいっしょにうみに行きませんか。', 'どようびにいっしょにうみにいきませんか。', {
    kanji: ['行'], alts: ['どようびいっしょにうみに行きませんか。', 'どようび、いっしょにうみに行きませんか。'], wrong: ['どようびにいっしょにうみに行かないですか。'], targets: T12, hints: ['Dia + に.'],
  }),
  sent(C12, 'producao', 3, 'Ofereça em japonês: "Quer que eu abra a janela?"', 'まどをあけましょうか。', 'まどをあけましょうか。', {
    wrong: ['まどをあけませんか。'], targets: T12, hints: ['あけ + ましょうか.'],
  }),
  read(C12, 'avaliacao', 1, 'text-n5c-12-convite', 'Leia o diálogo. O que o Tanaka oferece?', ['comprar os ingressos', 'pagar o jantar', 'buscar a Maria', 'nada'], ['Procure ましょうか.']),
];

// ---------- Block 2 review (lessons 7–12) ----------
const P = 'exam-n5c-bloco-2';
const P_GRAMMAR = [
  pick(P, 'prova', 1, 'Complete: たなかさん（　）来ます。 (O Tanaka também vem.)', ['も', 'はも', 'や', 'へ'], [g('ga-mo-he-ya')]),
  pick(P, 'prova', 2, 'Complete: うちからえき（　）あるきます。 (Ando de casa até a estação.)', ['まで', 'から', 'へも', 'や'], [g('kara-made-ne-yo')]),
  pick(P, 'prova', 3, 'Qual é o pedido "não abra, por favor"?', ['あけないでください', 'あけなくてください', 'あけてないください', 'あけませんください'], [g('te-kudasai')]),
  pick(P, 'prova', 4, 'Qual pergunta pede permissão?', ['はいってもいいですか。', 'はいってはいけません。', 'はいってください。', 'はいりませんか。'], [g('te-mo-ii')]),
  pick(P, 'prova', 5, 'Como se diz "Não precisa pagar"? (pagar = はらう)', ['はらわなくてもいいです。', 'はらわなくてはいけません。', 'はらってはいけません。', 'はらわないでください。'], [g('nakute-wa')]),
  pick(P, 'prova', 6, 'Qual oferece ajuda?', ['もちましょうか。', 'もちませんか。', 'もちましょう。', 'もってもいいです。'], [g('masenka')]),
  tf(P, 7, 'や lista alguns itens como exemplo, com a ideia de "e outros".', true, [g('ga-mo-he-ya')]),
  tf(P, 8, 'よ no fim da frase busca a concordância do outro ("né?").', false, [g('kara-made-ne-yo')]),
  tf(P, 9, 'てはいけません expressa proibição.', true, [g('te-mo-ii')]),
];
const P_WRITE = [
  sent(P, 'prova', 10, 'Escreva em japonês: "A Maria também é brasileira."', 'マリアさんもブラジル人です。', 'マリアさんもブラジルじんです。', { kanji: ['人'], wrong: ['マリアさんはもブラジル人です。'], targets: [g('ga-mo-he-ya')] }),
  sent(P, 'prova', 11, 'Escreva em japonês: "A aula é de segunda a sexta." (sexta = きんようび)', 'じゅぎょうはげつようびからきんようびまでです。', 'じゅぎょうはげつようびからきんようびまでです。', {
    wrong: ['じゅぎょうはげつようびまできんようびからです。'], targets: [g('kara-made-ne-yo')],
  }),
  sent(P, 'prova', 12, 'Escreva em japonês: "Não fume aqui, por favor."', 'ここでたばこをすわないでください。', 'ここでたばこをすわないでください。', { wrong: ['ここでたばこをすってください。'], targets: [g('te-kudasai')] }),
  sent(P, 'prova', 13, 'Pergunte em japonês: "Posso ir ao banheiro?"', 'トイレに行ってもいいですか。', 'トイレにいってもいいですか。', { kanji: ['行'], wrong: ['トイレに行ってはいけませんか。'], targets: [g('te-mo-ii')] }),
  sent(P, 'prova', 14, 'Escreva em japonês: "Tenho que estudar hoje."', 'きょうはべんきょうしなくてはいけません。', 'きょうはべんきょうしなくてはいけません。', {
    alts: ['きょうべんきょうしなくてはいけません。'], wrong: ['きょうはべんきょうしなくてもいいです。'], targets: [g('nakute-wa')],
  }),
  sent(P, 'prova', 15, 'Convide em japonês: "Não quer tomar um café?"', 'コーヒーをのみませんか。', 'コーヒーをのみませんか。', { alts: ['いっしょにコーヒーをのみませんか。'], wrong: ['コーヒーをのまないですか。'], targets: [g('masenka')] }),
  read(P, 'prova', 16, 'text-n5c-11-medico', 'Leia o diálogo. O que a Maria tem que fazer?', ['tomar o remédio', 'ir ao trabalho', 'voltar amanhã', 'nada']),
];

export function buildN5cB() {
  const lessons = [
    lessonItem(M, C7, 7, 'が, も, へ e や', ['Usar も para "também".', 'Indicar direção com へ.', 'Listar exemplos com や…など.'],
      [uid('text-n5c-07-compras'), g('ga-mo-he-ya'), ...['kudamono', 'nado', 'banana'].map(v)], C7_EX, [uid('exam-n5c-bloco-1')]),
    lessonItem(M, C8, 8, 'から〜まで, ね e よ', ['Dizer intervalos com から〜まで.', 'Usar ね para concordar e よ para informar.'],
      [uid('text-n5c-08-horario'), g('kara-made-ne-yo'), ...['gozen', 'gogo', 'zannen', 'aiteimasu'].map(v)], C8_EX, [uid(C7)]),
    lessonItem(M, C9, 9, 'てください e ないでください', ['Pedir com てください.', 'Pedir que não façam com ないでください.'],
      [uid('text-n5c-09-sala'), g('te-kudasai'), ...['mado', 'akemasu', 'shimemasu', 'machimasu', 'suwarimasu', 'chotto', 'minasan'].map(v)], C9_EX, [uid(C8)]),
    lessonItem(M, C10, 10, 'てもいいです e てはいけません', ['Pedir e dar permissão com てもいいです.', 'Proibir com てはいけません.'],
      [uid('text-n5c-10-regras'), g('te-mo-ii'), ...['shashin', 'torimasu', 'tabako', 'suimasu', 'bijutsukan', 'tabemono'].map(v)], C10_EX, [uid(C9)]),
    lessonItem(M, C11, 11, 'なくてはいけません e なくてもいいです', ['Dizer o que tem que fazer.', 'Dizer o que não precisa fazer.'],
      [uid('text-n5c-11-medico'), g('nakute-wa'), ...['kusuri', 'isha', 'kaze'].map(v)], C11_EX, [uid(C10)]),
    lessonItem(M, C12, 12, 'ませんか, ましょう e ましょうか', ['Convidar com ませんか.', 'Aceitar com ましょう.', 'Oferecer ajuda com ましょうか.'],
      [uid('text-n5c-12-convite'), g('masenka'), ...['tetsudaimasu', 'onegai'].map(v)], C12_EX, [uid(C11)]),
  ];
  const exam = examItem(P, 'Revisão do bloco 2: lições 7 a 12', M, [uid(C12)], [
    ['gramatica', 'GRAMMAR_READING', 'Gramática', 8, P_GRAMMAR],
    ['escrita', 'PRODUCTION', 'Escrita e leitura', 12, P_WRITE],
  ], 'Revisão interna do Michi. O mínimo de 70% por seção é uma regra do curso, não uma nota do JLPT.', 'BLOCK_REVIEW');
  const exercises = [...C7_EX, ...C8_EX, ...C9_EX, ...C10_EX, ...C11_EX, ...C12_EX, ...P_GRAMMAR, ...P_WRITE];
  return { lessons, exercises, exam, texts: TEXTS_N5C_B };
}
