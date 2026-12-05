// M4 topics 31–35 (volitional, potential, たら, counters, ないで) and Prova 4.1.
// Topics follow Nihongo Easy 4. Book 4 has no review exam, so Prova 4.1 is original, in the same four-part format the
// earlier review exams use (multiple choice, true/false, completion, translation; 30 min).
import type { TextItem } from '@michi/contract';
import { form, examItem, lessonItem, pick, read, sent, tf } from './authoring.ts';
import { q, text } from './lessons.ts';
import { grammarId as g, kanjiId, vocabId as v } from './lexicon.ts';
import { uid, type AuthoredExercise } from './lib.ts';

export const TEXTS_M4A: TextItem[] = [
  text('text-m4-31-convite', 'Situação: entre amigos (volitiva)', 'DIALOGUE',
    'マリア：あした、なにする？\nたなか：うみに行こう！\nマリア：いいね。おひるはすしを食べよう。\nたなか：うん。じゃあ、きょうははやくねよう。',
    'マリア：あした、なにする？\nたなか：うみにいこう！\nマリア：いいね。おひるはすしをたべよう。\nたなか：うん。じゃあ、きょうははやくねよう。',
    'Maria: Amanhã, o que vamos fazer?\nTanaka: Vamos à praia!\nMaria: Boa. No almoço, vamos comer sushi.\nTanaka: Isso. Então hoje vou dormir cedo.',
    [q('q1', 'Aonde eles vão amanhã?', ['à praia', 'ao parque', 'ao restaurante'], 'うみに行こう！'),
     q('q2', 'O que o Tanaka decide fazer hoje?', ['dormir cedo', 'comer sushi', 'estudar'], 'きょうははやくねよう。')]),
  text('text-m4-32-habilidades', 'Leitura: o que eu consigo fazer', 'SHORT_80',
    'わたしは日本ごがすこしはなせます。ひらがなとカタカナがよめますが、かんじはまだあまりよめません。ギターがひけます。でも、およげません。',
    'わたしはにほんごがすこしはなせます。ひらがなとカタカナがよめますが、かんじはまだあまりよめません。ギターがひけます。でも、およげません。',
    'Consigo falar um pouco de japonês. Consigo ler hiragana e katakana, mas ainda não consigo ler muitos kanji. Sei tocar violão. Mas não sei nadar.',
    [q('q1', 'O que a pessoa não sabe fazer?', ['nadar', 'tocar violão', 'ler hiragana'], 'でも、およげません。'),
     q('q2', 'Ela lê kanji?', ['ainda não muito', 'sim, todos', 'não diz'], 'かんじはまだあまりよめません。')]),
  text('text-m4-33-planos', 'Situação: se chover…', 'DIALOGUE',
    'たなか：あした、あめがふったら、どうしますか。\nマリア：あめがふったら、いえでゲームをします。\nたなか：ふらなかったら？\nマリア：ふらなかったら、こうえんに行きます。しごとがおわったら、でんわします。',
    'たなか：あした、あめがふったら、どうしますか。\nマリア：あめがふったら、いえでゲームをします。\nたなか：ふらなかったら？\nマリア：ふらなかったら、こうえんにいきます。しごとがおわったら、でんわします。',
    'Tanaka: Amanhã, se chover, o que você vai fazer?\nMaria: Se chover, vou jogar videogame em casa.\nTanaka: E se não chover?\nMaria: Se não chover, vou ao parque. Quando o trabalho terminar, eu ligo.',
    [q('q1', 'O que a Maria faz se chover?', ['joga videogame em casa', 'vai ao parque', 'trabalha'], 'あめがふったら、いえでゲームをします。'),
     q('q2', 'Quando ela vai ligar?', ['quando o trabalho terminar', 'de manhã', 'se chover'], 'しごとがおわったら、でんわします。')]),
  text('text-m4-34-compras', 'Leitura: as compras', 'SHORT_80',
    'きのう、ともだちがふたりいえに来ました。スーパーでりんごをみっつと、パンをふたつかいました。わたしは本をにさつかいました。',
    'きのう、ともだちがふたりいえにきました。スーパーでりんごをみっつと、パンをふたつかいました。わたしはほんをにさつかいました。',
    'Ontem, dois amigos vieram em casa. No supermercado compramos três maçãs e dois pães. Eu comprei dois livros.',
    [q('q1', 'Quantos amigos vieram?', ['dois', 'um', 'três'], 'ともだちがふたり…'),
     q('q2', 'Quantas maçãs compraram?', ['três', 'duas', 'uma'], 'りんごをみっつ…')]),
  text('text-m4-35-pressa', 'Leitura: uma manhã com pressa', 'SHORT_80',
    'けさはおそくおきました。あさごはんを食べないで出かけました。かさをもたないで行きましたから、あめでたいへんでした。',
    'けさはおそくおきました。あさごはんをたべないででかけました。かさをもたないでいきましたから、あめでたいへんでした。',
    'Hoje de manhã acordei tarde. Saí sem tomar café da manhã. Fui sem levar guarda-chuva, então a chuva foi um problema.',
    [q('q1', 'O que a pessoa não fez antes de sair?', ['tomar café da manhã', 'tomar banho', 'acordar'], 'あさごはんを食べないで出かけました。'),
     q('q2', 'Por que foi um problema?', ['choveu e ela estava sem guarda-chuva', 'perdeu o trem', 'esqueceu a carteira'], 'かさをもたないで行きました…')]),
];

