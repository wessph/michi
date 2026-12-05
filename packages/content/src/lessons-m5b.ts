// M5 (N4) lessons 6–11 and Prova 5.2: すぎる/やすい/にくい, し and ので, giving and receiving (objects and actions),
// imperative and prohibition, the ば conditional. Sentences are original; reviewed by Claude, Gemini and Groq as teachers.
import type { TextItem } from '@michi/contract';
import { examItem, form, lessonItem, pick, read, sentN as S, tf } from './authoring.ts';
import { q, text } from './lessons.ts';
import { grammarId as g, vocabId as v } from './lexicon.ts';
import { uid, type AuthoredExercise } from './lib.ts';

export const TEXTS_M5B: TextItem[] = [
  text('text-m5-06-celular', 'Leitura: o celular novo', 'SHORT_80',
    '新しいスマホを買いました。画面が大きいので、字が読みやすいです。でも、少し重すぎます。使い方はわかりにくいです。',
    'あたらしいスマホをかいました。がめんがおおきいので、じがよみやすいです。でも、すこしおもすぎます。つかいかたはわかりにくいです。',
    'Comprei um celular novo. Como a tela é grande, as letras são fáceis de ler. Mas ele é um pouco pesado demais. O modo de usar é difícil de entender.',
    [q('q1', 'O que é fácil no celular novo?', ['ler as letras', 'carregar no bolso', 'aprender a usar'], '字が読みやすいです。'),
     q('q2', 'Qual é o problema dele?', ['é pesado demais', 'a tela é pequena', 'é caro demais'], '少し重すぎます。')]),
  text('text-m5-07-apartamento', 'Situação: escolhendo o apartamento', 'DIALOGUE',
    'マリア：このアパートはどうですか。\nたなか：駅に近いし、家賃も安いし、いいですね。\nマリア：でも、部屋がせまいので、ちょっと…。\nたなか：じゃあ、もう一つの方を見ましょう。',
    'マリア：このアパートはどうですか。\nたなか：えきにちかいし、やちんもやすいし、いいですね。\nマリア：でも、へやがせまいので、ちょっと…。\nたなか：じゃあ、もうひとつのほうをみましょう。',
    'Maria: Que tal este apartamento?\nTanaka: É perto da estação, o aluguel é barato… é bom, né.\nMaria: Mas o quarto é apertado, então…\nTanaka: Então vamos ver o outro.',
    [q('q1', 'O que o Tanaka gosta no apartamento?', ['é perto da estação e barato', 'é espaçoso', 'é novo'], '駅に近いし、家賃も安いし'),
     q('q2', 'Por que a Maria hesita?', ['o quarto é apertado', 'é longe da estação', 'é caro'], '部屋がせまいので')]),
  text('text-m5-08-aniversario', 'Leitura: o meu aniversário', 'SHORT_80',
    'きのうはわたしのたんじょうびでした。母は花をくれました。妹にはチョコレートをもらいました。わたしは二人にケーキをあげました。',
    'きのうはわたしのたんじょうびでした。ははははなをくれました。いもうとにはチョコレートをもらいました。わたしはふたりにケーキをあげました。',
    'Ontem foi o meu aniversário. Minha mãe me deu flores. Da minha irmã mais nova, ganhei chocolate. Eu dei bolo para as duas.',
    [q('q1', 'O que a irmã deu?', ['chocolate', 'flores', 'bolo'], '妹にはチョコレートをもらいました。'),
     q('q2', 'O que a pessoa deu às duas?', ['bolo', 'chocolate', 'flores'], 'わたしは二人にケーキをあげました。')]),
  text('text-m5-09-mudanca', 'Leitura: o dia da mudança', 'SHORT_80',
    '先週、引っ越しました。友だちが二人来て、手伝ってくれました。父には車を貸してもらいました。わたしは友だちに晩ごはんを作ってあげました。',
    'せんしゅう、ひっこしました。ともだちがふたりきて、てつだってくれました。ちちにはくるまをかしてもらいました。わたしはともだちにばんごはんをつくってあげました。',
    'Na semana passada, eu me mudei. Dois amigos vieram e me ajudaram. Meu pai me emprestou o carro. Eu fiz o jantar para os amigos.',
    [q('q1', 'O que o pai fez?', ['emprestou o carro', 'ajudou a carregar', 'fez o jantar'], '父には車を貸してもらいました。'),
     q('q2', 'O que a pessoa fez pelos amigos?', ['fez o jantar', 'emprestou o carro', 'deu presentes'], '晩ごはんを作ってあげました。')]),
  text('text-m5-10-placas', 'Leitura: placas e avisos', 'NOTICE_250',
    '【止まれ】\n【ここに車を止めるな】\n【さわるな　あぶない】\n公園のルール：花を取らないでください。',
    '【とまれ】\n【ここにくるまをとめるな】\n【さわるな　あぶない】\nこうえんのルール：はなをとらないでください。',
    '[Pare]\n[Não estacione aqui]\n[Não toque: perigo]\nRegra do parque: por favor, não arranque as flores.',
    [q('q1', 'O que a segunda placa proíbe?', ['estacionar aqui', 'entrar aqui', 'correr aqui'], 'ここに車を止めるな'),
     q('q2', 'Qual aviso é educado (não é ordem direta)?', ['o das flores', 'o 止まれ', 'o さわるな'], '〜ないでください é pedido educado.')]),
  text('text-m5-11-conselho', 'Situação: um conselho', 'DIALOGUE',
    'マリア：日本語が上手になりたいんですが、どうすればいいですか。\n先生：毎日すこしずつ練習すれば、だいじょうぶですよ。\nマリア：時間がなければ？\n先生：電車の中でアニメを見れば、いい練習になりますよ。',
    'マリア：にほんごがじょうずになりたいんですが、どうすればいいですか。\nせんせい：まいにちすこしずつれんしゅうすれば、だいじょうぶですよ。\nマリア：じかんがなければ？\nせんせい：でんしゃのなかでアニメをみれば、いいれんしゅうになりますよ。',
    'Maria: Quero ficar boa em japonês. O que eu devo fazer?\nProfessor: Se praticar um pouco todos os dias, vai dar tudo certo.\nMaria: E se eu não tiver tempo?\nProfessor: Se assistir anime no trem, já é um bom treino.',
    [q('q1', 'Qual é o primeiro conselho do professor?', ['praticar um pouco todo dia', 'estudar muitas horas', 'ir ao Japão'], '毎日すこしずつ練習すれば'),
     q('q2', 'E se ela não tiver tempo?', ['assistir anime no trem', 'desistir', 'estudar de madrugada'], '電車の中でアニメを見れば')]),
];

