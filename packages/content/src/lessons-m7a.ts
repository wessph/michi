// M7 (N2) lessons 1–5 and Prova 7.1: をきっかけに / に基づいて / に際して, をめぐって / にかけては / に応じて,
// っこない / どころではない / どころか, ざるを得ない / ずにはいられない / かねない / かねる, にもかかわらず / ものの.
// Sentences are original; reviewed by Claude, Gemini and Groq as teachers.
import type { TextItem } from '@michi/contract';
import { examItem, form, lessonItem, pick, read, sentN as S, tf } from './authoring.ts';
import { q, text } from './lessons.ts';
import { grammarId as g, vocabId as v } from './lexicon.ts';
import { uid, type AuthoredExercise } from './lib.ts';

export const TEXTS_M7A: TextItem[] = [
  text('text-m7-01-comeco', 'Leitura: como tudo começou', 'SHORT_80',
    '高校生のとき、日本のアニメをきっかけに日本語を始めた。今は、日本の会社との契約に際して、通訳をすることもある。',
    'こうこうせいのとき、にほんのアニメをきっかけににほんごをはじめた。いまは、にほんのかいしゃとのけいやくにさいして、つうやくをすることもある。',
    'No ensino médio, comecei o japonês por causa dos animes. Hoje, às vezes faço interpretação na hora de fechar contratos com empresas japonesas.',
    [q('q1', 'O que levou a pessoa a estudar japonês?', ['os animes japoneses', 'o trabalho', 'uma viagem'], '日本のアニメをきっかけに'),
     q('q2', 'Quando a pessoa faz interpretação?', ['ao fechar contratos com empresas japonesas', 'em festas', 'na escola'], '契約に際して、通訳をすることもある。')]),
  text('text-m7-02-debate', 'Leitura: o debate na cidade', 'NOTICE_250',
    '駅前の公園をめぐって、町で議論が続いている。駐車場にしたい人もいれば、公園のまま残したい人もいる。町は、住民の意見に応じて計画を決めるという。',
    'えきまえのこうえんをめぐって、まちでぎろんがつづいている。ちゅうしゃじょうにしたいひともいれば、こうえんのままのこしたいひともいる。まちは、じゅうみんのいけんにおうじてけいかくをきめるという。',
    'Na cidade, continua o debate em torno do parque em frente à estação. Há quem queira transformá-lo em estacionamento e há quem queira mantê-lo como parque. A prefeitura diz que vai decidir o plano de acordo com a opinião dos moradores.',
    [q('q1', 'Sobre o que é o debate?', ['o parque em frente à estação', 'o preço do trem', 'uma escola nova'], '駅前の公園をめぐって'),
     q('q2', 'Como a cidade vai decidir?', ['conforme a opinião dos moradores', 'por sorteio', 'o prefeito decide sozinho'], '住民の意見に応じて計画を決める')]),
  text('text-m7-03-perna', 'Situação: a perna quebrada', 'DIALOGUE',
    'けん：来月の旅行、楽しみだね。\nマリア：それが…きのう足を骨折して、旅行どころじゃなくなったの。\nけん：えっ、大丈夫？\nマリア：一か月で治るって言われたけど、走るどころか、歩くのも大変。',
    'けん：らいげつのりょこう、たのしみだね。\nマリア：それが…きのうあしをこっせつして、りょこうどころじゃなくなったの。\nけん：えっ、だいじょうぶ？\nマリア：いっかげつでなおるっていわれたけど、はしるどころか、あるくのもたいへん。',
    'Ken: Animada para a viagem do mês que vem?\nMaria: É que… ontem quebrei a perna, e nem dá mais para pensar em viagem.\nKen: Nossa, você está bem?\nMaria: Disseram que sara em um mês, mas, longe de correr, até andar está difícil.',
    [q('q1', 'Por que a Maria não pode viajar?', ['quebrou a perna', 'não tem dinheiro', 'tem trabalho'], '足を骨折して、旅行どころじゃなくなったの。'),
     q('q2', 'Como ela está agora?', ['até andar é difícil', 'já consegue correr', 'está totalmente curada'], '歩くのも大変。')]),
  text('text-m7-04-aviso', 'Aviso: o festival foi cancelado', 'NOTICE_250',
    '【お知らせ】台風の接近により、明日の花火大会は中止せざるを得なくなりました。楽しみにしていた皆様には、大変申し訳ございません。なお、チケットの払い戻しについては、窓口ではお答えしかねますので、ホームページをご覧ください。',
    '【おしらせ】たいふうのせっきんにより、あしたのはなびたいかいはちゅうしせざるをえなくなりました。たのしみにしていたみなさまには、たいへんもうしわけございません。なお、チケットのはらいもどしについては、まどぐちではおこたえしかねますので、ホームページをごらんください。',
    '[Aviso] Com a aproximação do tufão, não houve escolha senão cancelar o festival de fogos de amanhã. Pedimos sinceras desculpas a todos que o aguardavam. Quanto ao reembolso dos ingressos, não podemos responder no guichê; consultem o site.',
    [q('q1', 'Por que o festival foi cancelado?', ['por causa do tufão', 'por falta de público', 'por obras'], '台風の接近により'),
     q('q2', 'Onde saber do reembolso?', ['no site', 'no guichê', 'por telefone'], 'ホームページをご覧ください。')]),
  text('text-m7-05-meta', 'Leitura: a meta do ano', 'SHORT_80',
    '今年はN2に合格するという目標を立てた。毎日勉強したにもかかわらず、試験の結果はよくなかった。合格はできなかったものの、去年よりずっと読めるようになった。',
    'ことしはエヌツーにごうかくするというもくひょうをたてた。まいにちべんきょうしたにもかかわらず、しけんのけっかはよくなかった。ごうかくはできなかったものの、きょねんよりずっとよめるようになった。',
    'Este ano estabeleci a meta de passar no N2. Apesar de estudar todos os dias, o resultado da prova não foi bom. Embora não tenha passado, consigo ler muito mais do que no ano passado.',
    [q('q1', 'A pessoa passou no N2?', ['não', 'sim', 'ainda não fez a prova'], '合格はできなかった'),
     q('q2', 'O que melhorou?', ['a leitura', 'a fala', 'a escrita à mão'], '去年よりずっと読めるようになった。')]),
];

