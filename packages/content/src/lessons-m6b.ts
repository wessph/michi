// M6 (N3) lessons 6–11 and Prova 6.2: わりに / にしては / 反面 / 一方, がち / 気味 / っぽい, に違いない / おそれがある,
// について / に関して / に対して / として, だけでなく / ばかりでなく / に限らず, さえ〜ば / しかない.
// Sentences are original; reviewed by Claude, Gemini and Groq as teachers.
import type { TextItem } from '@michi/contract';
import { examItem, form, lessonItem, pick, read, sentN as S, tf } from './authoring.ts';
import { q, text } from './lessons.ts';
import { grammarId as g, vocabId as v } from './lexicon.ts';
import { uid, type AuthoredExercise } from './lib.ts';

export const TEXTS_M6B: TextItem[] = [
  text('text-m6-06-cidade', 'Leitura: cidade grande ou interior?', 'NOTICE_250',
    '東京の生活は便利な反面、家賃が高くて、自然が少ない。一方、田舎は不便だが、空気がきれいで静かだ。わたしの町は小さいわりに、店が多くて住みやすい。',
    'とうきょうのせいかつはべんりなはんめん、やちんがたかくて、しぜんがすくない。いっぽう、いなかはふべんだが、くうきがきれいでしずかだ。わたしのまちはちいさいわりに、みせがおおくてすみやすい。',
    'A vida em Tóquio é prática, mas o aluguel é caro e há pouca natureza. Já o interior é pouco prático, mas o ar é limpo e é tranquilo. A minha cidade, para o tamanho que tem, tem muitas lojas e é boa de morar.',
    [q('q1', 'Qual é o lado ruim de Tóquio?', ['aluguel caro e pouca natureza', 'é pouco prática', 'o ar é sujo e barulhento'], '家賃が高くて、自然が少ない。'),
     q('q2', 'O que a pessoa diz da própria cidade?', ['tem muitas lojas para o tamanho', 'é grande demais', 'não tem lojas'], '小さいわりに、店が多くて住みやすい。')]),
  text('text-m6-07-saude', 'Situação: no médico', 'DIALOGUE',
    '医者：どうしましたか。\nマリア：最近、疲れ気味で、よく頭が痛くなるんです。\n医者：仕事が忙しいと、運動不足になりがちですからね。少し歩くようにしてください。\nマリア：はい。それから、忘れっぽくなって…。\n医者：それは寝不足のせいかもしれませんね。',
    'いしゃ：どうしましたか。\nマリア：さいきん、つかれぎみで、よくあたまがいたくなるんです。\nいしゃ：しごとがいそがしいと、うんどうぶそくになりがちですからね。すこしあるくようにしてください。\nマリア：はい。それから、わすれっぽくなって…。\nいしゃ：それはねぶそくのせいかもしれませんね。',
    'Médico: O que houve?\nMaria: Ultimamente ando meio cansada e tenho dor de cabeça com frequência.\nMédico: Com o trabalho corrido, a gente tende a ficar sem exercício. Procure caminhar um pouco.\nMaria: Certo. E também fiquei esquecida…\nMédico: Isso pode ser culpa da falta de sono.',
    [q('q1', 'Como a Maria se sente?', ['meio cansada, com dores de cabeça', 'com febre alta', 'muito bem'], '疲れ気味で、よく頭が痛くなるんです。'),
     q('q2', 'O que o médico recomenda?', ['caminhar um pouco', 'parar de trabalhar', 'tomar remédio todo dia'], '少し歩くようにしてください。')]),
  text('text-m6-08-noticia', 'Leitura: notícia do tempo', 'NOTICE_250',
    '【ニュース】大型の台風が近づいています。あしたの朝、九州に上陸するおそれがあります。強い雨と風による被害のおそれもあるため、不要な外出はしないでください。',
    '【ニュース】おおがたのたいふうがちかづいています。あしたのあさ、きゅうしゅうにじょうりくするおそれがあります。つよいあめとかぜによるひがいのおそれもあるため、ふようながいしゅつはしないでください。',
    '[Notícia] Um tufão grande está se aproximando. Há risco de ele chegar a Kyushu amanhã de manhã. Como também há risco de danos por chuva e vento fortes, evitem sair sem necessidade.',
    [q('q1', 'Onde o tufão pode chegar?', ['em Kyushu', 'em Tóquio', 'em Hokkaido'], '九州に上陸するおそれがあります。'),
     q('q2', 'O que a notícia pede?', ['não sair sem necessidade', 'comprar comida', 'ir ao trabalho mais cedo'], '不要な外出はしないでください。')]),
  text('text-m6-09-palestra', 'Leitura: a palestra', 'SHORT_80',
    'きのう、留学生の代表として、環境問題についてスピーチをしました。終わったあと、わたしの意見に対して、たくさん質問がありました。',
    'きのう、りゅうがくせいのだいひょうとして、かんきょうもんだいについてスピーチをしました。おわったあと、わたしのいけんにたいして、たくさんしつもんがありました。',
    'Ontem fiz um discurso sobre problemas ambientais como representante dos estudantes estrangeiros. No fim, houve muitas perguntas sobre a minha opinião.',
    [q('q1', 'Sobre o que foi o discurso?', ['problemas ambientais', 'história do Japão', 'anime'], '環境問題についてスピーチをしました。'),
     q('q2', 'Em que papel a pessoa falou?', ['como representante dos estudantes estrangeiros', 'como professora', 'como jornalista'], '留学生の代表として')]),
  text('text-m6-10-anime', 'Leitura: o festival de anime', 'SHORT_80',
    'この祭りは子どもだけでなく、大人も楽しめます。日本人に限らず、外国人の参加者も多いです。アニメの歌のコンサートもあります。',
    'このまつりはこどもだけでなく、おとなもたのしめます。にほんじんにかぎらず、がいこくじんのさんかしゃもおおいです。アニメのうたのコンサートもあります。',
    'Este festival pode ser aproveitado não só por crianças, mas também por adultos. Não só japoneses: há muitos participantes estrangeiros. Também tem show de músicas de anime.',
    [q('q1', 'Quem pode aproveitar o festival?', ['crianças e adultos', 'só crianças', 'só adultos'], '子どもだけでなく、大人も楽しめます。'),
     q('q2', 'O que a frase com に限らず diz?', ['há muitos participantes estrangeiros também', 'só japoneses participam', 'estrangeiros não podem entrar'], '日本人に限らず、外国人の参加者も多いです。')]),
  text('text-m6-11-ultimo-trem', 'Situação: perdeu o último trem', 'DIALOGUE',
    'マリア：あ、終電が行ってしまいました。\nたなか：バスもないし、タクシーで帰るしかないですね。\nマリア：お金が足りるかな…。\nたなか：大丈夫ですよ。駅まで行きさえすれば、タクシーはすぐ見つかりますから。',
    'マリア：あ、しゅうでんがいってしまいました。\nたなか：バスもないし、タクシーでかえるしかないですね。\nマリア：おかねがたりるかな…。\nたなか：だいじょうぶですよ。えきまでいきさえすれば、タクシーはすぐみつかりますから。',
    'Maria: Ah, o último trem já foi.\nTanaka: Também não tem ônibus; o jeito é voltar de táxi.\nMaria: Será que meu dinheiro dá…\nTanaka: Fica tranquila. Basta ir até a estação que logo se acha um táxi.',
    [q('q1', 'Como eles vão voltar?', ['de táxi', 'de ônibus', 'a pé'], 'タクシーで帰るしかないですね。'),
     q('q2', 'O que basta fazer para achar um táxi?', ['ir até a estação', 'ligar para a empresa', 'esperar uma hora'], '駅まで行きさえすれば')]),
];

