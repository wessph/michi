// M6 (N3) lessons 1–5 and Prova 6.1: わけだ / わけではない / わけがない, はずだ / べきだ, ことにしている /
// ことになっている, おかげで × せいで and によって, うちに / あいだに / たびに / とおりに.
// Sentences are original; reviewed by Claude, Gemini and Groq as teachers.
import type { TextItem } from '@michi/contract';
import { examItem, form, lessonItem, pick, read, sentN as S, tf } from './authoring.ts';
import { q, text } from './lessons.ts';
import { grammarId as g, vocabId as v } from './lexicon.ts';
import { uid, type AuthoredExercise } from './lib.ts';

export const TEXTS_M6A: TextItem[] = [
  text('text-m6-01-mudanca', 'Situação: o colega que fala bem', 'DIALOGUE',
    'マリア：たなかさん、ブラジルに十年も住んでいたんですか。\nたなか：ええ、子どものときから。\nマリア：それで、ポルトガル語が上手なわけですね。\nたなか：でも、上手なわけではありませんよ。難しい言葉はまだわかりません。',
    'マリア：たなかさん、ブラジルにじゅうねんもすんでいたんですか。\nたなか：ええ、こどものときから。\nマリア：それで、ポルトガルごがじょうずなわけですね。\nたなか：でも、じょうずなわけではありませんよ。むずかしいことばはまだわかりません。',
    'Maria: Tanaka, você morou dez anos no Brasil?\nTanaka: Sim, desde criança.\nMaria: Então é por isso que você fala tão bem português.\nTanaka: Mas não é que eu fale bem. Palavras difíceis eu ainda não entendo.',
    [q('q1', 'Por que o Tanaka fala português?', ['morou dez anos no Brasil', 'estudou na faculdade', 'a mãe é brasileira'], 'ブラジルに十年も住んでいたんですか。'),
     q('q2', 'O que o Tanaka diz sobre o próprio português?', ['não é que fale bem; ainda não entende palavras difíceis', 'fala perfeitamente', 'esqueceu tudo'], '上手なわけではありませんよ。')]),
  text('text-m6-02-encomenda', 'Situação: a encomenda que não chegou', 'DIALOGUE',
    'マリア：きのう注文した本、もう届きましたか。\nたなか：いいえ。でも、きょうの午後届くはずですよ。\nマリア：そうですか。じゃあ、届いたら、すぐ連絡してください。\nたなか：はい。遅れたら、店に連絡するべきですね。',
    'マリア：きのうちゅうもんしたほん、もうとどきましたか。\nたなか：いいえ。でも、きょうのごごとどくはずですよ。\nマリア：そうですか。じゃあ、とどいたら、すぐれんらくしてください。\nたなか：はい。おくれたら、みせにれんらくするべきですね。',
    'Maria: O livro que pedimos ontem já chegou?\nTanaka: Não. Mas deve chegar hoje à tarde.\nMaria: Ah, é? Então, quando chegar, me avise logo.\nTanaka: Certo. Se atrasar, devemos avisar a loja, né.',
    [q('q1', 'Quando o livro deve chegar?', ['hoje à tarde', 'ontem', 'amanhã de manhã'], 'きょうの午後届くはずですよ。'),
     q('q2', 'O que fazer se atrasar?', ['avisar a loja', 'pedir outro livro', 'esperar uma semana'], '店に連絡するべきですね。')]),
  text('text-m6-03-regras', 'Leitura: minhas regras e as da empresa', 'SHORT_80',
    'わたしは毎晩日記を書くことにしています。甘い物は週に一回だけ食べることにしています。会社では制服を着ることになっています。',
    'わたしはまいばんにっきをかくことにしています。あまいものはしゅうにいっかいだけたべることにしています。かいしゃではせいふくをきることになっています。',
    'Tenho o hábito de escrever no diário toda noite. Doces, decidi comer só uma vez por semana. Na empresa, a regra é usar uniforme.',
    [q('q1', 'Qual destas é uma regra da empresa?', ['usar uniforme', 'escrever um diário', 'comer doces uma vez por semana'], '会社では制服を着ることになっています。'),
     q('q2', 'Com que frequência a pessoa come doces?', ['uma vez por semana', 'todo dia', 'nunca'], '甘い物は週に一回だけ')]),
  text('text-m6-04-jogo', 'Leitura: o jogo cancelado', 'SHORT_80',
    '日曜日の試合は、雨のせいで中止になりました。でも、そのおかげで、家でゆっくり休むことができました。',
    'にちようびのしあいは、あめのせいでちゅうしになりました。でも、そのおかげで、いえでゆっくりやすむことができました。',
    'O jogo de domingo foi cancelado por causa da chuva. Mas, graças a isso, pude descansar com calma em casa.',
    [q('q1', 'Por que o jogo foi cancelado?', ['por causa da chuva', 'por falta de jogadores', 'por causa de uma lesão'], '雨のせいで中止になりました。'),
     q('q2', 'O que houve de bom?', ['a pessoa pôde descansar em casa', 'o jogo foi remarcado', 'ganhou um prêmio'], 'そのおかげで、家でゆっくり休むことができました。')]),
  text('text-m6-05-conselho', 'Leitura: o conselho da avó', 'SHORT_80',
    '祖母はいつも「若いうちに、いろいろな国へ行きなさい」と言っていました。今、旅行に行くたびに、その言葉を思い出します。',
    'そぼはいつも「わかいうちに、いろいろなくにへいきなさい」といっていました。いま、りょこうにいくたびに、そのことばをおもいだします。',
    'Minha avó sempre dizia: "Enquanto é jovem, vá a vários países." Hoje, toda vez que viajo, lembro dessas palavras.',
    [q('q1', 'O que a avó aconselhava?', ['viajar a vários países enquanto é jovem', 'estudar muito', 'economizar dinheiro'], '若いうちに、いろいろな国へ行きなさい'),
     q('q2', 'Quando a pessoa lembra do conselho?', ['toda vez que viaja', 'todo dia de manhã', 'no aniversário'], '旅行に行くたびに')]),
];