// ---------- Lesson 1 ----------
const L1 = 'lesson-m7-01';
const T1 = [g('kikkake-ni')];
const L1_EX: AuthoredExercise[] = [
  pick(L1, 'guiado', 1, 'O fato que deu início: "Comecei o japonês por causa dos animes." アニメ（　）日本語を始めた。', ['をきっかけに', 'に基づいて', 'に際して', 'に応じて'], T1, ['O ponto de partida de uma mudança: をきっかけに.']),
  pick(L1, 'guiado', 2, 'A base: "Um filme feito com base em fatos reais." 事実（　）作られた映画。', ['に基づいて', 'をきっかけに', 'に際して', 'をめぐって'], T1, ['Com base em: に基づいて.']),
  pick(L1, 'guiado', 3, 'Momento formal: "Na hora da partida, confira o passaporte." 出発（　）、パスポートを確認してください。', ['に際して', 'に基づいて', 'をきっかけに', 'にかけては'], T1, ['Por ocasião de: に際して.']),
  S(L1, 'guiado', 4, 'Escreva em japonês: "uma decisão baseada em dados" (dados = データ, decisão = 判断)', 'データに基づいた判断', 'データにもとづいたはんだん', {
    alts: ['データに基づく判断', 'データにもとづくはんだん', 'データにもとづいたはんだん'],
    wrong: ['データに基づいて判断', 'データにもとづいてはんだん'], targets: T1, hints: ['Antes de substantivo: に基づいた ou に基づく.'],
  }),
  S(L1, 'livre', 1, 'Escreva em japonês: "Comecei a correr por causa de uma doença." (correr = ジョギング)', '病気をきっかけに、ジョギングを始めました。', 'びょうきをきっかけに、ジョギングをはじめました。', {
    alts: ['病気をきっかけにジョギングを始めました。', 'びょうきをきっかけにジョギングをはじめました。', '病気をきっかけに、ジョギングを始めた。', '病気をきっかけとして、ジョギングを始めました。', '病気をきっかけにして、ジョギングを始めました。'],
    wrong: ['病気に基づいて、ジョギングを始めました。', 'びょうきにもとづいて、ジョギングをはじめました。'], targets: T1, hints: ['O fato que levou à mudança: をきっかけに.'],
  }),
  S(L1, 'producao', 1, 'Escreva em japonês: "Este relatório foi escrito com base nos resultados da pesquisa." (relatório = レポート)', 'このレポートは調査の結果に基づいて書かれました。', 'このレポートはちょうさのけっかにもとづいてかかれました。', {
    alts: ['このレポートは調査結果に基づいて書かれました。', 'このレポートはちょうさけっかにもとづいてかかれました。', 'このレポートは調査の結果に基づいて書かれた。', 'このレポートは調査の結果に基づいて書いたものです。'],
    wrong: ['このレポートは調査の結果を基づいて書かれました。', 'このレポートはちょうさのけっかをもとづいてかかれました。'], targets: T1, hints: ['A partícula é に: に基づいて.'],
  }),
  S(L1, 'producao', 2, 'Escreva como num aviso: "Para assinar o contrato, é preciso um documento de identidade." (documento = 身分証明書)', '契約に際して、身分証明書が必要です。', 'けいやくにさいして、みぶんしょうめいしょがひつようです。', {
    alts: ['契約に際し、身分証明書が必要です。', 'けいやくにさいし、みぶんしょうめいしょがひつようです。', 'ご契約に際して、身分証明書が必要です。', '契約に際して身分証明書が必要です。'],
    wrong: ['契約をきっかけに、身分証明書が必要です。'], targets: T1, hints: ['Momento formal: に際して.'],
  }),
  read(L1, 'avaliacao', 1, 'text-m7-01-comeco', 'Leia o texto. Que expressão mostra o momento formal em que a pessoa interpreta?', ['契約に際して', 'アニメをきっかけに', '高校生のとき', 'することもある'], ['に際して = por ocasião de.']),
];