// ---------- Lesson 6 ----------
const L6 = 'lesson-m6-06';
const T6 = [g('wari-ni')];
const L6_EX: AuthoredExercise[] = [
  pick(L6, 'guiado', 1, 'É gostoso para o preço que custa. Complete: この店は値段の（　）、おいしい。', ['わりに', 'にしては', '反面', '一方'], T6, ['Comparado ao esperado: わりに.']),
  pick(L6, 'guiado', 2, 'Para uma primeira vez, está ótimo. Complete: 初めて（　）、上手ですね。', ['にしては', 'のわりに', '反面', '一方'], T6, ['Dado um fato concreto, surpresa: にしては.']),
  pick(L6, 'guiado', 3, 'O mesmo emprego tem dois lados. Complete: この仕事は給料が高い（　）、休みが少ない。', ['反面', '一方で', 'にしては', 'のわりに'], T6, ['Mesmo assunto, lado bom e ruim: 反面.']),
  pick(L6, 'guiado', 4, 'Duas pessoas diferentes. Complete: 兄はスポーツが好きな（　）、弟は本が好きだ。', ['一方', '反面', 'にしては', 'わりに'], T6, ['Contraste entre duas coisas: 一方.']),
  S(L6, 'livre', 1, 'Escreva em japonês: "Este restaurante é gostoso para o preço."', 'このレストランは値段のわりに、おいしいです。', 'このレストランはねだんのわりに、おいしいです。', {
    alts: ['このレストランは値段のわりにおいしいです。', 'このレストランはねだんのわりにおいしいです。', 'このレストランは値段のわりに、料理がおいしいです。'],
    wrong: ['このレストランは値段わりに、おいしいです。', 'このレストランはねだんわりに、おいしいです。'], targets: T6, hints: ['Substantivo + の + わりに.'],
  }),
  S(L6, 'producao', 1, 'Elogie um aluno: "Para quem estuda há só um ano, você fala muito bem." (um ano de estudo = 一年しか勉強していない)', '一年しか勉強していないにしては、とても上手ですね。', 'いちねんしかべんきょうしていないにしては、とてもじょうずですね。', {
    alts: ['一年しか勉強していないにしては、話すのがとても上手ですね。', 'いちねんしかべんきょうしていないにしては、はなすのがとてもじょうずですね。', '一年しか勉強していないにしては、日本語がとても上手ですね。', '一年しか勉強していないにしては、とても上手に話しますね。', '一年しか勉強していないにしては、とても上手です。', '一年しか勉強していないわりに、とても上手ですね。', 'いちねんしかべんきょうしていないわりに、とてもじょうずですね。'],
    wrong: ['一年しか勉強していない反面、とても上手ですね。', 'いちねんしかべんきょうしていないはんめん、とてもじょうずですね。'], targets: T6, hints: ['Surpresa dado o fato: にしては (ou わりに).'],
  }),
  S(L6, 'producao', 2, 'Escreva em japonês: "A vida na cidade grande é prática, mas, por outro lado, custa caro." (custar caro = お金がかかる)', '都会の生活は便利な反面、お金がかかります。', 'とかいのせいかつはべんりなはんめん、おかねがかかります。', {
    alts: ['都会の生活は便利な反面、お金がかかる。', 'とかいのせいかつはべんりなはんめん、おかねがかかる。', '都会の生活は便利である反面、お金がかかります。', '都会の生活はべんりな反面、お金がかかります。'],
    wrong: ['都会の生活は便利反面、お金がかかります。', 'とかいのせいかつはべんりはんめん、おかねがかかります。'], targets: T6, hints: ['Adjetivo な + な + 反面.'],
  }),
  read(L6, 'avaliacao', 1, 'text-m6-06-cidade', 'Leia o texto. Qual é o lado bom do interior?', ['ar limpo e tranquilidade', 'muitas lojas', 'aluguel caro', 'é prático'], ['一方 introduz o contraste.']),
];

