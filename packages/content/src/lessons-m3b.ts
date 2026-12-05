// M3 topics 26–30 (つもり, たり, とき, ひつよう, adjective clauses) and the M3 final exam (Prova 3.2).
// Topics follow Nihongo Easy 3; the exam follows the format of the book's "Prova de Revisão 3.2" (multiple choice,
// true/false, completion, translation; 45 min), covering the whole module. All sentences and questions are original.
import type { TextItem } from '@michi/contract';
import { form, examItem, lessonItem, pick, read, sent, tf } from './authoring.ts';
import { q, text } from './lessons.ts';
import { grammarId as g, vocabId as v } from './lexicon.ts';
import { particleSlot, uid, type AuthoredExercise } from './lib.ts';

const obj = (before: string[]) => particleSlot('obj', 'OBJECT_PARTICLE', ['を'], before as [string, string?], undefined, ['は', 'が', 'に', 'で']);

export const TEXTS_M3B: TextItem[] = [
  text('text-m3-26-planos', 'Situação: planos para o ano', 'DIALOGUE',
    'たなか：らいねん、なにをするつもりですか。\nマリア：日本にりゅうがくするつもりです。大学で日本ごをべんきょうします。\nたなか：いいですね。しごとは？\nマリア：しごとはやすみます。ブラジルにかえるつもりはありません。',
    'たなか：らいねん、なにをするつもりですか。\nマリア：にほんにりゅうがくするつもりです。だいがくでにほんごをべんきょうします。\nたなか：いいですね。しごとは？\nマリア：しごとはやすみます。ブラジルにかえるつもりはありません。',
    'Tanaka: O que você pretende fazer no ano que vem?\nMaria: Pretendo fazer intercâmbio no Japão. Vou estudar japonês na faculdade.\nTanaka: Que legal. E o trabalho?\nMaria: Vou me afastar do trabalho. Não pretendo voltar ao Brasil.',
    [q('q1', 'O que a Maria pretende fazer?', ['intercâmbio no Japão', 'trabalhar no Brasil', 'viajar pela Europa'], '日本にりゅうがくするつもりです。'),
     q('q2', 'Ela pretende voltar ao Brasil?', ['não', 'sim', 'não diz'], 'ブラジルにかえるつもりはありません。')]),
  text('text-m3-27-fimdesemana', 'Leitura: o fim de semana', 'SHORT_80',
    'どようびはともだちとうみに行きました。うみでおよいだり、ごはんを食べたりしました。にちようびはいえでおんがくをきいたり、本をよんだりしました。',
    'どようびはともだちとうみにいきました。うみでおよいだり、ごはんをたべたりしました。にちようびはいえでおんがくをきいたり、ほんをよんだりしました。',
    'No sábado fui à praia com amigos. Na praia nadamos, comemos etc. No domingo, em casa, ouvi música, li livros etc.',
    [q('q1', 'O que fizeram na praia?', ['nadaram e comeram', 'leram livros', 'ouviram música'], 'およいだり、ごはんを食べたりしました。'),
     q('q2', 'Onde a pessoa ficou no domingo?', ['em casa', 'na praia', 'no parque'], 'にちようびはいえで…')]),
  text('text-m3-28-quando', 'Leitura: quando…', 'SHORT_80',
    'わたしはしごとに行くとき、でんしゃでおんがくをききます。さむいとき、カフェでコーヒーをのみます。日本にりょこうしたときは、とてもたのしかったです。',
    'わたしはしごとにいくとき、でんしゃでおんがくをききます。さむいとき、カフェでコーヒーをのみます。にほんにりょこうしたときは、とてもたのしかったです。',
    'Quando vou ao trabalho, ouço música no trem. Quando está frio, tomo café num café. Quando viajei para o Japão, foi muito divertido.',
    [q('q1', 'O que a pessoa faz no trem?', ['ouve música', 'lê livros', 'dorme'], 'でんしゃでおんがくをききます。'),
     q('q2', 'Quando ela toma café?', ['quando está frio', 'quando vai ao trabalho', 'no Japão'], 'さむいとき、カフェでコーヒーをのみます。')]),
  text('text-m3-29-precisa', 'Situação: preciso…', 'DIALOGUE',
    'マリア：あした、いっしょにこうえんに行きませんか。\nたなか：すみません。あしたはぎんこうに行くひつようがあります。\nマリア：あさってはどうですか。\nたなか：あさってはだいじょうぶです。しごとに行くひつようはありません。',
    'マリア：あした、いっしょにこうえんにいきませんか。\nたなか：すみません。あしたはぎんこうにいくひつようがあります。\nマリア：あさってはどうですか。\nたなか：あさってはだいじょうぶです。しごとにいくひつようはありません。',
    'Maria: Amanhã, não quer ir comigo ao parque?\nTanaka: Desculpe. Amanhã preciso ir ao banco.\nMaria: E depois de amanhã?\nTanaka: Depois de amanhã está tudo bem. Não preciso ir ao trabalho.',
    [q('q1', 'Aonde o Tanaka precisa ir amanhã?', ['ao banco', 'ao trabalho', 'ao parque'], 'ぎんこうに行くひつようがあります。'),
     q('q2', 'Quando ele pode ir ao parque?', ['depois de amanhã', 'amanhã', 'hoje'], 'あさってはだいじょうぶです。')]),
  text('text-m3-30-pessoas', 'Leitura: as pessoas da foto', 'SHORT_80',
    'すしを食べている人はたなかさんです。たなかさんはきのう日本から来た人です。となりにいる人はすずきさんです。すずきさんはねこがすきな人です。',
    'すしをたべているひとはたなかさんです。たなかさんはきのうにほんからきたひとです。となりにいるひとはすずきさんです。すずきさんはねこがすきなひとです。',
    'A pessoa que está comendo sushi é o Tanaka. O Tanaka é a pessoa que veio do Japão ontem. A pessoa que está ao lado é a Suzuki. A Suzuki é uma pessoa que gosta de gatos.',
    [q('q1', 'Quem está comendo sushi?', ['o Tanaka', 'a Suzuki', 'ninguém'], 'すしを食べている人はたなかさんです。'),
     q('q2', 'Do que a Suzuki gosta?', ['de gatos', 'de sushi', 'do Japão'], 'ねこがすきな人です。')]),
];

