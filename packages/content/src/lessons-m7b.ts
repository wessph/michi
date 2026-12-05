// M7 (N2) lessons 6–11 and Prova 7.2: を問わず / 抜きで / に限って, ものなら / ないことには / としたら / にせよ,
// にすぎない / にほかならない, ものだ × ことだ, につれて / に伴って / つつある, くせに / げ / まい.
// Sentences are original; reviewed by Claude, Gemini and Groq as teachers.
import type { TextItem } from '@michi/contract';
import { examItem, form, lessonItem, pick, read, sentN as S, tf } from './authoring.ts';
import { q, text } from './lessons.ts';
import { grammarId as g, vocabId as v } from './lexicon.ts';
import { uid, type AuthoredExercise } from './lib.ts';

export const TEXTS_M7B: TextItem[] = [
  text('text-m7-06-vaga', 'Aviso: vaga de trabalho', 'NOTICE_250',
    '【スタッフ募集】年齢・性別を問わず、日本語が話せる方を募集しています。経験は問いません。土日に働ける方、大歓迎。なお、面接は履歴書抜きで行います。',
    '【スタッフぼしゅう】ねんれい・せいべつをとわず、にほんごがはなせるかたをぼしゅうしています。けいけんはといません。どにちにはたらけるかた、だいかんげい。なお、めんせつはりれきしょぬきでおこないます。',
    '[Contratamos] Procuramos pessoas que falem japonês, independentemente de idade ou sexo. Não exigimos experiência. Quem puder trabalhar aos sábados e domingos é muito bem-vindo. A entrevista é feita sem currículo.',
    [q('q1', 'Qual é o único requisito?', ['falar japonês', 'ter experiência', 'ser jovem'], '日本語が話せる方を募集しています。'),
     q('q2', 'O que não é preciso levar à entrevista?', ['currículo', 'documento', 'foto'], '面接は履歴書抜きで行います。')]),
  text('text-m7-07-sonho', 'Leitura: o sonho', 'SHORT_80',
    'できるものなら、一年ぐらい日本に住んでみたい。でも、実際に住んでみないことには、本当に合うかどうかわからない。いずれにせよ、まずはお金をためるつもりだ。',
    'できるものなら、いちねんぐらいにほんにすんでみたい。でも、じっさいにすんでみないことには、ほんとうにあうかどうかわからない。いずれにせよ、まずはおかねをためるつもりだ。',
    'Se fosse possível, queria morar mais ou menos um ano no Japão. Mas, sem morar de verdade, não dá para saber se combina comigo. Seja como for, primeiro pretendo juntar dinheiro.',
    [q('q1', 'O que a pessoa gostaria de fazer?', ['morar um ano no Japão', 'trabalhar no Japão para sempre', 'visitar o Japão uma semana'], '一年ぐらい日本に住んでみたい。'),
     q('q2', 'O que ela vai fazer primeiro?', ['juntar dinheiro', 'comprar a passagem', 'pedir demissão'], 'まずはお金をためるつもりだ。')]),
  text('text-m7-08-boato', 'Leitura: o boato', 'SHORT_80',
    'あの会社がつぶれるという話は、噂にすぎない。社長によると、売り上げは去年より増えているそうだ。この誤解の原因は、ネットの古い記事にほかならない。',
    'あのかいしゃがつぶれるというはなしは、うわさにすぎない。しゃちょうによると、うりあげはきょねんよりふえているそうだ。このごかいのげんいんは、ネットのふるいきじにほかならない。',
    'A história de que aquela empresa vai falir não passa de boato. Segundo o presidente, as vendas aumentaram em relação ao ano passado. A causa desse mal-entendido é justamente uma matéria antiga na internet.',
    [q('q1', 'A empresa vai falir?', ['não, é só boato', 'sim, com certeza', 'ninguém sabe'], '噂にすぎない。'),
     q('q2', 'Qual é a causa do mal-entendido?', ['uma matéria antiga na internet', 'o presidente', 'um funcionário'], 'ネットの古い記事にほかならない。')]),
  text('text-m7-09-avo', 'Leitura: a avó conta', 'SHORT_80',
    '祖母はよく「昔は、近所の人とよく野菜を分け合ったものだ」と話す。そして、「人に親切にしてもらったら、お礼を言うものだよ」と教えてくれる。',
    'そぼはよく「むかしは、きんじょのひととよくやさいをわけあったものだ」とはなす。そして、「ひとにしんせつにしてもらったら、おれいをいうものだよ」とおしえてくれる。',
    'Minha avó sempre diz: "Antigamente, a gente dividia muito os legumes com os vizinhos". E me ensina: "Quando alguém é gentil com você, a gente agradece".',
    [q('q1', 'O que a avó fazia antigamente?', ['dividia legumes com os vizinhos', 'plantava arroz', 'vendia legumes'], '近所の人とよく野菜を分け合ったものだ'),
     q('q2', 'Qual é a regra que ela ensina?', ['agradecer quando alguém é gentil', 'não falar com vizinhos', 'sempre dar presentes'], 'お礼を言うものだよ')]),
  text('text-m7-10-cidade', 'Leitura: a cidade muda', 'NOTICE_250',
    'この町では、高齢化が進むにつれて、若者の数が減ってきた。それに伴って、商店街の店も少しずつ閉まりつつある。一方で、空き家を利用した新しいカフェも増えている。',
    'このまちでは、こうれいかがすすむにつれて、わかもののかずがへってきた。それにともなって、しょうてんがいのみせもすこしずつしまりつつある。いっぽうで、あきやをりようしたあたらしいカフェもふえている。',
    'Nesta cidade, à medida que a população envelhece, o número de jovens foi diminuindo. Junto com isso, as lojas da rua comercial estão fechando pouco a pouco. Por outro lado, aumentam os cafés novos em casas vazias.',
    [q('q1', 'O que acontece com as lojas?', ['estão fechando aos poucos', 'estão aumentando', 'mudaram de rua'], '店も少しずつ閉まりつつある。'),
     q('q2', 'O que está aumentando?', ['cafés novos em casas vazias', 'jovens', 'lojas da rua comercial'], '新しいカフェも増えている。')]),
  text('text-m7-11-irmao', 'Situação: o irmão mais novo', 'DIALOGUE',
    'マリア：弟ったら、料理できないくせに、わたしの料理に文句ばかり言うの。\nゆき：うちの兄も同じ。自慢げに話すけど、何もしないんだよね。\nマリア：もう二度と作ってあげるまいって思った。\nゆき：でも、結局また作るんでしょう？',
    'マリア：おとうとったら、りょうりできないくせに、わたしのりょうりにもんくばかりいうの。\nゆき：うちのあにもおなじ。じまんげにはなすけど、なにもしないんだよね。\nマリア：もうにどとつくってあげるまいっておもった。\nゆき：でも、けっきょくまたつくるんでしょう？',
    'Maria: O meu irmão, que nem sabe cozinhar, só reclama da minha comida.\nYuki: O meu irmão mais velho é igual. Fala todo orgulhoso, mas não faz nada.\nMaria: Pensei: nunca mais cozinho para ele.\nYuki: Mas no fim você vai cozinhar de novo, né?',
    [q('q1', 'Do que a Maria reclama?', ['o irmão critica a comida sem saber cozinhar', 'o irmão não come', 'o irmão cozinha mal'], '料理できないくせに、わたしの料理に文句ばかり言うの。'),
     q('q2', 'O que a Maria decidiu?', ['nunca mais cozinhar para ele', 'ensinar o irmão a cozinhar', 'cozinhar todo dia'], 'もう二度と作ってあげるまい')]),
];

