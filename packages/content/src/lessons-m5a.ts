// M5 (N4) lessons 1–5 and Prova 5.1: transitive/intransitive pairs and てある, ておく, てみる, てくる/ていく, んです.
// Roadmap: context/pesquisas/2026-12-05-roteiro-m5-m7.md. Sentences are original; reviewed by Claude, Gemini and Groq
// acting as teachers (log: context/pesquisas/revisao-m5.md). The first lesson opens after the N5 mock.
import type { TextItem } from '@michi/contract';
import { examItem, form, lessonItem, pick, read, sentN as S, tf } from './authoring.ts';
import { q, text } from './lessons.ts';
import { grammarId as g, vocabId as v } from './lexicon.ts';
import { uid, type AuthoredExercise } from './lib.ts';

export const TEXTS_M5A: TextItem[] = [
  text('text-m5-01-sala', 'Situação: antes da aula', 'DIALOGUE',
    '先生：あれ、窓が開いていますね。\nマリア：はい、あつかったので、わたしが開けました。\n先生：そうですか。じゃあ、エアコンをつけましょう。窓を閉めてください。\nマリア：はい。あ、かべに地図がはってありますね。\n先生：ええ、きょうのじゅぎょうで使います。',
    'せんせい：あれ、まどがあいていますね。\nマリア：はい、あつかったので、わたしがあけました。\nせんせい：そうですか。じゃあ、エアコンをつけましょう。まどをしめてください。\nマリア：はい。あ、かべにちずがはってありますね。\nせんせい：ええ、きょうのじゅぎょうでつかいます。',
    'Professor: Ué, a janela está aberta.\nMaria: Sim, estava quente, então eu abri.\nProfessor: Ah, é? Então vamos ligar o ar-condicionado. Feche a janela, por favor.\nMaria: Sim. Ah, tem um mapa colado na parede.\nProfessor: Sim, vamos usar na aula de hoje.',
    [q('q1', 'Quem abriu a janela?', ['a Maria', 'o professor', 'ninguém: abriu com o vento'], 'わたしが開けました。'),
     q('q2', 'Por que o mapa está na parede?', ['vão usá-lo na aula de hoje', 'é decoração', 'a Maria colou'], 'きょうのじゅぎょうで使います。')]),
  text('text-m5-02-viagem', 'Leitura: preparando a viagem', 'SHORT_80',
    '来週、京都に行きます。ホテルはもう予約しておきました。電車のきっぷも買っておきました。あしたは天気を調べておきます。',
    'らいしゅう、きょうとにいきます。ホテルはもうよやくしておきました。でんしゃのきっぷもかっておきました。あしたはてんきをしらべておきます。',
    'Semana que vem vou a Quioto. Já deixei o hotel reservado. Também já comprei a passagem de trem. Amanhã vou pesquisar a previsão do tempo.',
    [q('q1', 'O que a pessoa ainda vai fazer?', ['pesquisar o tempo', 'reservar o hotel', 'comprar a passagem'], 'あしたは天気を調べておきます。'),
     q('q2', 'Para onde ela vai?', ['Quioto', 'Tóquio', 'Osaka'], '京都に行きます。')]),
  text('text-m5-03-novidades', 'Leitura: coisas novas', 'SHORT_80',
    'きのう、はじめてなっとうを食べてみました。においはつよかったですが、味はわるくなかったです。こんどは温泉にも行ってみたいです。',
    'きのう、はじめてなっとうをたべてみました。においはつよかったですが、あじはわるくなかったです。こんどはおんせんにもいってみたいです。',
    'Ontem experimentei natto pela primeira vez. O cheiro era forte, mas o sabor não era ruim. Da próxima vez, quero ir a um onsen também.',
    [q('q1', 'O que a pessoa achou do sabor do natto?', ['não era ruim', 'era horrível', 'era doce'], '味はわるくなかったです。'),
     q('q2', 'O que ela quer experimentar depois?', ['ir a um onsen', 'comer natto de novo', 'vestir um quimono'], '温泉にも行ってみたいです。')]),
  text('text-m5-04-piquenique', 'Situação: o piquenique', 'DIALOGUE',
    'たなか：あしたのピクニック、何を持っていけばいい？\nマリア：お弁当はわたしが作っていくよ。たなかさんは飲み物を買ってきて。\nたなか：わかった。犬も連れていっていい？\nマリア：もちろん！',
    'たなか：あしたのピクニック、なにをもっていけばいい？\nマリア：おべんとうはわたしがつくっていくよ。たなかさんはのみものをかってきて。\nたなか：わかった。いぬもつれていっていい？\nマリア：もちろん！',
    'Tanaka: Para o piquenique de amanhã, o que eu levo?\nMaria: A marmita eu faço e levo. Você compra as bebidas e traz.\nTanaka: Combinado. Posso levar o cachorro também?\nMaria: Claro!',
    [q('q1', 'O que o Tanaka vai trazer?', ['as bebidas', 'a marmita', 'nada'], '飲み物を買ってきて。'),
     q('q2', 'Quem o Tanaka quer levar?', ['o cachorro', 'um amigo', 'a irmã'], '犬も連れていっていい？')]),
  text('text-m5-05-atraso', 'Situação: o atraso', 'DIALOGUE',
    '先生：マリアさん、どうしたんですか。もう九時半ですよ。\nマリア：すみません。電車がとまったんです。\n先生：そうですか。たいへんでしたね。\nマリア：それから、実は、あしたは休みたいんです。びょういんに行くんです。',
    'せんせい：マリアさん、どうしたんですか。もうくじはんですよ。\nマリア：すみません。でんしゃがとまったんです。\nせんせい：そうですか。たいへんでしたね。\nマリア：それから、じつは、あしたはやすみたいんです。びょういんにいくんです。',
    'Professor: Maria, o que aconteceu? Já são nove e meia.\nMaria: Desculpe. É que o trem parou.\nProfessor: Ah, é? Que sufoco, hein.\nMaria: E também, na verdade, eu queria faltar amanhã. É que vou ao hospital.',
    [q('q1', 'Por que a Maria se atrasou?', ['o trem parou', 'acordou tarde', 'estava doente'], '電車がとまったんです。'),
     q('q2', 'Por que ela quer faltar amanhã?', ['vai ao hospital', 'vai viajar', 'vai se mudar'], 'びょういんに行くんです。')]),
];

