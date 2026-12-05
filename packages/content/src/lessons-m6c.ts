// M6 (N3) lessons 12–16 and Prova 6.3: compound verbs, てたまらない family, polite requests and refusals, casual
// contractions, reading connectors. Sentences are original; reviewed by Claude, Gemini and Groq as teachers.
import type { TextItem } from '@michi/contract';
import { examItem, form, lessonItem, pick, read, sentN as S, tf } from './authoring.ts';
import { q, text } from './lessons.ts';
import { grammarId as g, vocabId as v } from './lexicon.ts';
import { uid, type AuthoredExercise } from './lib.ts';

export const TEXTS_M6C: TextItem[] = [
  text('text-m6-12-redacao', 'Leitura: a redação', 'SHORT_80',
    '先週、日本語の作文を書きました。でも、先生に間違いを直されたので、もう一度書き直しました。書いている途中で、急に雨が降り出して、窓を閉めに行きました。',
    'せんしゅう、にほんごのさくぶんをかきました。でも、せんせいにまちがいをなおされたので、もういちどかきなおしました。かいているとちゅうで、きゅうにあめがふりだして、まどをしめにいきました。',
    'Na semana passada escrevi uma redação em japonês. Mas o professor corrigiu os erros, então reescrevi. No meio da escrita, de repente começou a chover e fui fechar a janela.',
    [q('q1', 'Por que a pessoa reescreveu a redação?', ['o professor corrigiu os erros', 'perdeu o arquivo', 'mudou o tema'], '先生に間違いを直されたので'),
     q('q2', 'O que aconteceu enquanto escrevia?', ['começou a chover de repente', 'acabou a luz', 'o professor ligou'], '急に雨が降り出して')]),
  text('text-m6-13-saudade', 'Leitura: longe de casa', 'SHORT_80',
    '日本に来て三か月になります。毎日楽しいですが、夜になると、家族に会いたくてたまりません。母の料理が食べたくてしょうがないです。',
    'にほんにきてさんかげつになります。まいにちたのしいですが、よるになると、かぞくにあいたくてたまりません。ははのりょうりがたべたくてしょうがないです。',
    'Faz três meses que vim para o Japão. Todo dia é divertido, mas, quando chega a noite, morro de vontade de ver minha família. Estou louco para comer a comida da minha mãe.',
    [q('q1', 'Há quanto tempo a pessoa está no Japão?', ['três meses', 'três anos', 'três semanas'], '三か月になります。'),
     q('q2', 'Quando a saudade aperta?', ['à noite', 'de manhã', 'no fim de semana'], '夜になると')]),
  text('text-m6-14-folga', 'Situação: pedir folga ao chefe', 'DIALOGUE',
    'マリア：部長、すみません。来週の金曜日、休ませていただけませんか。\n部長：金曜日？会議がある日だね。\nマリア：申し訳ありません。家族が日本に来るので…。会議の資料は木曜日までに作っておきます。\n部長：わかった。じゃあ、資料をよろしく。',
    'マリア：ぶちょう、すみません。らいしゅうのきんようび、やすませていただけませんか。\nぶちょう：きんようび？かいぎがあるひだね。\nマリア：もうしわけありません。かぞくがにほんにくるので…。かいぎのしりょうはもくようびまでにつくっておきます。\nぶちょう：わかった。じゃあ、しりょうをよろしく。',
    'Maria: Chefe, com licença. O senhor me permitiria folgar na sexta da semana que vem?\nChefe: Sexta? É o dia da reunião, né.\nMaria: Sinto muito. Minha família vem ao Japão… Deixo o material da reunião pronto até quinta.\nChefe: Entendi. Então conto com o material.',
    [q('q1', 'Por que a Maria quer folgar?', ['a família vem ao Japão', 'está doente', 'tem uma prova'], '家族が日本に来るので'),
     q('q2', 'O que ela promete fazer?', ['preparar o material até quinta', 'ir à reunião', 'trabalhar no sábado'], '会議の資料は木曜日までに作っておきます。')]),
  text('text-m6-15-mensagens', 'Situação: mensagens entre amigos', 'DIALOGUE',
    'ゆき：あしたのライブ、チケット買っといたよ。\nマリア：ありがとう！あ、でも六時までにレポート出さなきゃ。\nゆき：締め切りあしたなの？\nマリア：うん、すっかり忘れちゃってて…。けんくんも来るって？\nゆき：来られないって。仕事だって。',
    'ゆき：あしたのライブ、チケットかっといたよ。\nマリア：ありがとう！あ、でもろくじまでにレポートださなきゃ。\nゆき：しめきりあしたなの？\nマリア：うん、すっかりわすれちゃってて…。けんくんもくるって？\nゆき：こられないって。しごとだって。',
    'Yuki: Já comprei os ingressos do show de amanhã.\nMaria: Valeu! Ah, mas tenho que entregar um relatório até as seis.\nYuki: O prazo é amanhã?\nMaria: É, tinha esquecido completamente… O Ken também vem?\nYuki: Disse que não pode. Que tem trabalho.',
    [q('q1', 'O que a Yuki já fez?', ['comprou os ingressos', 'entregou o relatório', 'ligou para o Ken'], 'チケット買っといたよ。'),
     q('q2', 'Por que o Ken não vem?', ['tem trabalho', 'está doente', 'esqueceu'], '仕事だって。')]),
  text('text-m6-16-pesquisa', 'Leitura: uma pesquisa', 'NOTICE_250',
    'ある調査によると、新聞を毎日読む若者は十年前の半分に減った。それに対して、ニュースをスマホで読む人は増えている。つまり、若者がニュースを読まなくなったわけではない。読む方法が変わったのである。ただし、この調査は東京だけで行われたものだ。',
    'あるちょうさによると、しんぶんをまいにちよむわかものはじゅうねんまえのはんぶんにへった。それにたいして、ニュースをスマホでよむひとはふえている。つまり、わかものがニュースをよまなくなったわけではない。よむほうほうがかわったのである。ただし、このちょうさはとうきょうだけでおこなわれたものだ。',
    'Segundo uma pesquisa, os jovens que leem jornal todo dia caíram para a metade do que eram dez anos atrás. Em contrapartida, as pessoas que leem notícias no celular estão aumentando. Ou seja, não é que os jovens tenham deixado de ler notícias. O que mudou foi o jeito de ler. Porém, esta pesquisa foi feita só em Tóquio.',
    [q('q1', 'Qual é a conclusão do texto?', ['o jeito de ler notícias mudou', 'os jovens não leem mais notícias', 'os jornais vão acabar'], '読む方法が変わったのである。'),
     q('q2', 'Que limite da pesquisa o texto aponta?', ['foi feita só em Tóquio', 'teve poucos participantes', 'é antiga'], 'ただし、この調査は東京だけで行われたものだ。')]),
];