// ---------- Lesson 2 ----------
const L2 = 'lesson-m7-02';
const T2 = [g('wo-megutte')];
const L2_EX: AuthoredExercise[] = [
  pick(L2, 'guiado', 1, 'Assunto de disputa: "Os irmãos brigam por causa da herança." 遺産（　）、兄弟がけんかしている。', ['をめぐって', 'にかけては', 'に応じて', 'に際して'], T2, ['Disputa em torno de: をめぐって.']),
  pick(L2, 'guiado', 2, 'Elogio de habilidade: "Em matéria de cozinha, meu pai não perde para ninguém." 料理（　）、父はだれにも負けない。', ['にかけては', 'をめぐって', 'に応じて', 'に基づいて'], T2, ['Em matéria de: にかけては.']),
  pick(L2, 'guiado', 3, 'Conforme: "O salário muda conforme a capacidade." 能力（　）給料が変わる。', ['に応じて', 'をめぐって', 'にかけては', 'をきっかけに'], T2, ['De acordo com: に応じて.']),
  form(L2, 'guiado', 4, 'Antes de substantivo: "o problema em torno da nova lei" = 新しい法律（　）問題.', 'をめぐる', ['をめぐって', 'にめぐる'], T2, ['をめぐって → をめぐる + substantivo.']),
  S(L2, 'livre', 1, 'Escreva em japonês: "Em matéria de matemática, ela não perde para ninguém." (matemática = 数学)', '数学にかけては、彼女はだれにも負けません。', 'すうがくにかけては、かのじょはだれにもまけません。', {
    alts: ['数学にかけては、彼女は誰にも負けません。', '数学にかけては、彼女はだれにも負けない。', 'すうがくにかけては、かのじょはだれにもまけない。', '数学にかけては彼女はだれにも負けません。'],
    wrong: ['数学をめぐって、彼女はだれにも負けません。', 'すうがくをめぐって、かのじょはだれにもまけません。'], targets: T2, hints: ['Habilidade: にかけては.'],
  }),
  S(L2, 'producao', 1, 'Escreva em japonês: "Mudamos a quantidade de comida conforme o pedido do cliente."', 'お客様の希望に応じて、料理の量を変えます。', 'おきゃくさまのきぼうにおうじて、りょうりのりょうをかえます。', {
    alts: ['お客様の注文に応じて、料理の量を変えます。', 'おきゃくさまのちゅうもんにおうじて、りょうりのりょうをかえます。', 'お客さんの注文に応じて、料理の量を変えます。', 'お客さんの希望に応じて、料理の量を変えます。', 'おきゃくさんのきぼうにおうじて、りょうりのりょうをかえます。', 'お客様の希望に応じて料理の量を変えます。', 'お客様のご希望に応じて、料理の量を変えます。'],
    wrong: ['お客様の希望をめぐって、料理の量を変えます。'], targets: T2, hints: ['De acordo com: に応じて.'],
  }),
  S(L2, 'producao', 2, 'Escreva em japonês: "O debate em torno do parque continua."', '公園をめぐる議論が続いています。', 'こうえんをめぐるぎろんがつづいています。', {
    alts: ['公園をめぐって、議論が続いています。', 'こうえんをめぐって、ぎろんがつづいています。', '公園をめぐる議論が続いている。', '公園をめぐって議論が続いている。'],
    wrong: ['公園にかけては、議論が続いています。'], targets: T2, hints: ['Antes de substantivo: をめぐる.'],
  }),
  read(L2, 'avaliacao', 1, 'text-m7-02-debate', 'Leia o texto. Quais são as duas posições?', ['virar estacionamento ou continuar parque', 'fechar ou abrir a estação', 'aumentar ou baixar impostos', 'construir uma escola ou um hospital'], ['もいれば…もいる = há quem… e há quem….']),
];