// ---------- Lesson 6 ----------
const L6 = 'lesson-m5-06';
const T6 = [g('sugiru-yasui-nikui')];
const L6_EX: AuthoredExercise[] = [
  pick(L6, 'guiado', 1, 'Comi demais ontem. Complete: きのうは（　）。', ['食べすぎました', '食べるすぎました', '食べにくかったです', '食べやすかったです'], T6, ['Radical + すぎる.']),
  form(L6, 'guiado', 2, 'Escreva "caro demais" a partir de 高い.', 'たかすぎる', ['たかいすぎる', 'たかくすぎる'], T6, ['Adjetivo い: tire o い + すぎる.'], { kanji: '高すぎる' }),
  form(L6, 'guiado', 3, 'Escreva "fácil de ler" a partir de 読む.', 'よみやすい', ['よむやすい', 'よんでやすい'], T6, ['Radical (読み) + やすい.'], { kanji: '読みやすい' }),
  pick(L6, 'livre', 1, 'Este curry é apimentado demais. Complete: このカレーは（　）。', ['辛すぎます', '辛いすぎます', '辛くすぎます', '辛すぎるです'], T6, ['辛い → 辛 + すぎます.']),
  S(L6, 'livre', 2, 'Escreva em japonês: "Esta caneta é fácil de escrever."', 'このペンは書きやすいです。', 'このペンはかきやすいです。', {
    wrong: ['このペンは書くやすいです。', 'このペンはかくやすいです。'], targets: T6, hints: ['書く → 書き + やすい.'],
  }),
  S(L6, 'producao', 1, 'Escreva em japonês: "A letra é pequena e difícil de ler."', '字が小さくて、読みにくいです。', 'じがちいさくて、よみにくいです。', {
    alts: ['字が小さくて読みにくいです。', 'じがちいさくてよみにくいです。', '字が小さいので、読みにくいです。', 'じがちいさいので、よみにくいです。'],
    wrong: ['字が小さくて、読むにくいです。', 'じがちいさくて、よむにくいです。'], targets: T6, hints: ['読む → 読み + にくい.'],
  }),
  S(L6, 'producao', 2, 'Escreva em japonês: "Este quarto é silencioso demais."', 'この部屋はしずかすぎます。', 'このへやはしずかすぎます。', {
    alts: ['この部屋は静かすぎます。', 'このへやは静かすぎます。'], wrong: ['この部屋はしずかなすぎます。', 'このへやはしずかなすぎます。'], targets: T6, hints: ['Adjetivo な: sem な + すぎる.'],
  }),
  S(L6, 'producao', 3, 'Escreva em japonês: "Bebi demais ontem à noite." (ontem à noite = ゆうべ)', 'ゆうべは飲みすぎました。', 'ゆうべはのみすぎました。', {
    alts: ['ゆうべ飲みすぎました。', 'ゆうべのみすぎました。'], wrong: ['ゆうべは飲むすぎました。', 'ゆうべはのむすぎました。'], targets: T6, hints: ['飲む → 飲み + すぎる.'],
  }),
  read(L6, 'avaliacao', 1, 'text-m5-06-celular', 'Leia o texto. Qual é o problema do celular novo?', ['é pesado demais', 'a tela é pequena', 'é caro demais', 'as letras são difíceis de ler'], ['Procure すぎます.']),
];

