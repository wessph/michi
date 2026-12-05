// M3 topics 21–25 (たことがある, たほうがいい, なる, に行く, とおもう) and Prova 3.1.
// Topics follow Nihongo Easy 3; Prova 3.1 follows the format of the book's "Prova de Revisão 3.1" (multiple choice,
// true/false, completion, translation; 30 min). All sentences and questions are original.
import type { TextItem } from '@michi/contract';
import { form, examItem, lessonItem, pick, read, sent, tf } from './authoring.ts';
import { q, text } from './lessons.ts';
import { grammarId as g, kanjiId, vocabId as v } from './lexicon.ts';
import { particleSlot, uid, type AuthoredExercise } from './lib.ts';

const obj = (before: string[]) => particleSlot('obj', 'OBJECT_PARTICLE', ['を'], before as [string, string?], undefined, ['は', 'が', 'に', 'で']);

export const TEXTS_M3A: TextItem[] = [
  text('text-m3-21-experiencia', 'Situação: você já…?', 'DIALOGUE',
    'たなか：マリアさんは日本に行ったことがありますか。\nマリア：いいえ、ありません。でも、日本のドラマを見たことがあります。\nたなか：すしを食べたことがありますか。\nマリア：はい、ブラジルで食べたことがあります。',
    'たなか：マリアさんはにほんにいったことがありますか。\nマリア：いいえ、ありません。でも、にほんのドラマをみたことがあります。\nたなか：すしをたべたことがありますか。\nマリア：はい、ブラジルでたべたことがあります。',
    'Tanaka: Maria, você já foi ao Japão?\nMaria: Não, nunca. Mas já assisti a doramas japoneses.\nTanaka: Já comeu sushi?\nMaria: Sim, já comi no Brasil.',
    [q('q1', 'A Maria já foi ao Japão?', ['não, nunca', 'sim, uma vez', 'vai amanhã'], 'いいえ、ありません。'),
     q('q2', 'Onde ela comeu sushi?', ['no Brasil', 'no Japão', 'nunca comeu'], 'ブラジルで食べたことがあります。')]),
  text('text-m3-22-conselho', 'Situação: um conselho', 'DIALOGUE',
    'マリア：あしたはテストです。きょうはよるまでべんきょうします。\nたなか：はやくねたほうがいいですよ。\nマリア：そうですね。きのうもおそくねました。\nたなか：きのうもはやくねたほうがよかったですね。',
    'マリア：あしたはテストです。きょうはよるまでべんきょうします。\nたなか：はやくねたほうがいいですよ。\nマリア：そうですね。きのうもおそくねました。\nたなか：きのうもはやくねたほうがよかったですね。',
    'Maria: Amanhã tem prova. Hoje vou estudar até a noite.\nTanaka: É melhor dormir cedo.\nMaria: Pois é. Ontem também dormi tarde.\nTanaka: Ontem também era melhor ter dormido cedo.',
    [q('q1', 'O que o Tanaka aconselha?', ['dormir cedo', 'estudar até a noite', 'não fazer a prova'], 'はやくねたほうがいいですよ。'),
     q('q2', 'Quando é a prova?', ['amanhã', 'hoje', 'ontem'], 'あしたはテストです。')]),
  text('text-m3-23-mudanca', 'Leitura: a cidade mudou', 'SHORT_80',
    'わたしのまちはきれいになりました。あたらしいスーパーがあります。でも、スーパーのやさいはたかくなりました。ともだちのたなかさんは先生になりました。',
    'わたしのまちはきれいになりました。あたらしいスーパーがあります。でも、スーパーのやさいはたかくなりました。ともだちのたなかさんはせんせいになりました。',
    'A minha cidade ficou bonita. Tem um supermercado novo. Mas os legumes do supermercado ficaram caros. Meu amigo Tanaka virou professor.',
    [q('q1', 'O que ficou caro?', ['os legumes', 'o supermercado', 'a cidade'], 'やさいはたかくなりました。'),
     q('q2', 'O que o Tanaka virou?', ['professor', 'estudante', 'famoso'], 'たなかさんは先生になりました。')]),
  text('text-m3-24-sabado', 'Leitura: sábado', 'SHORT_80',
    'どようびにとしょかんにべんきょうしに行きました。それから、ともだちとレストランにばんごはんを食べに行きました。よる、ともだちはいえにえいがを見に来ました。',
    'どようびにとしょかんにべんきょうしにいきました。それから、ともだちとレストランにばんごはんをたべにいきました。よる、ともだちはいえにえいがをみにきました。',
    'No sábado fui à biblioteca estudar. Depois fui com um amigo ao restaurante jantar. À noite, meu amigo veio em casa assistir a um filme.',
    [q('q1', 'Para que a pessoa foi à biblioteca?', ['estudar', 'ler um livro', 'encontrar um amigo'], 'としょかんにべんきょうしに行きました。'),
     q('q2', 'O que o amigo veio fazer à noite?', ['assistir a um filme', 'jantar', 'estudar'], 'いえにえいがを見に来ました。')]),
  text('text-m3-25-opiniao', 'Situação: o que você acha?', 'DIALOGUE',
    'マリア：あしたもさむいとおもいますか。\nたなか：はい、さむいとおもいます。テレビでもさむくなると言いました。\nマリア：じゃあ、いえで日本ごをべんきょうするとおもいます。\nたなか：いいですね。日本ごはおもしろいとおもいます。',
    'マリア：あしたもさむいとおもいますか。\nたなか：はい、さむいとおもいます。テレビでもさむくなるといいました。\nマリア：じゃあ、いえでにほんごをべんきょうするとおもいます。\nたなか：いいですね。にほんごはおもしろいとおもいます。',
    'Maria: Você acha que amanhã também vai fazer frio?\nTanaka: Acho que sim. Na TV também disseram que vai esfriar.\nMaria: Então acho que vou estudar japonês em casa.\nTanaka: Boa. Acho o japonês interessante.',
    [q('q1', 'O que disseram na TV?', ['que vai esfriar', 'que vai fazer calor', 'que vai chover'], 'さむくなると言いました。'),
     q('q2', 'O que a Maria acha que vai fazer?', ['estudar japonês em casa', 'ir à praia', 'assistir TV'], 'いえで日本ごをべんきょうするとおもいます。')]),
];