// ---------- Lesson 3 ----------
const L3 = 'lesson-m7-03';
const T3 = [g('kkonai')];
const L3_EX: AuthoredExercise[] = [
  pick(L3, 'guiado', 1, 'Impossível (casual): "Loteria não sai nunca." 宝くじなんて、当たり（　）よ。', ['っこない', 'どころか', 'どころではない', 'かねない'], T3, ['Radical + っこない.']),
  pick(L3, 'guiado', 2, 'Não é hora para isso: "Com a prova amanhã, não dá para pensar em festa." あしたは試験だから、パーティー（　）。', ['どころではない', 'どころか', 'っこない', 'ものの'], T3, ['Situação urgente impede: どころではない.']),
  pick(L3, 'guiado', 3, 'O oposto: "Longe de melhorar, piorei." よくなる（　）、もっと悪くなった。', ['どころか', 'どころではなく', 'っこなく', 'ものの'], T3, ['O real é o oposto: どころか.']),
  form(L3, 'guiado', 4, 'Transforme com っこない: 子どもにこの問題が（わかる）。', 'わかりっこない', ['わかるっこない', 'わかっこない'], T3, ['Radical わかり + っこない.']),
  S(L3, 'livre', 1, 'Diga a um amigo, em japonês casual: "Sozinho você não vai conseguir de jeito nenhum." (sozinho = 一人で)', '一人でできっこないよ。', 'ひとりでできっこないよ。', {
    alts: ['一人でできっこない。', 'ひとりでできっこない。', '一人じゃできっこないよ。', 'ひとりじゃできっこないよ。', '一人でなんてできっこないよ。'],
    wrong: ['一人でできるっこないよ。', 'ひとりでできるっこないよ。'], targets: T3, hints: ['できる → でき + っこない.'],
  }),
  S(L3, 'producao', 1, 'Escreva em japonês: "Estou tão ocupado que nem dá para pensar em viagem."', '忙しくて、旅行どころではありません。', 'いそがしくて、りょこうどころではありません。', {
    alts: ['忙しくて旅行どころではない。', 'いそがしくてりょこうどころではない。', '忙しくて、旅行どころじゃない。', 'いそがしくて、りょこうどころじゃない。', '忙しすぎて、旅行どころではありません。'],
    wrong: ['忙しくて、旅行どころかありません。', 'いそがしくて、りょこうどころかありません。'], targets: T3, hints: ['Substantivo + どころではない.'],
  }),
  S(L3, 'producao', 2, 'Escreva em japonês: "Longe de economizar, gastei mais." (economizar = 節約する; gastar = お金を使う)', '節約するどころか、もっとお金を使ってしまった。', 'せつやくするどころか、もっとおかねをつかってしまった。', {
    alts: ['節約するどころか、もっとお金を使った。', 'せつやくするどころか、もっとおかねをつかった。', '節約どころか、もっとお金を使ってしまった。', 'せつやくどころか、もっとおかねをつかってしまった。', '節約するどころか、もっとお金を使ってしまいました。'],
    wrong: ['節約するどころではない、もっとお金を使ってしまった。'], targets: T3, hints: ['O oposto aconteceu: どころか.'],
  }),
  read(L3, 'avaliacao', 1, 'text-m7-03-perna', 'Leia o diálogo. O que significa 走るどころか、歩くのも大変?', ['até andar é difícil, quanto mais correr', 'ela prefere correr a andar', 'ela corre melhor do que anda', 'ela vai voltar a correr logo'], ['どころか = longe de….']),
];