// ---------- Lesson 7 ----------
const L7 = 'lesson-m5-07';
const T7 = [g('shi-node')];
const L7_EX: AuthoredExercise[] = [
  pick(L7, 'guiado', 1, 'Amanhã é folga, então vou ao cinema. Complete: あしたは休み（　）、映画を見に行きます。', ['なので', 'ので', 'だので', 'のので'], T7, ['Substantivo + な + ので.']),
  pick(L7, 'guiado', 2, 'Liste dois motivos: É barato e perto da estação. Complete: 安い（　）、駅にも近いし、ここにします。', ['し', 'ので', 'から', 'なし'], T7, ['Para listar motivos: 〜し、〜し.']),
  form(L7, 'guiado', 3, 'Complete com ので: "Como estou cansado, vou dormir cedo." 疲れている（　）、早くねます。', 'ので', ['なので', 'のに'], T7, ['Verbo + ので, sem な.']),
  S(L7, 'livre', 1, 'Escreva em japonês: "Como está chovendo, vou ficar em casa."', '雨がふっているので、家にいます。', 'あめがふっているので、いえにいます。', {
    alts: ['雨がふっているので家にいます。', 'あめがふっているのでいえにいます。', '雨なので、家にいます。', 'あめなので、いえにいます。'],
    wrong: ['雨がふっているなので、家にいます。', 'あめがふっているなので、いえにいます。'], targets: T7, hints: ['ふっている + ので.'],
  }),
  S(L7, 'livre', 2, 'Peça com educação, dando o motivo: "Como estou com febre, posso ir embora mais cedo?"', '熱があるので、早く帰ってもいいですか。', 'ねつがあるので、はやくかえってもいいですか。', {
    alts: ['熱があるので早く帰ってもいいですか。', 'ねつがあるのではやくかえってもいいですか。'], wrong: ['熱があるなので、早く帰ってもいいですか。'], targets: T7, hints: ['ので é bom para pedidos educados.'],
  }),
  S(L7, 'producao', 1, 'Explique sua escolha: "O aluguel é barato e é perto da empresa, então vou ficar com este apartamento."', '家賃も安いし、会社にも近いし、このアパートにします。', 'やちんもやすいし、かいしゃにもちかいし、このアパートにします。', {
    alts: ['家賃が安いし、会社に近いし、このアパートにします。', 'やちんがやすいし、かいしゃにちかいし、このアパートにします。'],
    wrong: ['家賃も安いなし、会社にも近いなし、このアパートにします。'], targets: T7, hints: ['〜し、〜し + decisão (〜にします).'],
  }),
  S(L7, 'producao', 2, 'Escreva em japonês: "Como hoje é domingo, a loja está fechada."', 'きょうは日曜日なので、店は休みです。', 'きょうはにちようびなので、みせはやすみです。', {
    alts: ['きょうは日よう日なので、店は休みです。', 'きょうは日曜日なので、店はしまっています。', 'きょうはにちようびなので、みせはしまっています。', 'きょうは日曜日なので、店が閉まっています。'],
    wrong: ['きょうは日曜日ので、店は休みです。', 'きょうはにちようびので、みせはやすみです。'], targets: T7, hints: ['Substantivo + なので.'],
  }),
  read(L7, 'avaliacao', 1, 'text-m5-07-apartamento', 'Leia o diálogo. Por que a Maria hesita?', ['o quarto é apertado', 'é longe da estação', 'o aluguel é caro', 'não tem janela'], ['Procure ので.']),
];

