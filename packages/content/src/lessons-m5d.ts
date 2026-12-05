// M5 (N4) lessons 18–22 and Prova 5.4: passive, causative, causative-passive, respectful and humble keigo.
// Sentences are original; reviewed by Claude, Gemini and Groq as teachers.
import type { TextItem } from '@michi/contract';
import { examItem, form, lessonItem, pick, read, sentN as S, tf } from './authoring.ts';
import { q, text } from './lessons.ts';
import { grammarId as g, vocabId as v } from './lexicon.ts';
import { uid, type AuthoredExercise } from './lib.ts';

export const TEXTS_M5D: TextItem[] = [
  text('text-m5-18-dia-ruim', 'Leitura: um dia ruim', 'SHORT_80',
    'きのうは大変な日でした。電車の中で足を踏まれて、会社では部長にしかられました。帰りには雨に降られました。',
    'きのうはたいへんなひでした。でんしゃのなかであしをふまれて、かいしゃではぶちょうにしかられました。かえりにはあめにふられました。',
    'Ontem foi um dia difícil. Pisaram no meu pé no trem e, na empresa, levei bronca do chefe. Na volta, peguei chuva.',
    [q('q1', 'O que aconteceu no trem?', ['pisaram no pé da pessoa', 'roubaram a carteira', 'começou a chover'], '電車の中で足を踏まれて'),
     q('q2', 'Quem deu bronca na pessoa?', ['o chefe', 'o professor', 'um amigo'], '部長にしかられました。')]),
  text('text-m5-19-pedido', 'Situação: pedindo para sair mais cedo', 'DIALOGUE',
    'マリア：部長、すみません。きょうは早く帰らせていただけませんか。\n部長：どうしたんですか。\nマリア：子どもが熱を出したんです。\n部長：それは大変ですね。いいですよ。',
    'マリア：ぶちょう、すみません。きょうははやくかえらせていただけませんか。\nぶちょう：どうしたんですか。\nマリア：こどもがねつをだしたんです。\nぶちょう：それはたいへんですね。いいですよ。',
    'Maria: Chefe, com licença. O senhor me deixaria ir embora mais cedo hoje?\nChefe: O que houve?\nMaria: Meu filho está com febre.\nChefe: Que situação. Pode ir, sim.',
    [q('q1', 'O que a Maria pede?', ['para sair mais cedo', 'um dia de folga amanhã', 'um aumento'], 'きょうは早く帰らせていただけませんか。'),
     q('q2', 'Por quê?', ['o filho está com febre', 'ela está cansada', 'ela tem prova'], '子どもが熱を出したんです。')]),
  text('text-m5-20-piano', 'Leitura: as aulas de piano', 'SHORT_80',
    '子どものとき、母にピアノを習わされました。毎日一時間も練習させられて、いやでした。でも、今はピアノが大好きです。',
    'こどものとき、ははにピアノをならわされました。まいにちいちじかんもれんしゅうさせられて、いやでした。でも、いまはピアノがだいすきです。',
    'Na infância, minha mãe me fez aprender piano. Me obrigavam a praticar uma hora inteira todo dia, e eu detestava. Mas hoje eu adoro piano.',
    [q('q1', 'O que a mãe fez?', ['obrigou a pessoa a aprender piano', 'proibiu o piano', 'ensinou violão'], '母にピアノを習わされました。'),
     q('q2', 'E hoje?', ['a pessoa adora piano', 'odeia piano', 'parou de tocar'], '今はピアノが大好きです。')]),
  text('text-m5-21-restaurante', 'Situação: no restaurante', 'DIALOGUE',
    '店員：いらっしゃいませ。何名様ですか。\nたなか：二人です。\n店員：こちらへどうぞ。お飲み物は何になさいますか。\nたなか：お茶を二つください。\n店員：はい、少々お待ちください。',
    'てんいん：いらっしゃいませ。なんめいさまですか。\nたなか：ふたりです。\nてんいん：こちらへどうぞ。おのみものはなにになさいますか。\nたなか：おちゃをふたつください。\nてんいん：はい、しょうしょうおまちください。',
    'Atendente: Bem-vindos. Quantas pessoas?\nTanaka: Duas.\nAtendente: Por aqui, por favor. O que vão beber?\nTanaka: Dois chás, por favor.\nAtendente: Pois não, aguardem um momento.',
    [q('q1', 'O que o Tanaka pede para beber?', ['chá', 'café', 'cerveja'], 'お茶を二つください。'),
     q('q2', 'Quantas pessoas são?', ['duas', 'uma', 'três'], '二人です。')]),
  text('text-m5-22-entrevista', 'Situação: entrevista de emprego', 'DIALOGUE',
    '面接官：では、お名前をどうぞ。\nマリア：マリア・シルバと申します。ブラジルから参りました。\n面接官：日本語はどこで勉強しましたか。\nマリア：アプリで勉強いたしました。どうぞよろしくお願いいたします。',
    'めんせつかん：では、おなまえをどうぞ。\nマリア：マリア・シルバともうします。ブラジルからまいりました。\nめんせつかん：にほんごはどこでべんきょうしましたか。\nマリア：アプリでべんきょういたしました。どうぞよろしくおねがいいたします。',
    'Entrevistador: Então, seu nome, por favor.\nMaria: Meu nome é Maria Silva. Vim do Brasil.\nEntrevistador: Onde você estudou japonês?\nMaria: Estudei com um aplicativo. Conto com a sua atenção.',
    [q('q1', 'De onde a Maria veio?', ['do Brasil', 'de Portugal', 'da China'], 'ブラジルから参りました。'),
     q('q2', 'Onde ela estudou japonês?', ['num aplicativo', 'numa escola', 'no Japão'], 'アプリで勉強いたしました。')]),
];