// ---------- Lesson 4 ----------
const L4 = 'lesson-m7-04';
const T4 = [g('zaru-wo-enai')];
const L4_EX: AuthoredExercise[] = [
  pick(L4, 'guiado', 1, 'Sem escolha: "Por causa do tufão, tivemos que cancelar." 台風で、中止（　）。', ['せざるを得なかった', 'せずにはいられなかった', 'しかねなかった', 'しっこなかった'], T4, ['Obrigação externa: せざるを得ない.']),
  pick(L4, 'guiado', 2, 'Impulso: "Não consegui segurar o choro." 泣か（　）。', ['ずにはいられなかった', 'ざるを得なかった', 'ないかねた', 'っこなかった'], T4, ['Impulso: ずにはいられない.']),
  pick(L4, 'guiado', 3, 'Atendimento: "Não podemos responder a essa pergunta." その質問にはお答え（　）。', ['しかねます', 'しかねません', 'せざるを得ません', 'しっこないです'], T4, ['Recusa educada: かねる.']),
  pick(L4, 'guiado', 4, 'Risco: "Desse jeito, é capaz de causar um acidente." このままでは事故を起こし（　）。', ['かねない', 'かねる', 'っこない', 'ざるを得る'], T4, ['Algo ruim pode acontecer: かねない.']),
  S(L4, 'livre', 1, 'Escreva em japonês, usando ざるを得ない: "O trem parou, então não tive escolha senão ir de táxi."', '電車が止まったので、タクシーで行かざるを得ませんでした。', 'でんしゃがとまったので、タクシーでいかざるをえませんでした。', {
    alts: ['電車が止まったので、タクシーで行かざるを得なかった。', 'でんしゃがとまったので、タクシーでいかざるをえなかった。', '電車が止まったから、タクシーで行かざるを得なかった。', '電車が止まって、タクシーで行かざるを得ませんでした。'],
    wrong: ['電車が止まったので、タクシーで行かずにはいられませんでした。', 'でんしゃがとまったので、タクシーでいかずにはいられませんでした。'], targets: T4, hints: ['Sem escolha: 行かざるを得ない.'],
  }),
  S(L4, 'producao', 1, 'Escreva em japonês: "Se você se esforçar demais, é capaz de ficar doente." (esforçar demais = 無理をする)', '無理をすると、病気になりかねません。', 'むりをすると、びょうきになりかねません。', {
    alts: ['無理をすると、病気になりかねない。', 'むりをすると、びょうきになりかねない。', 'そんなに無理をすると、病気になりかねません。', '無理をしたら、病気になりかねません。', '無理をすると病気になりかねない。'],
    wrong: ['無理をすると、病気になりかねます。', 'むりをすると、びょうきになりかねます。'], targets: T4, hints: ['Algo ruim pode acontecer: かねない (forma negativa).'],
  }),
  S(L4, 'producao', 2, 'Escreva em japonês, usando ずにはいられない: "Vendo a notícia, não consegui deixar de chorar." (notícia = ニュース)', 'そのニュースを見て、泣かずにはいられませんでした。', 'そのニュースをみて、なかずにはいられませんでした。', {
    alts: ['ニュースを見て、泣かずにはいられませんでした。', 'ニュースをみて、なかずにはいられませんでした。', 'そのニュースを見て、泣かずにはいられなかった。', 'ニュースを見て泣かずにはいられなかった。'],
    wrong: ['そのニュースを見て、泣かざるを得ませんでした。'], targets: T4, hints: ['Impulso: 泣かずにはいられない.'],
  }),
  read(L4, 'avaliacao', 1, 'text-m7-04-aviso', 'Leia o aviso. O que significa 窓口ではお答えしかねます?', ['o guichê não pode responder', 'o guichê vai responder', 'é obrigatório perguntar no guichê', 'o guichê está fechado'], ['かねる = não poder (recusa educada).']),
];