// ---------- Lesson 7 ----------
const L7 = 'lesson-m6-07';
const T7 = [g('gachi-gimi-ppoi')];
const L7_EX: AuthoredExercise[] = [
  pick(L7, 'guiado', 1, 'Costuma acontecer: "No inverno, costumo pegar resfriado." 冬はかぜをひき（　）です。', ['がち', '気味', 'っぽい', 'そう'], T7, ['Tendência frequente: がち.']),
  pick(L7, 'guiado', 2, 'Um pouco, agora: "Estou meio resfriado." ちょっとかぜ（　）です。', ['気味', 'がち', 'っぽい', 'らしい'], T7, ['Sinal leve: 気味.']),
  pick(L7, 'guiado', 3, 'Jeito de: "Ele é infantil." 彼は子ども（　）。', ['っぽい', '気味だ', 'がちだ', 'らしいだ'], T7, ['Com jeito de: っぽい.']),
  form(L7, 'guiado', 4, 'Escreva "costuma se atrasar" com がち a partir de 遅れる.', 'おくれがち', ['おくれるがち', 'おくれてがち'], T7, ['Radical + がち.'], { kanji: '遅れがち' }),
  S(L7, 'livre', 1, 'Conte ao médico: "Ultimamente ando meio cansado."', '最近、ちょっと疲れ気味です。', 'さいきん、ちょっとつかれぎみです。', {
    alts: ['最近、疲れ気味です。', 'さいきん、つかれぎみです。', '最近ちょっと疲れ気味です。', '最近、少し疲れ気味です。', 'さいきん、すこしつかれぎみです。'],
    wrong: ['最近、ちょっと疲れる気味です。', 'さいきん、ちょっとつかれるぎみです。'], targets: T7, hints: ['Radical + 気味.'],
  }),
  S(L7, 'producao', 1, 'Escreva em japonês: "Com a idade, fiquei esquecido." (com a idade = 年を取って)', '年を取って、忘れっぽくなりました。', 'としをとって、わすれっぽくなりました。', {
    alts: ['年を取って忘れっぽくなりました。', 'としをとってわすれっぽくなりました。', '年をとって、忘れっぽくなりました。'],
    wrong: ['年を取って、忘れるっぽくなりました。', 'としをとって、わすれるっぽくなりました。'], targets: T7, hints: ['Radical + っぽい; っぽい + なる = っぽくなる.'],
  }),
  S(L7, 'producao', 2, 'Escreva em japonês: "Quem trabalha muito tende a ficar sem exercício."', '仕事が忙しい人は運動不足になりがちです。', 'しごとがいそがしいひとはうんどうぶそくになりがちです。', {
    alts: ['仕事が忙しい人は、運動不足になりがちです。', 'しごとがいそがしいひとは、うんどうぶそくになりがちです。', '忙しい人は運動不足になりがちです。'],
    wrong: ['仕事が忙しい人は運動不足になる気味です。', 'しごとがいそがしいひとはうんどうぶそくになるぎみです。'], targets: T7, hints: ['なる → なり + がち.'],
  }),
  read(L7, 'avaliacao', 1, 'text-m6-07-saude', 'Leia o diálogo. O que o médico diz que pode explicar o esquecimento?', ['a falta de sono', 'a idade', 'a comida', 'o celular'], ['寝不足のせい.']),
];