// ---------- Lesson 6 ----------
const L6 = 'lesson-m7-06';
const T6 = [g('wo-towazu')];
const L6_EX: AuthoredExercise[] = [
  pick(L6, 'guiado', 1, 'Sem importar: "Qualquer pessoa pode participar, de qualquer idade." 年齢（　）、だれでも参加できます。', ['を問わず', '抜きで', 'に限って', 'に限らず'], T6, ['Independentemente de: を問わず.']),
  pick(L6, 'guiado', 2, 'Sem algo que normalmente tem: "Fui trabalhar sem café da manhã." 朝ご飯（　）、会社に行った。', ['抜きで', 'を問わず', 'に限って', 'にせよ'], T6, ['Sem: 抜きで.']),
  pick(L6, 'guiado', 3, 'Justo na pior hora: "Justo quando estou com pressa, o trem atrasa." 急いでいるとき（　）、電車が遅れる。', ['に限って', 'に限らず', 'を問わず', '抜きで'], T6, ['Azar na hora errada: に限って.']),
  form(L6, 'guiado', 4, 'Complete com a partícula certa: 経験（　）問わず、応募できます。', 'を', ['に', 'が'], T6, ['Substantivo + を問わず.']),
  S(L6, 'livre', 1, 'Escreva em japonês: "Este restaurante está cheio o ano todo, independentemente da estação." (estação = 季節; cheio = 込んでいる)', 'このレストランは季節を問わず、いつも込んでいます。', 'このレストランはきせつをとわず、いつもこんでいます。', {
    alts: ['このレストランは季節を問わずいつも込んでいます。', 'このレストランはきせつをとわずいつもこんでいます。', 'このレストランは季節を問わず、いつも混んでいます。', 'このレストランは季節を問わず、一年中込んでいます。', 'このレストランは季節を問わず、いつも込んでいる。'],
    wrong: ['このレストランは季節に問わず、いつも込んでいます。', 'このレストランはきせつにとわず、いつもこんでいます。'], targets: T6, hints: ['A partícula é を.'],
  }),
  S(L6, 'producao', 1, 'Escreva em japonês: "Sem brincadeira, este é o melhor lámen que já comi." (o melhor que já comi = 今まで食べた中で一番おいしい)', '冗談抜きで、このラーメンは今まで食べた中で一番おいしいです。', 'じょうだんぬきで、このラーメンはいままでたべたなかでいちばんおいしいです。', {
    alts: ['冗談抜きで、このラーメンは今まで食べた中で一番おいしい。', 'じょうだんぬきで、このラーメンはいままでたべたなかでいちばんおいしい。', '冗談抜きで、今まで食べた中でこのラーメンが一番おいしいです。', 'じょうだんぬきで、いままでたべたなかでこのラーメンがいちばんおいしいです。'],
    wrong: ['冗談を問わず、このラーメンは今まで食べた中で一番おいしいです。'], targets: T6, hints: ['Sem brincadeira: 冗談抜きで.'],
  }),
  S(L6, 'producao', 2, 'Reclame: "Justo no dia em que esqueço o guarda-chuva, chove."', '傘を忘れた日に限って、雨が降る。', 'かさをわすれたひにかぎって、あめがふる。', {
    alts: ['傘を忘れた日に限って雨が降る。', 'かさをわすれたひにかぎってあめがふる。', '傘を忘れた日に限って、雨が降ります。', 'かさをわすれたひにかぎって、あめがふります。', '傘を忘れたときに限って、雨が降る。'],
    wrong: ['傘を忘れた日に限らず、雨が降る。', 'かさをわすれたひにかぎらず、あめがふる。'], targets: T6, hints: ['Justo quando: に限って.'],
  }),
  read(L6, 'avaliacao', 1, 'text-m7-06-vaga', 'Leia o aviso. O que significa 経験は問いません?', ['não exigem experiência', 'exigem muita experiência', 'vão perguntar sobre a experiência', 'só aceitam iniciantes'], ['問う = perguntar, exigir.']),
];