// ---------- Lesson 18 ----------
const L18 = 'lesson-m5-18';
const T18 = [g('ukemi')];
const L18_EX: AuthoredExercise[] = [
  pick(L18, 'guiado', 1, 'Qual é a passiva de 書く?', ['書かれる', '書けられる', '書きれる', '書かせる'], T18, ['Grupo 5: u → a + れる.']),
  form(L18, 'guiado', 2, 'Escreva a passiva de 食べる.', 'たべられる', ['たべれる', 'たべさせる'], T18, ['Grupo 1: る → られる.'], { kanji: '食べられる' }),
  form(L18, 'guiado', 3, 'Escreva a passiva de する.', 'される', ['しられる', 'させる'], T18, ['Irregular.']),
  pick(L18, 'guiado', 4, 'Fui elogiado pelo professor. Complete: わたしは先生（　）ほめられました。', ['に', 'を', 'が', 'で'], T18, ['Quem faz a ação, na passiva, leva に.']),
  S(L18, 'livre', 1, 'Conte: "Pisaram no meu pé no trem."', '電車の中で足を踏まれました。', 'でんしゃのなかであしをふまれました。', {
    alts: ['電車の中で、足を踏まれました。', 'でんしゃのなかで、あしをふまれました。', '電車で足を踏まれました。', 'でんしゃであしをふまれました。', '電車の中で足をふまれました。'],
    wrong: ['電車の中で足を踏みました。', 'でんしゃのなかであしをふみました。'], targets: T18, hints: ['Passiva de sofrimento: a parte afetada leva を.'],
  }),
  S(L18, 'producao', 1, 'Escreva em japonês: "Roubaram a minha carteira."', '財布を盗まれました。', 'さいふをぬすまれました。', {
    alts: ['だれかに財布を盗まれました。', 'だれかにさいふをぬすまれました。', 'さいふを盗まれました。'],
    wrong: ['財布が盗みました。', 'さいふがぬすみました。'], targets: T18, hints: ['盗む → 盗まれる.'],
  }),
  S(L18, 'producao', 2, 'Escreva em japonês: "Este livro é lido no mundo todo."', 'この本は世界中で読まれています。', 'このほんはせかいじゅうでよまれています。', {
    wrong: ['この本は世界中で読んでいます。', 'このほんはせかいじゅうでよんでいます。'], targets: T18, hints: ['Fato geral: passiva + ている.'],
  }),
  S(L18, 'producao', 3, 'Reclame: "Peguei chuva." (passiva de sofrimento de 降る)', '雨に降られました。', 'あめにふられました。', {
    alts: ['雨にふられました。'], wrong: ['雨が降られました。', 'あめがふられました。'], targets: T18, hints: ['A chuva é quem "faz": 雨に.'],
  }),
  read(L18, 'avaliacao', 1, 'text-m5-18-dia-ruim', 'Leia o texto. O que aconteceu na volta para casa?', ['a pessoa pegou chuva', 'pisaram no pé dela', 'levou bronca', 'perdeu o trem'], ['Procure 降られました.']),
];