// ---------- Lesson 8 ----------
const L8 = 'lesson-m6-08';
const T8 = [g('nichigainai')];
const L8_EX: AuthoredExercise[] = [
  pick(L8, 'guiado', 1, 'Certeza: "A luz está apagada; com certeza não tem ninguém." 電気が消えているから、留守（　）。', ['に違いない', 'のおそれがある', 'がちだ', 'っぽい'], T8, ['Convicção forte: に違いない.']),
  pick(L8, 'guiado', 2, 'Risco (notícia): "Há risco de o tufão chegar à terra." 台風が上陸する（　）。', ['おそれがあります', 'に違いありません', '気味です', 'がちです'], T8, ['Risco de algo ruim: おそれがある.']),
  form(L8, 'guiado', 3, 'Complete com に違いない: あの人が（犯人だ）。', 'はんにんにちがいない', ['はんにんだにちがいない', 'はんにんなにちがいない'], T8, ['Substantivo sem だ + に違いない.'], { kanji: '犯人に違いない' }),
  S(L8, 'livre', 1, 'Escreva em japonês: "Ele treinou tanto; com certeza vai passar."', 'あんなに練習したんだから、合格するに違いない。', 'あんなにれんしゅうしたんだから、ごうかくするにちがいない。', {
    alts: ['あんなに練習したから、合格するに違いない。', 'あんなにれんしゅうしたから、ごうかくするにちがいない。', 'あんなに練習したんだから、合格するに違いありません。', 'あんなにれんしゅうしたんだから、ごうかくするにちがいありません。'],
    wrong: ['あんなに練習したんだから、合格するおそれがある。', 'あんなにれんしゅうしたんだから、ごうかくするおそれがある。'], targets: T8, hints: ['Coisa boa e certeza: に違いない (おそれ é só para o que é ruim).'],
  }),
  S(L8, 'producao', 1, 'Escreva como no noticiário: "Há risco de um grande terremoto."', '大きい地震が起きるおそれがあります。', 'おおきいじしんがおきるおそれがあります。', {
    alts: ['大きな地震が起きるおそれがあります。', 'おおきなじしんがおきるおそれがあります。', '大きい地震のおそれがあります。', '大地震が起きるおそれがあります。'],
    wrong: ['大きい地震が起きるに違いありません。', 'おおきいじしんがおきるにちがいありません。'], targets: T8, hints: ['Risco: forma de dicionário + おそれがある.'],
  }),
  S(L8, 'producao', 2, 'Deduza: "Ela está rindo; com certeza recebeu uma boa notícia." (boa notícia = いい知らせ)', '笑っているから、いい知らせをもらったに違いない。', 'わらっているから、いいしらせをもらったにちがいない。', {
    alts: ['笑っているから、いい知らせがあったに違いない。', 'わらっているから、いいしらせがあったにちがいない。', '笑っているから、いい知らせをもらったに違いありません。', 'わらっているから、いいしらせをもらったにちがいありません。'],
    wrong: ['笑っているから、いい知らせをもらったおそれがある。'], targets: T8, hints: ['Forma た + に違いない.'],
  }),
  read(L8, 'avaliacao', 1, 'text-m6-08-noticia', 'Leia a notícia. Que palavra mostra que é um risco, não uma certeza?', ['おそれがあります', 'ください', '近づいています', '強い'], ['おそれ = risco.']),
];