// ---------- Lesson 1: pairs and てある ----------
const L1 = 'lesson-m5-01';
const T1 = [g('jidoushi-tadoushi')];
const T1b = [g('te-aru')];
const L1_EX: AuthoredExercise[] = [
  pick(L1, 'guiado', 1, 'A porta abriu sozinha, com o vento. Complete: 風でドアが（　）。', ['開きました', '開けました', '開けてありました', '開いてありました'], T1, ['Sem ninguém fazendo: intransitivo, com が.']),
  pick(L1, 'guiado', 2, 'Eu acendi a luz. Complete: 電気を（　）。', ['つけました', 'つきました', 'ついています', 'つけてあります'], T1, ['Alguém fez a ação: transitivo, com を.']),
  form(L1, 'guiado', 3, 'Qual é o par transitivo de 消える (apagar-se)? Escreva na forma de dicionário.', 'けす', ['けせる', 'きえす', 'けさる'], T1, ['〜える (intransitivo) / 〜す (transitivo).'], { kanji: '消す' }),
  form(L1, 'livre', 1, 'Qual é o par intransitivo de 始める (começar algo)? Escreva na forma de dicionário.', 'はじまる', ['はじめる', 'はじます'], T1, ['〜まる (intransitivo) / 〜める (transitivo).'], { kanji: '始まる' }),
  S(L1, 'livre', 2, 'Escreva em japonês: "Fechei a janela."', '窓を閉めました。', 'まどをしめました。', {
    wrong: ['窓が閉めました。', 'まどがしめました。'], targets: T1, hints: ['Você fez a ação: 閉める, com を.'],
  }),
  S(L1, 'producao', 1, 'Escreva em japonês: "A aula começa às nove."', '九時にじゅぎょうが始まります。', 'くじにじゅぎょうがはじまります。', {
    alts: ['じゅぎょうは九時に始まります。', 'じゅぎょうはくじにはじまります。', '9時にじゅぎょうが始まります。', '九時に授業が始まります。', '授業は九時に始まります。'],
    wrong: ['九時にじゅぎょうを始まります。', 'くじにじゅぎょうをはじまります。'], targets: T1, hints: ['A aula começa (sozinha): 始まる, com が.'],
  }),
  S(L1, 'producao', 2, 'Descreva o que você vê: "A luz está acesa."', '電気がついています。', 'でんきがついています。', {
    alts: ['電気が点いています。'], wrong: ['電気をついています。', 'でんきをついています。'], targets: T1, hints: ['Estado do intransitivo: つく → ついている.'],
  }),
  S(L1, 'producao', 3, 'Explique que alguém deixou o mapa colado de propósito: "Há um mapa colado na parede."', 'かべに地図がはってあります。', 'かべにちずがはってあります。', {
    alts: ['かべに地図がはってある。', 'かべにちずがはってある。'], wrong: ['かべに地図がはっています。', 'かべにちずがはっています。'], targets: T1b, hints: ['Resultado de uma ação feita de propósito: transitivo + てある.'],
  }),
  pick(L1, 'producao', 4, 'Alguém deixou a janela aberta de propósito (para ventilar). Qual frase diz isso?', ['窓が開けてあります。', '窓が開いてあります。', '窓を開いています。', '窓が開けています。'], T1b, ['てある vai com o transitivo (開ける).']),
  read(L1, 'avaliacao', 1, 'text-m5-01-sala', 'Leia o diálogo. Quem abriu a janela?', ['a Maria', 'o professor', 'ninguém: abriu com o vento', 'a classe toda'], ['Procure 開けました.']),
];