// ---------- Topic 31 ----------
const L31 = 'lesson-m4-31';
const T31 = [g('volitional')];
const L31_EX: AuthoredExercise[] = [
  pick(L31, 'guiado', 1, 'Qual é a forma volitiva de 行く?', ['行こう', '行きよう', '行くよう', '行かう'], T31, ['Grupo 5: u → o + う.']),
  form(L31, 'guiado', 2, 'Escreva a forma volitiva de 食べる.', 'たべよう', ['たべろう', 'たべるよう', 'たべおう'], T31, ['Grupo 1: tire o る + よう.'], { kanji: '食べよう' }),
  form(L31, 'guiado', 3, 'Escreva a forma volitiva de のむ.', 'のもう', ['のみよう', 'のむよう', 'のまう'], T31, ['む → も + う.']),
  form(L31, 'livre', 1, 'Escreva a forma volitiva de する.', 'しよう', ['するよう', 'すろう', 'さよう'], T31, ['Irregular.']),
  form(L31, 'livre', 2, 'Escreva a forma volitiva de かえる (voltar, grupo 5).', 'かえろう', ['かえよう', 'かえるよう'], T31, ['かえる é do grupo 5: る → ろう.']),
  sent(L31, 'producao', 1, 'Convide um amigo, informalmente: "Vamos juntos ao parque!"', 'いっしょにこうえんに行こう。', 'いっしょにこうえんにいこう。', {
    kanji: ['行'], alts: ['こうえんに行こう。', 'こうえんにいこう。'], wrong: ['いっしょにこうえんに行きよう。', 'いっしょにこうえんにいきよう。'], targets: T31, hints: ['行く → 行こう.'],
  }),
  sent(L31, 'producao', 2, 'Decida, falando sozinho: "Hoje vou dormir cedo."', 'きょうははやくねよう。', 'きょうははやくねよう。', {
    wrong: ['きょうははやくねろう。'], targets: T31, hints: ['ねる (grupo 1) → ねよう.'],
  }),
  sent(L31, 'producao', 3, 'Convide um amigo, informalmente: "Vamos sair com os amigos!"', 'ともだちと出かけよう。', 'ともだちとでかけよう。', {
    kanji: ['出'], wrong: ['ともだちと出かけろう。', 'ともだちとでかけろう。'], targets: [...T31, v('dekakemasu')], hints: ['出かける (grupo 1) → 出かけよう.'],
  }),
  read(L31, 'avaliacao', 1, 'text-m4-31-convite', 'Leia o diálogo. O que o Tanaka decide fazer hoje?', ['dormir cedo', 'comer sushi', 'ir à praia', 'estudar'], ['Procure よう no fim.']),
];