// ---------- Lesson 1 ----------
const L1 = 'lesson-m6-01';
const T1 = [g('wake')];
const L1_EX: AuthoredExercise[] = [
  pick(L1, 'guiado', 1, 'Conclusão lógica: "Morou dez anos no Japão? Então é por isso que fala bem." 十年も住んでいたんですか。上手な（　）ですね。', ['わけ', 'はず', 'べき', 'ところ'], T1, ['Ligar dois fatos: わけだ.']),
  pick(L1, 'guiado', 2, 'Negação parcial: "Não é que eu odeie, mas…" 嫌いな（　）が、あまり食べません。', ['わけではありません', 'わけがありません', 'はずです', 'べきです'], T1, ['わけではない = não é que…']),
  pick(L1, 'guiado', 3, 'Negação forte: "Não tem como ele saber." 彼が知っている（　）。', ['わけがない', 'わけではない', 'わけだ', 'べきだ'], T1, ['わけがない = de jeito nenhum.']),
  form(L1, 'guiado', 4, 'Complete com わけだ: 物価が高いから、生活が（たいへん）わけだ。 (Os preços estão altos; é natural que a vida seja difícil.)', 'たいへんな', ['たいへん', 'たいへんだ'], T1, ['Adjetivo な + な + わけ.'], { kanji: '大変な' }),
  S(L1, 'livre', 1, 'Escreva em japonês: "Não é que eu não goste de estudar."', '勉強が嫌いなわけではありません。', 'べんきょうがきらいなわけではありません。', {
    alts: ['勉強が嫌いなわけではない。', 'べんきょうがきらいなわけではない。', '勉強が嫌いなわけじゃありません。', 'べんきょうがきらいなわけじゃありません。', '勉強がきらいなわけではありません。'],
    wrong: ['勉強が嫌いなわけがありません。', 'べんきょうがきらいなわけがありません。'], targets: T1, hints: ['Negação parcial: わけではない.'],
  }),
  S(L1, 'producao', 1, 'Conclua: "O salário é baixo e os preços são altos. É natural que a vida seja difícil." (use わけだ)', '給料が安くて、物価が高い。生活が大変なわけだ。', 'きゅうりょうがやすくて、ぶっかがたかい。せいかつがたいへんなわけだ。', {
    alts: ['給料が安くて、物価が高いです。生活が大変なわけです。', 'きゅうりょうがやすくて、ぶっかがたかいです。せいかつがたいへんなわけです。', '給料が安くて物価が高いから、生活が大変なわけだ。', '給料が安くて、物価が高い。生活がたいへんなわけだ。'],
    wrong: ['給料が安くて、物価が高い。生活が大変わけだ。', 'きゅうりょうがやすくて、ぶっかがたかい。せいかつがたいへんわけだ。'], targets: T1, hints: ['大変 é adjetivo な: 大変なわけだ.'],
  }),
  S(L1, 'producao', 2, 'Defenda o amigo: "Ele estudou tanto, não tem como reprovar." (reprovar = 落ちる)', 'あんなに勉強したんだから、落ちるわけがない。', 'あんなにべんきょうしたんだから、おちるわけがない。', {
    alts: ['あんなに勉強したから、落ちるわけがない。', 'あんなにべんきょうしたから、おちるわけがない。', 'あんなに勉強したんだから、落ちるわけがありません。', 'あんなにべんきょうしたんだから、おちるわけがありません。', 'あんなに勉強したんですから、落ちるわけがありません。'],
    wrong: ['あんなに勉強したんだから、落ちるわけではない。', 'あんなにべんきょうしたんだから、おちるわけではない。'], targets: T1, hints: ['Negação forte: わけがない.'],
  }),
  read(L1, 'avaliacao', 1, 'text-m6-01-mudanca', 'Leia o diálogo. O que o Tanaka quer dizer com 上手なわけではありません?', ['que não fala tão bem assim', 'que fala perfeitamente', 'que nunca estudou', 'que não gosta do Brasil'], ['わけではない = não é que…']),
];