// ---------- Lesson 9 ----------
const L9 = 'lesson-m6-09';
const T9 = [g('ni-tsuite')];
const L9_EX: AuthoredExercise[] = [
  pick(L9, 'guiado', 1, 'Assunto: "Estou pesquisando sobre a história do Japão." 日本の歴史（　）調べています。', ['について', 'に対して', 'として', 'に限らず'], T9, ['Assunto: について.']),
  pick(L9, 'guiado', 2, 'Atitude dirigida a alguém: "Esse jeito de falar é falta de educação com o professor." 先生（　）、その言い方は失礼です。', ['に対して', 'について', 'として', 'に関する'], T9, ['Atitude para com alguém: に対して.']),
  pick(L9, 'guiado', 3, 'Papel: "Falei como representante da turma." クラスの代表（　）話しました。', ['として', 'について', 'に対して', 'に関して'], T9, ['Na qualidade de: として.']),
  form(L9, 'guiado', 4, 'Antes de substantivo: "um livro sobre o meio ambiente" = 環境（　）本.', 'についての', ['について', 'についた'], T9, ['について + の + substantivo.']),
  S(L9, 'livre', 1, 'Pergunte com formalidade: "Há perguntas a respeito deste problema?" (use に関して)', 'この問題に関して、質問はありますか。', 'このもんだいにかんして、しつもんはありますか。', {
    alts: ['この問題に関して質問はありますか。', 'このもんだいにかんしてしつもんはありますか。', 'この問題に関して、何か質問はありますか。', 'この問題について、質問はありますか。'],
    wrong: ['この問題として、質問はありますか。', 'このもんだいとして、しつもんはありますか。'], targets: T9, hints: ['A respeito de: に関して.'],
  }),
  S(L9, 'producao', 1, 'Conte: "Vim ao Japão como estudante de intercâmbio."', '留学生として日本に来ました。', 'りゅうがくせいとしてにほんにきました。', {
    alts: ['留学生として、日本に来ました。', 'りゅうがくせいとして、にほんにきました。', 'わたしは留学生として日本に来ました。'],
    wrong: ['留学生について日本に来ました。', 'りゅうがくせいについてにほんにきました。'], targets: T9, hints: ['Na qualidade de: として.'],
  }),
  S(L9, 'producao', 2, 'Escreva em japonês: "Fiz um discurso sobre o meio ambiente."', '環境についてスピーチをしました。', 'かんきょうについてスピーチをしました。', {
    alts: ['環境について、スピーチをしました。', '環境問題についてスピーチをしました。', 'かんきょうもんだいについてスピーチをしました。', '環境に関してスピーチをしました。'],
    wrong: ['環境に対してスピーチをしました。', 'かんきょうにたいしてスピーチをしました。'], targets: T9, hints: ['Assunto: について.'],
  }),
  read(L9, 'avaliacao', 1, 'text-m6-09-palestra', 'Leia o texto. Sobre o que houve muitas perguntas?', ['sobre a opinião da pessoa', 'sobre a viagem', 'sobre o horário', 'sobre a comida'], ['意見に対して.']),
];

// ---------- Lesson 10 ----------
const L10 = 'lesson-m6-10';
const T10 = [g('dake-de-naku')];
const L10_EX: AuthoredExercise[] = [
  pick(L10, 'guiado', 1, 'Não só crianças, adultos também. Complete: この映画は子ども（　）、大人も楽しめます。', ['だけでなく', 'として', 'について', 'しかなく'], T10, ['Não só… mas também: だけでなく〜も.']),
  pick(L10, 'guiado', 2, 'Não apenas os jovens (vale para todos). Complete: アニメは若者（　）、いろいろな世代に人気がある。', ['に限らず', 'に対して', 'として', 'さえ'], T10, ['Não limitado a: に限らず.']),
  form(L10, 'guiado', 3, 'Complete: この町は（便利）だけでなく、自然も多い。', 'べんりな', ['べんり', 'べんりだ'], T10, ['Adjetivo な + な + だけでなく.'], { kanji: '便利な' }),
  S(L10, 'livre', 1, 'Escreva em japonês: "Ele fala não só inglês, mas também chinês."', '彼は英語だけでなく、中国語も話せます。', 'かれはえいごだけでなく、ちゅうごくごもはなせます。', {
    alts: ['彼は英語だけでなく中国語も話せます。', 'かれはえいごだけでなくちゅうごくごもはなせます。', '彼は英語ばかりでなく、中国語も話せます。', 'かれはえいごばかりでなく、ちゅうごくごもはなせます。', '彼は英語だけじゃなくて、中国語も話せます。'],
    wrong: ['彼は英語だけでなく、中国語が話せます。'], targets: T10, hints: ['Na segunda parte, も.'],
  }),
  S(L10, 'producao', 1, 'Escreva em japonês: "Este festival é popular não só entre japoneses, mas também entre estrangeiros." (use に限らず)', 'この祭りは日本人に限らず、外国人にも人気があります。', 'このまつりはにほんじんにかぎらず、がいこくじんにもにんきがあります。', {
    alts: ['この祭りは日本人に限らず外国人にも人気があります。', 'このまつりはにほんじんにかぎらずがいこくじんにもにんきがあります。', 'このお祭りは日本人に限らず、外国人にも人気があります。'],
    wrong: ['この祭りは日本人に対して、外国人にも人気があります。'], targets: T10, hints: ['Substantivo + に限らず.'],
  }),
  S(L10, 'producao', 2, 'Escreva em japonês: "Este app é não só prático, mas também barato."', 'このアプリは便利なだけでなく、値段も安いです。', 'このアプリはべんりなだけでなく、ねだんもやすいです。', {
    alts: ['このアプリは便利なだけでなく、安くもあります。', 'このアプリはべんりなだけでなく、やすくもあります。', 'このアプリは便利なだけでなく、安いです。', 'このアプリはべんりなだけでなく、やすいです。', 'このアプリは便利なだけじゃなくて、安いです。', 'このアプリは便利なばかりでなく、安いです。'],
    wrong: ['このアプリは便利だけでなく、安いです。', 'このアプリはべんりだけでなく、やすいです。'], targets: T10, hints: ['便利 + な + だけでなく.'],
  }),
  read(L10, 'avaliacao', 1, 'text-m6-10-anime', 'Leia o texto. O que mais há no festival?', ['show de músicas de anime', 'aulas de japonês', 'venda de carros', 'nada mais'], ['〜もあります.']),
];