// ---------- Topic 21 ----------
const L21 = 'lesson-m3-21';
const T21 = [g('ta-koto-ga-aru')];
const L21_EX: AuthoredExercise[] = [
  pick(L21, 'guiado', 1, 'Como se diz "Já fui ao Japão"?', ['日本に行ったことがあります。', '日本に行くことがあります。', '日本に行きました。', '日本に行ったことがありません。'], T21, ['Experiência: forma た + ことがあります.']),
  pick(L21, 'guiado', 2, 'ドラマを見たことがありません quer dizer…', ['Nunca assisti a um dorama.', 'Já assisti a um dorama.', 'Não assisti ao dorama ontem.', 'Não quero assistir a um dorama.'], T21, ['ありません = nunca.']),
  form(L21, 'guiado', 3, 'Escreva a forma た de よむ (ler), para usar com ことがあります.', 'よんだ', ['よみた', 'よむた', 'よんで'], T21, ['Parta da forma て: よんで.'], {}),
  sent(L21, 'livre', 1, 'Escreva em japonês: "Já comi sushi."', 'すしを食べたことがあります。', 'すしをたべたことがあります。', {
    kanji: ['食'], slots: [obj(['すし'])], wrong: ['すしを食べることがあります。', 'すしをたべることがあります。'], targets: T21, hints: ['食べた + ことがあります.'],
  }),
  sent(L21, 'livre', 2, 'Escreva em japonês: "Nunca fui a Hokkaido." (Hokkaido = ほっかいどう)', 'ほっかいどうに行ったことがありません。', 'ほっかいどうにいったことがありません。', {
    kanji: ['行'], wrong: ['ほっかいどうに行ったことがあります。', 'ほっかいどうにいったことがあります。'], targets: T21, hints: ['Nunca = ことがありません.'],
  }),
  sent(L21, 'producao', 1, 'Escreva em japonês: "Já viajei com os amigos."', 'ともだちとりょこうしたことがあります。', 'ともだちとりょこうしたことがあります。', {
    wrong: ['ともだちとりょこうすることがあります。'], targets: [...T21, g('to-companion')], hints: ['りょこうした + ことがあります.'],
  }),
  sent(L21, 'producao', 2, 'Escreva em japonês: "Nunca conversei com o Tanaka."', 'たなかさんとはなしたことがありません。', 'たなかさんとはなしたことがありません。', {
    alts: ['たなかさんと話したことがありません。'], wrong: ['たなかさんとはなしたことがあります。'], targets: T21, hints: ['はなす → はなした.'],
  }),
  sent(L21, 'producao', 3, 'Pergunte em japonês: "Você já assistiu a anime?"', 'アニメを見たことがありますか。', 'アニメをみたことがありますか。', {
    kanji: ['見'], slots: [obj(['アニメ', 'あにめ'])], wrong: ['アニメを見たことがあります。', 'アニメをみたことがあります。'], targets: T21, hints: ['Pergunta: + か.'],
  }),
  read(L21, 'avaliacao', 1, 'text-m3-21-experiencia', 'Leia o diálogo. Onde a Maria já comeu sushi?', ['no Brasil', 'no Japão', 'nunca comeu', 'em casa'], ['Procure すし.']),
];