// ---------- Lesson 19 ----------
const L19 = 'lesson-m5-19';
const T19 = [g('shieki')];
const L19_EX: AuthoredExercise[] = [
  pick(L19, 'guiado', 1, 'Qual é a causativa de 書く?', ['書かせる', '書かれる', '書きさせる', '書かさせる'], T19, ['Grupo 5: u → a + せる.']),
  form(L19, 'guiado', 2, 'Escreva a causativa de 食べる.', 'たべさせる', ['たべらせる', 'たべさせられる'], T19, ['Grupo 1: る → させる.'], { kanji: '食べさせる' }),
  form(L19, 'guiado', 3, 'Escreva a causativa de 来る (em hiragana).', 'こさせる', ['きさせる', 'くさせる'], T19, ['Irregular: こさせる.']),
  pick(L19, 'guiado', 4, 'O pai fez o filho estudar. Complete: 父は子どもに勉強（　）。', ['させました', 'されました', 'しました', 'させられました'], T19, ['する → させる.']),
  S(L19, 'livre', 1, 'Peça ao chefe: "Por favor, deixe-me ir embora mais cedo hoje."', 'きょうは早く帰らせてください。', 'きょうははやくかえらせてください。', {
    alts: ['今日は早く帰らせてください。', 'きょうは早く帰らせていただけませんか。', 'きょうははやくかえらせていただけませんか。', 'すみません、きょうは早く帰らせてください。'],
    wrong: ['きょうは早く帰ってください。', 'きょうははやくかえってください。'], targets: T19, hints: ['Pedir permissão: causativa + てください.'],
  }),
  S(L19, 'producao', 1, 'Numa negociação: "Deixe-me pensar um pouco."', '少し考えさせてください。', 'すこしかんがえさせてください。', {
    alts: ['ちょっと考えさせてください。', 'ちょっとかんがえさせてください。', 'すみません、少し考えさせてください。'],
    wrong: ['少し考えられてください。', 'すこしかんがえられてください。'], targets: T19, hints: ['考える → 考えさせる.'],
  }),
  S(L19, 'producao', 2, 'Escreva em japonês: "A mãe fez a criança comer legumes."', '母は子どもに野菜を食べさせました。', 'はははこどもにやさいをたべさせました。', {
    alts: ['母は子供に野菜を食べさせました。', 'お母さんは子どもに野菜を食べさせました。', 'おかあさんはこどもにやさいをたべさせました。', '母が子どもに野菜を食べさせました。'],
    wrong: ['母は子どもに野菜を食べられました。', 'はははこどもにやさいをたべられました。'], targets: T19, hints: ['Quem é levado a agir leva に.'],
  }),
  S(L19, 'producao', 3, 'Agradeça: "O professor nos deixou usar o dicionário." (deixar = causativa + てくれる)', '先生はわたしたちに辞書を使わせてくれました。', 'せんせいはわたしたちにじしょをつかわせてくれました。', {
    alts: ['先生がわたしたちに辞書を使わせてくれました。', 'せんせいがわたしたちにじしょをつかわせてくれました。', '先生は辞書を使わせてくれました。', 'せんせいはじしょをつかわせてくれました。', '先生は私たちに辞書を使わせてくれました。'],
    wrong: ['先生はわたしたちに辞書を使わされました。', 'せんせいはわたしたちにじしょをつかわされました。'], targets: [...T19, g('te-ageru-kureru-morau')], hints: ['使う → 使わせる + てくれる.'],
  }),
  read(L19, 'avaliacao', 1, 'text-m5-19-pedido', 'Leia o diálogo. O que a Maria pede ao chefe?', ['para sair mais cedo', 'um dia de folga amanhã', 'um aumento', 'para trazer o filho'], ['帰らせて = deixe-me ir.']),
];