// ---------- Lesson 2 ----------
const L2 = 'lesson-m6-02';
const T2 = [g('hazu-beki')];
const L2_EX: AuthoredExercise[] = [
  pick(L2, 'guiado', 1, 'Expectativa: "A encomenda deve chegar amanhã." 荷物はあした届く（　）です。', ['はず', 'べき', 'わけ', 'ところ'], T2, ['Expectativa com base em informação: はず.']),
  pick(L2, 'guiado', 2, 'Dever moral: "Promessas devem ser cumpridas." 約束は守る（　）です。', ['べき', 'はず', 'わけ', 'よう'], T2, ['O certo a fazer: べき.']),
  pick(L2, 'guiado', 3, '"Eu tranquei; a porta não pode estar aberta." ドアが開いている（　）。', ['はずがない', 'べきではない', 'わけではない', 'はずだ'], T2, ['はずがない = não pode ser.']),
  form(L2, 'guiado', 4, 'Complete com はずだ: きょうは日曜日だから、銀行は（休み）はずだ。', 'やすみの', ['やすみ', 'やすみな'], T2, ['Substantivo + の + はず.'], { kanji: '休みの' }),
  S(L2, 'livre', 1, 'Escreva em japonês: "O Tanaka deve vir hoje (ele disse que viria)."', 'たなかさんはきょう来るはずです。', 'たなかさんはきょうくるはずです。', {
    alts: ['たなかさんは今日来るはずです。', 'たなかさんはきょう来るはずだ。', 'たなかさんはきょうくるはずだ。'],
    wrong: ['たなかさんはきょう来るべきです。', 'たなかさんはきょうくるべきです。'], targets: T2, hints: ['Expectativa: はず (べき seria "tem o dever de").'],
  }),
  S(L2, 'producao', 1, 'Dê um conselho firme: "Se fez algo errado, deve pedir desculpas logo."', '悪いことをしたら、すぐ謝るべきです。', 'わるいことをしたら、すぐあやまるべきです。', {
    alts: ['悪いことをしたら、すぐ謝るべきだ。', 'わるいことをしたら、すぐあやまるべきだ。', '悪いことをしたら、すぐにあやまるべきです。', 'わるいことをしたら、すぐにあやまるべきです。', '悪いことをしたら、すぐに謝るべきです。'],
    wrong: ['悪いことをしたら、すぐ謝るはずです。', 'わるいことをしたら、すぐあやまるはずです。'], targets: T2, hints: ['Dever: べき.'],
  }),
  S(L2, 'producao', 2, 'Escreva em japonês: "Não se deve dizer isso." (forma negativa de べき)', 'そんなことを言うべきではありません。', 'そんなことをいうべきではありません。', {
    alts: ['そんなことを言うべきではない。', 'そんなことをいうべきではない。', 'そんなことは言うべきではありません。', 'そんなことはいうべきではありません。', 'そんなことを言うべきじゃない。'],
    wrong: ['そんなことを言わないべきです。', 'そんなことをいわないべきです。'], targets: T2, hints: ['Negativa: 〜べきではない (nunca ないべき).'],
  }),
  read(L2, 'avaliacao', 1, 'text-m6-02-encomenda', 'Leia o diálogo. Quando o livro deve chegar?', ['hoje à tarde', 'ontem', 'amanhã de manhã', 'na semana que vem'], ['Procure はず.']),
];