// ---------- Topic 22 ----------
const L22 = 'lesson-m3-22';
const T22 = [g('ta-hou-ga-ii')];
const L22_EX: AuthoredExercise[] = [
  pick(L22, 'guiado', 1, 'Como se diz "É melhor dormir cedo"?', ['はやくねたほうがいいです。', 'はやくねたことがあります。', 'はやくねにいきます。', 'はやくねたいです。'], T22, ['Conselho: forma た + ほうがいいです.']),
  pick(L22, 'guiado', 2, 'Qual é o passado de いいです?', ['よかったです', 'いかったです', 'いいでした', 'よいでした'], T22, ['いい muda para よ- nas outras formas.']),
  sent(L22, 'livre', 1, 'Escreva em japonês: "É melhor comer legumes."', 'やさいを食べたほうがいいです。', 'やさいをたべたほうがいいです。', {
    kanji: ['食'], slots: [obj(['やさい'])], wrong: ['やさいを食べたほうがよかったです。', 'やさいをたべたほうがよかったです。'], targets: [...T22, v('yasai')], hints: ['食べた + ほうがいいです.'],
  }),
  sent(L22, 'livre', 2, 'Escreva em japonês: "É melhor ir de trem."', 'でんしゃで行ったほうがいいです。', 'でんしゃでいったほうがいいです。', {
    kanji: ['行'], wrong: ['でんしゃに行ったほうがいいです。', 'でんしゃにいったほうがいいです。'], targets: [...T22, v('densha'), g('de-place-means')], hints: ['Meio de transporte: で.'],
  }),
  sent(L22, 'producao', 1, 'Escreva em japonês: "É melhor comer no restaurante."', 'レストランで食べたほうがいいです。', 'レストランでたべたほうがいいです。', {
    kanji: ['食'], wrong: ['レストランに食べたほうがいいです。', 'レストランにたべたほうがいいです。'], targets: T22, hints: ['Lugar da ação: で.'],
  }),
  sent(L22, 'producao', 2, 'Escreva em japonês: "Era melhor ter acordado cedo."', 'はやくおきたほうがよかったです。', 'はやくおきたほうがよかったです。', {
    wrong: ['はやくおきたほうがいいです。', 'はやくおきたほうがいいでした。'], targets: [...T22, v('hayaku')], hints: ['Passado: ほうがよかったです.'],
  }),
  sent(L22, 'producao', 3, 'Escreva em japonês: "Era melhor ter comprado pela internet."', 'インターネットでかったほうがよかったです。', 'インターネットでかったほうがよかったです。', {
    wrong: ['インターネットでかったほうがいいです。'], targets: [...T22, v('intaanetto')], hints: ['かう → かった.'],
  }),
  read(L22, 'avaliacao', 1, 'text-m3-22-conselho', 'Leia o diálogo. O que o Tanaka aconselha?', ['dormir cedo', 'estudar até a noite', 'faltar à prova', 'acordar tarde'], ['Procure ほうがいい.']),
];