// ---------- Lesson 11 ----------
const L11 = 'lesson-m6-11';
const T11 = [g('sae-ba')];
const L11_EX: AuthoredExercise[] = [
  pick(L11, 'guiado', 1, 'Basta ter tempo. Complete: 時間（　）あれば、もっと旅行したい。', ['さえ', 'しか', 'だけでなく', 'として'], T11, ['A única condição: さえ〜ば.']),
  pick(L11, 'guiado', 2, 'Não há outro jeito. Complete: 終電がないから、タクシーで帰る（　）。', ['しかない', 'さえない', 'わけだ', 'がちだ'], T11, ['Sem alternativa: しかない.']),
  form(L11, 'guiado', 3, 'Complete: 毎日（練習する）さえすれば、上手になります。', 'れんしゅう', ['れんしゅうする', 'れんしゅうし'], T11, ['Verbos com する: substantivo + さえ + すれば.'], { kanji: '練習' }),
  S(L11, 'livre', 1, 'Escreva em japonês: "Se ao menos eu tivesse dinheiro, compraria uma casa."', 'お金さえあれば、家を買います。', 'おかねさえあれば、いえをかいます。', {
    alts: ['お金さえあれば家を買います。', 'おかねさえあればいえをかいます。', 'お金さえあれば、家を買いたいです。', 'おかねさえあれば、いえをかいたいです。', 'お金さえあれば、家が買えます。'],
    wrong: ['お金さえあると、家を買います。', 'おかねさえあると、いえをかいます。'], targets: T11, hints: ['さえ + forma ば.'],
  }),
  S(L11, 'producao', 1, 'Resignação: "Não tem ônibus; o jeito é ir a pé."', 'バスがないから、歩いて行くしかない。', 'バスがないから、あるいていくしかない。', {
    alts: ['バスがないので、歩いて行くしかない。', 'バスがないので、あるいていくしかない。', 'バスがないから、歩いて行くしかありません。', 'バスがないから、あるいていくしかありません。', 'バスがないから、歩くしかない。'],
    wrong: ['バスがないから、歩いて行くのしかない。', 'バスがないから、あるいていくのしかない。'], targets: T11, hints: ['Forma de dicionário + しかない.'],
  }),
  S(L11, 'producao', 2, 'Encoraje: "Basta praticar todo dia e qualquer um fica bom."', '毎日練習さえすれば、だれでも上手になります。', 'まいにちれんしゅうさえすれば、だれでもじょうずになります。', {
    alts: ['毎日練習さえすれば誰でも上手になります。', '毎日練習さえすれば、誰でも上手になります。', 'まいにちれんしゅうさえすればだれでもじょうずになります。'],
    wrong: ['毎日練習するさえすれば、だれでも上手になります。', 'まいにちれんしゅうするさえすれば、だれでもじょうずになります。'], targets: T11, hints: ['練習 + さえ + すれば.'],
  }),
  read(L11, 'avaliacao', 1, 'text-m6-11-ultimo-trem', 'Leia o diálogo. Por que eles têm de pegar táxi?', ['o último trem já foi e não há ônibus', 'está chovendo', 'estão atrasados para o trabalho', 'é mais barato'], ['しかない = não há outro jeito.']),
];

