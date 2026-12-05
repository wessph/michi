// M7 (N2) lessons 12–15 and Prova 7.3: business Japanese, softening opinions, aizuchi and interruptions, reading
// editorials. These are skills, not single grammar points, so every production prompt gives the register and the key
// words: typed answers must stay within what a deterministic corrector can accept.
// Sentences are original; reviewed by Claude, Gemini and Groq as teachers.
import type { TextItem } from '@michi/contract';
import { examItem, lessonItem, pick, read, sentN as S, tf } from './authoring.ts';
import { q, text } from './lessons.ts';
import { grammarId as g, vocabId as v } from './lexicon.ts';
import { uid, type AuthoredExercise } from './lib.ts';

export const TEXTS_M7C: TextItem[] = [
  text('text-m7-12-telefone', 'Situação: ligação para uma empresa', 'DIALOGUE',
    '受付：お電話ありがとうございます。ミチ商事でございます。\nマリア：わたくし、サクラ出版のマリアと申します。営業部の田中様はいらっしゃいますか。\n受付：申し訳ございません。田中はただいま席を外しております。\nマリア：そうですか。では、伝言をお願いできますか。\n受付：はい。戻りましたら、折り返しお電話いたします。',
    'うけつけ：おでんわありがとうございます。ミチしょうじでございます。\nマリア：わたくし、サクラしゅっぱんのマリアともうします。えいぎょうぶのたなかさまはいらっしゃいますか。\nうけつけ：もうしわけございません。たなかはただいませきをはずしております。\nマリア：そうですか。では、でんごんをおねがいできますか。\nうけつけ：はい。もどりましたら、おりかえしおでんわいたします。',
    'Recepção: Obrigada por ligar. Michi Comércio.\nMaria: Meu nome é Maria, da Editora Sakura. O senhor Tanaka, do departamento comercial, está?\nRecepção: Sinto muito. O Tanaka não está na mesa no momento.\nMaria: Entendo. Então, posso deixar um recado?\nRecepção: Sim. Quando ele voltar, retornaremos a ligação.',
    [q('q1', 'Por que a Maria não fala com o Tanaka?', ['ele não está na mesa', 'ele está de férias', 'ele saiu da empresa'], '田中はただいま席を外しております。'),
     q('q2', 'O que a recepção promete?', ['retornar a ligação', 'mandar um e-mail', 'ligar no dia seguinte'], '折り返しお電話いたします。')]),
  text('text-m7-13-reuniao', 'Situação: a reunião', 'DIALOGUE',
    '部長：来月から、会議を毎朝八時にしようと思うんだけど、どうかな。\n山田：そうですね…。おっしゃることはわかりますが、八時はちょっと早いんじゃないかと思います。子どもを送ってから来る人もいますし。\n部長：なるほど。じゃあ、九時はどう？\n山田：九時なら、みんな参加しやすい気がします。',
    'ぶちょう：らいげつから、かいぎをまいあさはちじにしようとおもうんだけど、どうかな。\nやまだ：そうですね…。おっしゃることはわかりますが、はちじはちょっとはやいんじゃないかとおもいます。こどもをおくってからくるひともいますし。\nぶちょう：なるほど。じゃあ、くじはどう？\nやまだ：くじなら、みんなさんかしやすいきがします。',
    'Chefe: A partir do mês que vem, penso em fazer a reunião todo dia às oito. Que tal?\nYamada: Bem… Entendo o que o senhor diz, mas acho que oito talvez seja um pouco cedo. Tem gente que vem depois de levar os filhos.\nChefe: Faz sentido. Então, que tal nove?\nYamada: Às nove, tenho a impressão de que fica mais fácil para todos participarem.',
    [q('q1', 'Por que o Yamada acha oito horas cedo?', ['tem gente que leva os filhos antes', 'ele mora longe', 'o trem atrasa'], '子どもを送ってから来る人もいますし。'),
     q('q2', 'Como o Yamada discorda?', ['concorda em parte e suaviza', 'diz "não" direto', 'não responde'], 'おっしゃることはわかりますが')]),
  text('text-m7-14-conversa', 'Situação: conversa com uma colega', 'DIALOGUE',
    'ゆき：週末、京都に行ってきたんです。\nマリア：へえ、いいですね。紅葉はどうでしたか。\nゆき：ちょうどきれいでした。でも、人がすごく多くて…。\nマリア：ああ、そうなんですか。\nゆき：ええ。朝早く行くと、すいているらしいですよ。\nマリア：なるほど。今度そうしてみます。',
    'ゆき：しゅうまつ、きょうとにいってきたんです。\nマリア：へえ、いいですね。こうようはどうでしたか。\nゆき：ちょうどきれいでした。でも、ひとがすごくおおくて…。\nマリア：ああ、そうなんですか。\nゆき：ええ。あさはやくいくと、すいているらしいですよ。\nマリア：なるほど。こんどそうしてみます。',
    'Yuki: No fim de semana fui a Kyoto.\nMaria: Nossa, que bom. E as folhas de outono?\nYuki: Estavam lindas, no ponto certo. Mas tinha muita gente…\nMaria: Ah, é mesmo?\nYuki: É. Dizem que, indo cedo, fica mais vazio.\nMaria: Faz sentido. Da próxima vez vou fazer isso.',
    [q('q1', 'Qual era o problema em Kyoto?', ['muita gente', 'chuva', 'as folhas já tinham caído'], '人がすごく多くて'),
     q('q2', 'Que dica a Yuki dá?', ['ir cedo de manhã', 'ir à noite', 'ir no inverno'], '朝早く行くと、すいているらしいですよ。')]),
  text('text-m7-15-editorial', 'Leitura: um editorial', 'NOTICE_250',
    '最近、「若者は本を読まなくなった」とよく言われる。しかし、本当にそうだろうか。調査によると、紙の本を読む人は減っているが、スマホで小説を読む若者は増えている。つまり、読む量が減ったとは限らないのである。読書の形が変わったと考えられる。大人は、若者の新しい読み方をもっと認めるべきではないだろうか。',
    'さいきん、「わかものはほんをよまなくなった」とよくいわれる。しかし、ほんとうにそうだろうか。ちょうさによると、かみのほんをよむひとはへっているが、スマホでしょうせつをよむわかものはふえている。つまり、よむりょうがへったとはかぎらないのである。どくしょのかたちがかわったとかんがえられる。おとなは、わかもののあたらしいよみかたをもっとみとめるべきではないだろうか。',
    'Ultimamente se diz muito que "os jovens deixaram de ler livros". Mas será mesmo? Segundo uma pesquisa, as pessoas que leem livros de papel diminuem, mas aumentam os jovens que leem romances no celular. Ou seja, não necessariamente a quantidade de leitura caiu. Pode-se considerar que a forma de ler mudou. Os adultos não deveriam reconhecer mais o novo jeito de ler dos jovens?',
    [q('q1', 'Qual é a opinião do autor?', ['os adultos deveriam aceitar o novo jeito de ler', 'os jovens não leem mais', 'os livros de papel são melhores'], 'もっと認めるべきではないだろうか。'),
     q('q2', 'Em que o autor se baseia?', ['numa pesquisa', 'na própria experiência', 'na opinião de um professor'], '調査によると')]),
];