// ---------- Lesson 8 ----------
const L8 = 'lesson-m5-08';
const T8 = [g('ageru-kureru-morau')];
const L8_EX: AuthoredExercise[] = [
  pick(L8, 'guiado', 1, 'Um amigo me deu chocolate. Complete: 友だちがわたしにチョコレートを（　）。', ['くれました', 'あげました', 'もらいました', 'くれてもらいました'], T8, ['Alguém dá para mim: くれる.']),
  pick(L8, 'guiado', 2, 'Eu dei flores para a minha mãe. Complete: わたしは母に花を（　）。', ['あげました', 'くれました', 'もらいました', 'あげてくれました'], T8, ['Eu dou para outra pessoa: あげる.']),
  pick(L8, 'guiado', 3, 'Ganhei um relógio do meu pai. Complete: 父（　）時計をもらいました。', ['に', 'を', 'が', 'で'], T8, ['もらう: a pessoa que dá leva に (ou から).']),
  S(L8, 'livre', 1, 'Escreva em japonês: "Ganhei um livro de um amigo."', '友だちに本をもらいました。', 'ともだちにほんをもらいました。', {
    alts: ['友だちから本をもらいました。', 'ともだちからほんをもらいました。', 'わたしは友だちに本をもらいました。', 'わたしは友だちから本をもらいました。', '友達に本をもらいました。', '友達から本をもらいました。'],
    wrong: ['友だちに本をくれました。', 'ともだちにほんをくれました。'], targets: T8, hints: ['Eu recebo: もらう, quem dá leva に ou から.'],
  }),
  S(L8, 'livre', 2, 'Escreva em japonês: "Minha irmã mais velha me deu uma gravata."', '姉がネクタイをくれました。', 'あねがネクタイをくれました。', {
    alts: ['姉がわたしにネクタイをくれました。', 'あねがわたしにネクタイをくれました。'], wrong: ['姉がネクタイをあげました。', 'あねがネクタイをあげました。'], targets: T8, hints: ['Para mim: くれる.'],
  }),
  S(L8, 'producao', 1, 'Escreva em japonês: "Dei uma lembrança de viagem para o professor." (use あげました)', '先生におみやげをあげました。', 'せんせいにおみやげをあげました。', {
    alts: ['わたしは先生におみやげをあげました。', 'わたしはせんせいにおみやげをあげました。', '先生にお土産をあげました。'],
    wrong: ['先生におみやげをくれました。', 'せんせいにおみやげをくれました。'], targets: T8, hints: ['Eu dou: あげる. Com o professor, no keigo, usaremos さしあげる.'],
  }),
  S(L8, 'producao', 2, 'Conte: "O Tanaka deu flores para a Maria." (você não participa)', 'たなかさんはマリアさんに花をあげました。', 'たなかさんはマリアさんにはなをあげました。', {
    alts: ['たなかさんがマリアさんに花をあげました。', 'たなかさんがマリアさんにはなをあげました。'], wrong: ['たなかさんはマリアさんに花をくれました。', 'たなかさんはマリアさんにはなをくれました。'],
    targets: T8, hints: ['Entre terceiros, para fora de mim: あげる.'],
  }),
  read(L8, 'avaliacao', 1, 'text-m5-08-aniversario', 'Leia o texto. O que a irmã mais nova deu?', ['chocolate', 'flores', 'bolo', 'um relógio'], ['Procure 妹に…もらいました.']),
];