// ---------- Topic 26 ----------
const L26 = 'lesson-m3-26';
const T26 = [g('tsumori')];
const L26_EX: AuthoredExercise[] = [
  pick(L26, 'guiado', 1, 'Como se diz "Pretendo ir ao Japão"?', ['日本に行くつもりです。', '日本に行きますつもりです。', '日本に行ったつもりです。', '日本に行くことがあります。'], T26, ['Dicionário + つもりです.']),
  pick(L26, 'guiado', 2, 'Como se diz "Não pretendo trabalhar"?', ['しごとするつもりはありません。', 'しごとしないつもりがあります。', 'しごとするつもりがありません。', 'しごとするつもりでした。'], T26, ['No negativo: つもりはありません.']),
  sent(L26, 'livre', 1, 'Escreva em japonês: "Pretendo estudar japonês na faculdade."', '大学で日本ごをべんきょうするつもりです。', 'だいがくでにほんごをべんきょうするつもりです。', {
    kanji: ['大', '学', '日', '本'], alts: ['大学で日本語をべんきょうするつもりです。'], wrong: ['大学で日本ごをべんきょうしますつもりです。', 'だいがくでにほんごをべんきょうしますつもりです。'], targets: T26, hints: ['べんきょうする + つもりです.'],
  }),
  sent(L26, 'livre', 2, 'Escreva em japonês: "Eu pretendia ir ao café com um amigo."', 'ともだちとカフェに行くつもりでした。', 'ともだちとカフェにいくつもりでした。', {
    kanji: ['行'], wrong: ['ともだちとカフェに行ったつもりでした。', 'ともだちとカフェにいったつもりでした。'], targets: T26, hints: ['Passado: つもりでした.'],
  }),
  sent(L26, 'producao', 1, 'Escreva em japonês: "Meu amigo pretende fazer intercâmbio."', 'ともだちはりゅうがくするつもりです。', 'ともだちはりゅうがくするつもりです。', {
    alts: ['ともだちはりゅうがくをするつもりです。'], wrong: ['ともだちはりゅうがくしますつもりです。'], targets: [...T26, v('ryuugaku')], hints: ['りゅうがくする + つもりです.'],
  }),
  sent(L26, 'producao', 2, 'Escreva em japonês: "Não pretendo comer karaage." (karaage = からあげ)', 'からあげを食べるつもりはありません。', 'からあげをたべるつもりはありません。', {
    kanji: ['食'], slots: [obj(['からあげ'])], wrong: ['からあげを食べるつもりがありません。', 'からあげをたべるつもりがありません。'], targets: T26, hints: ['つもりはありません.'],
  }),
  sent(L26, 'producao', 3, 'Escreva em japonês: "Pretendo voltar para casa cedo."', 'はやくいえにかえるつもりです。', 'はやくいえにかえるつもりです。', {
    alts: ['いえにはやくかえるつもりです。'], wrong: ['はやくいえにかえりますつもりです。'], targets: T26, hints: ['かえる + つもりです.'],
  }),
  read(L26, 'avaliacao', 1, 'text-m3-26-planos', 'Leia o diálogo. O que a Maria pretende fazer?', ['intercâmbio no Japão', 'trabalhar no Brasil', 'voltar ao Brasil', 'viajar com o Tanaka'], ['Procure つもり.']),
];