// ---------- Lesson 12 ----------
const L12 = 'lesson-m7-12';
const T12 = [g('business')];
const L12_EX: AuthoredExercise[] = [
  pick(L12, 'guiado', 1, 'Você atende o telefone na empresa e um cliente pede para falar com seu colega Tanaka, que saiu da mesa. O que você diz?', ['田中はただいま席を外しております。', '田中さんはただいま席を外していらっしゃいます。', '田中さんはいないよ。', '田中様は今いません。'], T12, ['Colega da sua empresa, para um cliente: sem さん e com linguagem humilde.']),
  pick(L12, 'guiado', 2, 'Como começa normalmente um e-mail de trabalho para um cliente?', ['お世話になっております。', 'こんにちは！', 'お疲れさま。', 'はじめまして、元気？'], T12, ['Fórmula fixa: お世話になっております.']),
  pick(L12, 'guiado', 3, 'Qual é a desculpa mais adequada a um cliente que teve um problema?', ['このたびはご迷惑をおかけし、大変申し訳ございませんでした。', 'ごめんね、迷惑かけて。', 'すみません、ちょっと。', '迷惑でしたか？'], T12, ['Desculpa formal: 大変申し訳ございません.']),
  pick(L12, 'guiado', 4, 'O que significa 折り返しお電話いたします?', ['vamos retornar a ligação', 'vamos desligar agora', 'ligue mais tarde', 'o telefone está quebrado'], T12),
  S(L12, 'livre', 1, 'Ao telefone, peça ao cliente para esperar um momento. Use 少々 e a forma educada com ください.', '少々お待ちください。', 'しょうしょうおまちください。', {
    alts: ['少々お待ちくださいませ。', 'しょうしょうおまちくださいませ。', '少々お待ちいただけますか。', 'しょうしょうおまちいただけますか。'],
    wrong: ['ちょっと待って。', 'ちょっとまって。'], targets: T12, hints: ['少々 + お待ちください.'],
  }),
  S(L12, 'producao', 1, 'Escreva a frase de um e-mail: "Segue o material em anexo; pedimos que confira." Use 資料, 添付いたしました, ご確認 e よろしくお願いいたします.', '資料を添付いたしましたので、ご確認をよろしくお願いいたします。', 'しりょうをてんぷいたしましたので、ごかくにんをよろしくおねがいいたします。', {
    alts: ['資料を添付いたしましたので、ご確認のほどよろしくお願いいたします。', 'しりょうをてんぷいたしましたので、ごかくにんのほどよろしくおねがいいたします。', '資料を添付いたしました。ご確認をよろしくお願いいたします。', 'しりょうをてんぷいたしました。ごかくにんをよろしくおねがいいたします。', '資料を添付いたしましたので、ご確認よろしくお願いいたします。'],
    wrong: ['資料を添付したから、確認して。', 'しりょうをてんぷしたから、かくにんして。'], targets: T12, hints: ['〜いたしましたので、ご確認(のほど)よろしくお願いいたします.'],
  }),
  S(L12, 'producao', 2, 'Peça desculpas formais a um cliente pelo atraso na entrega. Use 納品が遅れて, ご迷惑をおかけし e 大変申し訳ございません (entrega = 納品).', '納品が遅れて、ご迷惑をおかけし、大変申し訳ございません。', 'のうひんがおくれて、ごめいわくをおかけし、たいへんもうしわけございません。', {
    alts: ['納品が遅れてご迷惑をおかけし、大変申し訳ございません。', 'のうひんがおくれてごめいわくをおかけし、たいへんもうしわけございません。', '納品が遅れて、ご迷惑をおかけし、大変申し訳ございませんでした。', 'のうひんがおくれて、ごめいわくをおかけし、たいへんもうしわけございませんでした。', '納品が遅れまして、ご迷惑をおかけし、大変申し訳ございません。'],
    wrong: ['納品が遅れて、ごめんなさい。', 'のうひんがおくれて、ごめんなさい。'], targets: T12, hints: ['ご迷惑をおかけし + 大変申し訳ございません.'],
  }),
  read(L12, 'avaliacao', 1, 'text-m7-12-telefone', 'Leia o diálogo. Por que a recepção diz 田中 sem さん?', ['ele é da própria empresa e ela fala com alguém de fora', 'ela não gosta dele', 'ele é mais novo que ela', 'é um erro de educação'], ['Para quem é de fora, o colega é tratado com humildade.']),
];