// ---------- Lesson 9 ----------
const L9 = 'lesson-m5-09';
const T9 = [g('te-ageru-kureru-morau')];
const L9_EX: AuthoredExercise[] = [
  pick(L9, 'guiado', 1, 'Um amigo me ajudou com a lição. Complete: 友だちが宿題を（　）。', ['手伝ってくれました', '手伝ってあげました', '手伝ってもらいました', '手伝いくれました'], T9, ['Alguém fez por mim: てくれる.']),
  pick(L9, 'guiado', 2, 'Um funcionário da estação me ensinou o caminho (eu recebi o favor). Complete: 駅の人に道を（　）。', ['教えてもらいました', '教えてくれました', '教えてあげました', '教えもらいました'], T9, ['Quem recebe é o sujeito: てもらう; quem faz leva に.']),
  form(L9, 'guiado', 3, 'Peça a um amigo, de modo educado: "Pode me emprestar?" Escreva 貸す na forma てくれませんか.', 'かしてくれませんか', ['かしくれませんか', 'かってくれませんか', 'かしてもらいませんか'], T9, ['貸す → 貸して + くれませんか.'], { kanji: '貸してくれませんか' }),
  S(L9, 'livre', 1, 'Peça a um desconhecido: "Com licença, pode tirar uma foto para mim?"', 'すみません、写真をとってくれませんか。', 'すみません、しゃしんをとってくれませんか。', {
    alts: ['すみません、写真をとってもらえませんか。', 'すみません、しゃしんをとってもらえませんか。', 'すみません、写真をとってください。', 'すみません、しゃしんをとってください。', 'すみません、写真を撮ってくれませんか。', 'すみません、写真を撮ってもらえませんか。'],
    wrong: ['すみません、写真をとってあげませんか。', 'すみません、しゃしんをとってあげませんか。'], targets: T9, hints: ['Pedido: 〜てくれませんか ou 〜てもらえませんか.'],
  }),
  S(L9, 'livre', 2, 'Escreva em japonês: "Meu pai consertou a minha bicicleta (para mim)."', '父がじてんしゃを直してくれました。', 'ちちがじてんしゃをなおしてくれました。', {
    alts: ['父がわたしのじてんしゃを直してくれました。', 'ちちがわたしのじてんしゃをなおしてくれました。', '父が自転車を直してくれました。'],
    wrong: ['父がじてんしゃを直してもらいました。', 'ちちがじてんしゃをなおしてもらいました。'], targets: T9, hints: ['O pai fez por mim: てくれる.'],
  }),
  S(L9, 'producao', 1, 'Escreva em japonês: "Li um livro para a minha irmã mais nova."', '妹に本を読んであげました。', 'いもうとにほんをよんであげました。', {
    alts: ['わたしは妹に本を読んであげました。', 'わたしはいもうとにほんをよんであげました。'], wrong: ['妹に本を読んでくれました。', 'いもうとにほんをよんでくれました。'], targets: T9, hints: ['Eu fiz por alguém: てあげる.'],
  }),
  S(L9, 'producao', 2, 'Escreva em japonês, do seu ponto de vista: "O professor me explicou de novo." (receber o favor: てもらう)', '先生にもう一度説明してもらいました。', 'せんせいにもういちどせつめいしてもらいました。', {
    alts: ['先生にもういちど説明してもらいました。', 'わたしは先生にもう一度説明してもらいました。'], wrong: ['先生がもう一度説明してもらいました。', 'せんせいがもういちどせつめいしてもらいました。'],
    targets: T9, hints: ['Com てもらう, o professor leva に.'],
  }),
  S(L9, 'producao', 3, 'Agradeça de modo casual a um amigo: "Obrigado por me levar até a estação." (levar alguém = 送る; use てくれて + ありがとう)', '駅まで送ってくれて、ありがとう。', 'えきまでおくってくれて、ありがとう。', {
    alts: ['駅まで送ってくれてありがとう。', 'えきまでおくってくれてありがとう。'], wrong: ['駅まで送ってもらって、ありがとう。'], targets: T9, hints: ['〜てくれて、ありがとう = obrigado por fazer isso por mim.'],
  }),
  read(L9, 'avaliacao', 1, 'text-m5-09-mudanca', 'Leia o texto. O que o pai fez?', ['emprestou o carro', 'ajudou a carregar', 'fez o jantar', 'achou o apartamento'], ['Procure 父には…もらいました.']),
];

// ---------- Lesson 10 ----------
const L10 = 'lesson-m5-10';
const T10 = [g('meireikei')];
const L10_EX: AuthoredExercise[] = [
  pick(L10, 'guiado', 1, 'Qual é o imperativo de 行く?', ['行け', '行きろ', '行くろ', '行こう'], T10, ['Grupo 5: u → e.']),
  pick(L10, 'guiado', 2, 'Qual é o imperativo de 食べる?', ['食べろ', '食べれ', '食べけ', '食べよう'], T10, ['Grupo 1: る → ろ.']),
  form(L10, 'guiado', 3, 'Escreva a proibição ("não faça") de さわる.', 'さわるな', ['さわらな', 'さわれな', 'さわらないな'], T10, ['Forma de dicionário + な.']),
  form(L10, 'livre', 1, 'Escreva o imperativo de する.', 'しろ', ['すれ', 'しれ', 'すろ'], T10, ['Irregular.']),
  form(L10, 'livre', 2, 'Escreva o imperativo de 来る (em hiragana).', 'こい', ['きろ', 'くれ', 'これ'], T10, ['Irregular: こい.']),
  pick(L10, 'producao', 1, 'Você quer pedir com educação para não tocarem numa peça do museu. Qual frase usar?', ['さわらないでください。', 'さわるな。', 'さわれ。', 'さわるなさい。'], T10, ['No dia a dia, prefira 〜ないでください.']),
  pick(L10, 'producao', 2, 'Na torcida, você grita "Força!". Qual palavra?', ['がんばれ！', 'がんばるな！', 'がんばろ！', 'がんばれる！'], T10, ['Imperativo de がんばる.']),
  S(L10, 'producao', 3, 'Peça com educação: "Por favor, não estacione o carro aqui."', 'ここに車を止めないでください。', 'ここにくるまをとめないでください。', {
    wrong: ['ここに車を止めるな。', 'ここにくるまをとめるな。'], targets: [...T10, g('jidoushi-tadoushi')], hints: ['Em vez de 止めるな (rude), use 止めないでください.'],
  }),
  read(L10, 'avaliacao', 1, 'text-m5-10-placas', 'Leia as placas. O que a segunda placa proíbe?', ['estacionar aqui', 'entrar aqui', 'correr aqui', 'tirar fotos'], ['止める + な = proibição.']),
];