// ---------- Topic 27 ----------
const L27 = 'lesson-m3-27';
const T27 = [g('tari')];
const L27_EX: AuthoredExercise[] = [
  pick(L27, 'guiado', 1, 'Qual frase lista ações "e outras coisas"?', ['食べたり、のんだりしました。', '食べて、のみました。', '食べたり、のんだり。', '食べましたり、のみましたりしました。'], T27, ['たり、たりします.']),
  form(L27, 'guiado', 2, 'Escreva a forma たり de よむ.', 'よんだり', ['よみたり', 'よむたり'], T27, ['Forma た + り: よんだ + り.']),
  sent(L27, 'livre', 1, 'Escreva em japonês: "Hoje estudei, tomei café etc."', 'きょうはべんきょうしたり、コーヒーをのんだりしました。', 'きょうはべんきょうしたり、コーヒーをのんだりしました。', {
    wrong: ['きょうはべんきょうしたり、コーヒーをのんだり。'], targets: T27, hints: ['Termine com しました.'],
  }),
  sent(L27, 'livre', 2, 'Escreva em japonês: "Limpei o quarto, entre outras coisas."', 'へやをそうじしたりしました。', 'へやをそうじしたりしました。', {
    slots: [obj(['へや'])], wrong: ['へやをそうじしましたりしました。'], targets: [...T27, v('souji')], hints: ['Uma ação só também vale.'],
  }),
  sent(L27, 'producao', 1, 'Escreva em japonês: "Ontem encontrei amigos, conversamos etc."', 'きのうはともだちにあったり、はなしたりしました。', 'きのうはともだちにあったり、はなしたりしました。', {
    alts: ['きのうはともだちに会ったり、話したりしました。'], wrong: ['きのうはともだちにあったり、はなしたり。'], targets: T27, hints: ['あう → あった, はなす → はなした.'],
  }),
  sent(L27, 'producao', 2, 'Escreva em japonês: "Ouvi música, entre outras coisas."', 'おんがくをきいたりしました。', 'おんがくをきいたりしました。', {
    slots: [obj(['おんがく'])], wrong: ['おんがくをきくたりしました。'], targets: [...T27, v('ongaku'), v('kikimasu')], hints: ['きく → きいた.'],
  }),
  sent(L27, 'producao', 3, 'Escreva em japonês: "Quero ir ao Japão, entre outras coisas."', '日本に行ったりしたいです。', 'にほんにいったりしたいです。', {
    kanji: ['日', '本', '行'], wrong: ['日本に行ったりしました。', 'にほんにいったりしました。'], targets: T27, hints: ['したい = quero fazer.'],
  }),
  read(L27, 'avaliacao', 1, 'text-m3-27-fimdesemana', 'Leia o texto. O que fizeram na praia?', ['nadaram e comeram', 'leram livros', 'ouviram música', 'dormiram'], ['Procure たり.']),
];