// ---------- Topic 23 ----------
const L23 = 'lesson-m3-23';
const T23 = [g('naru')];
const L23_EX: AuthoredExercise[] = [
  pick(L23, 'guiado', 1, 'Como se diz "Ficou frio"?', ['さむくなりました。', 'さむいになりました。', 'さむになりました。', 'さむかったです。'], T23, ['Adjetivo い: tire o い + く.']),
  pick(L23, 'guiado', 2, 'Como se diz "O quarto ficou limpo"?', ['へやはきれいになりました。', 'へやはきれくなりました。', 'へやはきれいくなりました。', 'へやはきれいでした。'], [...T23, v('kirei')], ['きれい é adjetivo な.']),
  form(L23, 'guiado', 3, 'Escreva "ficou caro" a partir de たかい (passado, educado).', 'たかくなりました', ['たかいになりました', 'たかいくなりました', 'たかかったです'], T23, ['たか + く + なりました.']),
  sent(L23, 'livre', 1, 'Escreva em japonês: "O sushi ficou caro."', 'すしはたかくなりました。', 'すしはたかくなりました。', {
    wrong: ['すしはたかいになりました。'], targets: T23, hints: ['たかい → たかく.'],
  }),
  sent(L23, 'livre', 2, 'Escreva em japonês: "O Suzuki ficou bem (de saúde)."', 'すずきさんはげんきになりました。', 'すずきさんはげんきになりました。', {
    wrong: ['すずきさんはげんきくなりました。'], targets: [...T23, v('genki')], hints: ['げんき é adjetivo な: + に.'],
  }),
  sent(L23, 'producao', 1, 'Escreva em japonês: "O Tanaka virou professor de japonês."', 'たなかさんは日本ごの先生になりました。', 'たなかさんはにほんごのせんせいになりました。', {
    kanji: ['日', '本', '先', '生'], alts: ['たなかさんは日本語の先生になりました。'], wrong: ['たなかさんは日本ごの先生くなりました。'], targets: T23, hints: ['Substantivo: + になりました.'],
  }),
  sent(L23, 'producao', 2, 'Escreva em japonês: "Esta praia ficou bonita."', 'このうみはきれいになりました。', 'このうみはきれいになりました。', {
    wrong: ['このうみはきれくなりました。'], targets: [...T23, v('kirei')], hints: ['この = este(a).'],
  }),
  sent(L23, 'producao', 3, 'Escreva em japonês: "O trabalho ficou corrido."', 'しごとはいそがしくなりました。', 'しごとはいそがしくなりました。', {
    wrong: ['しごとはいそがしいになりました。'], targets: [...T23, v('isogashii')], hints: ['いそがしい → いそがしく.'],
  }),
  read(L23, 'avaliacao', 1, 'text-m3-23-mudanca', 'Leia o texto. O que ficou caro?', ['os legumes', 'o supermercado', 'a cidade', 'o sushi'], ['Procure たかく.']),
];