// ---------- Lesson 2: ておく ----------
const L2 = 'lesson-m5-02';
const T2 = [g('te-oku')];
const L2_EX: AuthoredExercise[] = [
  pick(L2, 'guiado', 1, 'Antes da festa, deixei as bebidas gelando. Complete: 飲み物を（　）。', ['冷やしておきました', '冷やしてみました', '冷やしてきました', '冷やしています'], T2, ['Preparação para depois: ておく.']),
  form(L2, 'guiado', 2, 'Escreva a forma ておく educada, no passado, de 予約する ("deixei reservado").', 'よやくしておきました', ['よやくしておくました', 'よやくしおきました'], T2, ['して + おきました.'], { kanji: '予約しておきました' }),
  form(L2, 'guiado', 3, 'Escreva de modo casual (fala) a forma ておく de 買う: "vou deixar comprado".', 'かっとく', ['かっておく', 'かうとく', 'かいとく'], T2, ['ておく → とく na fala: 買っておく → 買っとく.'], { kanji: '買っとく' }),
  S(L2, 'livre', 1, 'Escreva em japonês: "Antes da prova, vou revisar (de antemão)."', '試験の前に復習しておきます。', 'しけんのまえにふくしゅうしておきます。', {
    alts: ['しけんの前に復習しておきます。', '試験の前にふくしゅうしておきます。'], wrong: ['試験の前に復習してみます。', 'しけんのまえにふくしゅうしてみます。'], targets: T2, hints: ['Preparação: 復習する → 復習しておきます.'],
  }),
  S(L2, 'livre', 2, 'Escreva em japonês: "Já deixei o hotel reservado."', 'ホテルはもう予約しておきました。', 'ホテルはもうよやくしておきました。', {
    alts: ['もうホテルを予約しておきました。', 'もうホテルをよやくしておきました。', 'ホテルをもう予約しておきました。', 'ホテルをもうよやくしておきました。'],
    wrong: ['ホテルはもう予約しておくました。', 'ホテルはもうよやくしておくました。'], targets: T2, hints: ['おく no passado: おきました.'],
  }),
  S(L2, 'producao', 1, 'Peça a um colega: "Deixe a janela aberta, por favor."', '窓を開けておいてください。', 'まどをあけておいてください。', {
    alts: ['窓は開けておいてください。', 'まどはあけておいてください。'], wrong: ['まどをあいておいてください。'], targets: [...T2, g('jidoushi-tadoushi')],
    hints: ['Deixar como está: ておく. A janela é aberta por alguém: 開ける.'],
  }),
  S(L2, 'producao', 2, 'Escreva em japonês: "Vou deixar a mesa arrumada antes da festa."', 'パーティーの前につくえを片付けておきます。', 'パーティーのまえにつくえをかたづけておきます。', {
    alts: ['パーティーの前に、つくえを片付けておきます。', 'パーティーのまえに、つくえをかたづけておきます。'], wrong: ['パーティーの前につくえを片付けてあります。'], targets: T2, hints: ['片付ける → 片付けておきます.'],
  }),
  S(L2, 'producao', 3, 'Escreva em japonês, falando com um amigo: "Vou deixar comprado o bilhete."', 'きっぷを買っとく。', 'きっぷをかっとく。', {
    alts: ['きっぷを買っておく。', 'きっぷをかっておく。', 'きっぷ、買っとく。', 'きっぷ、かっとく。'], wrong: ['きっぷを買いとく。', 'きっぷをかいとく。'], targets: T2, hints: ['Casual: 買っておく → 買っとく.'],
  }),
  read(L2, 'avaliacao', 1, 'text-m5-02-viagem', 'Leia o texto. O que a pessoa ainda vai fazer?', ['pesquisar o tempo', 'reservar o hotel', 'comprar a passagem', 'ir a Osaka'], ['Procure a frase no presente: 調べておきます.']),
];