// ---------- Topic 32 ----------
const L32 = 'lesson-m4-32';
const T32 = [g('potential')];
const L32_EX: AuthoredExercise[] = [
  pick(L32, 'guiado', 1, 'Qual é a forma potencial de はなす?', ['はなせる', 'はなされる', 'はなしられる', 'はなすれる'], T32, ['Grupo 5: u → e + る.']),
  pick(L32, 'guiado', 2, 'Qual é a forma potencial de する?', ['できる', 'すれる', 'しられる', 'せる'], T32, ['Irregular.']),
  form(L32, 'guiado', 3, 'Escreva a forma potencial de 食べる (forma do dicionário, padrão da prova).', 'たべられる', ['たべれる', 'たべらる'], T32, ['Grupo 1: る → られる.'], { kanji: '食べられる' }),
  form(L32, 'livre', 1, 'Escreva a forma potencial de かく (escrever).', 'かける', ['かかれる', 'かきれる'], T32, ['く → け + る.']),
  sent(L32, 'livre', 2, 'Escreva em japonês: "Consigo falar japonês."', '日本ごがはなせます。', 'にほんごがはなせます。', {
    kanji: ['日', '本'], alts: ['日本語がはなせます。', '日本ごをはなせます。', 'にほんごをはなせます。', '日本語が話せます。'], wrong: ['日本ごがはなされます。', 'にほんごがはなされます。'], targets: T32, hints: ['はなす → はなせる → はなせます.'],
  }),
  sent(L32, 'producao', 1, 'Escreva em japonês: "Consigo escrever kanji."', 'かんじがかけます。', 'かんじがかけます。', {
    alts: ['かんじをかけます。', 'かんじが書けます。'], wrong: ['かんじがかかれます。'], targets: T32, hints: ['かく → かける.'],
  }),
  sent(L32, 'producao', 2, 'Escreva em japonês: "Não consigo nadar."', 'およげません。', 'およげません。', {
    alts: ['わたしはおよげません。'], wrong: ['およがれません。'], targets: T32, hints: ['およぐ → およげる → およげません.'],
  }),
  sent(L32, 'producao', 3, 'Escreva em japonês: "Consigo andar de bicicleta."', 'じてんしゃにのれます。', 'じてんしゃにのれます。', {
    wrong: ['じてんしゃをのれます。', 'じてんしゃにのられます。'], targets: [...T32, v('norimasu')], hints: ['Veículo: に + のる.', 'のる → のれる.'],
  }),
  read(L32, 'avaliacao', 1, 'text-m4-32-habilidades', 'Leia o texto. O que a pessoa não sabe fazer?', ['nadar', 'tocar violão', 'ler hiragana', 'falar japonês'], ['Procure ません.']),
];

// ---------- Topic 33 ----------
const L33 = 'lesson-m4-33';
const T33 = [g('tara')];
const L33_EX: AuthoredExercise[] = [
  pick(L33, 'guiado', 1, 'Como se diz "Se chover, não vou"?', ['あめがふったら、行きません。', 'あめがふるたら、行きません。', 'あめがふりたら、行きません。', 'あめがふって、行きません。'], T33, ['Forma た + ら.']),
  pick(L33, 'guiado', 2, 'Qual é o condicional de さむい?', ['さむかったら', 'さむいだったら', 'さむいたら', 'さむだったら'], T33, ['Adjetivo い: かったら.']),
  form(L33, 'guiado', 3, 'Escreva o condicional たら de 来る (ler: くる).', 'きたら', ['くたら', 'くるたら', 'こたら'], T33, ['Forma た de 来る: 来た (きた).'], { kanji: '来たら' }),
  sent(L33, 'livre', 1, 'Escreva em japonês: "Se eu tiver tempo, vou estudar."', 'じかんがあったら、べんきょうします。', 'じかんがあったら、べんきょうします。', {
    wrong: ['じかんがあるたら、べんきょうします。'], targets: [...T33, v('jikan')], hints: ['ある → あった → あったら.'],
  }),
  sent(L33, 'livre', 2, 'Escreva em japonês: "Quando chegar em casa, vou tomar banho."', 'いえにかえったら、シャワーをあびます。', 'いえにかえったら、シャワーをあびます。', {
    alts: ['うちにかえったら、シャワーをあびます。', 'いえに帰ったら、シャワーをあびます。'], wrong: ['いえにかえるたら、シャワーをあびます。'], targets: [...T33, v('shawaa'), v('abimasu')], hints: ['かえる → かえった → かえったら.'],
  }),
  sent(L33, 'producao', 1, 'Escreva em japonês: "Quando o trabalho terminar, vou ao supermercado."', 'しごとがおわったら、スーパーに行きます。', 'しごとがおわったら、スーパーにいきます。', {
    kanji: ['行'], wrong: ['しごとがおわるたら、スーパーに行きます。'], targets: [...T33, v('owarimasu')], hints: ['おわる → おわったら.'],
  }),
  sent(L33, 'producao', 2, 'Escreva em japonês: "Se a prova for difícil, vou perguntar ao professor."', 'テストがむずかしかったら、先生にききます。', 'テストがむずかしかったら、せんせいにききます。', {
    kanji: ['先', '生'], wrong: ['テストがむずかしいだったら、先生にききます。', 'テストがむずかしいだったら、せんせいにききます。'], targets: T33, hints: ['むずかしい → むずかしかったら.'],
  }),
  sent(L33, 'producao', 3, 'Escreva em japonês: "Se não chover, vou ao parque."', 'あめがふらなかったら、こうえんに行きます。', 'あめがふらなかったら、こうえんにいきます。', {
    kanji: ['行'], wrong: ['あめがふったら、こうえんに行きます。', 'あめがふったら、こうえんにいきます。'], targets: [...T33, v('ame'), v('furimasu')], hints: ['ふらない → ふらなかった → ふらなかったら.'],
  }),
  read(L33, 'avaliacao', 1, 'text-m4-33-planos', 'Leia o diálogo. O que a Maria faz se chover?', ['joga videogame em casa', 'vai ao parque', 'trabalha', 'liga para o Tanaka'], ['Procure ふったら.']),
];