// ---------- Topic 24 ----------
const L24 = 'lesson-m3-24';
const T24 = [g('ni-iku')];
const L24_EX: AuthoredExercise[] = [
  pick(L24, 'guiado', 1, 'Como se diz "Fui ao restaurante comer"?', ['レストランに食べに行きました。', 'レストランに食べるに行きました。', 'レストランで食べに行きました。', 'レストランを食べに行きました。'], T24, ['Radical (食べ) + に + 行きました.']),
  pick(L24, 'guiado', 2, 'Qual é a diferença entre 行きます e 来ます?', ['行きます = ir; 来ます = vir', 'São iguais', '行きます = vir; 来ます = ir', '来ます é o passado de 行きます'], [...T24, v('kimasu')], []),
  typed24(),
  sent(L24, 'livre', 1, 'Escreva em japonês: "Vou ao parque correr."', 'こうえんにはしりに行きます。', 'こうえんにはしりにいきます。', {
    kanji: ['行'], wrong: ['こうえんにはしるに行きます。', 'こうえんにはしるにいきます。'], targets: T24, hints: ['はしります → radical はしり.'],
  }),
  sent(L24, 'livre', 2, 'Escreva em japonês: "Vim à escola estudar."', 'がっこうにべんきょうしに来ました。', 'がっこうにべんきょうしにきました。', {
    kanji: ['来'], alts: ['学校にべんきょうしに来ました。'], wrong: ['がっこうにべんきょうするに来ました。'], targets: [...T24, v('kimasu')], hints: ['べんきょうします → べんきょうし.', '来ました = vim.'],
  }),
  sent(L24, 'producao', 1, 'Escreva em japonês: "Fui à biblioteca ler livros."', 'としょかんに本をよみに行きました。', 'としょかんにほんをよみにいきました。', {
    kanji: ['本', '行'], wrong: ['としょかんに本をよむに行きました。', 'としょかんにほんをよむにいきました。'], targets: [...T24, v('toshokan')], hints: ['よみます → よみ.'],
  }),
  sent(L24, 'producao', 2, 'Escreva em japonês: "Vim para casa descansar."', 'いえにやすみに来ました。', 'いえにやすみにきました。', {
    kanji: ['来'], wrong: ['いえにやすむに来ました。', 'いえにやすむにきました。'], targets: [...T24, v('yasumimasu')], hints: ['やすみます → やすみ.'],
  }),
  sent(L24, 'producao', 3, 'Escreva em japonês: "Fui ao café tomar um café." (café, o lugar = カフェ)', 'カフェにコーヒーをのみに行きました。', 'カフェにコーヒーをのみにいきました。', {
    kanji: ['行'], wrong: ['カフェにコーヒーをのむに行きました。', 'カフェにコーヒーをのむにいきました。'], targets: [...T24, v('kafe')], hints: ['のみます → のみ.'],
  }),
  read(L24, 'avaliacao', 1, 'text-m3-24-sabado', 'Leia o texto. O que o amigo veio fazer à noite?', ['assistir a um filme', 'jantar', 'estudar', 'dormir'], ['Procure 来ました.']),
];
function typed24() {
  return form(L24, 'guiado', 3, 'Escreva o radical de べんきょうします (a parte que vai antes de に行きます).', 'べんきょうし', ['べんきょうする', 'べんきょうして'], T24, ['Tire o ます.']);
}