// ---------- Topic 28 ----------
const L28 = 'lesson-m3-28';
const T28 = [g('toki')];
const L28_EX: AuthoredExercise[] = [
  pick(L28, 'guiado', 1, 'Como se diz "Quando fui ao Japão, fui a Tóquio"?', ['日本に行ったとき、とうきょうに行きました。', '日本に行ったから、とうきょうに行きました。', '日本に行きますとき、とうきょうに行きました。', '日本に行くと、とうきょうに行きました。'], T28, ['Forma curta + とき.']),
  pick(L28, 'guiado', 2, 'Com substantivo, como fica "quando eu era estudante"?', ['学生のとき', '学生とき', '学生なとき', '学生だとき'], T28, ['Substantivo + の + とき.']),
  sent(L28, 'livre', 1, 'Escreva em japonês: "Quando vou ao trabalho, ouço música."', 'しごとに行くとき、おんがくをききます。', 'しごとにいくとき、おんがくをききます。', {
    kanji: ['行'], wrong: ['しごとに行きますとき、おんがくをききます。', 'しごとにいきますとき、おんがくをききます。'], targets: T28, hints: ['行く + とき.'],
  }),
  sent(L28, 'livre', 2, 'Escreva em japonês: "Quando está frio, tomo chá."', 'さむいとき、おちゃをのみます。', 'さむいとき、おちゃをのみます。', {
    wrong: ['さむいですとき、おちゃをのみます。'], targets: T28, hints: ['Adjetivo い + とき.'],
  }),
  sent(L28, 'producao', 1, 'Escreva em japonês: "Quando viajei para o Japão, fui a Tóquio." (Tóquio = とうきょう)', '日本にりょこうしたとき、とうきょうに行きました。', 'にほんにりょこうしたとき、とうきょうにいきました。', {
    kanji: ['日', '本', '行'], alts: ['日本にりょこうしたときは、とうきょうに行きました。', 'にほんにりょこうしたときは、とうきょうにいきました。'], wrong: ['日本にりょこうしますとき、とうきょうに行きました。'], targets: T28, hints: ['Já tinha ido: forma た + とき.'],
  }),
  sent(L28, 'producao', 2, 'Escreva em japonês: "Quando estou indo para o trabalho, assisto anime."', 'しごとに行っているとき、アニメを見ます。', 'しごとにいっているとき、アニメをみます。', {
    kanji: ['行', '見'], wrong: ['しごとに行っていますとき、アニメを見ます。'], targets: [...T28, g('te-iru')], hints: ['行っている + とき.'],
  }),
  sent(L28, 'producao', 3, 'Escreva em japonês: "Quando estou ocupado, não faço exercício."', 'いそがしいとき、うんどうしません。', 'いそがしいとき、うんどうしません。', {
    alts: ['いそがしいとき、うんどうをしません。'], wrong: ['いそがしいですとき、うんどうしません。'], targets: [...T28, v('isogashii')], hints: ['いそがしい + とき.'],
  }),
  read(L28, 'avaliacao', 1, 'text-m3-28-quando', 'Leia o texto. O que a pessoa faz no trem?', ['ouve música', 'lê livros', 'dorme', 'toma café'], ['Procure でんしゃで.']),
];