// ---------- Lesson 13 ----------
const L13 = 'lesson-m7-13';
const T13 = [g('yawarageru')];
const L13_EX: AuthoredExercise[] = [
  pick(L13, 'guiado', 1, 'Numa reunião, qual é a forma mais suave de dizer que o plano parece difícil?', ['その計画は、ちょっと難しいんじゃないかと思います。', 'その計画は難しいです。', 'その計画は無理だ。', 'その計画はだめですよ。'], T13, ['〜んじゃないかと思います suaviza.']),
  pick(L13, 'guiado', 2, 'Como discordar do chefe com educação?', ['おっしゃることはわかりますが、個人的には少し反対です。', '部長は間違っています。', 'いや、違うでしょう。', '反対！'], T13, ['Concorde em parte primeiro.']),
  pick(L13, 'guiado', 3, 'O que expressa 気がします em 安くなった気がします?', ['uma impressão (mais suave que と思います)', 'uma certeza', 'uma ordem', 'uma pergunta'], T13),
  pick(L13, 'guiado', 4, 'Complete (substantivo): 原因は寝不足（　）んじゃないかと思います。', ['な', 'だ', 'の', 'で'], T13, ['Substantivo + な + んじゃないか.']),
  S(L13, 'livre', 1, 'Diga com suavidade que o restaurante parece um pouco caro. Use ちょっと, 高い e んじゃないかと思います (restaurante = あのレストラン).', 'あのレストランはちょっと高いんじゃないかと思います。', 'あのレストランはちょっとたかいんじゃないかとおもいます。', {
    alts: ['あのレストランは、ちょっと高いんじゃないかと思います。', 'あのレストランは、ちょっとたかいんじゃないかとおもいます。', 'あのレストランはちょっと高いのではないかと思います。', 'あのレストランはちょっとたかいのではないかとおもいます。'],
    wrong: ['あのレストランは高いです。', 'あのレストランはたかいです。'], targets: T13, hints: ['〜んじゃないかと思います.'],
  }),
  S(L13, 'producao', 1, 'Discorde do chefe: "Entendo o que o senhor diz, mas pessoalmente sou contra." Use おっしゃること, わかりますが, 個人的には, 反対.', 'おっしゃることはわかりますが、個人的には反対です。', 'おっしゃることはわかりますが、こじんてきにははんたいです。', {
    alts: ['おっしゃることはよくわかりますが、個人的には反対です。', 'おっしゃることはよくわかりますが、こじんてきにははんたいです。', 'おっしゃることはわかりますが、わたしは個人的には反対です。', 'おっしゃることは分かりますが、個人的には反対です。'],
    wrong: ['部長の意見は間違っています。', 'ぶちょうのいけんはまちがっています。'], targets: T13, hints: ['Concordância parcial + 個人的には.'],
  }),
  S(L13, 'producao', 2, 'Dê sua impressão: "Tenho a impressão de que o Japão ficou mais caro." Use 日本, 高くなった e 気がします.', '日本は高くなった気がします。', 'にほんはたかくなったきがします。', {
    alts: ['日本は前より高くなった気がします。', 'にほんはまえよりたかくなったきがします。', '日本は物価が高くなった気がします。', 'にほんはぶっかがたかくなったきがします。', '日本が高くなった気がします。'],
    wrong: ['日本は高くなった気です。', 'にほんはたかくなったきです。'], targets: T13, hints: ['Forma curta + 気がします.'],
  }),
  read(L13, 'avaliacao', 1, 'text-m7-13-reuniao', 'Leia o diálogo. Que horário fica no fim?', ['nove horas (sugestão do chefe, aceita pelo Yamada)', 'oito horas', 'dez horas', 'ninguém decidiu'], ['九時なら…気がします.']),
];