// ---------- Lesson 12 ----------
const L12 = 'lesson-m6-12';
const T12 = [g('fukugou-doushi')];
const L12_EX: AuthoredExercise[] = [
  pick(L12, 'guiado', 1, 'Até o fim: "Li o livro inteiro em um dia." 一日で本を読み（　）ました。', ['切り', '直し', '出し', 'かけ'], T12, ['Por completo: 〜きる.']),
  pick(L12, 'guiado', 2, 'De novo, para corrigir: "Reescrevi a redação." 作文を書き（　）ました。', ['直し', '切り', '出し', 'かけ'], T12, ['Refazer: 〜なおす.']),
  pick(L12, 'guiado', 3, 'De repente: "O bebê desatou a chorar." 赤ちゃんが急に泣き（　）ました。', ['出し', '直し', '切り', 'かけ'], T12, ['Começo súbito: 〜だす.']),
  pick(L12, 'guiado', 4, 'Começou e parou: "Ele começou a dizer algo e parou." 彼は何か言い（　）て、やめた。', ['かけ', '出し', '切っ', '直し'], T12, ['Pela metade: 〜かける.']),
  form(L12, 'guiado', 5, 'Junte 使う + きる e escreva no passado educado ("usei tudo").', 'つかいきりました', ['つかうきりました', 'つかいきました'], T12, ['Radical 使い + 切る (grupo 5) → 切りました.'], { kanji: '使い切りました' }),
  S(L12, 'livre', 1, 'Escreva em japonês: "De repente começou a chover."', '急に雨が降り出しました。', 'きゅうにあめがふりだしました。', {
    alts: ['急に雨が降り出した。', 'きゅうにあめがふりだした。', 'とつぜん雨が降り出しました。', '突然雨が降り出しました。', '急に、雨が降り出しました。'],
    wrong: ['急に雨が降り直しました。', 'きゅうにあめがふりなおしました。'], targets: T12, hints: ['Começo súbito: 降り + 出す.'],
  }),
  S(L12, 'producao', 1, 'Conte: "Errei muito, então vou refazer desde o começo." (desde o começo = 最初から)', '間違いが多いので、最初からやり直します。', 'まちがいがおおいので、さいしょからやりなおします。', {
    alts: ['間違いが多いから、最初からやり直します。', 'まちがいがおおいから、さいしょからやりなおします。', 'たくさん間違えたので、最初からやり直します。', 'たくさんまちがえたので、さいしょからやりなおします。'],
    wrong: ['間違いが多いので、最初からやり切ります。', 'まちがいがおおいので、さいしょからやりきります。'], targets: T12, hints: ['De novo: やり直す.'],
  }),
  S(L12, 'producao', 2, 'Escreva em japonês: "Este livro é longo, mas li até o fim."', 'この本は長いけど、最後まで読み切りました。', 'このほんはながいけど、さいごまでよみきりました。', {
    alts: ['この本は長いですが、最後まで読み切りました。', 'このほんはながいですが、さいごまでよみきりました。', 'この本は長いけど、読み切りました。', 'このほんはながいけど、よみきりました。'],
    wrong: ['この本は長いけど、最後まで読むきりました。', 'このほんはながいけど、さいごまでよむきりました。'], targets: T12, hints: ['Radical 読み + 切る.'],
  }),
  read(L12, 'avaliacao', 1, 'text-m6-12-redacao', 'Leia o texto. Que verbo mostra que a chuva começou de repente?', ['降り出して', '書き直しました', '閉めに', '直された'], ['〜だす = começo súbito.']),
];