// ---------- Topic 29 ----------
const L29 = 'lesson-m3-29';
const T29 = [g('hitsuyou')];
const L29_EX: AuthoredExercise[] = [
  pick(L29, 'guiado', 1, 'Como se diz "Preciso estudar japonês"?', ['日本ごをべんきょうするひつようがあります。', '日本ごをべんきょうすることがあります。', '日本ごをべんきょうするつもりです。', '日本ごをべんきょうしたほうがいいです。'], T29, ['Dicionário + ひつようがあります.']),
  pick(L29, 'guiado', 2, 'Como se diz "Não preciso ir"?', ['行くひつようはありません。', '行かないひつようがあります。', '行くひつようがないです。', '行きますひつようはありません。'], T29, ['No negativo: は.']),
  sent(L29, 'livre', 1, 'Escreva em japonês: "Preciso fazer exercício."', 'うんどうするひつようがあります。', 'うんどうするひつようがあります。', {
    alts: ['うんどうをするひつようがあります。'], wrong: ['うんどうしますひつようがあります。'], targets: [...T29, v('hitsuyou')], hints: ['うんどうする + ひつようがあります.'],
  }),
  sent(L29, 'livre', 2, 'Escreva em japonês: "Amanhã preciso acordar cedo."', 'あしたははやくおきるひつようがあります。', 'あしたははやくおきるひつようがあります。', {
    alts: ['あしたはやくおきるひつようがあります。'], wrong: ['あしたははやくおきますひつようがあります。'], targets: T29, hints: ['おきる + ひつようがあります.'],
  }),
  sent(L29, 'producao', 1, 'Escreva em japonês: "Não preciso ir de carro à academia."', 'ジムにくるまで行くひつようはありません。', 'ジムにくるまでいくひつようはありません。', {
    kanji: ['行'], alts: ['くるまでジムに行くひつようはありません。', 'くるまでジムにいくひつようはありません。'], wrong: ['ジムにくるまで行くひつようがあります。', 'ジムにくるまでいくひつようがあります。'], targets: T29, hints: ['Negativo: ひつようはありません.'],
  }),
  sent(L29, 'producao', 2, 'Escreva em japonês: "Eu precisava perguntar ao professor."', '先生にきくひつようがありました。', 'せんせいにきくひつようがありました。', {
    kanji: ['先', '生'], wrong: ['先生にききますひつようがありました。'], targets: [...T29, v('kikimasu')], hints: ['Perguntar a alguém: に + きく.', 'Passado: ありました.'],
  }),
  sent(L29, 'producao', 3, 'Escreva em japonês: "Hoje preciso fazer a lição de casa."', 'きょうはしゅくだいをするひつようがあります。', 'きょうはしゅくだいをするひつようがあります。', {
    slots: [obj(['しゅくだい'])], wrong: ['きょうはしゅくだいをしますひつようがあります。'], targets: T29, hints: ['しゅくだいをする.'],
  }),
  read(L29, 'avaliacao', 1, 'text-m3-29-precisa', 'Leia o diálogo. Aonde o Tanaka precisa ir amanhã?', ['ao banco', 'ao trabalho', 'ao parque', 'à escola'], ['Procure ひつよう.']),
];

// ---------- Topic 30 ----------
const L30 = 'lesson-m3-30';
const T30 = [g('relative-clause')];
const L30_EX: AuthoredExercise[] = [
  pick(L30, 'guiado', 1, 'Como se diz "o bolo que comi ontem"?', ['きのう食べたケーキ', 'ケーキきのう食べた', 'きのう食べましたケーキ', 'きのう食べたのケーキ'], [...T30, v('keeki')], ['A descrição vem antes do substantivo.']),
  pick(L30, 'guiado', 2, 'Como se diz "a pessoa que gosta de gatos"?', ['ねこがすきな人', 'ねこがすき人', 'ねこはすきな人', '人ねこがすき'], T30, ['すき é adjetivo な.']),
  sent(L30, 'livre', 1, 'Escreva em japonês: "O bolo que comi ontem estava gostoso."', 'きのう食べたケーキはおいしかったです。', 'きのうたべたケーキはおいしかったです。', {
    kanji: ['食'], wrong: ['きのう食べましたケーキはおいしかったです。', 'きのうたべましたケーキはおいしかったです。'], targets: [...T30, v('keeki')], hints: ['きのう食べた + ケーキ.'],
  }),
  sent(L30, 'livre', 2, 'Escreva em japonês: "O livro que estou lendo agora é interessante."', 'いまよんでいる本はおもしろいです。', 'いまよんでいるほんはおもしろいです。', {
    kanji: ['本'], wrong: ['いまよんでいます本はおもしろいです。', 'いまよんでいますほんはおもしろいです。'], targets: [...T30, v('omoshiroi')], hints: ['よんでいる + 本.'],
  }),
  sent(L30, 'producao', 1, 'Escreva em japonês: "A Suzuki é uma pessoa que gosta de gatos."', 'すずきさんはねこがすきな人です。', 'すずきさんはねこがすきなひとです。', {
    kanji: ['人'], wrong: ['すずきさんはねこがすき人です。', 'すずきさんはねこがすきひとです。'], targets: [...T30, v('hito')], hints: ['すき + な + 人.'],
  }),
  sent(L30, 'producao', 2, 'Escreva em japonês: "Comprei o livro que o amigo estava lendo."', 'ともだちがよんでいた本をかいました。', 'ともだちがよんでいたほんをかいました。', {
    kanji: ['本'], alts: ['ともだちがよんでいた本を買いました。'], wrong: ['ともだちはよんでいた本をかいました。', 'ともだちはよんでいたほんをかいました。'], targets: T30, hints: ['Dentro da oração, o sujeito leva が.'],
  }),
  sent(L30, 'producao', 3, 'Escreva em japonês: "A lição de casa que fiz na escola estava difícil."', 'がっこうでしたしゅくだいはむずかしかったです。', 'がっこうでしたしゅくだいはむずかしかったです。', {
    alts: ['学校でしたしゅくだいはむずかしかったです。', 'がっこうでやったしゅくだいはむずかしかったです。'], wrong: ['がっこうでしましたしゅくだいはむずかしかったです。'], targets: T30, hints: ['がっこうでした + しゅくだい.'],
  }),
  read(L30, 'avaliacao', 1, 'text-m3-30-pessoas', 'Leia o texto. Quem é a pessoa que gosta de gatos?', ['a Suzuki', 'o Tanaka', 'a Maria', 'não diz'], ['Procure ねこ.']),
];