// ---------- Lesson 5 ----------
const L5 = 'lesson-m7-05';
const T5 = [g('nimo-kakawarazu')];
const L5_EX: AuthoredExercise[] = [
  pick(L5, 'guiado', 1, 'Contra a expectativa (escrito): "Apesar da chuva, muita gente veio." 雨（　）、たくさんの人が来た。', ['にもかかわらず', 'ものの', 'どころか', 'をきっかけに'], T5, ['Substantivo + にもかかわらず.']),
  pick(L5, 'guiado', 2, 'Admite e limita: "Comprei o violão, mas quase não toco." ギターを買った（　）、ほとんど弾いていない。', ['ものの', 'にもかかわらず', 'どころか', 'っこない'], T5, ['Fato + limitação: ものの.']),
  pick(L5, 'guiado', 3, 'Qual frase está ERRADA?', ['雨にもかかわらず、来てください。', '雨にもかかわらず、試合は行われた。', '高いものの、品質はいい。', '努力したにもかかわらず、失敗した。'], T5, ['Depois de にもかかわらず não vem pedido.']),
  form(L5, 'guiado', 4, 'Complete: この店は（便利）ものの、値段が高い。', 'べんりな', ['べんり', 'べんりだ'], T5, ['Adjetivo な + な + ものの.'], { kanji: '便利な' }),
  S(L5, 'livre', 1, 'Escreva em japonês formal: "Apesar do esforço, não consegui atingir a meta."', '努力したにもかかわらず、目標を達成できませんでした。', 'どりょくしたにもかかわらず、もくひょうをたっせいできませんでした。', {
    alts: ['努力したにもかかわらず、目標を達成できなかった。', 'どりょくしたにもかかわらず、もくひょうをたっせいできなかった。', '努力にもかかわらず、目標を達成できませんでした。', 'どりょくにもかかわらず、もくひょうをたっせいできませんでした。'],
    wrong: ['努力したにもかかわらず、目標を達成してください。'], targets: T5, hints: ['Verbo na forma た + にもかかわらず.'],
  }),
  S(L5, 'producao', 1, 'Escreva em japonês: "Comprei um livro, mas ainda não li." (use ものの)', '本を買ったものの、まだ読んでいません。', 'ほんをかったものの、まだよんでいません。', {
    alts: ['本を買ったものの、まだ読んでいない。', 'ほんをかったものの、まだよんでいない。', '本は買ったものの、まだ読んでいません。', 'ほんはかったものの、まだよんでいません。'],
    wrong: ['本を買うものの、まだ読んでいません。', 'ほんをかうものの、まだよんでいません。'], targets: T5, hints: ['Fato no passado + ものの.'],
  }),
  S(L5, 'producao', 2, 'Escreva em japonês: "Apesar de ser domingo, a loja estava vazia." (estar vazia = すいている)', '日曜日にもかかわらず、店はすいていました。', 'にちようびにもかかわらず、みせはすいていました。', {
    alts: ['日曜日にもかかわらず、店はすいていた。', 'にちようびにもかかわらず、みせはすいていた。', '日曜日にもかかわらず、店は空いていました。', '日曜日なのにもかかわらず、店はすいていました。', '日曜日にもかかわらず、お店はすいていました。'],
    wrong: ['日曜日だにもかかわらず、店はすいていました。', 'にちようびだにもかかわらず、みせはすいていました。'], targets: T5, hints: ['Substantivo direto + にもかかわらず (sem だ).'],
  }),
  read(L5, 'avaliacao', 1, 'text-m7-05-meta', 'Leia o texto. O que a pessoa admite com ものの?', ['que não passou', 'que não estudou', 'que desistiu', 'que passou']),
];