// ---------- Lesson 3: てみる ----------
const L3 = 'lesson-m5-03';
const T3 = [g('te-miru')];
const L3_EX: AuthoredExercise[] = [
  pick(L3, 'guiado', 1, 'Experimentei natto pela primeira vez. Complete: はじめてなっとうを（　）。', ['食べてみました', '食べておきました', '食べてきました', '食べてあります'], T3, ['Para ver como é: てみる.']),
  form(L3, 'guiado', 2, 'Escreva a forma "quero experimentar" de 着る (vestir): 着て + みたい + です.', 'きてみたいです', ['きるみたいです', 'きってみたいです'], T3, ['着る (grupo 1) → 着て.'], { kanji: '着てみたいです' }),
  pick(L3, 'guiado', 3, 'Na loja de roupas: "Posso experimentar estes sapatos?" Complete: このくつを（　）もいいですか。', ['はいてみて', 'きてみて', 'はいておいて', 'はくてみて'], T3, ['Sapatos se calçam: はく → はいて.']),
  S(L3, 'livre', 1, 'Escreva em japonês: "Quero ir a um onsen um dia."', 'いつか温泉に行ってみたいです。', 'いつかおんせんにいってみたいです。', {
    alts: ['いつか温泉へ行ってみたいです。', 'いつかおんせんへいってみたいです。'], wrong: ['いつか温泉に行くみたいです。', 'いつかおんせんにいくみたいです。'], targets: T3, hints: ['行く → 行って + みたいです.'],
  }),
  S(L3, 'livre', 2, 'Sugira a um amigo, educadamente: "Experimente pensar mais um pouco."', 'もうすこし考えてみてください。', 'もうすこしかんがえてみてください。', {
    wrong: ['もうすこし考えるみてください。', 'もうすこしかんがえるみてください。'], targets: T3, hints: ['考える → 考えて + みてください.'],
  }),
  S(L3, 'producao', 1, 'Escreva em japonês: "Experimentei usar o computador novo."', '新しいパソコンを使ってみました。', 'あたらしいパソコンをつかってみました。', {
    wrong: ['新しいパソコンを使いてみました。', 'あたらしいパソコンをつかいてみました。'], targets: T3, hints: ['使う → 使って.'],
  }),
  S(L3, 'producao', 2, 'Na loja: "Posso experimentar este quimono?"', 'この着物を着てみてもいいですか。', 'このきものをきてみてもいいですか。', {
    wrong: ['この着物をはいてみてもいいですか。', 'このきものをはいてみてもいいですか。'], targets: T3, hints: ['Quimono se veste: 着る. てみる + てもいいですか.'],
  }),
  S(L3, 'producao', 3, 'Escreva em japonês: "Vou perguntar ao professor (para ver)." (perguntar = 聞く)', '先生に聞いてみます。', 'せんせいにきいてみます。', {
    wrong: ['先生を聞いてみます。', 'せんせいをきいてみます。'], targets: T3, hints: ['Perguntar a alguém: [pessoa] に聞く.'],
  }),
  read(L3, 'avaliacao', 1, 'text-m5-03-novidades', 'Leia o texto. O que a pessoa quer experimentar da próxima vez?', ['ir a um onsen', 'comer natto de novo', 'vestir um quimono', 'cozinhar'], ['Procure 〜てみたいです.']),
];