// ---------- Topic 34 ----------
const L34 = 'lesson-m4-34';
const T34 = [g('counters')];
const L34_EX: AuthoredExercise[] = [
  pick(L34, 'guiado', 1, 'Como se lê 三つ (três coisas)?', ['みっつ', 'さんつ', 'みつ', 'さんこ'], [...T34, v('mittsu'), kanjiId('三')], ['Contagem japonesa.']),
  pick(L34, 'guiado', 2, 'Como se diz "duas pessoas"?', ['ふたり', 'ににん', 'ふたつ', 'にじん'], [...T34, v('futari')], ['Leitura especial.']),
  pick(L34, 'guiado', 3, 'Qual contador se usa para livros?', ['さつ', 'まい', 'ほん', 'かい'], [...T34, v('satsu')], []),
  form(L34, 'livre', 1, 'Escreva a leitura de 一人 (uma pessoa).', 'ひとり', ['いちにん', 'ひとにん', 'いちり'], [...T34, v('hitori'), kanjiId('一')], ['Leitura especial.']),
  sent(L34, 'livre', 2, 'Escreva em japonês: "Comi três maçãs." (escreva o número em hiragana)', 'りんごをみっつ食べました。', 'りんごをみっつたべました。', {
    kanji: ['食'], alts: ['りんごを三つ食べました。', 'りんごを3つ食べました。', 'りんごを3つたべました。', 'りんごを三つたべました。'], wrong: ['りんごをさんつ食べました。', 'りんごをさんつたべました。'], targets: [...T34, v('ringo')], hints: ['3 coisas = みっつ.'],
  }),
  sent(L34, 'producao', 1, 'Escreva em japonês: "Vieram dois amigos." (escreva o número em hiragana)', 'ともだちがふたり来ました。', 'ともだちがふたりきました。', {
    kanji: ['来'], alts: ['ともだちが二人来ました。', 'ともだちが2人来ました。', 'ともだちが二人きました。'], wrong: ['ともだちがににん来ました。', 'ともだちがににんきました。'], targets: T34, hints: ['2 pessoas = ふたり.'],
  }),
  sent(L34, 'producao', 2, 'Escreva em japonês: "Comprei duas camisas." (escreva o número em hiragana)', 'シャツをにまいかいました。', 'シャツをにまいかいました。', {
    alts: ['シャツを二まいかいました。', 'シャツを2まいかいました。', 'シャツをにまい買いました。'], wrong: ['シャツをにさつかいました。'], targets: [...T34, v('mai'), v('shatsu')], hints: ['Coisas finas: まい.'],
  }),
  sent(L34, 'producao', 3, 'Escreva em japonês: "Assisti a este anime três vezes." (escreva o número em hiragana)', 'このアニメをさんかい見ました。', 'このアニメをさんかいみました。', {
    kanji: ['見'], alts: ['このアニメを3かい見ました。', 'このアニメを三かい見ました。', 'このアニメを3かいみました。', 'このアニメを3回見ました。'], wrong: ['このアニメをみっつ見ました。', 'このアニメをみっつみました。'], targets: [...T34, v('kai')], hints: ['Vezes: かい.'],
  }),
  read(L34, 'avaliacao', 1, 'text-m4-34-compras', 'Leia o texto. Quantos livros a pessoa comprou?', ['dois', 'um', 'três', 'nenhum'], ['Procure さつ.']),
];