// ---------- Lesson 13 ----------
const L13 = 'lesson-m6-13';
const T13 = [g('tamaranai')];
const L13_EX: AuthoredExercise[] = [
  pick(L13, 'guiado', 1, 'Escolha a forma certa: "Estou morrendo de sono." 眠（　）たまらない。', ['くて', 'いて', 'で', 'に'], T13, ['Adjetivo い: 眠い → 眠くて.']),
  pick(L13, 'guiado', 2, 'Escolha a forma certa: "Não paro de me preocupar." 心配（　）ならない。', ['で', 'くて', 'して', 'に'], T13, ['Substantivo ou adjetivo な: で.']),
  pick(L13, 'guiado', 3, 'Qual é o mais coloquial para "estou louco de vontade de comer"?', ['食べたくてしょうがない', '食べたくてならない', '食べたいのでならない', '食べたくてたまります'], T13, ['しょうがない é o mais da fala.']),
  form(L13, 'guiado', 4, 'Complete: 毎日（暑い）たまらない。', 'あつくて', ['あついて', 'あつで'], T13, ['い → くて.'], { kanji: '暑くて' }),
  S(L13, 'livre', 1, 'Escreva em japonês: "Estou louco de saudade da minha família." (use しょうがない)', '家族に会いたくてしょうがないです。', 'かぞくにあいたくてしょうがないです。', {
    alts: ['家族に会いたくてしょうがない。', 'かぞくにあいたくてしょうがない。', '家族に会いたくて仕方がないです。', '家族に会いたくてしかたがないです。', 'かぞくにあいたくてしかたがないです。'],
    wrong: ['家族に会いたいてしょうがないです。', 'かぞくにあいたいてしょうがないです。'], targets: T13, hints: ['たい → たくて.'],
  }),
  S(L13, 'producao', 1, 'Escreva em japonês: "Dormi pouco ontem; estou morrendo de sono." (dormi pouco = あまり寝なかった)', 'きのうあまり寝なかったので、眠くてたまらないです。', 'きのうあまりねなかったので、ねむくてたまらないです。', {
    alts: ['きのうあまり寝なかったので、眠くてたまらない。', 'きのうあまりねなかったので、ねむくてたまらない。', '昨日あまり寝なかったので、眠くてたまりません。', 'きのうあまりねなかったから、ねむくてたまらない。', 'きのうあまり寝なかったので、眠くてしょうがないです。'],
    wrong: ['きのうあまり寝なかったので、眠いてたまらないです。', 'きのうあまりねなかったので、ねむいてたまらないです。'], targets: T13, hints: ['眠い → 眠くて.'],
  }),
  S(L13, 'producao', 2, 'Escreva em japonês: "Meu filho está viajando sozinho; não consigo parar de me preocupar." (use ならない)', '子どもが一人で旅行しているので、心配でならない。', 'こどもがひとりでりょこうしているので、しんぱいでならない。', {
    alts: ['子どもが一人で旅行しているので、心配でなりません。', 'こどもがひとりでりょこうしているので、しんぱいでなりません。', '息子が一人で旅行しているので、心配でならない。', 'むすこがひとりでりょこうしているので、しんぱいでならない。'],
    wrong: ['子どもが一人で旅行しているので、心配くてならない。', 'こどもがひとりでりょこうしているので、しんぱいくてならない。'], targets: T13, hints: ['心配 + で + ならない.'],
  }),
  read(L13, 'avaliacao', 1, 'text-m6-13-saudade', 'Leia o texto. Do que a pessoa está louca de vontade?', ['de comer a comida da mãe', 'de voltar para o Brasil hoje', 'de dormir', 'de viajar pelo Japão'], ['食べたくてしょうがない.']),
];