// ---------- Lesson 4: てくる / ていく ----------
const L4 = 'lesson-m5-04';
const T4 = [g('te-kuru-iku')];
const L4_EX: AuthoredExercise[] = [
  pick(L4, 'guiado', 1, 'Amanhã vou levar a marmita para o trabalho. Complete: あしたお弁当を（　）。', ['持っていきます', '持ってきます', '持っておきます', '持ってみます'], T4, ['Levar (para longe de onde estou): ていく.']),
  pick(L4, 'guiado', 2, 'Vou levar o cachorro ao parque. Complete: 公園に犬を（　）。', ['連れていきます', '持っていきます', '連れてきます', '持ってきます'], T4, ['Pessoas e animais: 連れる.']),
  pick(L4, 'guiado', 3, 'Está esfriando cada vez mais (até agora). Complete: だんだん寒く（　）。', ['なってきました', 'なっていきました', 'なっておきました', 'なってみました'], T4, ['Mudança que chega até agora: てくる.']),
  S(L4, 'livre', 1, 'Escreva em japonês: "Vou ali comprar uma bebida e já volto."', '飲み物を買ってきます。', 'のみものをかってきます。', {
    alts: ['ちょっと飲み物を買ってきます。', 'ちょっとのみものをかってきます。'], wrong: ['飲み物を買っていきます。', 'のみものをかっていきます。'], targets: T4, hints: ['Ir, comprar e voltar: 買ってくる.'],
  }),
  S(L4, 'livre', 2, 'Escreva em japonês: "Trouxe a marmita hoje."', 'きょうはお弁当を持ってきました。', 'きょうはおべんとうをもってきました。', {
    alts: ['きょうお弁当を持ってきました。', 'きょうおべんとうをもってきました。', 'お弁当を持ってきました。', 'おべんとうをもってきました。'],
    wrong: ['きょうはお弁当を持っていきました。', 'きょうはおべんとうをもっていきました。'], targets: T4, hints: ['Trazer (para cá): てくる.'],
  }),
  S(L4, 'producao', 1, 'Escreva em japonês: "Vou continuar estudando japonês daqui em diante."', 'これからも日本語のべんきょうを続けていきます。', 'これからもにほんごのべんきょうをつづけていきます。', {
    alts: ['これからも日本語のべんきょうをつづけていきます。', 'これからも日本語の勉強を続けていきます。', 'これからも日本語をべんきょうしていきます。', 'これからもにほんごをべんきょうしていきます。', 'これからも日本語を勉強していきます。'],
    wrong: ['これからも日本語のべんきょうを続けてきます。', 'これからもにほんごのべんきょうをつづけてきます。'], targets: T4, hints: ['Daqui para a frente: ていく.'],
  }),
  S(L4, 'producao', 2, 'Escreva em japonês: "Meu pai volta (para casa) às sete."', '父は七時に帰ってきます。', 'ちちはしちじにかえってきます。', {
    alts: ['父は7時に帰ってきます。', 'ちちは7じにかえってきます。'],
    wrong: ['父は七時に帰っていきます。', 'ちちはしちじにかえっていきます。'], targets: T4, hints: ['Voltar para cá (para casa, onde estou): 帰ってくる.'],
  }),
  S(L4, 'producao', 3, 'Pergunte a um amigo, de modo casual: "Posso levar meu cachorro também?"', '犬も連れていっていい？', 'いぬもつれていっていい？', {
    alts: ['犬も連れていってもいい？', 'いぬもつれていってもいい？', '犬も連れていってもいいですか。', 'いぬもつれていってもいいですか。', '犬も連れていっていいですか。', 'いぬもつれていっていいですか。'],
    wrong: ['犬も持っていっていい？', 'いぬももっていっていい？'], targets: T4, hints: ['Animal: 連れていく. Pedido casual: 〜ていい？'],
  }),
  read(L4, 'avaliacao', 1, 'text-m5-04-piquenique', 'Leia o diálogo. O que o Tanaka vai trazer?', ['as bebidas', 'a marmita', 'o cachorro do vizinho', 'nada'], ['Procure 買ってきて.']),
];