// ---------- Lesson 20 ----------
const L20 = 'lesson-m5-20';
const T20 = [g('shieki-ukemi')];
const L20_EX: AuthoredExercise[] = [
  pick(L20, 'guiado', 1, 'Qual é a causativa-passiva (forma curta) de 飲む?', ['飲まされる', '飲ませる', '飲まれる', '飲みさせられる'], T20, ['Grupo 5: u → a + される.']),
  form(L20, 'guiado', 2, 'Escreva a causativa-passiva de 食べる.', 'たべさせられる', ['たべさせる', 'たべられる'], T20, ['Grupo 1: させられる.'], { kanji: '食べさせられる' }),
  form(L20, 'guiado', 3, 'Escreva a causativa-passiva de する.', 'させられる', ['される', 'させる'], T20, ['する → させられる.']),
  pick(L20, 'guiado', 4, 'O que significa 子どものとき、毎日ピアノを練習させられました。?', ['Na infância, me obrigavam a praticar piano todo dia.', 'Na infância, eu praticava piano porque gostava.', 'Na infância, eu ensinava piano.', 'Na infância, me proibiam de tocar piano.'], T20, ['させられる = ser obrigado.']),
  S(L20, 'livre', 1, 'Reclame: "Me fizeram esperar uma hora."', '一時間待たされました。', 'いちじかんまたされました。', {
    alts: ['一時間も待たされました。', 'いちじかんもまたされました。', '一時間またされました。'],
    wrong: ['一時間待たせました。', 'いちじかんまたせました。'], targets: T20, hints: ['待つ → 待たされる.'],
  }),
  S(L20, 'producao', 1, 'Conte: "Na festa, o veterano me fez beber."', 'パーティーで先輩にお酒を飲まされました。', 'パーティーでせんぱいにおさけをのまされました。', {
    alts: ['パーティーで先輩にお酒を飲ませられました。', 'パーティーでせんぱいにおさけをのませられました。', 'パーティーで先輩に飲まされました。', 'パーティーでせんぱいにのまされました。'],
    wrong: ['パーティーで先輩にお酒を飲ませました。', 'パーティーでせんぱいにおさけをのませました。'], targets: T20, hints: ['Quem obrigou leva に.'],
  }),
  S(L20, 'producao', 2, 'Escreva em japonês: "Na infância, me obrigavam a comer legumes."', '子どものとき、野菜を食べさせられました。', 'こどものとき、やさいをたべさせられました。', {
    alts: ['子供のとき、野菜を食べさせられました。', '子どものころ、野菜を食べさせられました。', 'こどものころ、やさいをたべさせられました。'],
    wrong: ['子どものとき、野菜を食べさせました。', 'こどものとき、やさいをたべさせました。'], targets: T20, hints: ['食べる → 食べさせられる.'],
  }),
  read(L20, 'avaliacao', 1, 'text-m5-20-piano', 'Leia o texto. Como a pessoa se sentia nas aulas?', ['detestava', 'adorava', 'tinha medo do professor', 'não se lembra'], ['いやでした.']),
];