// ---------- Lesson 7 ----------
const L7 = 'lesson-m7-07';
const T7 = [g('mono-nara')];
const L7_EX: AuthoredExercise[] = [
  pick(L7, 'guiado', 1, 'Desejo quase impossível: "Se fosse possível, queria voltar ao passado." 戻れる（　）、昔に戻りたい。', ['ものなら', 'ことには', 'にせよ', 'くせに'], T7, ['Potencial + ものなら.']),
  pick(L7, 'guiado', 2, 'Condição indispensável: "Sem provar, não dá para saber." 食べてみない（　）、わからない。', ['ことには', 'ものなら', 'にせよ', 'くせに'], T7, ['ないことには + negativa.']),
  pick(L7, 'guiado', 3, 'Suposição: "Supondo que você ganhasse na loteria, o que faria?" 宝くじが当たった（　）、何をしますか。', ['としたら', 'ことには', 'ものなら', 'にせよ'], T7, ['Supondo que: としたら.']),
  pick(L7, 'guiado', 4, 'Seja como for: "Indo ou não, avise." 行く（　）行かない（　）、連絡してください。', ['にせよ / にせよ', 'としたら / としたら', 'ことには / ことには', 'ものなら / ものなら'], T7, ['X にせよ Y にせよ.']),
  S(L7, 'livre', 1, 'Escreva em japonês: "Sem conhecer pessoalmente, não dá para saber como a pessoa é." (conhecer pessoalmente = 実際に会う)', '実際に会ってみないことには、どんな人かわかりません。', 'じっさいにあってみないことには、どんなひとかわかりません。', {
    alts: ['実際に会ってみないことには、どんな人かわからない。', 'じっさいにあってみないことには、どんなひとかわからない。', '実際に会わないことには、どんな人かわかりません。', 'じっさいにあわないことには、どんなひとかわかりません。', '実際に会ってみないことには、どんな人なのかわかりません。'],
    wrong: ['実際に会ってみないことには、どんな人かわかります。', 'じっさいにあってみないことには、どんなひとかわかります。'], targets: T7, hints: ['ないことには + parte negativa.'],
  }),
  S(L7, 'producao', 1, 'Escreva em japonês: "Se fosse possível, queria morar no Japão." (use ものなら)', 'できるものなら、日本に住みたいです。', 'できるものなら、にほんにすみたいです。', {
    alts: ['できるものなら、日本に住みたい。', 'できるものなら、にほんにすみたい。', '住めるものなら、日本に住みたいです。', 'すめるものなら、にほんにすみたいです。', 'できるものなら日本に住みたいです。'],
    wrong: ['するものなら、日本に住みたいです。', 'するものなら、にほんにすみたいです。'], targets: T7, hints: ['Potencial + ものなら: できるものなら.'],
  }),
  S(L7, 'producao', 2, 'Pergunte em japonês: "Supondo que você morasse no Japão, em que cidade moraria?" (cidade = 町)', '日本に住むとしたら、どの町に住みますか。', 'にほんにすむとしたら、どのまちにすみますか。', {
    alts: ['日本に住むとしたら、どの町に住みたいですか。', 'にほんにすむとしたら、どのまちにすみたいですか。', 'もし日本に住むとしたら、どの町に住みますか。', 'もしにほんにすむとしたら、どのまちにすみますか。', '日本に住むとすれば、どの町に住みますか。'],
    wrong: ['日本に住むものなら、どの町に住みますか。'], targets: T7, hints: ['Supondo que: としたら.'],
  }),
  read(L7, 'avaliacao', 1, 'text-m7-07-sonho', 'Leia o texto. Que expressão mostra que a pessoa vai juntar dinheiro de qualquer jeito?', ['いずれにせよ', 'できるものなら', '住んでみないことには', 'わからない'], ['いずれにせよ = seja como for.']),
];