// ---------- Lesson 5: んです ----------
const L5 = 'lesson-m5-05';
const T5 = [g('n-desu')];
const L5_EX: AuthoredExercise[] = [
  pick(L5, 'guiado', 1, 'Você vê um amigo com cara de dor. Pergunte o que houve. Complete: どう（　）か。', ['したんです', 'するんです', 'したです', 'しましたんです'], T5, ['Pedir explicação: 〜んですか.']),
  pick(L5, 'guiado', 2, 'Substantivo + んです. Complete: わたしはまだ学生（　）。', ['なんです', 'んです', 'だんです', 'のんです'], T5, ['Substantivo e adjetivo な levam な antes de んです.']),
  form(L5, 'guiado', 3, 'Justifique: "É que estou com dor de cabeça." Complete com 痛い + んです.', 'いたいんです', ['いたいなんです', 'いたかったんです', 'いたいだんです'], T5, ['Adjetivo い + んです, sem な.'], { kanji: '痛いんです' }),
  S(L5, 'livre', 1, 'Explique o atraso: "Desculpe, é que o trem atrasou."', 'すみません、電車が遅れたんです。', 'すみません、でんしゃがおくれたんです。', {
    alts: ['すみません。電車が遅れたんです。', 'すみません。でんしゃがおくれたんです。', '電車が遅れたんです。', 'でんしゃがおくれたんです。'],
    wrong: ['すみません、電車が遅れたです。', 'すみません、でんしゃがおくれたです。'], targets: T5, hints: ['遅れる → 遅れた + んです.'],
  }),
  S(L5, 'livre', 2, 'Pergunte com interesse: "Por que você estuda japonês?"', 'どうして日本語をべんきょうしているんですか。', 'どうしてにほんごをべんきょうしているんですか。', {
    alts: ['どうして日本語を勉強しているんですか。', 'どうして日本語をべんきょうするんですか。', 'どうしてにほんごをべんきょうするんですか。', 'どうして日本語を勉強するんですか。'],
    wrong: ['どうして日本語をべんきょうしていますんですか。'], targets: T5, hints: ['Pedir explicação: forma curta + んですか.'],
  }),
  S(L5, 'producao', 1, 'Conte uma novidade: "Na verdade, vou me mudar no mês que vem."', '実は、来月引っ越すんです。', 'じつは、らいげつひっこすんです。', {
    alts: ['実は来月引っ越すんです。', 'じつはらいげつひっこすんです。'], wrong: ['実は、来月引っ越しますんです。', 'じつは、らいげつひっこしますんです。'], targets: T5, hints: ['Forma curta antes de んです: 引っ越す.'],
  }),
  S(L5, 'producao', 2, 'Você vai recusar um convite para amanhã. Explique o motivo: "É que estou com febre."', '熱があるんです。', 'ねつがあるんです。', {
    alts: ['ちょっと熱があるんです。', 'ちょっとねつがあるんです。'], wrong: ['熱があるなんです。', 'ねつがあるなんです。'], targets: T5, hints: ['ある + んです (verbo: sem な).'],
  }),
  S(L5, 'producao', 3, 'Explique: "É que hoje estou livre." (livre = ひま)', 'きょうはひまなんです。', 'きょうはひまなんです。', {
    wrong: ['きょうはひまんです。'], targets: T5, hints: ['Adjetivo な + な + んです.'],
  }),
  read(L5, 'avaliacao', 1, 'text-m5-05-atraso', 'Leia o diálogo. Por que a Maria se atrasou?', ['o trem parou', 'acordou tarde', 'estava com febre', 'foi ao hospital'], ['Procure 〜んです depois de すみません.']),
];