// ---------- Topic 25 ----------
const L25 = 'lesson-m3-25';
const T25 = [g('to-omou')];
const L25_EX: AuthoredExercise[] = [
  pick(L25, 'guiado', 1, 'Como se diz "Acho que vou à praia"?', ['うみに行くとおもいます。', 'うみに行きますとおもいます。', 'うみに行くおもいます。', 'うみに行くつもりです。'], T25, ['Forma curta + とおもいます.']),
  pick(L25, 'guiado', 2, 'たなかさんはさむいと言いました quer dizer…', ['O Tanaka disse que está frio.', 'O Tanaka acha que está frio.', 'O Tanaka ficou com frio.', 'O Tanaka não gosta de frio.'], [...T25, v('iimasu')], ['言いました = disse.']),
  sent(L25, 'livre', 1, 'Escreva em japonês: "Acho que vou comer no restaurante."', 'レストランで食べるとおもいます。', 'レストランでたべるとおもいます。', {
    kanji: ['食'], alts: ['レストランで食べると思います。'], wrong: ['レストランで食べますとおもいます。', 'レストランでたべますとおもいます。'], targets: T25, hints: ['食べる + とおもいます.'],
  }),
  sent(L25, 'livre', 2, 'Escreva em japonês: "Acho que a prova de kanji foi difícil."', 'かんじのテストはむずかしかったとおもいます。', 'かんじのテストはむずかしかったとおもいます。', {
    wrong: ['かんじのテストはむずかしいでしたとおもいます。'], targets: [...T25, v('muzukashii'), v('tesuto')], hints: ['Passado curto: むずかしかった.'],
  }),
  sent(L25, 'producao', 1, 'Escreva em japonês: "Acho que vou estudar com os amigos."', 'ともだちとべんきょうするとおもいます。', 'ともだちとべんきょうするとおもいます。', {
    wrong: ['ともだちとべんきょうしますとおもいます。'], targets: T25, hints: ['べんきょうする + とおもいます.'],
  }),
  sent(L25, 'producao', 2, 'Escreva em japonês: "A Yamada disse que foi à academia."', 'やまださんはジムに行ったと言いました。', 'やまださんはジムにいったといいました。', {
    kanji: ['行', '言'], wrong: ['やまださんはジムに行きましたと言いました。', 'やまださんはジムにいきましたといいました。'], targets: [...T25, v('iimasu')], hints: ['行った + と言いました.'],
  }),
  sent(L25, 'producao', 3, 'Escreva em japonês: "O professor disse que vamos à biblioteca."', '先生はとしょかんに行くと言いました。', 'せんせいはとしょかんにいくといいました。', {
    kanji: ['先', '生', '行', '言'], wrong: ['先生はとしょかんに行きますと言いました。'], targets: [...T25, v('iimasu')], hints: ['行く + と言いました.'],
  }),
  read(L25, 'avaliacao', 1, 'text-m3-25-opiniao', 'Leia o diálogo. O que disseram na TV?', ['que vai esfriar', 'que vai fazer calor', 'que amanhã tem prova', 'nada'], ['Procure と言いました.']),
];

// ---------- Prova 3.1 (format of the book's Prova de Revisão 3.1) ----------
const P = 'exam-m3-1';
const P_MC = [
  pick(P, 'prova', 1, 'Qual estrutura diz que você já viveu uma experiência?', ['たことがあります', 'たほうがいいです', 'とおもいます', 'になります'], [g('ta-koto-ga-aru')]),
  pick(P, 'prova', 2, 'Como se diz "É melhor ir de trem"?', ['でんしゃで行ったほうがいいです。', 'でんしゃで行ったことがあります。', 'でんしゃに行きに行きます。', 'でんしゃで行くとおもいます。'], [g('ta-hou-ga-ii')]),
  pick(P, 'prova', 3, 'Qual frase diz "Ficou famoso"?', ['ゆうめいになりました。', 'ゆうめいくなりました。', 'ゆうめいでした。', 'ゆうめいになります。'], [g('naru')]),
  pick(P, 'prova', 4, 'Como se diz "Fui ao banco trabalhar"?', ['ぎんこうにしごとしに行きました。', 'ぎんこうでしごとしに行きました。', 'ぎんこうにしごとするに行きました。', 'ぎんこうをしごとしに行きました。'], [g('ni-iku')]),
  pick(P, 'prova', 5, 'Qual frase dá uma opinião?', ['日本ごはおもしろいとおもいます。', '日本ごをべんきょうしたことがあります。', '日本ごはおもしろくなりました。', '日本ごをべんきょうしに行きます。'], [g('to-omou')]),
];
const P_TF = [
  tf(P, 6, 'ことがありません quer dizer "nunca fiz".', true, [g('ta-koto-ga-aru')]),
  tf(P, 7, 'O passado de ほうがいいです é ほうがいいでした.', false, [g('ta-hou-ga-ii')]),
  tf(P, 8, 'Com adjetivo な, なる vem depois de に: きれいになります.', true, [g('naru')]),
  tf(P, 9, 'Em 食べに行きます, o verbo antes de に fica no radical.', true, [g('ni-iku')]),
  tf(P, 10, 'と言いました dá a opinião de quem fala.', false, [g('to-omou')]),
];
const fill = (n: number, ja: string, pt: string, answer: string, wrong: string[], t: string, kanji?: string) =>
  form(P, 'prova', n, `Complete com a forma certa da palavra entre parênteses. (${pt})`, answer, wrong, [g(t)], [], { prompt_ja: ja, ...(kanji ? { kanji } : {}) });