// ---------- Lesson 3 ----------
const L3 = 'lesson-m6-03';
const T3 = [g('koto-ni-shite-iru')];
const L3_EX: AuthoredExercise[] = [
  pick(L3, 'guiado', 1, 'Hábito que você decidiu: "Tenho o hábito de correr toda manhã." 毎朝走る（　）。', ['ことにしています', 'ことになっています', 'ことができます', 'ことがあります'], T3, ['Decisão sua: ことにしている.']),
  pick(L3, 'guiado', 2, 'Regra da empresa: "Na empresa, a regra é usar uniforme." 会社では制服を着る（　）。', ['ことになっています', 'ことにしています', 'ことがあります', 'ことにします'], T3, ['Regra de fora: ことになっている.']),
  pick(L3, 'guiado', 3, 'Agenda já marcada por outros: "Ficou combinado que a reunião é na sexta." 会議は金曜日にする（　）。', ['ことになっています', 'ことにしています', 'ことができます', 'ことがあります'], T3, ['Combinado, agenda: ことになっている.']),
  S(L3, 'livre', 1, 'Conte um hábito seu: "Tenho o hábito de escrever um diário toda noite."', '毎晩日記を書くことにしています。', 'まいばんにっきをかくことにしています。', {
    alts: ['毎晩、日記を書くことにしています。', 'まいばん、にっきをかくことにしています。'],
    wrong: ['毎晩日記を書くことになっています。', 'まいばんにっきをかくことになっています。'], targets: T3, hints: ['Hábito pessoal: ことにしている.'],
  }),
  S(L3, 'producao', 1, 'Explique uma regra pessoal: "Decidi não comer doces à noite." (hábito)', '夜は甘い物を食べないことにしています。', 'よるはあまいものをたべないことにしています。', {
    alts: ['夜、甘い物を食べないことにしています。', 'よる、あまいものをたべないことにしています。', '夜は甘いものを食べないことにしています。'],
    wrong: ['夜は甘い物を食べないことになっています。', 'よるはあまいものをたべないことになっています。'], targets: T3, hints: ['Forma ない + ことにしている.'],
  }),
  S(L3, 'producao', 2, 'Explique a regra do prédio: "Neste prédio, não se pode ter animais (é a regra)." (ter animais = ペットを飼う)', 'このアパートでは、ペットを飼ってはいけないことになっています。', 'このアパートでは、ペットをかってはいけないことになっています。', {
    alts: ['このアパートでは、ペットを飼わないことになっています。', 'このアパートでは、ペットをかわないことになっています。', 'このアパートではペットを飼ってはいけないことになっています。'],
    wrong: ['このアパートでは、ペットを飼ってはいけないことにしています。', 'このアパートでは、ペットをかってはいけないことにしています。'], targets: T3, hints: ['Regra de fora: ことになっている.'],
  }),
  S(L3, 'producao', 3, 'Conte uma novidade decidida pela empresa: "Ficou decidido que vou trabalhar em Osaka a partir do mês que vem."', '来月から大阪で働くことになっています。', 'らいげつからおおさかではたらくことになっています。', {
    alts: ['来月から大阪で働くことになりました。', 'らいげつからおおさかではたらくことになりました。', '来月から、大阪で働くことになっています。'],
    wrong: ['来月から大阪で働くことにしています。', 'らいげつからおおさかではたらくことにしています。'], targets: [...T3, g('koto-ni-suru')], hints: ['Decisão de fora: ことになる / ことになっている.'],
  }),
  read(L3, 'avaliacao', 1, 'text-m6-03-regras', 'Leia o texto. Qual destas é um hábito que a pessoa escolheu?', ['escrever no diário toda noite', 'usar uniforme', 'chegar às 9h', 'trabalhar aos sábados'], ['ことにしている = decisão própria.']),
];