// ---------- Lesson 14 ----------
const L14 = 'lesson-m7-14';
const T14 = [g('aizuchi')];
const L14_EX: AuthoredExercise[] = [
  pick(L14, 'guiado', 1, 'Um colega conta algo que você não sabia. Qual あいづち combina?', ['へえ、そうなんですか。', 'そうですね。', 'えっと。', 'お話し中すみません。'], T14, ['Informação nova: そうなんですか.']),
  pick(L14, 'guiado', 2, 'Você precisa pensar antes de responder. O que diz?', ['えっと、そうですね…。', 'なるほど。', 'へえ。', 'お世話になっております。'], T14, ['Preencher o silêncio: えっと / そうですね….']),
  pick(L14, 'guiado', 3, 'O chefe está falando e você precisa fazer uma pergunta. Como interromper?', ['お話し中すみません。一つ伺ってもよろしいでしょうか。', 'ねえ、ちょっと。', 'あの、質問！', 'なるほど、でも。'], T14, ['Peça licença: お話し中すみません.']),
  pick(L14, 'guiado', 4, 'Com um superior, qual resposta é mais adequada do que repetir なるほど?', ['おっしゃるとおりです。', 'うん、うん。', 'なんか、そうだね。', 'へえ。'], T14, ['Com superiores: おっしゃるとおりです / そうなんですね.']),
  S(L14, 'livre', 1, 'Reaja a uma notícia que você não sabia: "Nossa, é mesmo? Eu não sabia." Use へえ, そうなんですか e 知りませんでした.', 'へえ、そうなんですか。知りませんでした。', 'へえ、そうなんですか。しりませんでした。', {
    alts: ['へえ、そうなんですか。全然知りませんでした。', 'へえ、そうなんですか。ぜんぜんしりませんでした。', 'へえ、そうなんですね。知りませんでした。', 'へえ、そうなんですか、知りませんでした。'],
    wrong: ['へえ、そうですね。知りました。'], targets: T14, hints: ['Informação nova: そうなんですか.'],
  }),
  S(L14, 'producao', 1, 'Interrompa uma reunião com educação para fazer uma pergunta. Use お話し中すみません e 一つ伺ってもよろしいでしょうか.', 'お話し中すみません。一つ伺ってもよろしいでしょうか。', 'おはなしちゅうすみません。ひとつうかがってもよろしいでしょうか。', {
    alts: ['お話し中すみません、一つ伺ってもよろしいでしょうか。', 'おはなしちゅうすみません、ひとつうかがってもよろしいでしょうか。', 'お話し中すみません。ひとつ伺ってもよろしいでしょうか。', 'お話し中すみません。一つお伺いしてもよろしいでしょうか。', 'お話し中すみません。一つ伺ってもよろしいですか。'],
    wrong: ['ちょっと待って、質問がある。', 'ちょっとまって、しつもんがある。'], targets: T14, hints: ['Licença + pedido humilde (伺う).'],
  }),
  S(L14, 'producao', 2, 'Ganhe tempo antes de propor uma data: "Hum, deixa eu ver… Que tal terça da semana que vem?" Use えっと, そうですね e どうでしょうか.', 'えっと、そうですね。来週の火曜日はどうでしょうか。', 'えっと、そうですね。らいしゅうのかようびはどうでしょうか。', {
    alts: ['えっと、そうですね…。来週の火曜日はどうでしょうか。', 'えっと、そうですね、来週の火曜日はどうでしょうか。', 'えっと、そうですね、らいしゅうのかようびはどうでしょうか。', 'えっと、そうですね。来週の火曜日はいかがでしょうか。'],
    wrong: ['来週の火曜日だ。', 'らいしゅうのかようびだ。'], targets: T14, hints: ['Preenchimento + sugestão educada.'],
  }),
  read(L14, 'avaliacao', 1, 'text-m7-14-conversa', 'Leia o diálogo. Quais あいづち a Maria usa?', ['へえ, そうなんですか, なるほど', 'えっと, あの', 'お話し中すみません', 'おっしゃるとおりです'], ['Sinais de escuta.']),
];