// ---------- Prova 6.2 ----------
const P = 'exam-m6-2';
const P_MC: AuthoredExercise[] = [
  pick(P, 'prova', 1, 'Complete: このかばんは安い（　）、丈夫だ。 (para o preço baixo)', ['わりに', '一方', 'として', 'さえ'], [g('wari-ni')]),
  pick(P, 'prova', 2, 'Complete: スマホは便利な（　）、目が疲れる。', ['反面', 'にしては', 'に限らず', 'しかない'], [g('wari-ni')]),
  pick(P, 'prova', 3, 'Complete: 最近、寝不足（　）です。', ['気味', 'がち', 'っぽい', 'に違いない'], [g('gachi-gimi-ppoi')]),
  pick(P, 'prova', 4, 'Complete: 彼は約束を忘れ（　）だ。', ['がち', '気味', 'しか', 'さえ'], [g('gachi-gimi-ppoi')]),
  pick(P, 'prova', 5, 'Complete: 大雨で川があふれる（　）。', ['おそれがあります', 'に違いありません', 'しかありません', 'わりにあります'], [g('nichigainai')]),
  pick(P, 'prova', 6, 'Complete: 子どもたち（　）、やさしく話してください。', ['に対して', 'について', 'として', 'に限らず'], [g('ni-tsuite')]),
  pick(P, 'prova', 7, 'Complete: 雨がやむまで、待つ（　）。', ['しかない', 'さえある', 'がちだ', '一方だ'], [g('sae-ba')]),
];
const P_TF: AuthoredExercise[] = [
  tf(P, 8, '反面 compara dois lados da mesma coisa.', true, [g('wari-ni')]),
  tf(P, 9, 'かぜ気味 significa "pego resfriado com frequência".', false, [g('gachi-gimi-ppoi')]),
  tf(P, 10, 'おそれがある é usado para coisas boas, como 合格するおそれがある.', false, [g('nichigainai')]),
  tf(P, 11, 'として indica o papel: 代表として = como representante.', true, [g('ni-tsuite')]),
  tf(P, 12, 'O certo é 便利だけでなく.', false, [g('dake-de-naku')]),
];
const fill = (n: number, sentence: string, pt: string, answer: string, wrong: string[], gram: string, kanji?: string) =>
  form(P, 'prova', n, `Complete com a forma certa: ${sentence} (${pt})`, answer, wrong, [g(gram)], [], kanji ? { kanji } : {});
const P_FILL: AuthoredExercise[] = [
  fill(13, '（初めてです）にしては、上手ですね。', 'Para uma primeira vez, está bom.', 'はじめて', ['はじめてだ', 'はじめての'], 'wari-ni', '初めて'),
  fill(14, '最近、（忘れる）っぽくなった。', 'Ultimamente fiquei esquecido.', 'わすれ', ['わすれる', 'わすれて'], 'gachi-gimi-ppoi', '忘れ'),
  fill(15, 'あれは田中さんの（車です）に違いない。', 'Aquele com certeza é o carro do Tanaka.', 'くるま', ['くるまだ', 'くるまな'], 'nichigainai', '車'),
  fill(16, '薬を（飲む）さえすれば、すぐ治ります。', 'Basta tomar o remédio que logo sara.', 'のみ', ['のむ', 'のんで'], 'sae-ba', '飲み'),
];
const P_TRAD: AuthoredExercise[] = [
  S(P, 'prova', 17, 'Traduza: "Para uma criança, ela fala bem." (use にしては)', '子どもにしては、上手に話しますね。', 'こどもにしては、じょうずにはなしますね。', {
    alts: ['子どもにしては、話すのが上手ですね。', 'こどもにしては、はなすのがじょうずですね。', '子供にしては、上手に話しますね。', '子どもにしては上手に話しますね。'], wrong: ['子どもの反面、上手に話しますね。'], targets: [g('wari-ni')],
  }),
  S(P, 'prova', 18, 'Traduza: "No inverno, costumo ficar sem exercício."', '冬は運動不足になりがちです。', 'ふゆはうんどうぶそくになりがちです。', {
    alts: ['冬は、運動不足になりがちです。'], wrong: ['冬は運動不足になる気味です。', 'ふゆはうんどうぶそくになるぎみです。'], targets: [g('gachi-gimi-ppoi')],
  }),
  S(P, 'prova', 19, 'Traduza: "Com certeza ele esqueceu."', '彼は忘れたに違いない。', 'かれはわすれたにちがいない。', {
    alts: ['彼は忘れたに違いありません。', 'かれはわすれたにちがいありません。', 'きっと彼は忘れたに違いない。'], wrong: ['彼は忘れたおそれがある。', 'かれはわすれたおそれがある。'], targets: [g('nichigainai')],
  }),
  S(P, 'prova', 20, 'Traduza: "Escrevi um relatório sobre a história do Japão." (relatório = レポート)', '日本の歴史についてレポートを書きました。', 'にほんのれきしについてレポートをかきました。', {
    alts: ['日本の歴史について、レポートを書きました。', '日本の歴史についてのレポートを書きました。', 'にほんのれきしについてのレポートをかきました。', '日本の歴史に関してレポートを書きました。'], wrong: ['日本の歴史に対してレポートを書きました。'], targets: [g('ni-tsuite')],
  }),
  S(P, 'prova', 21, 'Traduza: "Se ao menos tiver internet, consigo trabalhar." (internet = ネット)', 'ネットさえあれば、仕事ができます。', 'ネットさえあれば、しごとができます。', {
    alts: ['ネットさえあれば仕事ができます。', 'ネットさえあればしごとができます。', 'ネットさえあれば、働けます。'], wrong: ['ネットさえあると、仕事ができます。', 'ネットさえあると、しごとができます。'], targets: [g('sae-ba')],
  }),
  read(P, 'prova', 22, 'text-m6-06-cidade', 'Leia o texto. Por que a cidade da pessoa é boa de morar?', ['tem muitas lojas para o tamanho', 'é grande', 'é barata', 'tem muita natureza']),
];