// ---------- Lesson 8 ----------
const L8 = 'lesson-m7-08';
const T8 = [g('ni-suginai')];
const L8_EX: AuthoredExercise[] = [
  pick(L8, 'guiado', 1, 'Diminuir: "Isso não passa de boato." それは噂（　）。', ['にすぎない', 'にほかならない', 'に限って', 'ものだ'], T8, ['É só isso: にすぎない.']),
  pick(L8, 'guiado', 2, 'Afirmar com força: "O sucesso dele veio justamente do esforço." 彼の成功は努力の結果（　）。', ['にほかならない', 'にすぎない', 'ものなら', 'ことには'], T8, ['É exatamente isso: にほかならない.']),
  pick(L8, 'guiado', 3, 'Número pequeno: "Os participantes eram apenas cinco." 参加者は五人（　）。', ['にすぎなかった', 'にほかならなかった', 'に限った', 'を問わなかった'], T8, ['Apenas: にすぎない.']),
  S(L8, 'livre', 1, 'Escreva em japonês, com modéstia: "Eu sou apenas um estudante." (use にすぎない)', 'わたしは学生にすぎません。', 'わたしはがくせいにすぎません。', {
    alts: ['わたしはただの学生にすぎません。', 'わたしはただのがくせいにすぎません。', '私は学生にすぎません。', 'わたしは学生にすぎない。', 'わたしは一人の学生にすぎません。'],
    wrong: ['わたしは学生にほかなりません。', 'わたしはがくせいにほかなりません。'], targets: T8, hints: ['Modéstia: にすぎない.'],
  }),
  S(L8, 'producao', 1, 'Escreva em japonês: "A causa do acidente foi justamente a falta de sono." (falta de sono = 寝不足)', '事故の原因は寝不足にほかならない。', 'じこのげんいんはねぶそくにほかならない。', {
    alts: ['事故の原因は寝不足にほかなりません。', 'じこのげんいんはねぶそくにほかなりません。', '事故の原因は、寝不足にほかならない。', '事故が起きたのは、寝不足だったからにほかならない。'],
    wrong: ['事故の原因は寝不足にすぎない。', 'じこのげんいんはねぶそくにすぎない。'], targets: T8, hints: ['Ênfase: にほかならない.'],
  }),
  S(L8, 'producao', 2, 'Escreva em japonês: "Isso foi só um mal-entendido."', 'それは誤解にすぎませんでした。', 'それはごかいにすぎませんでした。', {
    alts: ['それは誤解にすぎなかった。', 'それはごかいにすぎなかった。', 'それはただの誤解にすぎませんでした。', 'それはただの誤解にすぎなかった。', 'それは誤解にすぎません。'],
    wrong: ['それは誤解にほかなりませんでした。', 'それはごかいにほかなりませんでした。'], targets: T8, hints: ['Diminuir: にすぎない.'],
  }),
  read(L8, 'avaliacao', 1, 'text-m7-08-boato', 'Leia o texto. O que aconteceu com as vendas?', ['aumentaram em relação ao ano passado', 'caíram pela metade', 'não mudaram', 'ninguém sabe']),
];