// ---------- Prova 5.1 ----------
const P = 'exam-m5-1';
const P_MC: AuthoredExercise[] = [
  pick(P, 'prova', 1, 'Complete: 九時にじゅぎょうが（　）。', ['始まります', '始めます', '始めてあります', '始めておきます'], [g('jidoushi-tadoushi')]),
  pick(P, 'prova', 2, 'Complete: ねる前に電気を（　）。', ['消します', '消えます', '消えています', '消してみます'], [g('jidoushi-tadoushi')]),
  pick(P, 'prova', 3, 'Alguém colou o mapa de propósito. Complete: かべに地図が（　）。', ['はってあります', 'はっています', 'はっておきます', 'はってみます'], [g('te-aru')]),
  pick(P, 'prova', 4, 'Complete: しけんの前に、よく復習（　）。', ['しておきます', 'してあります', 'してきます', 'したんです'], [g('te-oku')]),
  pick(P, 'prova', 5, 'Complete: あたらしいくつを（　）。', ['はいてみました', 'きてみました', 'はくてみました', 'はいてありました'], [g('te-miru')]),
  pick(P, 'prova', 6, 'Complete: 犬を公園に（　）。', ['連れていきました', '持っていきました', '連れておきました', '持ってみました'], [g('te-kuru-iku')]),
  pick(P, 'prova', 7, 'Complete: わたしはまだ学生（　）。', ['なんです', 'んです', 'だんです', 'なです'], [g('n-desu')]),
];
const P_TF: AuthoredExercise[] = [
  tf(P, 8, '窓が開いています significa "a janela está aberta".', true, [g('jidoushi-tadoushi')]),
  tf(P, 9, '窓が開いてあります é uma frase correta.', false, [g('te-aru')]),
  tf(P, 10, '飲み物を買ってきます significa "vou comprar a bebida e volto".', true, [g('te-kuru-iku')]),
  tf(P, 11, 'Na fala, 買っておく pode virar 買っとく.', true, [g('te-oku')]),
  tf(P, 12, 'どうしたんですか serve para pedir uma explicação: "o que aconteceu?".', true, [g('n-desu')]),
];
const fill = (n: number, sentence: string, pt: string, answer: string, wrong: string[], gram: string, kanji?: string) =>
  form(P, 'prova', n, `Complete com a forma certa: ${sentence} (${pt})`, answer, wrong, [g(gram)], [], kanji ? { kanji } : {});
const P_FILL: AuthoredExercise[] = [
  fill(13, 'ドアを（しめる）ください。', 'Feche a porta, por favor.', 'しめて', ['しまって', 'しめって'], 'jidoushi-tadoushi', '閉めて'),
  fill(14, 'ホテルを（よやくする）おきました。', 'Deixei o hotel reservado.', 'よやくして', ['よやくし', 'よやくする'], 'te-oku', '予約して'),
  fill(15, 'なっとうを（たべる）みます。', 'Vou experimentar natto.', 'たべて', ['たべ', 'たべる'], 'te-miru', '食べて'),
  fill(16, 'でんしゃが（おくれる）んです。', 'É que o trem atrasou.', 'おくれた', ['おくれました', 'おくれて'], 'n-desu', '遅れた'),
];
const P_TRAD: AuthoredExercise[] = [
  S(P, 'prova', 17, 'Traduza: "Abri a janela."', '窓を開けました。', 'まどをあけました。', { wrong: ['窓を開きました。', 'まどをあきました。'], targets: [g('jidoushi-tadoushi')] }),
  S(P, 'prova', 18, 'Traduza: "Já deixei a passagem comprada."', 'きっぷはもう買っておきました。', 'きっぷはもうかっておきました。', {
    alts: ['もうきっぷを買っておきました。', 'もうきっぷをかっておきました。', 'きっぷをもう買っておきました。', 'きっぷをもうかっておきました。'], wrong: ['きっぷはもう買ってみました。'], targets: [g('te-oku')],
  }),
  S(P, 'prova', 19, 'Traduza: "Quero experimentar vestir um quimono."', '着物を着てみたいです。', 'きものをきてみたいです。', { wrong: ['着物をはいてみたいです。', 'きものをはいてみたいです。'], targets: [g('te-miru')] }),
  S(P, 'prova', 20, 'Traduza: "Vou levar a marmita amanhã."', 'あしたお弁当を持っていきます。', 'あしたおべんとうをもっていきます。', {
    alts: ['あした、お弁当を持っていきます。', 'あした、おべんとうをもっていきます。', 'お弁当をあした持っていきます。'], wrong: ['あしたお弁当を持ってきます。', 'あしたおべんとうをもってきます。'], targets: [g('te-kuru-iku')],
  }),
  S(P, 'prova', 21, 'Traduza a justificativa: "É que estou com dor de cabeça."', '頭が痛いんです。', 'あたまがいたいんです。', { wrong: ['頭が痛いなんです。', 'あたまがいたいなんです。'], targets: [g('n-desu')] }),
  read(P, 'prova', 22, 'text-m5-01-sala', 'Leia o diálogo. Por que o mapa está na parede?', ['vão usá-lo na aula de hoje', 'é decoração', 'a Maria colou', 'o professor esqueceu lá']),
];