// ---------- Final exam (Prova 3.2, format of the book's Prova de Revisão 3.2) ----------
const P = 'exam-m3-final';
const P_MC = [
  pick(P, 'prova', 1, 'Qual frase diz "Nunca fui à montanha"?', ['山に行ったことがありません。', '山に行くことがありません。', '山に行ったほうがいいです。', '山に行くつもりはありません。'], [g('ta-koto-ga-aru')]),
  pick(P, 'prova', 2, 'Como se diz "Era melhor ter ido de ônibus"?', ['バスで行ったほうがよかったです。', 'バスで行ったほうがいいです。', 'バスで行くほうがいいでした。', 'バスで行ったことがあります。'], [g('ta-hou-ga-ii')]),
  pick(P, 'prova', 3, 'Como se diz "Fiquei bem (de saúde)"?', ['げんきになりました。', 'げんきくなりました。', 'げんきでなりました。', 'げんきなりました。'], [g('naru')]),
  pick(P, 'prova', 4, 'Qual estrutura expressa um plano já decidido?', ['つもりです', 'とおもいます', 'ほうがいいです', 'ことがあります'], [g('tsumori')]),
  pick(P, 'prova', 5, 'Como se diz "Quando está quente, nado no mar"?', ['あついとき、うみでおよぎます。', 'あついから、うみでおよぎます。', 'あついですとき、うみでおよぎます。', 'あついのとき、うみでおよぎます。'], [g('toki')]),
  pick(P, 'prova', 6, 'Como se diz "Preciso ir ao banco"?', ['ぎんこうに行くひつようがあります。', 'ぎんこうに行くことがあります。', 'ぎんこうに行ったほうがいいです。', 'ぎんこうに行くつもりです。'], [g('hitsuyou')]),
  pick(P, 'prova', 7, 'Qual frase diz "O filme que vi ontem foi divertido"?', ['きのう見たえいがはたのしかったです。', 'きのう見るえいがはたのしかったです。', 'えいがきのう見たはたのしかったです。', 'きのう見ましたえいがはたのしかったです。'], [g('relative-clause')]),
  pick(P, 'prova', 8, 'Qual frase lista ações sem ordem certa?', ['およいだり、はしったりしました。', 'およいで、はしりました。', 'およいだから、はしりました。', 'およぐとき、はしりました。'], [g('tari')]),
];
const P_TF = [
  tf(P, 9, 'つもりはありません quer dizer "não pretendo".', true, [g('tsumori')]),
  tf(P, 10, 'たり lista ações numa ordem exata, uma depois da outra.', false, [g('tari')]),
  tf(P, 11, '学生のとき quer dizer "quando eu era estudante".', true, [g('toki')]),
  tf(P, 12, 'No negativo, ひつよう leva が: 行くひつようがありません é a forma mais natural.', false, [g('hitsuyou')]),
  tf(P, 13, 'Em japonês, a oração que descreve vem antes do substantivo.', true, [g('relative-clause')]),
  tf(P, 14, 'とおもいます pode suavizar uma intenção: 行くとおもいます.', true, [g('to-omou')]),
  tf(P, 15, 'O verbo antes de に行きます fica na forma de dicionário: 食べるに行きます.', false, [g('ni-iku')]),
];
const fill = (n: number, ja: string, pt: string, answer: string, wrong: string[], t: string, kanji?: string) =>
  form(P, 'prova', n, `Complete com a forma certa da palavra entre parênteses. (${pt})`, answer, wrong, [g(t)], [], { prompt_ja: ja, ...(kanji ? { kanji } : {}) });