// ---------- Lesson 21 ----------
const L21 = 'lesson-m5-21';
const T21 = [g('sonkeigo')];
const L21_EX: AuthoredExercise[] = [
  pick(L21, 'guiado', 1, 'Qual é a forma de respeito de いる / 行く / 来る?', ['いらっしゃる', '参る', 'おる', '伺う'], T21, ['Respeito: いらっしゃる.']),
  pick(L21, 'guiado', 2, 'Qual é a forma de respeito de 言う?', ['おっしゃる', '申す', 'いたす', '拝見する'], T21, ['Respeito: おっしゃる.']),
  pick(L21, 'guiado', 3, 'Qual é a forma de respeito de 食べる / 飲む?', ['召し上がる', 'いただく', '参る', 'なさる'], T21, ['Respeito: 召し上がる.']),
  form(L21, 'guiado', 4, 'Use お〜になる com 帰る: 社長はもう（　）。 (O presidente já foi embora.)', 'おかえりになりました', ['おかえりしました', 'かえりになりました'], T21, ['お + radical + になる.'], { kanji: 'お帰りになりました' }),
  S(L21, 'livre', 1, 'Pergunte ao cliente (respeito): "O que o senhor vai comer?"', '何を召し上がりますか。', 'なにをめしあがりますか。', {
    alts: ['何になさいますか。', 'なにになさいますか。', 'なにを召し上がりますか。'],
    wrong: ['何をいただきますか。', 'なにをいただきますか。'], targets: T21, hints: ['いただく é humilde (para você). Para o cliente: 召し上がる.'],
  }),
  S(L21, 'producao', 1, 'Conte: "O professor disse que amanhã não tem aula." (respeito)', '先生はあしたじゅぎょうがないとおっしゃいました。', 'せんせいはあしたじゅぎょうがないとおっしゃいました。', {
    alts: ['先生が、あしたじゅぎょうがないとおっしゃいました。', '先生はあした授業がないとおっしゃいました。', '先生が明日授業がないとおっしゃいました。', '先生は、あしたじゅぎょうがないとおっしゃいました。'],
    wrong: ['先生はあしたじゅぎょうがないと申しました。', 'せんせいはあしたじゅぎょうがないともうしました。'], targets: T21, hints: ['O professor diz: おっしゃる.'],
  }),
  S(L21, 'producao', 2, 'Ao telefone: "O presidente está na sala de reunião." (respeito)', '社長は会議室にいらっしゃいます。', 'しゃちょうはかいぎしつにいらっしゃいます。', {
    alts: ['社長は、会議室にいらっしゃいます。'], wrong: ['社長は会議室にいらっしゃります。', 'しゃちょうはかいぎしつにいらっしゃります。'], targets: T21, hints: ['A forma ます é いらっしゃいます.'],
  }),
  S(L21, 'producao', 3, 'Atendendo: "Aguarde um momento, por favor."', '少々お待ちください。', 'しょうしょうおまちください。', {
    alts: ['少々お待ちくださいませ。', 'しょうしょうおまちくださいませ。'], wrong: ['少々お待ちしてください。', 'しょうしょうおまちしてください。'], targets: T21, hints: ['Pedido com respeito: お + radical + ください.'],
  }),
  read(L21, 'avaliacao', 1, 'text-m5-21-restaurante', 'Leia o diálogo. Qual frase do atendente usa linguagem de respeito para o cliente?', ['お飲み物は何になさいますか。', 'お茶を二つください。', '二人です。', 'はい。'], ['なさる = fazer (respeito).']),
];