// ---------- Prova 7.1 ----------
const P = 'exam-m7-1';
const P_MC: AuthoredExercise[] = [
  pick(P, 'prova', 1, 'Complete: 留学（　）、考え方が大きく変わった。', ['をきっかけに', 'に応じて', 'にかけては', 'どころか'], [g('kikkake-ni')]),
  pick(P, 'prova', 2, 'Complete: アンケートの結果（　）、新しい商品を作った。', ['に基づいて', 'をめぐって', 'どころか', 'にかけては'], [g('kikkake-ni')]),
  pick(P, 'prova', 3, 'Complete: 歌（　）、彼女はクラスで一番だ。', ['にかけては', 'をめぐって', 'に応じて', 'に際して'], [g('wo-megutte')]),
  pick(P, 'prova', 4, 'Complete: 子どもが熱を出して、仕事（　）。', ['どころではなかった', 'どころかだった', 'っこなかった', 'かねなかった'], [g('kkonai')]),
  pick(P, 'prova', 5, 'Complete: 社長の命令だから、やら（　）。', ['ざるを得ない', 'ずにはいられない', 'っこない', 'かねる'], [g('zaru-wo-enai')]),
  pick(P, 'prova', 6, 'Complete: その件については、わたしからはお答えし（　）。', ['かねます', 'かねません', 'っこないです', 'ざるを得ません'], [g('zaru-wo-enai')]),
  pick(P, 'prova', 7, 'Complete: 薬を飲んだ（　）、熱が下がらない。', ['にもかかわらず', 'をきっかけに', 'に応じて', 'に際して'], [g('nimo-kakawarazu')]),
];
const P_TF: AuthoredExercise[] = [
  tf(P, 8, 'に際して é formal e serve para momentos importantes, como 出発に際して.', true, [g('kikkake-ni')]),
  tf(P, 9, 'をめぐって é usado com qualquer verbo, como 天気をめぐって話した.', false, [g('wo-megutte')]),
  tf(P, 10, 'しかねない significa "não pode fazer".', false, [g('zaru-wo-enai')]),
  tf(P, 11, 'A forma de する com ざるを得ない é せざるを得ない.', true, [g('zaru-wo-enai')]),
  tf(P, 12, 'Depois de にもかかわらず pode vir um pedido: 雨にもかかわらず、来てください.', false, [g('nimo-kakawarazu')]),
];
const fill = (n: number, sentence: string, pt: string, answer: string, wrong: string[], gram: string, kanji?: string) =>
  form(P, 'prova', n, `Complete com a forma certa: ${sentence} (${pt})`, answer, wrong, [g(gram)], [], kanji ? { kanji } : {});
const P_FILL: AuthoredExercise[] = [
  fill(13, 'こんな問題、子どもに（解ける）っこない。', 'Uma criança nunca vai resolver um problema destes.', 'とけ', ['とける', 'とけて'], 'kkonai', '解け'),
  fill(14, 'あの話を聞いたら、（笑う）ずにはいられない。', 'Ouvindo aquela história, não dá para não rir.', 'わらわ', ['わらう', 'わらい'], 'zaru-wo-enai', '笑わ'),
  fill(15, '体調が悪いので、（休む）ざるを得ない。', 'Estou mal, não tenho escolha senão faltar.', 'やすま', ['やすむ', 'やすみ'], 'zaru-wo-enai', '休ま'),
  fill(16, '（静かです）ものの、駅から遠い。', 'É tranquilo, mas fica longe da estação.', 'しずかな', ['しずか', 'しずかだ'], 'nimo-kakawarazu', '静かな'),
];
const P_TRAD: AuthoredExercise[] = [
  S(P, 'prova', 17, 'Traduza: "Comecei a cozinhar por causa do meu casamento." (casamento = 結婚)', '結婚をきっかけに、料理を始めました。', 'けっこんをきっかけに、りょうりをはじめました。', {
    alts: ['結婚をきっかけに料理を始めました。', 'けっこんをきっかけにりょうりをはじめました。', '結婚をきっかけに、料理を始めた。', '結婚をきっかけにして、料理を始めました。'], wrong: ['結婚に際して、料理を始めました。'], targets: [g('kikkake-ni')],
  }),
  S(P, 'prova', 18, 'Traduza: "O preço muda conforme a estação do ano." (estação = 季節)', '季節に応じて値段が変わります。', 'きせつにおうじてねだんがかわります。', {
    alts: ['季節に応じて、値段が変わります。', 'きせつにおうじて、ねだんがかわります。', '季節に応じて値段が変わる。', '値段は季節に応じて変わります。'], wrong: ['季節をめぐって値段が変わります。'], targets: [g('wo-megutte')],
  }),
  S(P, 'prova', 19, 'Traduza (casual): "Não vai dar tempo de jeito nenhum." (dar tempo = 間に合う)', '間に合いっこないよ。', 'まにあいっこないよ。', {
    alts: ['間に合いっこない。', 'まにあいっこない。', 'もう間に合いっこないよ。', 'もうまにあいっこないよ。'], wrong: ['間に合うっこないよ。', 'まにあうっこないよ。'], targets: [g('kkonai')],
  }),
  S(P, 'prova', 20, 'Traduza: "Se continuar assim, a empresa é capaz de falir." (falir = つぶれる)', 'このままでは、会社がつぶれかねません。', 'このままでは、かいしゃがつぶれかねません。', {
    alts: ['このままでは会社がつぶれかねない。', 'このままではかいしゃがつぶれかねない。', 'このままだと、会社がつぶれかねません。', 'このままでは、会社がつぶれかねない。'], wrong: ['このままでは、会社がつぶれかねます。', 'このままでは、かいしゃがつぶれかねます。'], targets: [g('zaru-wo-enai')],
  }),
  S(P, 'prova', 21, 'Traduza: "Apesar de ser feriado, ele foi trabalhar." (feriado = 休日)', '休日にもかかわらず、彼は仕事に行きました。', 'きゅうじつにもかかわらず、かれはしごとにいきました。', {
    alts: ['休日にもかかわらず、彼は仕事に行った。', 'きゅうじつにもかかわらず、かれはしごとにいった。', '休みの日にもかかわらず、彼は仕事に行きました。', '休日にもかかわらず、彼は会社に行きました。'], wrong: ['休日だにもかかわらず、彼は仕事に行きました。'], targets: [g('nimo-kakawarazu')],
  }),
  read(P, 'prova', 22, 'text-m7-04-aviso', 'Leia o aviso. O que significa 中止せざるを得なくなりました?', ['não houve escolha senão cancelar', 'decidiram cancelar por vontade própria', 'talvez cancelem', 'o festival vai continuar']),
];