// ---------- Lesson 15 ----------
const L15 = 'lesson-m7-15';
const T15 = [g('ronsetsu')];
const L15_EX: AuthoredExercise[] = [
  pick(L15, 'guiado', 1, 'Num editorial, o que expressa 〜べきではないだろうか?', ['a proposta do autor, de forma suave', 'uma dúvida real do autor', 'uma proibição', 'um fato comprovado'], T15, ['É opinião, não dúvida.']),
  pick(L15, 'guiado', 2, 'Complete: 高い物がいい物だ（　）。 (nem sempre)', ['とは限らない', 'と考えられる', 'と言える', 'のではないだろうか'], T15, ['Não necessariamente: とは限らない.']),
  pick(L15, 'guiado', 3, 'Complete (conclusão cautelosa): 原因は収入の減少だ（　）。', ['と考えられる', 'とは限らない', 'べきではない', 'くせに'], T15, ['Pode-se considerar: と考えられる.']),
  S(L15, 'livre', 1, 'Escreva em estilo de texto: "Nem sempre o que é caro é bom." Use 高い物, いい物 e とは限らない.', '高い物がいい物だとは限らない。', 'たかいものがいいものだとはかぎらない。', {
    alts: ['高い物がいい物とは限らない。', 'たかいものがいいものとはかぎらない。', '高い物が、いい物だとは限らない。', '高いものがいいものだとは限らない。', '高い物がいい物だとは限りません。'],
    wrong: ['高い物はいい物ではない。', 'たかいものはいいものではない。'], targets: T15, hints: ['〜とは限らない = não necessariamente.'],
  }),
  S(L15, 'producao', 1, 'Proponha, como num editorial: "Não seria o caso de rever o sistema atual?" Use 今の制度, 見直す e べきではないだろうか.', '今の制度を見直すべきではないだろうか。', 'いまのせいどをみなおすべきではないだろうか。', {
    alts: ['今の制度を見直すべきではないでしょうか。', 'いまのせいどをみなおすべきではないでしょうか。', '今の制度は見直すべきではないだろうか。', 'いまのせいどはみなおすべきではないだろうか。'],
    wrong: ['今の制度を見直すべきだろうか。', 'いまのせいどをみなおすべきだろうか。'], targets: T15, hints: ['Proposta suave: べきではないだろうか.'],
  }),
  S(L15, 'producao', 2, 'Escreva uma conclusão cautelosa: "Pode-se considerar que a forma de ler mudou." Use 読書の形, 変わった e と考えられる.', '読書の形が変わったと考えられる。', 'どくしょのかたちがかわったとかんがえられる。', {
    alts: ['読書の形が変わったと考えられます。', 'どくしょのかたちがかわったとかんがえられます。', '読書の形は変わったと考えられる。', 'どくしょのかたちはかわったとかんがえられる。'],
    wrong: ['読書の形が変わったとは限らない。', 'どくしょのかたちがかわったとはかぎらない。'], targets: T15, hints: ['Conclusão cautelosa: と考えられる.'],
  }),
  read(L15, 'avaliacao', 1, 'text-m7-15-editorial', 'Leia o editorial. Qual frase traz a opinião principal do autor?', ['もっと認めるべきではないだろうか', '本を読まなくなったとよく言われる', '紙の本を読む人は減っている', '調査によると']),
];