// ---------- Lesson 22 ----------
const L22 = 'lesson-m5-22';
const T22 = [g('kenjougo')];
const L22_EX: AuthoredExercise[] = [
  pick(L22, 'guiado', 1, 'Qual é a forma humilde de 行く / 来る?', ['参る', 'いらっしゃる', 'おいでになる', 'なさる'], T22, ['Humilde: 参る.']),
  pick(L22, 'guiado', 2, 'Qual é a forma humilde de 見る?', ['拝見する', 'ご覧になる', '見られる', '見させる'], T22, ['Humilde: 拝見する.']),
  pick(L22, 'guiado', 3, 'Qual é a forma humilde de もらう?', ['いただく', 'くださる', 'さしあげる', '召し上がる'], T22, ['Humilde: いただく.']),
  form(L22, 'guiado', 4, 'Ofereça (humilde) com お〜する e 持つ: お荷物を（　）。 (Eu levo a sua bagagem.)', 'おもちします', ['おもちになります', 'もちします'], T22, ['お + radical + する.'], { kanji: 'お持ちします' }),
  S(L22, 'livre', 1, 'Apresente-se de modo formal: "Meu nome é Maria." (use 申す)', 'マリアと申します。', 'マリアともうします。', {
    alts: ['わたしはマリアと申します。', 'わたしはマリアともうします。', '私はマリアと申します。'],
    wrong: ['マリアとおっしゃいます。'], targets: T22, hints: ['Para si mesmo: 申します.'],
  }),
  S(L22, 'producao', 1, 'Marque uma visita (humilde): "Irei aí amanhã às dez." (use 伺う)', 'あしたの十時に伺います。', 'あしたのじゅうじにうかがいます。', {
    alts: ['あした十時に伺います。', 'あしたじゅうじにうかがいます。', 'あしたの十時にうかがいます。', '明日の十時に伺います。'],
    wrong: ['あしたの十時にいらっしゃいます。', 'あしたのじゅうじにいらっしゃいます。'], targets: T22, hints: ['Você vai: 伺います (humilde).'],
  }),
  S(L22, 'producao', 2, 'Escreva em japonês: "Recebi uma lembrança do professor." (humilde)', '先生におみやげをいただきました。', 'せんせいにおみやげをいただきました。', {
    alts: ['先生からおみやげをいただきました。', 'せんせいからおみやげをいただきました。', '先生にお土産をいただきました。', '先生からお土産をいただきました。'],
    wrong: ['先生におみやげをくださいました。', 'せんせいにおみやげをくださいました。'], targets: [...T22, g('ageru-kureru-morau')], hints: ['Eu recebo: いただく.'],
  }),
  S(L22, 'producao', 3, 'Ao telefone (humilde): "Agora estou na empresa."', '今、会社におります。', 'いま、かいしゃにおります。', {
    alts: ['今会社におります。', 'いまかいしゃにおります。', 'ただいま、会社におります。'], wrong: ['今、会社にいらっしゃいます。', 'いま、かいしゃにいらっしゃいます。'], targets: T22, hints: ['Para si mesmo: おる.'],
  }),
  read(L22, 'avaliacao', 1, 'text-m5-22-entrevista', 'Leia o diálogo. Qual palavra a Maria usa para dizer "vim" de modo humilde?', ['参りました', 'いらっしゃいました', '来られました', '行きました'], ['参る = ir, vir (humilde).']),
];