// ---------- Lesson 14 ----------
const L14 = 'lesson-m6-14';
const T14 = [g('teinei-irai')];
const L14_EX: AuthoredExercise[] = [
  pick(L14, 'guiado', 1, 'Você quer sair mais cedo. Peça ao chefe: きょうは早く（　）。', ['帰らせていただけませんか', '帰っていただけませんか', '帰らせてもらえ', '帰ってもいいだ'], T14, ['Para você mesmo fazer: causativa + ていただけませんか.']),
  pick(L14, 'guiado', 2, 'Forma mais educada para "Posso sentar aqui?"', ['ここに座ってもよろしいでしょうか。', 'ここに座ってもいい？', 'ここに座るよ。', 'ここに座らせる。'], T14, ['てもよろしいでしょうか.']),
  pick(L14, 'guiado', 3, 'Qual é a recusa mais natural a um convite do chefe?', ['申し訳ありませんが、その日はちょっと都合が悪くて…。', 'いいえ、行きません。', 'いやです。', '行かないよ。'], T14, ['Desculpa + motivo + frase sem terminar.']),
  form(L14, 'guiado', 4, 'Transforme 休む na forma para pedir permissão: （休む）ていただけませんか。', 'やすませ', ['やすみ', 'やすんで'], T14, ['Causativa de 休む: 休ませる → 休ませて.'], { kanji: '休ませ' }),
  S(L14, 'livre', 1, 'Peça com educação: "Posso tirar cópia deste material?"', 'この資料をコピーしてもよろしいでしょうか。', 'このしりょうをコピーしてもよろしいでしょうか。', {
    alts: ['この資料をコピーしてもよろしいですか。', 'このしりょうをコピーしてもよろしいですか。', 'この資料、コピーしてもよろしいでしょうか。', 'この資料をコピーさせていただけませんか。', 'このしりょうをコピーさせていただけませんか。'],
    wrong: ['この資料をコピーしていただけませんか。', 'このしりょうをコピーしていただけませんか。'], targets: T14, hints: ['Quem copia é você: てもよろしいでしょうか ou させていただけませんか.'],
  }),
  S(L14, 'producao', 1, 'Peça ao chefe: "O senhor me permitiria folgar na sexta?"', '金曜日に休ませていただけませんか。', 'きんようびにやすませていただけませんか。', {
    alts: ['金曜日、休ませていただけませんか。', 'きんようび、やすませていただけませんか。', '金曜日に休ませていただけないでしょうか。', 'きんようびにやすませていただけないでしょうか。', '金曜日は休ませていただけませんか。'],
    wrong: ['金曜日に休んでいただけませんか。', 'きんようびにやすんでいただけませんか。'], targets: T14, hints: ['休ませて + いただけませんか.'],
  }),
  S(L14, 'producao', 2, 'Recuse com educação: "Sinto muito, mas nesse dia não posso…"', '申し訳ありませんが、その日はちょっと都合が悪いんです。', 'もうしわけありませんが、そのひはちょっとつごうがわるいんです。', {
    alts: ['申し訳ありませんが、その日はちょっと都合が悪くて…。', '申し訳ありませんが、その日はちょっと都合が悪くて。', 'もうしわけありませんが、そのひはちょっとつごうがわるくて。', '申し訳ありませんが、その日は都合が悪いです。', 'もうしわけありませんが、そのひはつごうがわるいです。', 'すみませんが、その日はちょっと都合が悪くて…。', '申し訳ありませんが、その日はちょっと…。'],
    wrong: ['いいえ、その日は行きません。'], targets: T14, hints: ['申し訳ありませんが + 都合が悪い.'],
  }),
  read(L14, 'avaliacao', 1, 'text-m6-14-folga', 'Leia o diálogo. Que forma a Maria usa para pedir a folga?', ['休ませていただけませんか', '休んでもいい？', '休みます', '休んでください'], ['Causativa + ていただけませんか.']),
];