// ---------- Prova 7.3 ----------
const P = 'exam-m7-3';
const P_MC: AuthoredExercise[] = [
  pick(P, 'prova', 1, 'Ao telefone, um cliente pergunta pela sua chefe Suzuki, que está em reunião. O que você diz?', ['鈴木はただいま会議中でございます。', '鈴木さんは会議中でいらっしゃいます。', '鈴木部長様は会議です。', '鈴木さん、今会議だよ。'], [g('business')]),
  pick(P, 'prova', 2, 'Como fechar um e-mail de trabalho?', ['よろしくお願いいたします。', 'じゃあね。', 'お世話になっております。', 'お疲れさまでした！'], [g('business')]),
  pick(P, 'prova', 3, 'Qual frase suaviza uma crítica?', ['この説明は少しわかりにくいんじゃないかと思います。', 'この説明はわかりにくいです。', 'この説明はだめだ。', 'この説明は全然わからない。'], [g('yawarageru')]),
  pick(P, 'prova', 4, 'A amiga conta que vai se casar e você não sabia. Qual reação combina?', ['えっ、そうなんですか！', 'そうですね。', 'えっと…。', 'おっしゃるとおりです。'], [g('aizuchi')]),
  pick(P, 'prova', 5, 'Num editorial, qual expressão marca a opinião do autor?', ['〜のではないだろうか', '〜によると', '〜と言われる', '〜が増えている'], [g('ronsetsu')]),
  pick(P, 'prova', 6, 'Complete: 有名な大学を出た人が、仕事ができる（　）。', ['とは限らない', 'と考えられる', 'べきではないだろうか', '気がする'], [g('ronsetsu')]),
  pick(P, 'prova', 7, 'Qual é a forma correta de suavizar com substantivo?', ['原因はストレスなんじゃないかと思います。', '原因はストレスだんじゃないかと思います。', '原因はストレスのんじゃないかと思います。', '原因はストレスでんじゃないかと思います。'], [g('yawarageru')]),
];
const P_TF: AuthoredExercise[] = [
  tf(P, 8, 'Ao falar com um cliente, chama-se o colega da própria empresa de 田中さん.', false, [g('business')]),
  tf(P, 9, 'お世話になっております pode abrir um e-mail de trabalho mesmo sem intimidade.', true, [g('business')]),
  tf(P, 10, '気がします expressa uma impressão, mais suave do que と思います.', true, [g('yawarageru')]),
  tf(P, 11, 'Com amigos e com o chefe, うん e なんか são igualmente adequados.', false, [g('aizuchi')]),
  tf(P, 12, 'Em editoriais, のではないだろうか costuma ser uma dúvida real do autor.', false, [g('ronsetsu')]),
];
const P_TRAD: AuthoredExercise[] = [
  S(P, 'prova', 13, 'Ao telefone, diga que vai retornar a ligação. Use 折り返し e お電話いたします.', '折り返しお電話いたします。', 'おりかえしおでんわいたします。', {
    alts: ['のちほど折り返しお電話いたします。', 'のちほどおりかえしおでんわいたします。', 'こちらから折り返しお電話いたします。', '折り返しお電話いたしますので、少々お待ちください。'], wrong: ['あとで電話するね。', 'あとででんわするね。'], targets: [g('business')],
  }),
  S(P, 'prova', 14, 'Peça desculpas a um cliente pelo transtorno. Use ご迷惑をおかけし e 大変申し訳ございませんでした.', 'ご迷惑をおかけし、大変申し訳ございませんでした。', 'ごめいわくをおかけし、たいへんもうしわけございませんでした。', {
    alts: ['このたびはご迷惑をおかけし、大変申し訳ございませんでした。', 'このたびはごめいわくをおかけし、たいへんもうしわけございませんでした。', 'ご迷惑をおかけして、大変申し訳ございませんでした。', 'ご迷惑をおかけし、大変申し訳ございません。'], wrong: ['迷惑かけて、ごめん。', 'めいわくかけて、ごめん。'], targets: [g('business')],
  }),
  S(P, 'prova', 15, 'Suavize: "Acho que talvez seja um pouco cedo." Use ちょっと, 早い e んじゃないかと思います.', 'ちょっと早いんじゃないかと思います。', 'ちょっとはやいんじゃないかとおもいます。', {
    alts: ['ちょっと早いのではないかと思います。', 'ちょっとはやいのではないかとおもいます。', 'それはちょっと早いんじゃないかと思います。', '少し早いんじゃないかと思います。', 'すこしはやいんじゃないかとおもいます。'], wrong: ['早すぎます。', 'はやすぎます。'], targets: [g('yawarageru')],
  }),
  S(P, 'prova', 16, 'Escreva em estilo de texto: "Nem sempre quem estuda muito tira notas boas." Use 勉強する人, 成績がいい e とは限らない.', 'たくさん勉強する人が成績がいいとは限らない。', 'たくさんべんきょうするひとがせいせきがいいとはかぎらない。', {
    alts: ['よく勉強する人が成績がいいとは限らない。', 'よくべんきょうするひとがせいせきがいいとはかぎらない。', 'たくさん勉強する人の成績がいいとは限らない。', 'たくさん勉強する人が、成績がいいとは限らない。', 'たくさん勉強する人が成績がいいとは限りません。'], wrong: ['たくさん勉強する人は成績がよくない。'], targets: [g('ronsetsu')],
  }),
  read(P, 'prova', 17, 'text-m7-15-editorial', 'Leia o editorial. O que o autor diz sobre a quantidade de leitura?', ['não necessariamente diminuiu', 'diminuiu muito', 'aumentou muito', 'não há dados']),
  read(P, 'prova', 18, 'text-m7-13-reuniao', 'Leia o diálogo. Que expressão o Yamada usa para concordar em parte antes de discordar?', ['おっしゃることはわかりますが', 'そうですね', 'なるほど', 'どうかな']),
];