// ---------- Lesson 9 ----------
const L9 = 'lesson-m7-09';
const T9 = [g('mono-da-koto-da')];
const L9_EX: AuthoredExercise[] = [
  pick(L9, 'guiado', 1, 'Regra geral: "Promessa é para ser cumprida." 約束は守る（　）。', ['ものだ', 'ことだ', 'にすぎない', 'まい'], T9, ['O natural, o esperado: ものだ.']),
  pick(L9, 'guiado', 2, 'Conselho: "Se quer melhorar, o melhor é praticar todo dia." 上手になりたければ、毎日練習する（　）。', ['ことだ', 'ものだ', 'くせに', 'にほかならない'], T9, ['Conselho direto: ことだ.']),
  pick(L9, 'guiado', 3, 'Saudade de um hábito: "Quando criança, eu brincava muito no rio." 子どものころ、よく川で遊んだ（　）。', ['ものだ', 'ことだ', 'まい', 'ものなら'], T9, ['よく〜たものだ.']),
  pick(L9, 'guiado', 4, 'Regra social negativa: "Não se fala mal dos outros." 人の悪口を言う（　）。', ['ものではない', 'ことではない', 'ものだ', 'まいだ'], T9, ['Não se deve: ものではない.']),
  S(L9, 'livre', 1, 'Lembre em japonês: "Quando eu era estudante, eu lia muito mangá."', '学生のころは、よく漫画を読んだものだ。', 'がくせいのころは、よくまんがをよんだものだ。', {
    alts: ['学生のころは、よくマンガを読んだものだ。', 'がくせいのころは、よくマンガをよんだものだ。', '学生のころ、よく漫画を読んだものです。', 'がくせいのころ、よくまんがをよんだものです。', '学生のときは、よく漫画を読んだものだ。'],
    wrong: ['学生のころは、よく漫画を読んだことだ。', 'がくせいのころは、よくまんがをよんだことだ。'], targets: T9, hints: ['Hábito do passado: よく〜たものだ.'],
  }),
  S(L9, 'producao', 1, 'Dê um conselho a um aluno: "Se está cansado, o melhor é dormir cedo."', '疲れているなら、早く寝ることだ。', 'つかれているなら、はやくねることだ。', {
    alts: ['疲れているなら、早く寝ることです。', 'つかれているなら、はやくねることです。', '疲れたら、早く寝ることだ。', 'つかれたら、はやくねることだ。', '疲れているときは、早く寝ることだ。'],
    wrong: ['疲れているなら、早く寝るものだ。', 'つかれているなら、はやくねるものだ。'], targets: T9, hints: ['Conselho: ことだ.'],
  }),
  S(L9, 'producao', 2, 'Diga a regra: "Quando alguém é gentil com você, a gente agradece." (agradecer = お礼を言う)', '親切にしてもらったら、お礼を言うものだ。', 'しんせつにしてもらったら、おれいをいうものだ。', {
    alts: ['親切にしてもらったら、お礼を言うものです。', 'しんせつにしてもらったら、おれいをいうものです。', '人に親切にしてもらったら、お礼を言うものだ。', 'ひとにしんせつにしてもらったら、おれいをいうものだ。', '親切にされたら、お礼を言うものだ。'],
    wrong: ['親切にしてもらったら、お礼を言うまい。'], targets: T9, hints: ['Regra geral: ものだ.'],
  }),
  read(L9, 'avaliacao', 1, 'text-m7-09-avo', 'Leia o texto. Na frase 分け合ったものだ, o que ものだ expressa?', ['lembrança de um hábito do passado', 'um conselho', 'uma proibição', 'uma suposição'], ['よく〜たものだ = saudade de um hábito.']),
];

// ---------- Lesson 10 ----------
const L10 = 'lesson-m7-10';
const T10 = [g('ni-tsurete')];
const L10_EX: AuthoredExercise[] = [
  pick(L10, 'guiado', 1, 'À medida que: "À medida que envelheço, a memória piora." 年をとる（　）、記憶力が落ちる。', ['につれて', 'に限って', 'を問わず', 'くせに'], T10, ['Mudança acompanha mudança: につれて.']),
  pick(L10, 'guiado', 2, 'Notícia formal: "Com o envelhecimento, aumentam os gastos com saúde." 高齢化（　）、医療費が増えている。', ['に伴って', 'くせに', 'にすぎず', 'ものの'], T10, ['Formal: に伴って.']),
  pick(L10, 'guiado', 3, 'Processo gradual: "A população está diminuindo." 人口が減り（　）。', ['つつある', 'つつない', 'がちだ', 'まい'], T10, ['Radical + つつある.']),
  form(L10, 'guiado', 4, 'Escreva "está mudando (aos poucos)" com つつある a partir de 変わる.', 'かわりつつある', ['かわるつつある', 'かわってつつある'], T10, ['Radical 変わり + つつある.'], { kanji: '変わりつつある' }),
  S(L10, 'livre', 1, 'Escreva em japonês: "À medida que meu japonês melhorou, a vida no Japão ficou mais divertida."', '日本語が上手になるにつれて、日本の生活が楽しくなった。', 'にほんごがじょうずになるにつれて、にほんのせいかつがたのしくなった。', {
    alts: ['日本語が上手になるにつれて、日本の生活が楽しくなりました。', 'にほんごがじょうずになるにつれて、にほんのせいかつがたのしくなりました。', '日本語が上手になるにつれ、日本の生活が楽しくなった。', '日本語がうまくなるにつれて、日本の生活が楽しくなった。'],
    wrong: ['日本語が上手になったにつれて、日本の生活が楽しくなった。', 'にほんごがじょうずになったにつれて、にほんのせいかつがたのしくなった。'], targets: T10, hints: ['Forma de dicionário + につれて.'],
  }),
  S(L10, 'producao', 1, 'Escreva como numa notícia: "Com o desenvolvimento da internet, a forma de trabalhar mudou." (forma de trabalhar = 働き方)', 'インターネットの発達に伴って、働き方が変わった。', 'インターネットのはったつにともなって、はたらきかたがかわった。', {
    alts: ['インターネットの発達に伴って、働き方が変わりました。', 'インターネットのはったつにともなって、はたらきかたがかわりました。', 'インターネットの発達に伴い、働き方が変わった。', 'ネットの発達に伴って、働き方が変わった。'],
    wrong: ['インターネットの発達くせに、働き方が変わった。'], targets: T10, hints: ['Substantivo + に伴って.'],
  }),
  S(L10, 'producao', 2, 'Escreva em estilo de texto: "O clima da Terra está mudando aos poucos." (clima = 気候; Terra = 地球)', '地球の気候は少しずつ変わりつつある。', 'ちきゅうのきこうはすこしずつかわりつつある。', {
    alts: ['地球の気候は少しずつ変わりつつあります。', 'ちきゅうのきこうはすこしずつかわりつつあります。', '地球の気候は変わりつつある。', 'ちきゅうのきこうはかわりつつある。'],
    wrong: ['地球の気候は少しずつ変わるつつある。', 'ちきゅうのきこうはすこしずつかわるつつある。'], targets: T10, hints: ['Radical + つつある.'],
  }),
  read(L10, 'avaliacao', 1, 'text-m7-10-cidade', 'Leia o texto. O que diminuiu à medida que a população envelheceu?', ['o número de jovens', 'o número de cafés', 'o número de casas', 'o preço dos aluguéis'], ['につれて = à medida que.']),
];