// ---------- Topic 35 ----------
const L35 = 'lesson-m4-35';
const T35 = [g('naide')];
const L35_EX: AuthoredExercise[] = [
  pick(L35, 'guiado', 1, 'Como se diz "Saí sem comer"?', ['食べないで出かけました。', '食べて出かけました。', '食べなくて出かけました。', '食べないで出かけません。'], T35, ['ない + で.']),
  form(L35, 'guiado', 2, 'Escreva a forma ないで de もつ (levar).', 'もたないで', ['もちないで', 'もつないで', 'もたなくて'], T35, ['つ → た + ないで.']),
  form(L35, 'guiado', 3, 'Escreva a forma ないで de つかう (usar).', 'つかわないで', ['つかないで', 'つかあないで', 'つかいないで'], T35, ['う → わ + ないで.']),
  sent(L35, 'livre', 1, 'Escreva em japonês: "Saí sem tomar café da manhã."', 'あさごはんを食べないで出かけました。', 'あさごはんをたべないででかけました。', {
    kanji: ['食', '出'], wrong: ['あさごはんを食べて出かけました。', 'あさごはんをたべてでかけました。'], targets: T35, hints: ['食べない + で + 出かけました.'],
  }),
  sent(L35, 'livre', 2, 'Escreva em japonês: "Dormi sem ver TV."', 'テレビを見ないでねました。', 'テレビをみないでねました。', {
    kanji: ['見'], wrong: ['テレビを見なくてねました。', 'テレビをみなくてねました。'], targets: T35, hints: ['見ない + で.'],
  }),
  sent(L35, 'producao', 1, 'Escreva em japonês: "Fui à escola sem levar guarda-chuva."', 'かさをもたないでがっこうに行きました。', 'かさをもたないでがっこうにいきました。', {
    kanji: ['行'], alts: ['かさをもたないで学校に行きました。'], wrong: ['かさをもつないでがっこうに行きました。', 'かさをもつないでがっこうにいきました。'], targets: [...T35, v('kasa'), v('mochimasu')], hints: ['もつ → もたない.'],
  }),
  sent(L35, 'producao', 2, 'Escreva em japonês: "Estudei sem usar o dicionário." (dicionário = じしょ)', 'じしょをつかわないでべんきょうしました。', 'じしょをつかわないでべんきょうしました。', {
    wrong: ['じしょをつかないでべんきょうしました。'], targets: [...T35, v('tsukaimasu')], hints: ['つかう → つかわない.'],
  }),
  sent(L35, 'producao', 3, 'Escreva em japonês: "Voltei para casa sem falar com os amigos."', 'ともだちにはなさないでかえりました。', 'ともだちにはなさないでかえりました。', {
    alts: ['ともだちとはなさないでかえりました。', 'ともだちに言わないでかえりました。', 'ともだちにいわないでかえりました。', 'ともだちにはなさないでいえにかえりました。'], wrong: ['ともだちにはなしないでかえりました。'], targets: T35, hints: ['はなす → はなさない.'],
  }),
  read(L35, 'avaliacao', 1, 'text-m4-35-pressa', 'Leia o texto. O que a pessoa não fez antes de sair?', ['tomar café da manhã', 'tomar banho', 'acordar', 'ler um livro'], ['Procure ないで.']),
];