export function buildM7a() {
  const lessons = [
    lessonItem('M7', L1, 1, 'をきっかけに, に基づいて, に際して', ['Dizer o que deu início a uma mudança, a base de algo e o momento formal.'],
      [uid('text-m7-01-comeco'), g('kikkake-ni'), ...['kikkake', 'kisoku', 'jijitsu', 'keiyaku', 'shuppatsu'].map(v)], L1_EX, [uid('exam-n3-simulado')]),
    lessonItem('M7', L2, 2, 'をめぐって, にかけては, に応じて', ['Falar do assunto de um debate, elogiar uma habilidade e dizer "conforme".'],
      [uid('text-m7-02-debate'), g('wo-megutte'), ...['giron', 'isan', 'nouryoku', 'kyuuryou', 'kibou'].map(v)], L2_EX, [uid(L1)]),
    lessonItem('M7', L3, 3, 'っこない, どころではない, どころか', ['Dizer que algo é impossível, que não é hora para algo e que aconteceu o oposto.'],
      [uid('text-m7-03-perna'), g('kkonai'), ...['takarakuji', 'ataru', 'kanzen', 'kossetsu'].map(v)], L3_EX, [uid(L2)]),
    lessonItem('M7', L4, 4, 'ざるを得ない, ずにはいられない, かねない', ['Dizer que não há escolha, que não dá para segurar um impulso, que algo ruim pode acontecer e recusar com かねる.'],
      [uid('text-m7-04-aviso'), g('zaru-wo-enai'), ...['chuushi', 'kandou', 'jiko', 'muri'].map(v)], L4_EX, [uid(L3)]),
    lessonItem('M7', L5, 5, 'にもかかわらず, ものの', ['Dizer "apesar de" e "embora" em textos e falas formais.'],
      [uid('text-m7-05-meta'), g('nimo-kakawarazu'), ...['doryoku', 'mokuhyou', 'tassei', 'kanou'].map(v)], L5_EX, [uid(L4)]),
  ];
  const exam = examItem(P, 'Prova 7.1: lições 1 a 5', 'M7', [uid(L5)], [
    ['escolha', 'GRAMMAR_READING', 'Parte 1: múltipla escolha', 5, P_MC],
    ['vf', 'GRAMMAR_READING', 'Parte 2: verdadeiro ou falso', 3, P_TF],
    ['completar', 'PRODUCTION', 'Parte 3: complete com a forma certa', 6, P_FILL],
    ['traducao', 'PRODUCTION', 'Parte 4: tradução e leitura', 16, P_TRAD],
  ], 'Prova interna do Michi, no formato das provas de revisão das apostilas. O mínimo de 70% por parte é uma regra do curso, não uma nota do JLPT.');
  const exercises = [...L1_EX, ...L2_EX, ...L3_EX, ...L4_EX, ...L5_EX, ...P_MC, ...P_TF, ...P_FILL, ...P_TRAD];
  return { lessons, exercises, exam, texts: TEXTS_M7A };
}