// ---------- Lesson 4 ----------
const L4 = 'lesson-m6-04';
const T4 = [g('okage-sei')];
const L4_EX: AuthoredExercise[] = [
  pick(L4, 'guiado', 1, 'Graças ao professor, passei na prova. Complete: 先生の（　）、合格しました。', ['おかげで', 'せいで', 'によって', 'ために'], T4, ['Resultado bom: おかげで.']),
  pick(L4, 'guiado', 2, 'Por causa do congestionamento, cheguei atrasado. Complete: 渋滞の（　）、遅刻しました。', ['せいで', 'おかげで', 'ように', 'とおりに'], T4, ['Resultado ruim: せいで.']),
  pick(L4, 'guiado', 3, 'Os costumes variam de país para país. Complete: 国（　）、習慣が違います。', ['によって', 'のおかげで', 'のせいで', 'のために'], T4, ['Variar conforme algo: によって.']),
  form(L4, 'guiado', 4, 'Complete: 寝坊した（　）、電車に乗り遅れました。 (Perdi o trem por ter dormido demais.)', 'せいで', ['おかげで', 'ために'], T4, ['Resultado ruim: せいで.']),
  S(L4, 'livre', 1, 'Escreva em japonês: "Por causa da chuva, o jogo foi cancelado."', '雨のせいで、試合が中止になりました。', 'あめのせいで、しあいがちゅうしになりました。', {
    alts: ['雨のせいで試合が中止になりました。', 'あめのせいでしあいがちゅうしになりました。', '雨のせいで、試合は中止になりました。', 'あめのせいで、しあいはちゅうしになりました。'],
    wrong: ['雨のおかげで、試合が中止になりました。', 'あめのおかげで、しあいがちゅうしになりました。'], targets: T4, hints: ['Culpa: のせいで.'],
  }),
  S(L4, 'producao', 1, 'Agradeça: "Graças a você, deu tudo certo." (deu certo = うまくいきました)', 'あなたのおかげで、うまくいきました。', 'あなたのおかげで、うまくいきました。', {
    alts: ['あなたのおかげでうまくいきました。', 'おかげさまで、うまくいきました。', 'たなかさんのおかげで、うまくいきました。'],
    wrong: ['あなたのせいで、うまくいきました。'], targets: T4, hints: ['Bom resultado: おかげで.'],
  }),
  S(L4, 'producao', 2, 'Escreva em japonês: "O modo de pensar varia de pessoa para pessoa."', '人によって、考え方が違います。', 'ひとによって、かんがえかたがちがいます。', {
    alts: ['人によって考え方が違います。', 'ひとによってかんがえかたがちがいます。', '考え方は人によって違います。', 'かんがえかたはひとによってちがいます。', '人によって、考え方はちがいます。'],
    wrong: ['人のせいで、考え方が違います。', 'ひとのせいで、かんがえかたがちがいます。'], targets: T4, hints: ['Variar: によって.'],
  }),
  read(L4, 'avaliacao', 1, 'text-m6-04-jogo', 'Leia o texto. O que aconteceu "graças" ao cancelamento?', ['a pessoa descansou em casa', 'o time ganhou', 'o jogo foi transmitido', 'a chuva parou'], ['そのおかげで.']),
];