export function buildM5a() {
  const lessons = [
    lessonItem('M5', L1, 1, 'Transitivos e intransitivos; てある × ている', ['Usar pares como 開く/開ける e 始まる/始める com が e を.', 'Descrever estados com ている e resultados deixados de propósito com てある.'],
      [uid('text-m5-01-sala'), g('jidoushi-tadoushi'), g('te-aru'), ...['aku', 'akeru', 'shimaru', 'shimeru', 'tsuku', 'tsukeru', 'kieru', 'kesu', 'hajimaru', 'hajimeru', 'tomaru', 'tomeru', 'kowareru', 'mado', 'denki', 'eakon', 'jugyou', 'kabe', 'chizu', 'haru', 'oku'].map(v)],
      L1_EX, [uid('exam-n5-simulado')]),
    lessonItem('M5', L2, 2, 'ておく: fazer antes, deixar pronto', ['Falar de preparativos com ておく.', 'Usar a forma falada とく.'],
      [uid('text-m5-02-viagem'), g('te-oku'), ...['junbi', 'yoyaku', 'shiraberu', 'katazukeru', 'hiyasu', 'nomimono', 'paatii', 'kippu', 'hoteru', 'shiken', 'fukushuu', 'mama'].map(v)], L2_EX, [uid(L1)]),
    lessonItem('M5', L3, 3, 'てみる: experimentar fazer', ['Dizer que experimentou algo novo com てみる.', 'Pedir para experimentar (てみてもいいですか) e falar desejos (てみたい).'],
      [uid('text-m5-03-novidades'), g('te-miru'), ...['kimono', 'kiru-wear', 'kutsu', 'haku', 'nattou', 'onsen', 'atarashii', 'mise', 'aji', 'kangaeru'].map(v)], L3_EX, [uid(L2)]),
    lessonItem('M5', L4, 4, 'てくる e ていく', ['Dizer levar e trazer coisas, pessoas e animais.', 'Falar de mudanças com てきました e ていきます.'],
      [uid('text-m5-04-piquenique'), g('te-kuru-iku'), ...['motsu', 'tsureru', 'bentou', 'fueru', 'tsuzukeru', 'dandan', 'samui', 'kaeru-return', 'inu'].map(v)], L4_EX, [uid(L3)]),
    lessonItem('M5', L5, 5, 'んです: explicar e pedir explicação', ['Justificar atrasos, pedidos e recusas com んです.', 'Perguntar o que houve com どうしたんですか.'],
      [uid('text-m5-05-atraso'), g('n-desu'), ...['atama', 'itai', 'netsu', 'okureru', 'densha', 'jitsuwa', 'hikkosu', 'doushite', 'genki-nai'].map(v)], L5_EX, [uid(L4)]),
  ];
  const exam = examItem(P, 'Prova 5.1: lições 1 a 5', 'M5', [uid(L5)], [
    ['escolha', 'GRAMMAR_READING', 'Parte 1: múltipla escolha', 5, P_MC],
    ['vf', 'GRAMMAR_READING', 'Parte 2: verdadeiro ou falso', 3, P_TF],
    ['completar', 'PRODUCTION', 'Parte 3: complete com a forma certa', 6, P_FILL],
    ['traducao', 'PRODUCTION', 'Parte 4: tradução e leitura', 16, P_TRAD],
  ], 'Prova interna do Michi, no formato das provas de revisão das apostilas. O mínimo de 70% por parte é uma regra do curso, não uma nota do JLPT.');
  const exercises = [...L1_EX, ...L2_EX, ...L3_EX, ...L4_EX, ...L5_EX, ...P_MC, ...P_TF, ...P_FILL, ...P_TRAD];
  return { lessons, exercises, exam, texts: TEXTS_M5A };
}