// ---------- Lesson 11 ----------
const L11 = 'lesson-m5-11';
const T11 = [g('ba-conditional')];
const L11_EX: AuthoredExercise[] = [
  pick(L11, 'guiado', 1, 'Qual é a forma ば de 行く?', ['行けば', '行くば', '行きば', '行ければ'], T11, ['Grupo 5: u → e + ば.']),
  form(L11, 'guiado', 2, 'Escreva a forma ば de 食べる.', 'たべれば', ['たべば', 'たべるば', 'たべければ'], T11, ['Grupo 1: る → れば.'], { kanji: '食べれば' }),
  form(L11, 'guiado', 3, 'Escreva a forma ば de 安い.', 'やすければ', ['やすいば', 'やすいれば', 'やすくば'], T11, ['Adjetivo い: い → ければ.'], { kanji: '安ければ' }),
  form(L11, 'livre', 1, 'Escreva a forma ば de いい.', 'よければ', ['いければ', 'いいば', 'いいれば'], T11, ['いい vira よ: よければ.']),
  S(L11, 'livre', 2, 'Escreva em japonês: "Se tiver tempo, quero ir a Quioto também."', '時間があれば、京都にも行きたいです。', 'じかんがあれば、きょうとにもいきたいです。', {
    alts: ['時間があれば京都にも行きたいです。', 'じかんがあればきょうとにもいきたいです。', '時間があったら、京都にも行きたいです。', 'じかんがあったら、きょうとにもいきたいです。'],
    wrong: ['時間があるば、京都にも行きたいです。', 'じかんがあるば、きょうとにもいきたいです。'], targets: T11, hints: ['ある → あれば.'],
  }),
  S(L11, 'producao', 1, 'Pergunte a um funcionário: "Quero ir à estação. Como faço?"', '駅に行きたいんですが、どうすればいいですか。', 'えきにいきたいんですが、どうすればいいですか。', {
    alts: ['駅に行きたいんですが、どうしたらいいですか。', 'えきにいきたいんですが、どうしたらいいですか。', 'すみません、駅に行きたいんですが、どうすればいいですか。', 'すみません、えきにいきたいんですが、どうすればいいですか。'],
    wrong: ['駅に行きたいんですが、どうするばいいですか。'], targets: [...T11, g('n-desu')], hints: ['する → すれば. 〜んですが introduz o pedido.'],
  }),
  S(L11, 'producao', 2, 'Escreva em japonês: "Se praticar todos os dias, você vai ficar bom."', '毎日練習すれば、上手になります。', 'まいにちれんしゅうすれば、じょうずになります。', {
    alts: ['毎日練習すれば上手になります。', 'まいにちれんしゅうすればじょうずになります。', '毎日練習すれば、上手になりますよ。', 'まいにちれんしゅうすれば、じょうずになりますよ。'],
    wrong: ['毎日練習するば、上手になります。', 'まいにちれんしゅうするば、じょうずになります。'], targets: T11, hints: ['する → すれば.'],
  }),
  S(L11, 'producao', 3, 'Lamente: "Eu devia ter vindo mais cedo." (vir = 来る; use 〜ばよかった)', 'もっと早く来ればよかった。', 'もっとはやくくればよかった。', {
    alts: ['もっと早く来ればよかったです。', 'もっとはやくくればよかったです。'], wrong: ['もっと早く来るばよかった。', 'もっとはやくくるばよかった。'], targets: T11, hints: ['来る → 来れば (くれば) + よかった.'],
  }),
  read(L11, 'avaliacao', 1, 'text-m5-11-conselho', 'Leia o diálogo. O que fazer se não tiver tempo?', ['assistir anime no trem', 'desistir', 'estudar de madrugada', 'ir ao Japão'], ['Procure 見れば.']),
];