// ---------- Lesson 5 ----------
const L5 = 'lesson-m6-05';
const T5 = [g('uchi-ni-aida-ni')];
const L5_EX: AuthoredExercise[] = [
  pick(L5, 'guiado', 1, 'Antes que esfrie: "Coma enquanto está quente." 熱い（　）、食べてください。', ['うちに', 'たびに', 'とおりに', 'あいだ'], T5, ['Antes que mude: うちに.']),
  pick(L5, 'guiado', 2, 'Dentro de um período: "Nas férias, tirei a carteira de motorista." 夏休みの（　）、免許を取りました。', ['あいだに', 'たびに', 'とおりに', 'うちで'], T5, ['Ação pontual dentro do período: あいだに.']),
  pick(L5, 'guiado', 3, 'Toda vez que: "Toda vez que ouço esta música, lembro da minha família." この歌を聞く（　）、家族を思い出します。', ['たびに', 'うちに', 'あいだに', 'とおりに'], T5, ['Toda vez que: たびに.']),
  pick(L5, 'guiado', 4, 'Do jeito que: "Montei como o manual diz." 説明書の（　）組み立てました。', ['とおりに', 'たびに', 'うちに', 'あいだに'], T5, ['Conforme: のとおりに.']),
  S(L5, 'livre', 1, 'Aconselhe: "Viaje bastante enquanto é jovem."', '若いうちに、たくさん旅行してください。', 'わかいうちに、たくさんりょこうしてください。', {
    alts: ['若いうちにたくさん旅行してください。', 'わかいうちにたくさんりょこうしてください。', '若いうちに、たくさん旅行したほうがいいですよ。', 'わかいうちに、たくさんりょこうしたほうがいいですよ。', '若いうちに、たくさん旅行しなさい。'],
    wrong: ['若いのうちに、たくさん旅行してください。', 'わかいのうちに、たくさんりょこうしてください。'], targets: T5, hints: ['Adjetivo い + うちに, sem の.'],
  }),
  S(L5, 'producao', 1, 'Escreva em japonês: "Vamos voltar antes que comece a chover." (antes que = ないうちに)', '雨が降らないうちに、帰りましょう。', 'あめがふらないうちに、かえりましょう。', {
    alts: ['雨が降らないうちに帰りましょう。', 'あめがふらないうちにかえりましょう。', '雨が降り出さないうちに、帰りましょう。'],
    wrong: ['雨が降るうちに、帰りましょう。', 'あめがふるうちに、かえりましょう。'], targets: T5, hints: ['Antes que aconteça: ない + うちに.'],
  }),
  S(L5, 'producao', 2, 'Escreva em japonês: "Fiz como o professor disse."', '先生が言ったとおりにしました。', 'せんせいがいったとおりにしました。', {
    alts: ['先生の言ったとおりにしました。', 'せんせいのいったとおりにしました。', '先生が言ったとおりにやりました。', 'せんせいがいったとおりにやりました。'],
    wrong: ['先生が言うたびにしました。', 'せんせいがいうたびにしました。'], targets: T5, hints: ['Forma た + とおりに.'],
  }),
  read(L5, 'avaliacao', 1, 'text-m6-05-conselho', 'Leia o texto. Quando a pessoa lembra das palavras da avó?', ['toda vez que viaja', 'todo dia de manhã', 'no aniversário', 'quando está triste'], ['たびに = toda vez que.']),
];