const P_FILL = [
  fill(11, 'ドラマを（見る）。', 'Já assisti a doramas.', 'みたことがあります', ['みることがあります', 'みました'], 'ta-koto-ga-aru', '見たことがあります'),
  fill(12, '（いそがしい）。', 'Ficou corrido.', 'いそがしくなりました', ['いそがしいになりました', 'いそがしかったです'], 'naru'),
  fill(13, 'やさいを（食べる）。', 'É melhor comer legumes.', 'たべたほうがいいです', ['たべるほうがよかったです', 'たべたことがあります'], 'ta-hou-ga-ii', '食べたほうがいいです'),
  fill(14, 'としょかんに（べんきょうする）。', 'Fui à biblioteca estudar.', 'べんきょうしにいきました', ['べんきょうするにいきました', 'べんきょうしていきました'], 'ni-iku', 'べんきょうしに行きました'),
  fill(15, 'あしたは（さむい）。', 'Acho que amanhã vai fazer frio.', 'さむいとおもいます', ['さむいですとおもいます', 'さむくなりました'], 'to-omou', 'さむいと思います'),
];
const P_TRAD = [
  sent(P, 'prova', 16, 'Traduza: "Já fui à praia com a minha família."', 'かぞくとうみに行ったことがあります。', 'かぞくとうみにいったことがあります。', {
    kanji: ['行'], wrong: ['かぞくとうみに行くことがあります。'], targets: [g('ta-koto-ga-aru')],
  }),
  sent(P, 'prova', 17, 'Traduza: "Era melhor ter estudado ontem."', 'きのうべんきょうしたほうがよかったです。', 'きのうべんきょうしたほうがよかったです。', {
    wrong: ['きのうべんきょうしたほうがいいです。'], targets: [g('ta-hou-ga-ii')],
  }),
  sent(P, 'prova', 18, 'Traduza: "O meu quarto ficou limpo."', 'わたしのへやはきれいになりました。', 'わたしのへやはきれいになりました。', {
    alts: ['へやはきれいになりました。'], wrong: ['わたしのへやはきれくなりました。'], targets: [g('naru')],
  }),
  sent(P, 'prova', 19, 'Traduza: "Fui ao parque fazer exercício."', 'こうえんにうんどうしに行きました。', 'こうえんにうんどうしにいきました。', {
    kanji: ['行'], alts: ['こうえんにうんどうに行きました。', 'こうえんにうんどうにいきました。'], wrong: ['こうえんにうんどうするに行きました。'], targets: [g('ni-iku')],
  }),
  sent(P, 'prova', 20, 'Traduza: "O amigo veio em casa jantar."', 'ともだちはいえにばんごはんを食べに来ました。', 'ともだちはいえにばんごはんをたべにきました。', {
    kanji: ['食', '来'], wrong: ['ともだちはいえにばんごはんを食べるに来ました。'], targets: [g('ni-iku'), v('kimasu')],
  }),
  sent(P, 'prova', 21, 'Traduza: "Acho que hoje vou ao banco."', 'きょうはぎんこうに行くとおもいます。', 'きょうはぎんこうにいくとおもいます。', {
    kanji: ['行'], alts: ['きょうはぎんこうに行くと思います。'], wrong: ['きょうはぎんこうに行きますとおもいます。'], targets: [g('to-omou')],
  }),
  sent(P, 'prova', 22, 'Traduza: "O professor disse que amanhã tem prova."', '先生はあしたテストがあると言いました。', 'せんせいはあしたテストがあるといいました。', {
    kanji: ['先', '生', '言'], wrong: ['先生はあしたテストがありますと言いました。'], targets: [g('to-omou')],
  }),
  sent(P, 'prova', 23, 'Traduza: "Nunca comi gyudon." (gyudon = ぎゅうどん)', 'ぎゅうどんを食べたことがありません。', 'ぎゅうどんをたべたことがありません。', {
    kanji: ['食'], wrong: ['ぎゅうどんを食べたことがあります。'], targets: [g('ta-koto-ga-aru')],
  }),
  sent(P, 'prova', 24, 'Traduza: "O lámen ficou gostoso."', 'ラーメンはおいしくなりました。', 'ラーメンはおいしくなりました。', {
    wrong: ['ラーメンはおいしいになりました。'], targets: [g('naru')],
  }),
  read(P, 'prova', 25, 'text-m3-23-mudanca', 'Leia o texto. O que o Tanaka virou?', ['professor', 'estudante', 'famoso', 'médico']),
];