// ---------- Lesson 11 ----------
const L11 = 'lesson-m7-11';
const T11 = [g('kuse-ni')];
const L11_EX: AuthoredExercise[] = [
  pick(L11, 'guiado', 1, 'Crítica: "Ele sabe, mas (que coisa) não me conta." 知っている（　）、教えてくれない。', ['くせに', 'につれて', 'ものだ', 'まい'], T11, ['Crítica irritada: くせに.']),
  pick(L11, 'guiado', 2, 'Com ar de: "Ela falava com ar alegre." 彼女は楽し（　）に話していた。', ['げ', 'まい', 'くせ', 'つつ'], T11, ['Adjetivo sem い + げ.']),
  pick(L11, 'guiado', 3, 'Decisão firme: "Nunca mais vou àquela loja." あの店には二度と行く（　）。', ['まい', 'げ', 'くせに', 'ものだ'], T11, ['Forma de dicionário + まい.']),
  form(L11, 'guiado', 4, 'Complete: （子ども）くせに、生意気だ。', 'こどもの', ['こども', 'こどもな'], T11, ['Substantivo + の + くせに.'], { kanji: '子どもの' }),
  S(L11, 'livre', 1, 'Critique em japonês: "Ele nem sabe cozinhar e só reclama da comida." (reclamar = 文句を言う)', '料理ができないくせに、文句ばかり言う。', 'りょうりができないくせに、もんくばかりいう。', {
    alts: ['料理できないくせに、文句ばかり言う。', 'りょうりできないくせに、もんくばかりいう。', '彼は料理ができないくせに、文句ばかり言う。', 'かれはりょうりができないくせに、もんくばかりいう。', '料理ができないくせに、文句ばかり言っている。'],
    wrong: ['料理ができないにつれて、文句ばかり言う。'], targets: T11, hints: ['Crítica: くせに.'],
  }),
  S(L11, 'producao', 1, 'Escreva uma decisão firme: "Nunca mais vou cometer esse erro." (cometer erro = 間違いをする)', '二度と同じ間違いはするまい。', 'にどとおなじまちがいはするまい。', {
    alts: ['二度とこの間違いはするまい。', 'にどとこのまちがいはするまい。', 'もう二度と同じ間違いはするまい。', '二度と同じ間違いはすまい。', 'にどとおなじまちがいはすまい。', '二度と同じ間違いをするまい。'],
    wrong: ['二度と同じ間違いはしまいだ。'], targets: T11, hints: ['する + まい: するまい (ou すまい).'],
  }),
  S(L11, 'producao', 2, 'Descreva em estilo escrito: "A criança me olhou com ar de solidão." (com ar de solidão = 寂しげに)', '子どもは寂しげにわたしを見た。', 'こどもはさびしげにわたしをみた。', {
    alts: ['子どもは寂しげにわたしを見ました。', 'こどもはさびしげにわたしをみました。', '子どもが寂しげにわたしを見た。', 'その子は寂しげにわたしを見た。'],
    wrong: ['子どもは寂しいげにわたしを見た。', 'こどもはさびしいげにわたしをみた。'], targets: T11, hints: ['寂しい → 寂し + げ.'],
  }),
  read(L11, 'avaliacao', 1, 'text-m7-11-irmao', 'Leia o diálogo. O que a Yuki acha que vai acontecer?', ['a Maria vai cozinhar de novo', 'o irmão vai aprender a cozinhar', 'a Maria vai se mudar', 'o irmão vai pedir desculpas'], ['結局 = no fim das contas.']),
];