// ---------- Prova 4.1 (original; same format as the earlier review exams) ----------
const P = 'exam-m4-1';
const P_MC = [
  pick(P, 'prova', 1, 'Qual é a forma volitiva de かう (comprar)?', ['かおう', 'かよう', 'かいよう', 'かこう'], [g('volitional')]),
  pick(P, 'prova', 2, 'Como se diz "Consigo ler hiragana"?', ['ひらがながよめます。', 'ひらがながよまれます。', 'ひらがながよみられます。', 'ひらがながよむます。'], [g('potential')]),
  pick(P, 'prova', 3, 'Como se diz "Se estiver quente, vou à praia"?', ['あつかったら、うみに行きます。', 'あついだったら、うみに行きます。', 'あついたら、うみに行きます。', 'あつくて、うみに行きます。'], [g('tara')]),
  pick(P, 'prova', 4, 'Como se diz "três pessoas"?', ['さんにん', 'みっつ', 'さんり', 'みにん'], [g('counters')]),
  pick(P, 'prova', 5, 'Como se diz "Dormi sem tomar banho"?', ['シャワーをあびないでねました。', 'シャワーをあびてねました。', 'シャワーをあびなかったねました。', 'シャワーをあびないねました。'], [g('naide')]),
];
const P_TF = [
  tf(P, 6, 'A forma volitiva 食べよう é a versão casual de 食べましょう.', true, [g('volitional')]),
  tf(P, 7, 'A forma potencial de する é すれる.', false, [g('potential')]),
  tf(P, 8, 'たら também pode dizer "depois que": しごとがおわったら.', true, [g('tara')]),
  tf(P, 9, 'Para contar pessoas, uma pessoa é いちにん.', false, [g('counters')]),
  tf(P, 10, '食べないで出かけました quer dizer "saí sem comer".', true, [g('naide')]),
];
const fill = (n: number, ja: string, pt: string, answer: string, wrong: string[], t: string, kanji?: string) =>
  form(P, 'prova', n, `Complete com a forma certa da palavra entre parênteses. (${pt})`, answer, wrong, [g(t)], [], { prompt_ja: ja, ...(kanji ? { kanji } : {}) });
const P_FILL = [
  fill(11, 'いっしょにえいがを（見る）！', 'Vamos ver um filme juntos!', 'みよう', ['みろう', 'みるよう'], 'volitional', '見よう'),
  fill(12, 'わたしはギターが（ひく）ます。', 'Sei tocar violão.', 'ひけ', ['ひかれ', 'ひき'], 'potential'),
  fill(13, 'じかんが（ある）、出かけましょう。', 'Se tiver tempo, vamos sair.', 'あったら', ['あるたら', 'あれば'], 'tara'),
  fill(14, 'ペンを（2 + 本）かいました。', 'Comprei duas canetas. Escreva o número e o contador 本 em hiragana', 'にほん', ['ふたつ', 'にまい'], 'counters'),
  fill(15, 'でんきを（けす）ねました。', 'Dormi sem apagar a luz. (けす = apagar)', 'けさないで', ['けしないで', 'けすないで'], 'naide'),
];
const P_TRAD = [
  sent(P, 'prova', 16, 'Traduza, de modo casual: "Vamos tomar chá!"', 'おちゃをのもう。', 'おちゃをのもう。', { wrong: ['おちゃをのみよう。'], targets: [g('volitional')] }),
  sent(P, 'prova', 17, 'Traduza: "Hoje não posso sair."', 'きょうは出かけられません。', 'きょうはでかけられません。', {
    kanji: ['出'], wrong: ['きょうは出かけれません。', 'きょうはでかけれません。'], targets: [g('potential')],
  }),
  sent(P, 'prova', 18, 'Traduza: "Consigo comer sushi."', 'すしが食べられます。', 'すしがたべられます。', {
    kanji: ['食'], alts: ['すしを食べられます。', 'すしをたべられます。'], wrong: ['すしが食べります。'], targets: [g('potential')],
  }),
  sent(P, 'prova', 19, 'Traduza: "Se eu tiver febre, vou faltar à escola." (ter febre = ねつがある)', 'ねつがあったら、がっこうをやすみます。', 'ねつがあったら、がっこうをやすみます。', {
    alts: ['ねつがあったら、学校をやすみます。'], wrong: ['ねつがあるたら、がっこうをやすみます。'], targets: [g('tara')],
  }),
  sent(P, 'prova', 20, 'Traduza: "Depois de comer, vamos fazer exercício."', 'ごはんを食べたら、うんどうしましょう。', 'ごはんをたべたら、うんどうしましょう。', {
    kanji: ['食'], alts: ['ごはんを食べたら、うんどうしよう。', 'ごはんをたべたら、うんどうしよう。'], wrong: ['ごはんを食べるたら、うんどうしましょう。'], targets: [g('tara')],
  }),
  sent(P, 'prova', 21, 'Traduza: "Li dois livros." (escreva o número em hiragana)', '本をにさつよみました。', 'ほんをにさつよみました。', {
    kanji: ['本'], alts: ['本を二さつよみました。', '本を2さつよみました。', 'ほんを2さつよみました。'], wrong: ['本をふたつよみました。', 'ほんをふたつよみました。'], targets: [g('counters')],
  }),
  sent(P, 'prova', 22, 'Traduza: "Fui ao trabalho sem levar o celular."', 'スマホをもたないでしごとに行きました。', 'スマホをもたないでしごとにいきました。', {
    kanji: ['行'], wrong: ['スマホをもつないでしごとに行きました。'], targets: [g('naide')],
  }),
  sent(P, 'prova', 23, 'Traduza: "Se não tiver tempo, não precisa vir."', 'じかんがなかったら、来るひつようはありません。', 'じかんがなかったら、くるひつようはありません。', {
    kanji: ['来'], wrong: ['じかんがないだったら、来るひつようはありません。'], targets: [g('tara'), g('hitsuyou')],
  }),
  read(P, 'prova', 24, 'text-m4-33-planos', 'Leia o diálogo. O que a Maria faz se não chover?', ['vai ao parque', 'joga videogame', 'trabalha', 'dorme']),
];