// ---------- Lesson 15 ----------
const L15 = 'lesson-m6-15';
const T15 = [g('shukuyaku')];
const L15_EX: AuthoredExercise[] = [
  pick(L15, 'guiado', 1, 'Qual é a forma completa de 行かなきゃ?', ['行かなければならない', '行かないで', '行ってしまう', '行っておく'], T15, ['なきゃ = なければ(ならない).']),
  pick(L15, 'guiado', 2, 'Qual é a forma completa de 忘れちゃった?', ['忘れてしまった', '忘れておいた', '忘れなければならなかった', '忘れたそうだ'], T15, ['ちゃう = てしまう.']),
  pick(L15, 'guiado', 3, 'Em 「田中さん、来られないって。」, o que significa って?', ['ele disse que', 'o tópico é', 'se', 'porque'], T15, ['No fim da frase, って = と言っていた.']),
  form(L15, 'guiado', 4, 'Contraia 読んでおく na fala casual.', 'よんどく', ['よんとく', 'よんでとく'], T15, ['でおく → どく.'], { kanji: '読んどく' }),
  S(L15, 'livre', 1, 'Escreva a forma completa (educada) de: 「あした早く起きなきゃ。」', 'あした早く起きなければなりません。', 'あしたはやくおきなければなりません。', {
    alts: ['あした早く起きなければならない。', 'あしたはやくおきなければならない。', '明日早く起きなければなりません。', 'あした早く起きないといけません。', 'あしたはやくおきないといけません。'],
    wrong: ['あした早く起きてしまいます。', 'あしたはやくおきてしまいます。'], targets: T15, hints: ['なきゃ = なければならない.'],
  }),
  S(L15, 'producao', 1, 'Mande uma mensagem casual a um amigo: "Já reservei o restaurante (deixei reservado)." (use とく)', 'レストラン、予約しといたよ。', 'レストラン、よやくしといたよ。', {
    alts: ['レストランを予約しといたよ。', 'レストランをよやくしといたよ。', 'レストラン、予約しといた。', 'レストラン予約しといたよ。', 'レストランよやくしといたよ。'],
    wrong: ['レストラン、予約しちゃったよ。', 'レストラン、よやくしちゃったよ。'], targets: T15, hints: ['しておいた → しといた.'],
  }),
  S(L15, 'producao', 2, 'Escreva em japonês casual: "Ih, comi o bolo todo." (use ちゃう)', 'あ、ケーキを全部食べちゃった。', 'あ、ケーキをぜんぶたべちゃった。', {
    alts: ['ケーキを全部食べちゃった。', 'ケーキをぜんぶたべちゃった。', 'あ、ケーキ全部食べちゃった。', 'あ、ケーキぜんぶたべちゃった。'],
    wrong: ['あ、ケーキを全部食べといた。', 'あ、ケーキをぜんぶたべといた。'], targets: T15, hints: ['食べてしまった → 食べちゃった.'],
  }),
  read(L15, 'avaliacao', 1, 'text-m6-15-mensagens', 'Leia as mensagens. O que a Maria tem que fazer até as seis?', ['entregar um relatório', 'comprar ingressos', 'ir ao show', 'ligar para o Ken'], ['出さなきゃ = 出さなければならない.']),
];