export function buildM6b() {
  const lessons = [
    lessonItem('M6', L6, 6, 'わりに, にしては, 反面, 一方', ['Comparar com o esperado (わりに, にしては).', 'Mostrar dois lados (反面) e contrastar duas coisas (一方).'],
      [uid('text-m6-06-cidade'), g('wari-ni'), ...['hajimete', 'keiken', 'tokai', 'inaka', 'shizen'].map(v)], L6_EX, [uid('exam-m6-1')]),
    lessonItem('M6', L7, 7, 'がち, 気味, っぽい', ['Falar de tendências (がち), sinais leves (気味) e jeitos (っぽい).'],
      [uid('text-m6-07-saude'), g('gachi-gimi-ppoi'), ...['kumori', 'okoru', 'undoubusoku', 'wasureppoi', 'kodomoppoi'].map(v)], L7_EX, [uid(L6)]),
    lessonItem('M6', L8, 8, 'に違いない, おそれがある', ['Dizer que algo é certo (に違いない).', 'Entender avisos de risco (おそれがある).'],
      [uid('text-m6-08-noticia'), g('nichigainai'), ...['jishin', 'higai', 'jouriku', 'hannin', 'rusu'].map(v)], L8_EX, [uid(L7)]),
    lessonItem('M6', L9, 9, 'について, に関して, に対して, として', ['Dizer o assunto (について, に関して).', 'Dizer a atitude para com alguém (に対して) e o papel (として).'],
      [uid('text-m6-09-palestra'), g('ni-tsuite'), ...['kankyou', 'iken', 'rekishi', 'daihyou', 'ryuugakusei', 'shitsumon'].map(v)], L9_EX, [uid(L8)]),
    lessonItem('M6', L10, 10, 'だけでなく, ばかりでなく, に限らず', ['Dizer "não só… mas também".'],
      [uid('text-m6-10-anime'), g('dake-de-naku'), ...['otona', 'tanoshimu', 'gaikokujin', 'wakamono'].map(v)], L10_EX, [uid(L9)]),
    lessonItem('M6', L11, 11, 'さえ〜ば, しかない', ['Dizer a única condição necessária (さえ〜ば).', 'Dizer que não há outro jeito (しかない).'],
      [uid('text-m6-11-ultimo-trem'), g('sae-ba'), ...['gaman', 'shuuden', 'akirameru', 'houhou', 'takushii'].map(v)], L11_EX, [uid(L10)]),
  ];
  const exam = examItem(P, 'Prova 6.2: lições 6 a 11', 'M6', [uid(L11)], [
    ['escolha', 'GRAMMAR_READING', 'Parte 1: múltipla escolha', 5, P_MC],
    ['vf', 'GRAMMAR_READING', 'Parte 2: verdadeiro ou falso', 3, P_TF],
    ['completar', 'PRODUCTION', 'Parte 3: complete com a forma certa', 6, P_FILL],
    ['traducao', 'PRODUCTION', 'Parte 4: tradução e leitura', 16, P_TRAD],
  ], 'Prova interna do Michi, no formato das provas de revisão das apostilas. O mínimo de 70% por parte é uma regra do curso, não uma nota do JLPT.');
  const exercises = [...L6_EX, ...L7_EX, ...L8_EX, ...L9_EX, ...L10_EX, ...L11_EX, ...P_MC, ...P_TF, ...P_FILL, ...P_TRAD];
  return { lessons, exercises, exam, texts: TEXTS_M6B };
}