const P_FILL = [
  fill(16, 'ラーメンを（食べる）。', 'Já comi lámen.', 'たべたことがあります', ['たべることがあります', 'たべました'], 'ta-koto-ga-aru', '食べたことがあります'),
  fill(17, 'しゅくだいを（する）。', 'Preciso fazer a lição de casa.', 'するひつようがあります', ['しますひつようがあります', 'したほうがいいです'], 'hitsuyou'),
  fill(18, 'カフェに（のむ）。', 'Fui ao café beber.', 'のみにいきました', ['のむにいきました', 'のんでいきました'], 'ni-iku', 'のみに行きました'),
  fill(19, 'へやは（きれい）。', 'O quarto ficou limpo.', 'きれいになりました', ['きれくなりました', 'きれいでした'], 'naru'),
  fill(20, 'あしたは（やすむ）。', 'Amanhã pretendo descansar.', 'やすむつもりです', ['やすみますつもりです', 'やすんだつもりです'], 'tsumori'),
  fill(21, '（さむい）、コーヒーをのみます。', 'Quando está frio, tomo café.', 'さむいとき', ['さむいですとき', 'さむいのとき'], 'toki'),
  fill(22, 'もっと（ねる）。', 'É melhor dormir mais.', 'ねたほうがいいです', ['ねるほうがよかったです', 'ねたことがあります'], 'ta-hou-ga-ii'),
];
const P_TRAD = [
  sent(P, 'prova', 23, 'Traduza: "Já estudei japonês na escola."', 'がっこうで日本ごをべんきょうしたことがあります。', 'がっこうでにほんごをべんきょうしたことがあります。', {
    kanji: ['日', '本'], alts: ['学校で日本ごをべんきょうしたことがあります。', 'がっこうで日本語をべんきょうしたことがあります。'], wrong: ['がっこうで日本ごをべんきょうすることがあります。'], targets: [g('ta-koto-ga-aru')],
  }),
  sent(P, 'prova', 24, 'Traduza: "Pretendo ir ao Japão no ano que vem." (ano que vem = らいねん)', 'らいねん日本に行くつもりです。', 'らいねんにほんにいくつもりです。', {
    kanji: ['日', '本', '行'], alts: ['らいねんは日本に行くつもりです。', 'らいねんはにほんにいくつもりです。'], wrong: ['らいねん日本に行きますつもりです。'], targets: [g('tsumori')],
  }),
  sent(P, 'prova', 25, 'Traduza: "No domingo cozinhei, limpei a casa etc." (domingo = にちようび)', 'にちようびはりょうりしたり、いえをそうじしたりしました。', 'にちようびはりょうりしたり、いえをそうじしたりしました。', {
    alts: ['にちようびはりょうりをしたり、いえをそうじしたりしました。', 'にちようびにりょうりしたり、いえをそうじしたりしました。'], wrong: ['にちようびはりょうりしたり、いえをそうじしたり。'], targets: [g('tari')],
  }),
  sent(P, 'prova', 26, 'Traduza: "Quando eu estudo, ouço música."', 'べんきょうするとき、おんがくをききます。', 'べんきょうするとき、おんがくをききます。', {
    alts: ['べんきょうするときは、おんがくをききます。'], wrong: ['べんきょうしますとき、おんがくをききます。'], targets: [g('toki')],
  }),
  sent(P, 'prova', 27, 'Traduza: "Não preciso trabalhar amanhã."', 'あしたはしごとするひつようはありません。', 'あしたはしごとするひつようはありません。', {
    alts: ['あしたしごとするひつようはありません。'], wrong: ['あしたはしごとするひつようがあります。'], targets: [g('hitsuyou')],
  }),
  sent(P, 'prova', 28, 'Traduza: "A pessoa que está comendo é meu amigo."', '食べている人はわたしのともだちです。', 'たべているひとはわたしのともだちです。', {
    kanji: ['食', '人'], alts: ['食べている人はともだちです。', 'たべているひとはともだちです。'], wrong: ['食べています人はわたしのともだちです。'], targets: [g('relative-clause')],
  }),
  sent(P, 'prova', 29, 'Traduza: "Acho que o japonês é interessante."', '日本ごはおもしろいとおもいます。', 'にほんごはおもしろいとおもいます。', {
    kanji: ['日', '本'], alts: ['日本語はおもしろいと思います。'], wrong: ['日本ごはおもしろいですとおもいます。'], targets: [g('to-omou')],
  }),
  sent(P, 'prova', 30, 'Traduza: "Fui à praia nadar."', 'うみにおよぎに行きました。', 'うみにおよぎにいきました。', {
    kanji: ['行'], wrong: ['うみにおよぐに行きました。', 'うみにおよぐにいきました。'], targets: [g('ni-iku')],
  }),
  read(P, 'prova', 31, 'text-m3-29-precisa', 'Leia o diálogo. Quando o Tanaka pode ir ao parque?', ['depois de amanhã', 'amanhã', 'hoje', 'no sábado']),
];