// ---------- Lesson 16 ----------
const L16 = 'lesson-m6-16';
const T16 = [g('setsuzokushi')];
const L16_EX: AuthoredExercise[] = [
  pick(L16, 'guiado', 1, 'Aviso: 入場は無料です。（　）、予約が必要です。', ['ただし', 'つまり', 'したがって', 'それに'], T16, ['Exceção a uma regra: ただし.']),
  pick(L16, 'guiado', 2, 'Reformule: 母の姉の娘、（　）わたしのいとこが東京にいます。', ['つまり', 'ただし', 'したがって', 'それに対して'], T16, ['Ou seja: つまり.']),
  pick(L16, 'guiado', 3, 'Conclusão lógica (texto escrito): 参加者が減った。（　）、会場を小さくする。', ['したがって', 'ただし', 'つまり', 'それに対して'], T16, ['Portanto: したがって.']),
  pick(L16, 'guiado', 4, 'Contraste entre dois dados: 都会は人が増えている。（　）、田舎は減っている。', ['それに対して', 'したがって', 'つまり', 'ただし'], T16, ['Em contrapartida: それに対して.']),
  S(L16, 'livre', 1, 'Escreva um aviso: "A entrada é grátis. Porém, é preciso reservar."', '入場は無料です。ただし、予約が必要です。', 'にゅうじょうはむりょうです。ただし、よやくがひつようです。', {
    alts: ['入場無料です。ただし、予約が必要です。', 'にゅうじょうむりょうです。ただし、よやくがひつようです。', '入場は無料です。ただし、予約しなければなりません。', '入場は無料。ただし、予約が必要。'],
    wrong: ['入場は無料です。つまり、予約が必要です。', 'にゅうじょうはむりょうです。つまり、よやくがひつようです。'], targets: T16, hints: ['Exceção: ただし.'],
  }),
  S(L16, 'producao', 1, 'Reformule com つまり: "Ele é o irmão mais novo do meu pai, ou seja, meu tio." (tio = おじ)', '彼は父の弟、つまりわたしのおじです。', 'かれはちちのおとうと、つまりわたしのおじです。', {
    alts: ['彼は父の弟で、つまりわたしのおじです。', 'かれはちちのおとうとで、つまりわたしのおじです。', '彼は父の弟、つまり私のおじです。', '彼は父の弟、つまりわたしの叔父です。'],
    wrong: ['彼は父の弟、ただしわたしのおじです。', 'かれはちちのおとうと、ただしわたしのおじです。'], targets: T16, hints: ['Ou seja: つまり.'],
  }),
  S(L16, 'producao', 2, 'Escreva em estilo de texto: "Os participantes diminuíram. Portanto, o evento do ano que vem será menor."', '参加者が減った。したがって、来年のイベントは小さくなる。', 'さんかしゃがへった。したがって、らいねんのイベントはちいさくなる。', {
    alts: ['参加者が減りました。したがって、来年のイベントは小さくなります。', 'さんかしゃがへりました。したがって、らいねんのイベントはちいさくなります。', '参加者が減っている。したがって、来年のイベントは小さくなる。', '参加者が減った。したがって、来年はイベントを小さくする。'],
    wrong: ['参加者が減った。ただし、来年のイベントは小さくなる。', 'さんかしゃがへった。ただし、らいねんのイベントはちいさくなる。'], targets: T16, hints: ['Conclusão lógica: したがって.'],
  }),
  read(L16, 'avaliacao', 1, 'text-m6-16-pesquisa', 'Leia o texto. Que conector introduz o limite da pesquisa?', ['ただし', 'つまり', 'それに対して', 'によると'], ['ただし = porém (exceção).']),
];