export function buildM7c() {
  const lessons = [
    lessonItem('M7', L12, 12, 'Japonês de trabalho: telefone, e-mail, desculpas', ['Atender e fazer ligações de trabalho.', 'Usar as fórmulas de e-mail e pedir desculpas formais.'],
      [uid('text-m7-12-telefone'), g('business'), ...['orikaeshi', 'dengon', 'tantousha', 'meiwaku', 'kakunin', 'tenpu'].map(v)], L12_EX, [uid('exam-m7-2')]),
    lessonItem('M7', L13, 13, 'Suavizar opiniões e palavras de amortecimento', ['Dar opiniões e discordar sem soar duro.'],
      [uid('text-m7-13-reuniao'), g('yawarageru'), ...['kojinteki', 'teian', 'sansei', 'hantai'].map(v)], L13_EX, [uid(L12)]),
    lessonItem('M7', L14, 14, 'あいづち, preenchimentos e interrupções educadas', ['Mostrar que está ouvindo, ganhar tempo e interromper com educação.'],
      [uid('text-m7-14-conversa'), g('aizuchi'), ...['naruhodo', 'aizuchi'].map(v)], L14_EX, [uid(L13)]),
    lessonItem('M7', L15, 15, 'Leitura de editoriais e textos de opinião', ['Achar a opinião do autor e a estrutura de um texto argumentativo.'],
      [uid('text-m7-15-editorial'), g('ronsetsu'), ...['shasetsu', 'shuchou', 'konkyo', 'seido'].map(v)], L15_EX, [uid(L14)]),
  ];
  const exam = examItem(P, 'Prova 7.3: lições 12 a 15', 'M7', [uid(L15)], [
    ['escolha', 'GRAMMAR_READING', 'Parte 1: múltipla escolha', 6, P_MC],
    ['vf', 'GRAMMAR_READING', 'Parte 2: verdadeiro ou falso', 4, P_TF],
    ['producao', 'PRODUCTION', 'Parte 3: produção guiada e leitura', 20, P_TRAD],
  ], 'Prova interna do Michi, no formato das provas de revisão das apostilas. O mínimo de 70% por parte é uma regra do curso, não uma nota do JLPT.');
  const exercises = [...L12_EX, ...L13_EX, ...L14_EX, ...L15_EX, ...P_MC, ...P_TF, ...P_TRAD];
  return { lessons, exercises, exam, texts: TEXTS_M7C };
}