// ---------- Prova 6.1 ----------
const P = 'exam-m6-1';
const P_MC: AuthoredExercise[] = [
  pick(P, 'prova', 1, 'Complete: 三年もフランスにいたんですか。フランス語が上手な（　）ですね。', ['わけ', 'べき', 'はず', 'うち'], [g('wake')]),
  pick(P, 'prova', 2, 'Complete: お金がない（　）が、旅行には行きたくない。 (não é que me falte dinheiro)', ['わけではない', 'わけがない', 'はずだ', 'べきだ'], [g('wake')]),
  pick(P, 'prova', 3, 'Complete: 彼は日本に十年いたから、日本語が話せない（　）。', ['はずがない', 'べきではない', 'わけではない', 'ことになっている'], [g('hazu-beki')]),
  pick(P, 'prova', 4, 'Complete: 学生は、もっと本を読む（　）だ。', ['べき', 'はず', 'わけ', 'せい'], [g('hazu-beki')]),
  pick(P, 'prova', 5, 'Complete: この学校では、八時半までに来る（　）。 (é a regra)', ['ことになっています', 'ことにしています', 'わけです', 'はずがありません'], [g('koto-ni-shite-iru')]),
  pick(P, 'prova', 6, 'Complete: 友だちが手伝ってくれた（　）、早く終わりました。', ['おかげで', 'せいで', 'うちに', 'たびに'], [g('okage-sei')]),
  pick(P, 'prova', 7, 'Complete: 日本に来る（　）、新しい発見があります。', ['たびに', 'うちに', 'とおりに', 'せいで'], [g('uchi-ni-aida-ni')]),
];
const P_TF: AuthoredExercise[] = [
  tf(P, 8, '嫌いなわけではない significa "detesto de verdade".', false, [g('wake')]),
  tf(P, 9, 'はずだ serve para dar conselho, como たほうがいい.', false, [g('hazu-beki')]),
  tf(P, 10, 'ことにしている fala de um hábito que eu mesmo decidi.', true, [g('koto-ni-shite-iru')]),
  tf(P, 11, 'せいで é usado quando o resultado é ruim.', true, [g('okage-sei')]),
  tf(P, 12, 'O certo é 熱いのうちに食べてください.', false, [g('uchi-ni-aida-ni')]),
];
const fill = (n: number, sentence: string, pt: string, answer: string, wrong: string[], gram: string, kanji?: string) =>
  form(P, 'prova', n, `Complete com a forma certa: ${sentence} (${pt})`, answer, wrong, [g(gram)], [], kanji ? { kanji } : {});
const P_FILL: AuthoredExercise[] = [
  fill(13, 'この町は駅から遠いから、家賃が（やすい）わけだ。', 'É longe da estação; é natural que o aluguel seja barato.', 'やすい', ['やすいな', 'やすく'], 'wake', '安い'),
  fill(14, 'あしたは祝日だから、学校は（休み）はずだ。', 'Amanhã é feriado; a escola deve estar fechada.', 'やすみの', ['やすみ', 'やすみな'], 'hazu-beki', '休みの'),
  fill(15, '台風の（せい）、電車が止まりました。', 'Por causa do tufão, o trem parou.', 'せいで', ['おかげで', 'せいに'], 'okage-sei'),
  fill(16, '（あかるい）うちに、帰りましょう。', 'Vamos voltar enquanto está claro.', 'あかるい', ['あかるいの', 'あかるく'], 'uchi-ni-aida-ni', '明るい'),
];
const P_TRAD: AuthoredExercise[] = [
  S(P, 'prova', 17, 'Traduza: "Não é que eu não queira ir."', '行きたくないわけではありません。', 'いきたくないわけではありません。', {
    alts: ['行きたくないわけではない。', 'いきたくないわけではない。', '行きたくないわけじゃありません。'], wrong: ['行きたくないわけがありません。', 'いきたくないわけがありません。'], targets: [g('wake')],
  }),
  S(P, 'prova', 18, 'Traduza: "Promessas devem ser cumpridas."', '約束は守るべきです。', 'やくそくはまもるべきです。', {
    alts: ['約束は守るべきだ。', 'やくそくはまもるべきだ。'], wrong: ['約束は守るはずです。', 'やくそくはまもるはずです。'], targets: [g('hazu-beki')],
  }),
  S(P, 'prova', 19, 'Traduza (hábito seu): "Tenho o hábito de dormir antes da meia-noite." (meia-noite = 十二時)', '十二時前に寝ることにしています。', 'じゅうにじまえにねることにしています。', {
    alts: ['十二時までに寝ることにしています。', 'じゅうにじまでにねることにしています。', '夜十二時前に寝ることにしています。'], wrong: ['十二時前に寝ることになっています。', 'じゅうにじまえにねることになっています。'], targets: [g('koto-ni-shite-iru')],
  }),
  S(P, 'prova', 20, 'Traduza: "Graças a este livro, passei a entender a gramática." (passar a entender = わかるようになる)', 'この本のおかげで、文法がわかるようになりました。', 'このほんのおかげで、ぶんぽうがわかるようになりました。', {
    alts: ['この本のおかげで文法がわかるようになりました。', 'このほんのおかげでぶんぽうがわかるようになりました。'], wrong: ['この本のせいで、文法がわかるようになりました。', 'このほんのせいで、ぶんぽうがわかるようになりました。'], targets: [g('okage-sei'), g('tameni-youni')],
  }),
  S(P, 'prova', 21, 'Traduza: "Toda vez que vou ao Japão, compro livros."', '日本に行くたびに、本を買います。', 'にほんにいくたびに、ほんをかいます。', {
    alts: ['日本に行くたびに本を買います。', 'にほんにいくたびにほんをかいます。', '日本へ行くたびに、本を買います。'], wrong: ['日本に行ったたびに、本を買います。', 'にほんにいったたびに、ほんをかいます。'], targets: [g('uchi-ni-aida-ni')],
  }),
  read(P, 'prova', 22, 'text-m6-02-encomenda', 'Leia o diálogo. O que fazer se o livro atrasar?', ['avisar a loja', 'pedir outro livro', 'esperar uma semana', 'ir buscar na loja']),
];