// ---------- Prova 6.3 ----------
const P = 'exam-m6-3';
const P_MC: AuthoredExercise[] = [
  pick(P, 'prova', 1, 'Complete: お金を全部使い（　）しまった。', ['切って', '直して', '出して', 'かけて'], [g('fukugou-doushi')]),
  pick(P, 'prova', 2, 'Complete: テーブルの上に食べ（　）のパンがある。', ['かけ', '切り', '直し', '出し'], [g('fukugou-doushi')]),
  pick(P, 'prova', 3, 'Complete: のどが渇いて（　）。', ['たまらない', 'たまる', 'しょうがある', 'しかない'], [g('tamaranai')]),
  pick(P, 'prova', 4, 'Você quer usar o telefone do escritório de um cliente. Diga:', ['電話を使わせていただけませんか。', '電話を使っていただけませんか。', '電話を使っちゃう。', '電話を使うって。'], [g('teinei-irai')]),
  pick(P, 'prova', 5, '「宿題、やっとく。」 Qual é a forma completa?', ['宿題をやっておく。', '宿題をやってしまう。', '宿題をやらなければならない。', '宿題をやったそうだ。'], [g('shukuyaku')]),
  pick(P, 'prova', 6, 'Complete: 会員は無料です。（　）、会員でない方は五百円です。', ['ただし', 'つまり', 'したがって', 'それで'], [g('setsuzokushi')]),
  pick(P, 'prova', 7, 'Complete: 雨が降っている。（　）、試合は中止だ。', ['したがって', 'ただし', 'つまり', 'それに対して'], [g('setsuzokushi')]),
];
const P_TF: AuthoredExercise[] = [
  tf(P, 8, '雨が降り出した significa que a chuva começou de repente.', true, [g('fukugou-doushi')]),
  tf(P, 9, 'Para falar do sentimento de outra pessoa, てたまらない é usado sem nada a mais: 彼は寂しくてたまらない.', false, [g('tamaranai')]),
  tf(P, 10, '帰っていただけませんか pede permissão para você mesmo voltar para casa.', false, [g('teinei-irai')]),
  tf(P, 11, 'なきゃ e ちゃう são próprios da fala casual.', true, [g('shukuyaku')]),
  tf(P, 12, 'ただし acrescenta uma exceção ao que acabou de ser dito.', true, [g('setsuzokushi')]),
];
const fill = (n: number, sentence: string, pt: string, answer: string, wrong: string[], gram: string, kanji?: string) =>
  form(P, 'prova', n, `Complete com a forma certa: ${sentence} (${pt})`, answer, wrong, [g(gram)], [], kanji ? { kanji } : {});
const P_FILL: AuthoredExercise[] = [
  fill(13, 'もう一度（書く）直します。', 'Vou reescrever mais uma vez.', 'かき', ['かく', 'かいて'], 'fukugou-doushi', '書き'),
  fill(14, '試験の結果が（心配）たまらない。', 'Estou morrendo de preocupação com o resultado.', 'しんぱいで', ['しんぱいくて', 'しんぱいして'], 'tamaranai', '心配で'),
  fill(15, 'この部屋を（使う）ていただけませんか。', 'O senhor me permitiria usar esta sala?', 'つかわせ', ['つかい', 'つかって'], 'teinei-irai', '使わせ'),
  fill(16, 'あ、電車が（行ってしまった）。（fala casual, com ちゃう）', 'Ah, o trem já foi.', 'いっちゃった', ['いってちゃった', 'いきちゃった'], 'shukuyaku', '行っちゃった'),
];
const P_TRAD: AuthoredExercise[] = [
  S(P, 'prova', 17, 'Traduza: "Começou a nevar de repente."', '急に雪が降り出しました。', 'きゅうにゆきがふりだしました。', {
    alts: ['急に雪が降り出した。', 'きゅうにゆきがふりだした。', '突然雪が降り出しました。'], wrong: ['急に雪が降り切りました。', 'きゅうにゆきがふりきりました。'], targets: [g('fukugou-doushi')],
  }),
  S(P, 'prova', 18, 'Traduza: "Está tão calor que não aguento."', '暑くてたまらないです。', 'あつくてたまらないです。', {
    alts: ['暑くてたまらない。', 'あつくてたまらない。', '暑くてたまりません。', 'あつくてたまりません。', '暑くてしょうがないです。', '暑くてしょうがない。', 'あつくてしょうがない。'], wrong: ['暑いてたまらないです。', 'あついてたまらないです。'], targets: [g('tamaranai')],
  }),
  S(P, 'prova', 19, 'Traduza com formalidade: "Posso abrir a janela?"', '窓を開けてもよろしいでしょうか。', 'まどをあけてもよろしいでしょうか。', {
    alts: ['窓を開けてもよろしいですか。', 'まどをあけてもよろしいですか。', '窓を開けさせていただけませんか。', 'まどをあけさせていただけませんか。'], wrong: ['窓を開けていただけませんか。', 'まどをあけていただけませんか。'], targets: [g('teinei-irai')],
  }),
  S(P, 'prova', 20, 'Reescreva na forma completa e educada: 「もう帰らなきゃ。」', 'もう帰らなければなりません。', 'もうかえらなければなりません。', {
    alts: ['もう帰らなければならない。', 'もうかえらなければならない。', 'もう帰らないといけません。', 'もうかえらないといけません。'], wrong: ['もう帰ってしまいます。', 'もうかえってしまいます。'], targets: [g('shukuyaku')],
  }),
  S(P, 'prova', 21, 'Traduza: "Esta loja é para membros. Porém, hoje qualquer pessoa pode entrar." (membros = 会員, qualquer pessoa = だれでも)', 'この店は会員用です。ただし、きょうはだれでも入れます。', 'このみせはかいいんようです。ただし、きょうはだれでもはいれます。', {
    alts: ['この店は会員用です。ただし、今日は誰でも入れます。', 'この店は会員のための店です。ただし、きょうはだれでも入れます。', 'この店は会員しか入れません。ただし、きょうはだれでも入れます。', 'このみせはかいいんしかはいれません。ただし、きょうはだれでもはいれます。'],
    wrong: ['この店は会員用です。つまり、きょうはだれでも入れます。'], targets: [g('setsuzokushi')],
  }),
  read(P, 'prova', 22, 'text-m6-16-pesquisa', 'Leia o texto. O que diminuiu para a metade?', ['os jovens que leem jornal todo dia', 'as pessoas que leem no celular', 'os jornais de Tóquio', 'as notícias']),
];