// ---------- Prova 5.2 ----------
const P = 'exam-m5-2';
const P_MC: AuthoredExercise[] = [
  pick(P, 'prova', 1, 'Complete: このかばんは（　）。', ['重すぎます', '重いすぎます', '重くすぎます', '重すぎるです'], [g('sugiru-yasui-nikui')]),
  pick(P, 'prova', 2, 'Complete: この字は小さくて（　）。', ['読みにくいです', '読むにくいです', '読みにくいだです', '読んでにくいです'], [g('sugiru-yasui-nikui')]),
  pick(P, 'prova', 3, 'Complete: 休み（　）、家でゆっくりします。', ['なので', 'ので', 'だので', 'し'], [g('shi-node')]),
  pick(P, 'prova', 4, 'Complete: 友だちがわたしに本を（　）。', ['くれました', 'あげました', 'もらいました', 'くださいました'], [g('ageru-kureru-morau')]),
  pick(P, 'prova', 5, 'Complete: わたしは先生に作文を（　）。 (o professor corrigiu para mim)', ['直してもらいました', '直してくれました', '直してあげました', '直しもらいました'], [g('te-ageru-kureru-morau')]),
  pick(P, 'prova', 6, 'Qual é o imperativo de 止まる?', ['止まれ', '止まろ', '止めろ', '止まるな'], [g('meireikei')]),
  pick(P, 'prova', 7, 'Complete: 時間が（　）、行きたいです。', ['あれば', 'あるば', 'あったれば', 'あれれば'], [g('ba-conditional')]),
];
const P_TF: AuthoredExercise[] = [
  tf(P, 8, '読みやすい significa "barato de ler".', false, [g('sugiru-yasui-nikui')]),
  tf(P, 9, 'Quando alguém dá algo para você, o verbo é くれる.', true, [g('ageru-kureru-morau')]),
  tf(P, 10, '行くな significa "não vá".', true, [g('meireikei')]),
  tf(P, 11, 'A forma ば de いい é いければ.', false, [g('ba-conditional')]),
  tf(P, 12, 'ので costuma soar mais objetivo e educado que から.', true, [g('shi-node')]),
];
const fill = (n: number, sentence: string, pt: string, answer: string, wrong: string[], gram: string, kanji?: string) =>
  form(P, 'prova', n, `Complete com a forma certa: ${sentence} (${pt})`, answer, wrong, [g(gram)], [], kanji ? { kanji } : {});
const P_FILL: AuthoredExercise[] = [
  fill(13, 'きのうはおさけを（のむ）すぎました。', 'Ontem bebi demais.', 'のみ', ['のむ', 'のんで'], 'sugiru-yasui-nikui', '飲み'),
  fill(14, 'あしたは雨（だ）ので、家にいます。', 'Amanhã vai chover, então fico em casa.', 'な', ['だ', 'の'], 'shi-node'),
  fill(15, '友だちが駅まで（おくる）くれました。', 'Um amigo me levou até a estação.', 'おくって', ['おくり', 'おくった'], 'te-ageru-kureru-morau', '送って'),
  fill(16, 'まいにち（れんしゅうする）、上手になります。', 'Se praticar todo dia, fica bom.', 'れんしゅうすれば', ['れんしゅうするば', 'れんしゅうしれば'], 'ba-conditional', '練習すれば'),
];
const P_TRAD: AuthoredExercise[] = [
  S(P, 'prova', 17, 'Traduza: "Esta caneta é fácil de escrever."', 'このペンは書きやすいです。', 'このペンはかきやすいです。', { wrong: ['このペンは書くやすいです。'], targets: [g('sugiru-yasui-nikui')] }),
  S(P, 'prova', 18, 'Traduza: "Ganhei flores da minha mãe."', '母に花をもらいました。', 'ははにはなをもらいました。', {
    alts: ['母から花をもらいました。', 'ははからはなをもらいました。'], wrong: ['母に花をくれました。', 'ははにはなをくれました。'], targets: [g('ageru-kureru-morau')],
  }),
  S(P, 'prova', 19, 'Traduza: "Um amigo me ensinou o caminho." (use てくれました)', '友だちが道を教えてくれました。', 'ともだちがみちをおしえてくれました。', {
    alts: ['友だちがわたしに道を教えてくれました。', '友達が道を教えてくれました。'], wrong: ['友だちが道を教えてもらいました。', 'ともだちがみちをおしえてもらいました。'], targets: [g('te-ageru-kureru-morau')],
  }),
  S(P, 'prova', 20, 'Traduza o pedido educado: "Por favor, não corra aqui."', 'ここで走らないでください。', 'ここではしらないでください。', { wrong: ['ここで走るな。', 'ここではしるな。'], targets: [g('meireikei')] }),
  S(P, 'prova', 21, 'Traduza: "Se for barato, vou comprar."', '安ければ、買います。', 'やすければ、かいます。', {
    alts: ['安ければ買います。', 'やすければかいます。', '安かったら、買います。', 'やすかったら、かいます。'], wrong: ['安いば、買います。', 'やすいば、かいます。'], targets: [g('ba-conditional')],
  }),
  read(P, 'prova', 22, 'text-m5-07-apartamento', 'Leia o diálogo. O que o Tanaka gosta no apartamento?', ['é perto da estação e barato', 'é espaçoso', 'é novo', 'tem varanda']),
];