export function buildM6a() {
  const lessons = [
    lessonItem('M6', L1, 1, 'わけだ, わけではない, わけがない', ['Tirar conclusões com わけだ.', 'Negar em parte com わけではない e com força com わけがない.'],
      [uid('text-m6-01-mudanca'), g('wake'), ...['sumu', 'riyuu', 'nedan', 'goukaku', 'kyuuryou', 'bukka'].map(v)], L1_EX, [uid('exam-n4-simulado')]),
    lessonItem('M6', L2, 2, 'はずだ, はずがない, べきだ', ['Dizer o que deve acontecer (はず) e o que não pode ser (はずがない).', 'Dizer o que se deve fazer (べき).'],
      [uid('text-m6-02-encomenda'), g('hazu-beki'), ...['todoku', 'yakusoku', 'mamoru', 'ayamaru', 'kagi-wo-kakeru'].map(v)], L2_EX, [uid(L1)]),
    lessonItem('M6', L3, 3, 'ことにしている, ことになっている', ['Falar de hábitos que você decidiu.', 'Explicar regras e combinados.'],
      [uid('text-m6-03-regras'), g('koto-ni-shite-iru'), ...['seifuku', 'kisoku', 'nikki', 'amaimono', 'shuushoku'].map(v)], L3_EX, [uid(L2)]),
    lessonItem('M6', L4, 4, 'おかげで × せいで; によって', ['Agradecer com おかげで e culpar com せいで.', 'Dizer que algo varia com によって.'],
      [uid('text-m6-04-jogo'), g('okage-sei'), ...['chuushi', 'shiai', 'shuukan-habit', 'nebou', 'juutai', 'kangaekata'].map(v)], L4_EX, [uid(L3)]),
    lessonItem('M6', L5, 5, 'うちに, あいだに, たびに, とおりに', ['Situar ações no tempo com うちに e あいだに.', 'Dizer "toda vez que" e "do jeito que".'],
      [uid('text-m6-05-conselho'), g('uchi-ni-aida-ni'), ...['wakai', 'sameru', 'menkyo', 'omoidasu', 'setsumeisho', 'kumitateru'].map(v)], L5_EX, [uid(L4)]),
  ];
  const exam = examItem(P, 'Prova 6.1: lições 1 a 5', 'M6', [uid(L5)], [
    ['escolha', 'GRAMMAR_READING', 'Parte 1: múltipla escolha', 5, P_MC],
    ['vf', 'GRAMMAR_READING', 'Parte 2: verdadeiro ou falso', 3, P_TF],
    ['completar', 'PRODUCTION', 'Parte 3: complete com a forma certa', 6, P_FILL],
    ['traducao', 'PRODUCTION', 'Parte 4: tradução e leitura', 16, P_TRAD],
  ], 'Prova interna do Michi, no formato das provas de revisão das apostilas. O mínimo de 70% por parte é uma regra do curso, não uma nota do JLPT.');
  const exercises = [...L1_EX, ...L2_EX, ...L3_EX, ...L4_EX, ...L5_EX, ...P_MC, ...P_TF, ...P_FILL, ...P_TRAD];
  return { lessons, exercises, exam, texts: TEXTS_M6A };
}