// ---------- Prova 7.2 ----------
const P = 'exam-m7-2';
const P_MC: AuthoredExercise[] = [
  pick(P, 'prova', 1, 'Complete: この仕事は経験（　）、だれでも応募できる。', ['を問わず', 'に限って', 'につれて', 'くせに'], [g('wo-towazu')]),
  pick(P, 'prova', 2, 'Complete: 試験の前の日（　）、熱が出る。', ['に限って', 'を問わず', 'にすぎず', 'につれて'], [g('wo-towazu')]),
  pick(P, 'prova', 3, 'Complete: 本人に聞いてみない（　）、本当の理由はわからない。', ['ことには', 'ものなら', 'くせに', 'につれて'], [g('mono-nara')]),
  pick(P, 'prova', 4, 'Complete: これは個人の意見（　）。会社の意見ではない。', ['にすぎない', 'にほかならない', 'ものだ', 'ことだ'], [g('ni-suginai')]),
  pick(P, 'prova', 5, 'Complete (conselho): 合格したければ、過去の問題をたくさん解く（　）。', ['ことだ', 'ものだった', 'まい', 'くせに'], [g('mono-da-koto-da')]),
  pick(P, 'prova', 6, 'Complete: 秋が深まる（　）、木の葉が赤くなる。', ['につれて', 'に限って', 'くせに', 'ものの'], [g('ni-tsurete')]),
  pick(P, 'prova', 7, 'Complete: お金がない（　）、高い物ばかり買う。', ['くせに', 'につれて', 'としたら', 'まい'], [g('kuse-ni')]),
];
const P_TF: AuthoredExercise[] = [
  tf(P, 8, 'に限って e に限らず têm o mesmo sentido.', false, [g('wo-towazu')]),
  tf(P, 9, 'Depois de ないことには vem uma parte negativa, como わからない.', true, [g('mono-nara')]),
  tf(P, 10, 'にほかならない serve para diminuir a importância de algo.', false, [g('ni-suginai')]),
  tf(P, 11, 'Dar conselho a um superior com ことだ pode soar arrogante.', true, [g('mono-da-koto-da')]),
  tf(P, 12, 'つつある serve para ações momentâneas, como 電気がつきつつある.', false, [g('ni-tsurete')]),
];
const fill = (n: number, sentence: string, pt: string, answer: string, wrong: string[], gram: string, kanji?: string) =>
  form(P, 'prova', n, `Complete com a forma certa: ${sentence} (${pt})`, answer, wrong, [g(gram)], [], kanji ? { kanji } : {});
const P_FILL: AuthoredExercise[] = [
  fill(13, '（行く）ものなら、今すぐ行きたい。', 'Se eu pudesse ir, iria agora mesmo.', 'いける', ['いく', 'いこう'], 'mono-nara', '行ける'),
  fill(14, '町の人口は年々（減る）つつある。', 'A população da cidade vem diminuindo ano a ano.', 'へり', ['へる', 'へって'], 'ni-tsurete', '減り'),
  fill(15, '（学生）くせに、全然勉強しない。', 'É estudante, mas não estuda nada.', 'がくせいの', ['がくせい', 'がくせいな'], 'kuse-ni', '学生の'),
  fill(16, '彼女は（不安だ）げな顔をしていた。', 'Ela estava com cara de preocupada.', 'ふあん', ['ふあんだ', 'ふあんな'], 'kuse-ni', '不安'),
];
const P_TRAD: AuthoredExercise[] = [
  S(P, 'prova', 17, 'Traduza: "Este evento é aberto a todos, independentemente da nacionalidade." (nacionalidade = 国籍)', 'このイベントは国籍を問わず、だれでも参加できます。', 'このイベントはこくせきをとわず、だれでもさんかできます。', {
    alts: ['このイベントは国籍を問わず、誰でも参加できます。', 'このイベントは国籍を問わずだれでも参加できます。', 'このイベントには国籍を問わず、だれでも参加できます。', 'このイベントは国籍を問わず、だれでも参加できる。'], wrong: ['このイベントは国籍に問わず、だれでも参加できます。'], targets: [g('wo-towazu')],
  }),
  S(P, 'prova', 18, 'Traduza: "Supondo que você pudesse viajar no tempo, para que época iria?" (viajar no tempo = タイムトラベルする; época = 時代)', 'タイムトラベルできるとしたら、どの時代に行きますか。', 'タイムトラベルできるとしたら、どのじだいにいきますか。', {
    alts: ['タイムトラベルできるとしたら、どの時代に行きたいですか。', 'タイムトラベルできるとしたら、どのじだいにいきたいですか。', 'もしタイムトラベルできるとしたら、どの時代に行きますか。', 'タイムトラベルができるとしたら、どの時代に行きますか。'], wrong: ['タイムトラベルできることには、どの時代に行きますか。'], targets: [g('mono-nara')],
  }),
  S(P, 'prova', 19, 'Traduza: "Isso não passa de uma desculpa." (desculpa = 言い訳)', 'それは言い訳にすぎない。', 'それはいいわけにすぎない。', {
    alts: ['それは言い訳にすぎません。', 'それはいいわけにすぎません。', 'それはただの言い訳にすぎない。'], wrong: ['それは言い訳にほかならない。', 'それはいいわけにほかならない。'], targets: [g('ni-suginai')],
  }),
  S(P, 'prova', 20, 'Traduza (regra geral): "Com pessoas mais velhas, a gente usa a forma educada." (forma educada = 敬語)', '目上の人には敬語を使うものだ。', 'めうえのひとにはけいごをつかうものだ。', {
    alts: ['目上の人には敬語を使うものです。', 'めうえのひとにはけいごをつかうものです。', '年上の人には敬語を使うものだ。', 'としうえのひとにはけいごをつかうものだ。'], wrong: ['目上の人には敬語を使うことだ。', 'めうえのひとにはけいごをつかうことだ。'], targets: [g('mono-da-koto-da')],
  }),
  S(P, 'prova', 21, 'Traduza: "À medida que o tempo passou, fui esquecendo aquela tristeza." (o tempo passar = 時間がたつ; tristeza = 悲しみ)', '時間がたつにつれて、その悲しみを忘れていった。', 'じかんがたつにつれて、そのかなしみをわすれていった。', {
    alts: ['時間がたつにつれて、あの悲しみを忘れていった。', 'じかんがたつにつれて、あのかなしみをわすれていった。', '時間がたつにつれて、その悲しみを忘れていきました。', '時が経つにつれて、その悲しみを忘れていった。'], wrong: ['時間がたったにつれて、その悲しみを忘れていった。'], targets: [g('ni-tsurete')],
  }),
  read(P, 'prova', 22, 'text-m7-10-cidade', 'Leia o texto. Qual expressão mostra um processo que ainda está acontecendo?', ['閉まりつつある', '減ってきた', '進むにつれて', '増えている']),
];