export function buildM6c() {
  const lessons = [
    lessonItem('M6', L12, 12, 'Verbos compostos: きる, なおす, だす, かける', ['Dizer que algo foi feito até o fim, refeito, começou de repente ou ficou pela metade.'],
      [uid('text-m6-12-redacao'), g('fukugou-doushi'), ...['yomikiru', 'tsukaikiru', 'kakinaosu', 'yarinaosu', 'furidasu', 'nakidasu'].map(v)], L12_EX, [uid('exam-m6-2')]),
    lessonItem('M6', L13, 13, 'たまらない, しょうがない, てならない', ['Expressar sentimentos e sensações fortes.'],
      [uid('text-m6-13-saudade'), g('tamaranai'), ...['shinpai', 'nemui', 'sabishii', 'fushigi'].map(v)], L13_EX, [uid(L12)]),
    lessonItem('M6', L14, 14, 'Pedidos educados e recusas', ['Pedir permissão com させていただけませんか e てもよろしいでしょうか.', 'Recusar sem ser ríspido.'],
      [uid('text-m6-14-folga'), g('teinei-irai'), ...['tsugou', 'enryo', 'moushiwakenai', 'kyuuka', 'kaigi', 'shiryou'].map(v)], L14_EX, [uid(L13)]),
    lessonItem('M6', L15, 15, 'Fala casual contraída: とく, なきゃ, って', ['Entender e usar とく, なきゃ, ちゃう e って entre amigos.', 'Saber voltar para a forma completa.'],
      [uid('text-m6-15-mensagens'), g('shukuyaku'), ...['okashii', 'yoyaku', 'shimekiri'].map(v)], L15_EX, [uid(L14)]),
    lessonItem('M6', L16, 16, 'Conectores de leitura: つまり, したがって, ただし', ['Seguir a lógica de textos com つまり, したがって, ただし e それに対して.'],
      [uid('text-m6-16-pesquisa'), g('setsuzokushi'), ...['kekka', 'chousa', 'sanka', 'muryou', 'heru', 'hotondo'].map(v)], L16_EX, [uid(L15)]),
  ];
  const exam = examItem(P, 'Prova 6.3: lições 12 a 16', 'M6', [uid(L16)], [
    ['escolha', 'GRAMMAR_READING', 'Parte 1: múltipla escolha', 5, P_MC],
    ['vf', 'GRAMMAR_READING', 'Parte 2: verdadeiro ou falso', 3, P_TF],
    ['completar', 'PRODUCTION', 'Parte 3: complete com a forma certa', 6, P_FILL],
    ['traducao', 'PRODUCTION', 'Parte 4: tradução e leitura', 16, P_TRAD],
  ], 'Prova interna do Michi, no formato das provas de revisão das apostilas. O mínimo de 70% por parte é uma regra do curso, não uma nota do JLPT.');
  const exercises = [...L12_EX, ...L13_EX, ...L14_EX, ...L15_EX, ...L16_EX, ...P_MC, ...P_TF, ...P_FILL, ...P_TRAD];
  return { lessons, exercises, exam, texts: TEXTS_M6C };
}