export function buildM4a() {
  const lessons = [
    lessonItem('M4', L31, 31, 'Forma volitiva', ['Formar a volitiva (食べよう, 行こう).', 'Convidar amigos e falar decisões para si.'],
      [uid('text-m4-31-convite'), g('volitional'), ...['dekakemasu', 'tegami', 'ohiru'].map(v), kanjiId('出')], L31_EX, [uid('exam-m3-final')]),
    lessonItem('M4', L32, 32, 'Forma potencial', ['Formar o potencial (食べられる, 行ける, できる).', 'Dizer o que consegue e não consegue fazer.'],
      [uid('text-m4-32-habilidades'), g('potential'), ...['gitaa', 'hikimasu', 'norimasu', 'sukoshi', 'mada', 'amari'].map(v)], L32_EX, [uid(L31)]),
    lessonItem('M4', L33, 33, 'Condicional たら', ['Falar de condições com たら.', 'Usar たら com verbos, adjetivos e substantivos.'],
      [uid('text-m4-33-planos'), g('tara'), ...['ame', 'furimasu', 'jikan', 'owarimasu', 'shawaa', 'abimasu', 'geemu', 'denwa'].map(v)], L33_EX, [uid(L32)]),
    lessonItem('M4', L34, 34, 'Contadores', ['Contar coisas, pessoas, livros, folhas e vezes.', 'Ler os kanji 一, 二 e 三.'],
      [uid('text-m4-34-compras'), g('counters'), ...['hitotsu', 'futatsu', 'mittsu', 'hitori', 'futari', 'sannin', 'satsu', 'mai', 'kai', 'ringo', 'shatsu'].map(v), ...['一', '二', '三'].map(kanjiId)], L34_EX, [uid(L33)]),
    lessonItem('M4', L35, 35, 'Sem fazer (ないで)', ['Dizer que fez algo sem fazer outra coisa, com ないで.'],
      [uid('text-m4-35-pressa'), g('naide'), ...['kasa', 'mochimasu', 'tsukaimasu', 'kesa'].map(v)], L35_EX, [uid(L34)]),
  ];
  const exam = examItem(P, 'Prova 4.1: tópicos 31 a 35', 'M4', [uid(L35)], [
    ['escolha', 'GRAMMAR_READING', 'Parte 1: múltipla escolha', 4, P_MC],
    ['vf', 'GRAMMAR_READING', 'Parte 2: verdadeiro ou falso', 3, P_TF],
    ['completar', 'PRODUCTION', 'Parte 3: complete com a forma certa', 7, P_FILL],
    ['traducao', 'PRODUCTION', 'Parte 4: tradução', 16, P_TRAD],
  ], 'Prova interna do Michi. A apostila 4 não tem prova de revisão; esta segue o formato das provas de revisão das apostilas 1 a 3. O mínimo de 70% por parte é uma regra do curso, não uma nota do JLPT.');
  const exercises = [...L31_EX, ...L32_EX, ...L33_EX, ...L34_EX, ...L35_EX, ...P_MC, ...P_TF, ...P_FILL, ...P_TRAD];
  return { lessons, exercises, exam, texts: TEXTS_M4A };
}