export function buildM3a() {
  const lessons = [
    lessonItem('M3', L21, 21, 'Já fiz (たことがある)', ['Contar experiências com たことがあります.', 'Dizer o que nunca fez com たことがありません.'],
      [uid('text-m3-21-experiencia'), g('ta-koto-ga-aru')], L21_EX, [uid('exam-m2-final')]),
    lessonItem('M3', L22, 22, 'É melhor (たほうがいい)', ['Dar conselhos com たほうがいいです.', 'Dizer o que era melhor ter feito com たほうがよかったです.'],
      [uid('text-m3-22-conselho'), g('ta-hou-ga-ii'), ...['yasai', 'densha', 'hayaku', 'osoku'].map(v)], L22_EX, [uid(L21)]),
    lessonItem('M3', L23, 23, 'なる: mudança', ['Dizer que algo ficou ou virou outra coisa com なる.', 'Usar く com adjetivo い e に com adjetivo な e substantivo.'],
      [uid('text-m3-23-mudanca'), g('naru'), ...['machi', 'isogashii', 'genki', 'kirei', 'yuumei'].map(v)], L23_EX, [uid(L22)]),
    lessonItem('M3', L24, 24, 'Ir fazer algo (に行く)', ['Dizer para que se vai ou vem a um lugar: 食べに行きます.', 'Usar 来ます (vir) e ler o kanji 来.'],
      [uid('text-m3-24-sabado'), g('ni-iku'), ...['kimasu', 'doyoubi', 'yasumimasu', 'ginkou', 'kafe'].map(v), kanjiId('来')], L24_EX, [uid(L23)]),
    lessonItem('M3', L25, 25, 'Opinião (と思う)', ['Dar opinião com とおもいます.', 'Contar o que alguém disse com と言いました.'],
      [uid('text-m3-25-opiniao'), g('to-omou'), ...['omoimasu', 'iimasu', 'omoshiroi', 'muzukashii', 'tesuto', 'toshokan'].map(v), kanjiId('言')], L25_EX, [uid(L24)]),
  ];
  const exam = examItem(P, 'Prova 3.1: tópicos 21 a 25', 'M3', [uid(L25)], [
    ['escolha', 'GRAMMAR_READING', 'Parte 1: múltipla escolha', 4, P_MC],
    ['vf', 'GRAMMAR_READING', 'Parte 2: verdadeiro ou falso', 3, P_TF],
    ['completar', 'PRODUCTION', 'Parte 3: complete com a forma certa', 7, P_FILL],
    ['traducao', 'PRODUCTION', 'Parte 4: tradução', 16, P_TRAD],
  ], 'Prova interna do Michi, no formato da prova de revisão 3.1 da apostila 3. O mínimo de 70% por parte é uma regra do curso, não uma nota do JLPT.');
  const exercises = [...L21_EX, ...L22_EX, ...L23_EX, ...L24_EX, ...L25_EX, ...P_MC, ...P_TF, ...P_FILL, ...P_TRAD];
  return { lessons, exercises, exam, texts: TEXTS_M3A };
}