export function buildM3b() {
  const lessons = [
    lessonItem('M3', L26, 26, 'Intenção (つもり)', ['Dizer o que pretende fazer com つもりです.', 'Dizer o que pretendia ou não pretende fazer.'],
      [uid('text-m3-26-planos'), g('tsumori'), ...['ryuugaku', 'rainen'].map(v)], L26_EX, [uid('exam-m3-1')]),
    lessonItem('M3', L27, 27, 'Listagem (たり)', ['Listar ações como exemplo com 〜たり〜たりします.'],
      [uid('text-m3-27-fimdesemana'), g('tari'), ...['ryouri', 'ongaku', 'kikimasu', 'nichiyoubi'].map(v)], L27_EX, [uid(L26)]),
    lessonItem('M3', L28, 28, 'Quando (とき)', ['Dizer quando algo acontece com とき.', 'Escolher entre dicionário e forma た antes de とき.'],
      [uid('text-m3-28-quando'), g('toki')], L28_EX, [uid(L27)]),
    lessonItem('M3', L29, 29, 'Precisar (ひつよう)', ['Dizer o que precisa fazer com ひつようがあります.', 'Dizer o que não precisa fazer com ひつようはありません.'],
      [uid('text-m3-29-precisa'), g('hitsuyou'), ...['hitsuyou', 'naraimasu', 'asatte', 'daijoubu', 'sumimasen'].map(v)], L29_EX, [uid(L28)]),
    lessonItem('M3', L30, 30, 'Oração adjetiva', ['Descrever um substantivo com uma frase antes dele.', 'Usar が dentro da oração e な com adjetivo な.'],
      [uid('text-m3-30-pessoas'), g('relative-clause'), ...['keeki', 'hito'].map(v)], L30_EX, [uid(L29)]),
  ];
  const exam = examItem(P, 'Prova 3.2 e final do módulo 3', 'M3', [uid(L30)], [
    ['escolha', 'GRAMMAR_READING', 'Parte 1: múltipla escolha', 6, P_MC],
    ['vf', 'GRAMMAR_READING', 'Parte 2: verdadeiro ou falso', 4, P_TF],
    ['completar', 'PRODUCTION', 'Parte 3: complete com a forma certa', 10, P_FILL],
    ['traducao', 'PRODUCTION', 'Parte 4: tradução', 25, P_TRAD],
  ], 'Prova interna do Michi, no formato da prova de revisão 3.2 da apostila 3. O mínimo de 70% por parte é uma regra do curso, não uma nota do JLPT.');
  const exercises = [...L26_EX, ...L27_EX, ...L28_EX, ...L29_EX, ...L30_EX, ...P_MC, ...P_TF, ...P_FILL, ...P_TRAD];
  return { lessons, exercises, exam, texts: TEXTS_M3B };
}