// ---------- Prova 5.4 ----------
const P = 'exam-m5-4';
const P_MC: AuthoredExercise[] = [
  pick(P, 'prova', 1, 'Complete: 電車の中で足を（　）。 (pisaram no meu pé)', ['踏まれました', '踏ませました', '踏みました', '踏まされました'], [g('ukemi')]),
  pick(P, 'prova', 2, 'Complete: この歌は世界中で（　）。', ['歌われています', '歌わせています', '歌っています', '歌わされています'], [g('ukemi')]),
  pick(P, 'prova', 3, 'Complete: すみません、ちょっと（　）ください。 (deixe-me descansar)', ['休ませて', '休まれて', '休んで', '休まされて'], [g('shieki')]),
  pick(P, 'prova', 4, 'Complete: 駅で三十分も（　）。 (me fizeram esperar)', ['待たされました', '待たせました', '待たれました', '待ちました'], [g('shieki-ukemi')]),
  pick(P, 'prova', 5, 'Ao cliente: 何を（　）か。 (O que vai beber?)', ['召し上がります', 'いただきます', '参ります', '申します'], [g('sonkeigo')]),
  pick(P, 'prova', 6, 'Sobre você: あしたもこちらに（　）。 (virei de novo amanhã)', ['参ります', 'いらっしゃいます', 'なさいます', 'おっしゃいます'], [g('kenjougo')]),
  pick(P, 'prova', 7, 'Complete: 先生がそう（　）。 (o professor disse isso)', ['おっしゃいました', '申しました', 'いたしました', '拝見しました'], [g('sonkeigo')]),
];
const P_TF: AuthoredExercise[] = [
  tf(P, 8, 'Na passiva, quem faz a ação leva に: 先生にほめられた.', true, [g('ukemi')]),
  tf(P, 9, '帰らせてください significa "vá embora, por favor".', false, [g('shieki')]),
  tf(P, 10, '飲まされる significa "ser obrigado a beber".', true, [g('shieki-ukemi')]),
  tf(P, 11, 'いただく é a forma de respeito para o cliente comer.', false, [g('sonkeigo'), g('kenjougo')]),
  tf(P, 12, '申します é usado para falar de si mesmo.', true, [g('kenjougo')]),
];
const fill = (n: number, sentence: string, pt: string, answer: string, wrong: string[], gram: string, kanji?: string) =>
  form(P, 'prova', n, `Complete com a forma certa: ${sentence} (${pt})`, answer, wrong, [g(gram)], [], kanji ? { kanji } : {});
const P_FILL: AuthoredExercise[] = [
  fill(13, 'わたしは母に（しかる）。', 'Levei bronca da minha mãe.', 'しかられました', ['しからせました', 'しかりました'], 'ukemi'),
  fill(14, '子どもに部屋をそうじ（する）。', 'Fiz a criança limpar o quarto.', 'させました', ['されました', 'しました'], 'shieki'),
  fill(15, '先輩に歌を（うたう）。', 'O veterano me obrigou a cantar.', 'うたわされました', ['うたわせました', 'うたわれました'], 'shieki-ukemi', '歌わされました'),
  fill(16, 'どうぞ、こちらで（まつ）ください。', 'Aguarde aqui, por favor (respeito).', 'おまち', ['おまちして', 'まって'], 'sonkeigo', 'お待ち'),
];
const P_TRAD: AuthoredExercise[] = [
  S(P, 'prova', 17, 'Traduza: "Roubaram a minha bicicleta."', 'じてんしゃを盗まれました。', 'じてんしゃをぬすまれました。', {
    alts: ['自転車を盗まれました。', 'だれかにじてんしゃを盗まれました。'], wrong: ['じてんしゃが盗みました。', 'じてんしゃがぬすみました。'], targets: [g('ukemi')],
  }),
  S(P, 'prova', 18, 'Traduza o pedido: "Deixe-me ir também, por favor."', 'わたしも行かせてください。', 'わたしもいかせてください。', {
    alts: ['私も行かせてください。', 'わたしも行かせていただけませんか。', 'わたしもいかせていただけませんか。'], wrong: ['わたしも行ってください。', 'わたしもいってください。'], targets: [g('shieki')],
  }),
  S(P, 'prova', 19, 'Traduza: "Me obrigaram a cantar na festa."', 'パーティーで歌わされました。', 'パーティーでうたわされました。', {
    alts: ['パーティーで歌を歌わされました。', 'パーティーでうたをうたわされました。', 'パーティーで歌わせられました。'], wrong: ['パーティーで歌わせました。', 'パーティーでうたわせました。'], targets: [g('shieki-ukemi')],
  }),
  S(P, 'prova', 20, 'Traduza (respeito): "O professor já foi embora."', '先生はもうお帰りになりました。', 'せんせいはもうおかえりになりました。', {
    alts: ['先生はもうお帰りになりましたよ。', '先生はもう帰られました。', 'せんせいはもうかえられました。'], wrong: ['先生はもうお帰りしました。', 'せんせいはもうおかえりしました。'], targets: [g('sonkeigo')],
  }),
  S(P, 'prova', 21, 'Traduza (humilde): "Vim do Brasil."', 'ブラジルから参りました。', 'ブラジルからまいりました。', {
    alts: ['ブラジルからまいりました。', 'わたしはブラジルから参りました。'], wrong: ['ブラジルからいらっしゃいました。'], targets: [g('kenjougo')],
  }),
  read(P, 'prova', 22, 'text-m5-21-restaurante', 'Leia o diálogo. Quantos chás o Tanaka pede?', ['dois', 'um', 'três', 'nenhum']),
];