export function buildM7b() {
  const lessons = [
    lessonItem('M7', L6, 6, 'を問わず, 抜きで, に限って', ['Dizer "independentemente de", "sem" e "justo quando".'],
      [uid('text-m7-06-vaga'), g('wo-towazu'), ...['nenrei', 'seibetsu', 'boshuu', 'joudan'].map(v)], L6_EX, [uid('exam-m7-1')]),
    lessonItem('M7', L7, 7, 'ものなら, ないことには, としたら, にせよ', ['Falar de desejos difíceis, condições indispensáveis e suposições.'],
      [uid('text-m7-07-sonho'), g('mono-nara'), ...['kakugo', 'jikkou', 'kekkyoku'].map(v)], L7_EX, [uid(L6)]),
    lessonItem('M7', L8, 8, 'にすぎない, にほかならない', ['Diminuir (にすぎない) e enfatizar (にほかならない).'],
      [uid('text-m7-08-boato'), g('ni-suginai'), ...['gen-in', 'gokai', 'seikou'].map(v)], L8_EX, [uid(L7)]),
    lessonItem('M7', L9, 9, 'ものだ × ことだ', ['Dizer regras gerais, lembrar hábitos do passado e dar conselhos.'],
      [uid('text-m7-09-avo'), g('mono-da-koto-da'), ...['mukashi', 'shuukan-habit', 'mamoru'].map(v)], L9_EX, [uid(L8)]),
    lessonItem('M7', L10, 10, 'につれて, に伴って, つつある', ['Descrever mudanças graduais e o que muda junto.'],
      [uid('text-m7-10-cidade'), g('ni-tsurete'), ...['koureika', 'jinkou', 'hattatsu', 'henka'].map(v)], L10_EX, [uid(L9)]),
    lessonItem('M7', L11, 11, 'くせに, げ, まい', ['Criticar (くせに), descrever aparência (げ) e tomar decisões firmes (まい).'],
      [uid('text-m7-11-irmao'), g('kuse-ni'), ...['jiman', 'nidoto', 'tokui'].map(v)], L11_EX, [uid(L10)]),
  ];
  const exam = examItem(P, 'Prova 7.2: lições 6 a 11', 'M7', [uid(L11)], [
    ['escolha', 'GRAMMAR_READING', 'Parte 1: múltipla escolha', 5, P_MC],
    ['vf', 'GRAMMAR_READING', 'Parte 2: verdadeiro ou falso', 3, P_TF],
    ['completar', 'PRODUCTION', 'Parte 3: complete com a forma certa', 6, P_FILL],
    ['traducao', 'PRODUCTION', 'Parte 4: tradução e leitura', 16, P_TRAD],
  ], 'Prova interna do Michi, no formato das provas de revisão das apostilas. O mínimo de 70% por parte é uma regra do curso, não uma nota do JLPT.');
  const exercises = [...L6_EX, ...L7_EX, ...L8_EX, ...L9_EX, ...L10_EX, ...L11_EX, ...P_MC, ...P_TF, ...P_FILL, ...P_TRAD];
  return { lessons, exercises, exam, texts: TEXTS_M7B };
}