export function buildM5b() {
  const lessons = [
    lessonItem('M5', L6, 6, 'すぎる, やすい e にくい', ['Dizer que algo é demais com すぎる.', 'Dizer que algo é fácil ou difícil de fazer com やすい e にくい.'],
      [uid('text-m5-06-celular'), g('sugiru-yasui-nikui'), ...['karai', 'omoi', 'karui', 'ji-letter', 'michi', 'oboeru', 'setsumei', 'tsukaikata', 'sumaho'].map(v)], L6_EX, [uid('exam-m5-1')]),
    lessonItem('M5', L7, 7, 'し e ので', ['Dar motivos de forma educada com ので.', 'Listar motivos com 〜し、〜し.'],
      [uid('text-m5-07-apartamento'), g('shi-node'), ...['chikai', 'hiroi', 'semai', 'yachin', 'tsukareru-verb', 'apaato', 'kaisha'].map(v)], L7_EX, [uid(L6)]),
    lessonItem('M5', L8, 8, 'Dar e receber coisas: あげる, くれる, もらう', ['Escolher あげる, くれる ou もらう pela direção do presente.', 'Falar da família própria (母, 父, 姉, 兄…).'],
      [uid('text-m5-08-aniversario'), g('ageru-kureru-morau'), ...['ageru', 'kureru', 'morau', 'purezento', 'omiyage', 'haha', 'chichi', 'ane', 'ani', 'imouto', 'otouto', 'chokoreeto', 'nekutai'].map(v)], L8_EX, [uid(L7)]),
    lessonItem('M5', L9, 9, 'Dar e receber ações: てあげる, てくれる, てもらう', ['Contar favores feitos e recebidos.', 'Pedir favores com てくれませんか e てもらえませんか.'],
      [uid('text-m5-09-mudanca'), g('te-ageru-kureru-morau'), ...['oshieru', 'kasu', 'naosu', 'shashin', 'toru-photo', 'shukudai', 'okuru', 'annai'].map(v)], L9_EX, [uid(L8)]),
    lessonItem('M5', L10, 10, 'Imperativo e proibição', ['Reconhecer o imperativo (行け, 食べろ) e a proibição (行くな) em placas, esportes e animes.', 'Trocar por pedidos educados no dia a dia.'],
      [uid('text-m5-10-placas'), g('meireikei'), ...['isogu', 'hashiru', 'sawaru', 'osu', 'ganbaru', 'nigeru', 'kinshi', 'shingou', 'tomare'].map(v)], L10_EX, [uid(L9)]),
    lessonItem('M5', L11, 11, 'Condicional ば', ['Formar o condicional ば com verbos e adjetivos.', 'Pedir conselho com どうすればいいですか e lamentar com 〜ばよかった.'],
      [uid('text-m5-11-conselho'), g('ba-conditional'), ...['renshuu', 'jouzu', 'hareru', 'tenki', 'dousureba'].map(v)], L11_EX, [uid(L10)]),
  ];
  const exam = examItem(P, 'Prova 5.2: lições 6 a 11', 'M5', [uid(L11)], [
    ['escolha', 'GRAMMAR_READING', 'Parte 1: múltipla escolha', 5, P_MC],
    ['vf', 'GRAMMAR_READING', 'Parte 2: verdadeiro ou falso', 3, P_TF],
    ['completar', 'PRODUCTION', 'Parte 3: complete com a forma certa', 6, P_FILL],
    ['traducao', 'PRODUCTION', 'Parte 4: tradução e leitura', 16, P_TRAD],
  ], 'Prova interna do Michi, no formato das provas de revisão das apostilas. O mínimo de 70% por parte é uma regra do curso, não uma nota do JLPT.');
  const exercises = [...L6_EX, ...L7_EX, ...L8_EX, ...L9_EX, ...L10_EX, ...L11_EX, ...P_MC, ...P_TF, ...P_FILL, ...P_TRAD];
  return { lessons, exercises, exam, texts: TEXTS_M5B };
}