export function buildM5d() {
  const lessons = [
    lessonItem('M5', L18, 18, 'Voz passiva', ['Formar a passiva dos três grupos.', 'Contar o que fizeram com você (足を踏まれた) e fatos gerais (世界中で読まれている).'],
      [uid('text-m5-18-dia-ruim'), g('ukemi'), ...['shikaru', 'homeru', 'fumu', 'nusumu', 'ashi', 'sekaijuu', 'buchou'].map(v)], L18_EX, [uid('exam-m5-3')]),
    lessonItem('M5', L19, 19, 'Causativa e させてください', ['Dizer que alguém fez ou deixou outra pessoa fazer algo.', 'Pedir permissão com 〜させてください.'],
      [uid('text-m5-19-pedido'), g('shieki'), ...['kodomo', 'jisho', 'narau', 'netsu-wo-dasu'].map(v)], L19_EX, [uid(L18)]),
    lessonItem('M5', L20, 20, 'Causativa-passiva', ['Dizer que foi obrigado a fazer algo (待たされた, 飲まされた).'],
      [uid('text-m5-20-piano'), g('shieki-ukemi'), ...['senpai', 'sake', 'piano', 'iya'].map(v)], L20_EX, [uid(L19)]),
    lessonItem('M5', L21, 21, 'Keigo 1: linguagem de respeito', ['Usar os verbos especiais de respeito (いらっしゃる, おっしゃる, 召し上がる…).', 'Formar お〜になる e お〜ください.'],
      [uid('text-m5-21-restaurante'), g('sonkeigo'), ...['irassharu', 'ossharu', 'meshiagaru', 'goran-ni-naru', 'nasaru', 'shachou', 'kaigishitsu', 'shoushou'].map(v)], L21_EX, [uid(L20)]),
    lessonItem('M5', L22, 22, 'Keigo 2: linguagem humilde', ['Falar das próprias ações com humildade (参る, 申す, いただく…).', 'Oferecer ajuda com お〜する.'],
      [uid('text-m5-22-entrevista'), g('kenjougo'), ...['mairu', 'mousu', 'itadaku', 'haiken', 'ukagau', 'oru', 'itasu', 'nimotsu'].map(v)], L22_EX, [uid(L21)]),
  ];
  const exam = examItem(P, 'Prova 5.4: lições 18 a 22', 'M5', [uid(L22)], [
    ['escolha', 'GRAMMAR_READING', 'Parte 1: múltipla escolha', 5, P_MC],
    ['vf', 'GRAMMAR_READING', 'Parte 2: verdadeiro ou falso', 3, P_TF],
    ['completar', 'PRODUCTION', 'Parte 3: complete com a forma certa', 6, P_FILL],
    ['traducao', 'PRODUCTION', 'Parte 4: tradução e leitura', 16, P_TRAD],
  ], 'Prova interna do Michi, no formato das provas de revisão das apostilas. O mínimo de 70% por parte é uma regra do curso, não uma nota do JLPT.');
  const exercises = [...L18_EX, ...L19_EX, ...L20_EX, ...L21_EX, ...L22_EX, ...P_MC, ...P_TF, ...P_FILL, ...P_TRAD];
  return { lessons, exercises, exam, texts: TEXTS_M5D };
}
