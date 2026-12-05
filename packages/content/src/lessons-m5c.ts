// M5 (N4) lessons 12–17 and Prova 5.3: と and なら, ために × ように, hearsay そうだ, かもしれない / らしい / ようだ,
// embedded questions, ところだ and たばかり. Sentences are original; reviewed by Claude, Gemini and Groq as teachers.
import type { TextItem } from '@michi/contract';
import { examItem, form, lessonItem, pick, read, sentN as S, tf } from './authoring.ts';
import { q, text } from './lessons.ts';
import { grammarId as g, vocabId as v } from './lexicon.ts';
import { uid, type AuthoredExercise } from './lib.ts';

export const TEXTS_M5C: TextItem[] = [
  text('text-m5-12-hokkaido', 'Situação: uma viagem no inverno', 'DIALOGUE',
    'マリア：冬休みに北海道に行きたいんですが。\nたなか：北海道なら、二月の雪まつりがおすすめですよ。\nマリア：寒いですか。\nたなか：ええ、夜になると、とても寒くなります。あたたかいコートを持っていったほうがいいですよ。',
    'マリア：ふゆやすみにほっかいどうにいきたいんですが。\nたなか：ほっかいどうなら、にがつのゆきまつりがおすすめですよ。\nマリア：さむいですか。\nたなか：ええ、よるになると、とてもさむくなります。あたたかいコートをもっていったほうがいいですよ。',
    'Maria: Quero ir a Hokkaido nas férias de inverno.\nTanaka: Se é Hokkaido, recomendo o festival da neve, em fevereiro.\nMaria: É frio?\nTanaka: É. Quando anoitece, fica muito frio. É melhor levar um casaco quente.',
    [q('q1', 'O que o Tanaka recomenda?', ['o festival da neve em fevereiro', 'ir no verão', 'um onsen em Quioto'], '北海道なら、二月の雪まつりがおすすめですよ。'),
     q('q2', 'O que acontece quando anoitece?', ['fica muito frio', 'começa a nevar', 'as lojas fecham'], '夜になると、とても寒くなります。')]),
  text('text-m5-13-objetivo', 'Leitura: o meu objetivo', 'SHORT_80',
    '日本に留学するために、毎日日本語を勉強しています。忘れないように、新しい言葉はメモします。今はニュースが少しわかるようになりました。',
    'にほんにりゅうがくするために、まいにちにほんごをべんきょうしています。わすれないように、あたらしいことばはメモします。いまはニュースがすこしわかるようになりました。',
    'Estudo japonês todos os dias para fazer intercâmbio no Japão. Para não esquecer, anoto as palavras novas. Agora já consigo entender um pouco o noticiário.',
    [q('q1', 'Por que a pessoa estuda japonês?', ['para fazer intercâmbio no Japão', 'para o trabalho', 'para ver anime'], '日本に留学するために'),
     q('q2', 'O que mudou agora?', ['entende um pouco o noticiário', 'fala fluentemente', 'mora no Japão'], 'ニュースが少しわかるようになりました。')]),
  text('text-m5-14-previsao', 'Situação: a previsão do tempo', 'DIALOGUE',
    'マリア：天気予報によると、あしたは雨が降るそうですよ。\nたなか：えっ、ピクニックはどうしましょうか。\nマリア：あさっては晴れるそうですから、あさってにしましょう。\nたなか：そうですね。空も暗くて、今にも降りそうですね。',
    'マリア：てんきよほうによると、あしたはあめがふるそうですよ。\nたなか：えっ、ピクニックはどうしましょうか。\nマリア：あさってははれるそうですから、あさってにしましょう。\nたなか：そうですね。そらもくらくて、いまにもふりそうですね。',
    'Maria: Segundo a previsão do tempo, amanhã vai chover.\nTanaka: Ah, e o piquenique, o que fazemos?\nMaria: Dizem que depois de amanhã vai fazer sol, então vamos depois de amanhã.\nTanaka: Isso. O céu também está escuro, parece que vai chover a qualquer momento.',
    [q('q1', 'O que diz a previsão sobre amanhã?', ['vai chover', 'vai fazer sol', 'vai nevar'], 'あしたは雨が降るそうですよ。'),
     q('q2', 'Quando vai ser o piquenique?', ['depois de amanhã', 'amanhã', 'no domingo'], 'あさってにしましょう。')]),
  text('text-m5-15-ausente', 'Situação: quem faltou', 'DIALOGUE',
    'マリア：となりの教室、電気が消えていますね。\n先生：ええ、だれもいないようですね。\nマリア：たなかさんもきょうは休みですか。\n先生：かぜをひいたらしいです。あしたも休むかもしれません。',
    'マリア：となりのきょうしつ、でんきがきえていますね。\nせんせい：ええ、だれもいないようですね。\nマリア：たなかさんもきょうはやすみですか。\nせんせい：かぜをひいたらしいです。あしたもやすむかもしれません。',
    'Maria: A luz da sala ao lado está apagada, né.\nProfessor: É, parece que não tem ninguém.\nMaria: O Tanaka também faltou hoje?\nProfessor: Parece que ele pegou um resfriado. Talvez falte amanhã também.',
    [q('q1', 'Por que o Tanaka faltou?', ['parece que pegou um resfriado', 'foi viajar', 'perdeu o trem'], 'かぜをひいたらしいです。'),
     q('q2', 'O que o professor diz sobre amanhã?', ['talvez ele falte de novo', 'ele com certeza vem', 'vai ter prova'], 'あしたも休むかもしれません。')]),
  text('text-m5-16-estacao', 'Situação: perguntando na estação', 'DIALOGUE',
    'マリア：すみません、次の電車が何時に来るか教えてください。\n駅員：十時五分です。\nマリア：この電車が空港に止まるかどうか、わかりますか。\n駅員：いいえ、止まりません。空港なら、となりのホームですよ。',
    'マリア：すみません、つぎのでんしゃがなんじにくるかおしえてください。\nえきいん：じゅうじごふんです。\nマリア：このでんしゃがくうこうにとまるかどうか、わかりますか。\nえきいん：いいえ、とまりません。くうこうなら、となりのホームですよ。',
    'Maria: Com licença, pode me dizer a que horas vem o próximo trem?\nFuncionário: Às dez e cinco.\nMaria: O senhor sabe se este trem para no aeroporto?\nFuncionário: Não, não para. Para o aeroporto, é a plataforma ao lado.',
    [q('q1', 'O que a Maria pergunta primeiro?', ['a que horas vem o próximo trem', 'onde fica o banheiro', 'quanto custa a passagem'], '次の電車が何時に来るか教えてください。'),
     q('q2', 'Este trem para no aeroporto?', ['não; é na plataforma ao lado', 'sim', 'só aos domingos'], 'いいえ、止まりません。')]),
  text('text-m5-17-telefone', 'Situação: ao telefone', 'DIALOGUE',
    'たなか：もしもし、マリアさん、今どこですか。\nマリア：今、駅に着いたところです。\nたなか：すみません、わたしはまだ家です。今から出るところです。\nマリア：じゃあ、駅前のカフェで待っていますね。',
    'たなか：もしもし、マリアさん、いまどこですか。\nマリア：いま、えきについたところです。\nたなか：すみません、わたしはまだいえです。いまからでるところです。\nマリア：じゃあ、えきまえのカフェでまっていますね。',
    'Tanaka: Alô, Maria, onde você está?\nMaria: Acabei de chegar à estação.\nTanaka: Desculpe, eu ainda estou em casa. Estou saindo agora.\nMaria: Então vou esperar no café em frente à estação.',
    [q('q1', 'Onde está a Maria?', ['acabou de chegar à estação', 'ainda está em casa', 'está no trem'], '今、駅に着いたところです。'),
     q('q2', 'E o Tanaka?', ['está prestes a sair de casa', 'já está no café', 'está no trem'], '今から出るところです。')]),
];

// ---------- Lesson 12 ----------
const L12 = 'lesson-m5-12';
const T12 = [g('to-nara')];
const L12_EX: AuthoredExercise[] = [
  pick(L12, 'guiado', 1, 'Resultado automático: apertando o botão, a porta abre. Complete: このボタンを押す（　）、ドアが開きます。', ['と', 'なら', 'ために', 'のに'], T12, ['Consequência natural: と.']),
  pick(L12, 'guiado', 2, 'Um amigo diz que quer ir a Quioto. Você recomenda: Quioto（　）、秋がいいですよ。', ['なら', 'と', 'のに', 'ので'], T12, ['Retomar o tema do outro e aconselhar: なら.']),
  form(L12, 'guiado', 3, 'Complete com なら: 日本に（行く）、JRパスを買ったほうがいいですよ。 (Se vai ao Japão, é melhor comprar o JR Pass.)', 'いくなら', ['いくと', 'いったと'], T12, ['Conselho: forma de dicionário + なら.'], { kanji: '行くなら' }),
  S(L12, 'livre', 1, 'Explique o caminho: "Virando à direita naquela esquina, tem um banco."', 'あの角を右に曲がると、銀行があります。', 'あのかどをみぎにまがると、ぎんこうがあります。', {
    alts: ['あの角を右に曲がったら、銀行があります。', 'あのかどをみぎにまがったら、ぎんこうがあります。'],
    wrong: ['あの角を右に曲がるなら、銀行があります。', 'あのかどをみぎにまがるなら、ぎんこうがあります。'], targets: T12, hints: ['Caminho e resultado: と (ou たら).'],
  }),
  S(L12, 'livre', 2, 'Um amigo quer comer sushi. Responda: "Se for comer sushi, recomendo esta loja."', 'すしを食べるなら、この店がおすすめです。', 'すしをたべるなら、このみせがおすすめです。', {
    alts: ['すしなら、この店がおすすめです。', 'すしなら、このみせがおすすめです。', 'おすしを食べるなら、この店がおすすめです。', 'おすしなら、この店がおすすめです。', 'すしを食べるなら、この店がおすすめですよ。', 'すしなら、この店がおすすめですよ。'],
    wrong: ['すしを食べると、この店がおすすめです。', 'すしをたべると、このみせがおすすめです。'], targets: T12, hints: ['Recomendação sobre o tema do outro: なら.'],
  }),
  S(L12, 'producao', 1, 'Descreva a máquina: "Apertando este botão, sai água."', 'このボタンを押すと、水が出ます。', 'このボタンをおすと、みずがでます。', {
    alts: ['このボタンを押すと、お水が出ます。', 'このボタンをおすと、おみずがでます。'],
    wrong: ['このボタンを押すなら、水が出ます。', 'このボタンをおすなら、みずがでます。'], targets: T12, hints: ['Sempre que aperta, sai: と.'],
  }),
  S(L12, 'producao', 2, 'Convide: "Se tiver tempo amanhã, vamos ver um filme?" (convite: não use と)', 'あした時間があったら、映画を見に行きませんか。', 'あしたじかんがあったら、えいがをみにいきませんか。', {
    alts: ['あした時間があれば、映画を見に行きませんか。', 'あしたじかんがあれば、えいがをみにいきませんか。', 'あした時間があったら、映画を見ませんか。', 'あしたじかんがあったら、えいがをみませんか。'],
    wrong: ['あした時間があると、映画を見に行きませんか。', 'あしたじかんがあると、えいがをみにいきませんか。'], targets: [...T12, g('tara')], hints: ['Convite depois de condição: たら (ou ば), nunca と.'],
  }),
  read(L12, 'avaliacao', 1, 'text-m5-12-hokkaido', 'Leia o diálogo. O que o Tanaka recomenda?', ['o festival da neve em fevereiro', 'ir no verão', 'um onsen em Quioto', 'ficar em Tóquio'], ['Procure なら.']),
];

// ---------- Lesson 13 ----------
const L13 = 'lesson-m5-13';
const T13 = [g('tameni-youni')];
const L13_EX: AuthoredExercise[] = [
  pick(L13, 'guiado', 1, 'Objetivo que eu mesmo realizo: Estou juntando dinheiro para estudar no Japão. Complete: 日本に留学する（　）、お金をためています。', ['ために', 'ように', 'なら', 'のに'], T13, ['留学する é ação de vontade: ために.']),
  pick(L13, 'guiado', 2, 'Estado que quero alcançar: Estudo todo dia para conseguir entender o noticiário. Complete: ニュースがわかる（　）、毎日勉強しています。', ['ように', 'ために', 'なら', 'のに'], T13, ['わかる não depende de vontade: ように.']),
  pick(L13, 'guiado', 3, 'Para não esquecer, anoto. Complete: 忘れない（　）、メモします。', ['ように', 'なら', 'と', 'のに'], T13, ['Forma ない + ように.']),
  form(L13, 'guiado', 4, 'Complete: 健康の（　）、毎朝歩いています。 (Caminho toda manhã pela saúde.)', 'ために', ['ように', 'ためで'], T13, ['Substantivo + のために.']),
  S(L13, 'livre', 1, 'Escreva em japonês: "Para não pegar resfriado, vou dormir cedo."', 'かぜをひかないように、早く寝ます。', 'かぜをひかないように、はやくねます。', {
    alts: ['風邪をひかないように、早く寝ます。', 'かぜをひかないように、早くねます。', '風邪を引かないように、早く寝ます。'],
    wrong: ['かぜをひかないなら、早く寝ます。', 'かぜをひかないなら、はやくねます。'], targets: T13, hints: ['ない + ように.'],
  }),
  S(L13, 'producao', 1, 'Fale de um hábito: "Procuro comer legumes todos os dias."', '毎日野菜を食べるようにしています。', 'まいにちやさいをたべるようにしています。', {
    alts: ['毎日、野菜を食べるようにしています。', 'まいにち、やさいをたべるようにしています。'],
    wrong: ['毎日野菜を食べるようになっています。', 'まいにちやさいをたべるようになっています。'], targets: T13, hints: ['Esforço, hábito: ようにしている.'],
  }),
  S(L13, 'producao', 2, 'Conte uma conquista: "Passei a conseguir ler hiragana."', 'ひらがなが読めるようになりました。', 'ひらがながよめるようになりました。', {
    alts: ['ひらがなを読めるようになりました。', 'ひらがなをよめるようになりました。'],
    wrong: ['ひらがなが読めるようにしました。', 'ひらがながよめるようにしました。'], targets: T13, hints: ['Mudança: potencial + ようになる.'],
  }),
  S(L13, 'producao', 3, 'Escreva em japonês: "Estou economizando para comprar um carro." (economizar = 貯金する)', '車を買うために、貯金しています。', 'くるまをかうために、ちょきんしています。', {
    alts: ['車を買うために貯金しています。', 'くるまをかうためにちょきんしています。', '車を買うために、お金をためています。', 'くるまをかうために、おかねをためています。'],
    wrong: ['車を買うように、貯金しています。', 'くるまをかうように、ちょきんしています。'], targets: T13, hints: ['買う é ação de vontade: ために.'],
  }),
  read(L13, 'avaliacao', 1, 'text-m5-13-objetivo', 'Leia o texto. O que mudou para a pessoa?', ['entende um pouco o noticiário', 'fala fluentemente', 'já mora no Japão', 'parou de anotar'], ['Procure ようになりました.']),
];

// ---------- Lesson 14 ----------
const L14 = 'lesson-m5-14';
const T14 = [g('souda-hearsay')];
const L14_EX: AuthoredExercise[] = [
  pick(L14, 'guiado', 1, 'A previsão disse. Complete: 天気予報によると、あしたは雨が（　）。', ['降るそうです', '降りそうです', '降るそうだです', '降ったそうです'], T14, ['Informação ouvida: forma curta + そうです.']),
  pick(L14, 'guiado', 2, 'Olhando um bolo na vitrine: "Parece gostoso!"', ['おいしそうですね。', 'おいしいそうですね。', 'おいしそうだですね。', 'おいしくそうですね。'], [...T14, g('sou-mitai')], ['Aparência: radical + そう (おいしそう).']),
  form(L14, 'guiado', 3, 'Passe adiante o que ouviu: "Dizem que aquela cidade é tranquila." あの町は（静か）そうです。', 'しずかだ', ['しずか', 'しずかな'], T14, ['Adjetivo な + だ + そうです.'], { kanji: '静かだ' }),
  form(L14, 'guiado', 4, 'Passe adiante: "Ouvi dizer que a irmã do Tanaka é estudante." たなかさんの妹は（学生）そうです。', 'がくせいだ', ['がくせい', 'がくせいな'], T14, ['Substantivo + だ + そうです.'], { kanji: '学生だ' }),
  S(L14, 'livre', 1, 'Escreva em japonês: "Segundo o noticiário, amanhã vem um tufão."', 'ニュースによると、あした台風が来るそうです。', 'ニュースによると、あしたたいふうがくるそうです。', {
    alts: ['ニュースによると、あしたは台風が来るそうです。', 'ニュースによると、あしたはたいふうがくるそうです。', 'ニュースによると、あした台風がくるそうです。'],
    wrong: ['ニュースによると、あした台風が来そうです。', 'ニュースによると、あしたたいふうがきそうです。'], targets: T14, hints: ['Fonte: 〜によると. Ouvi dizer: 来るそうです.'],
  }),
  S(L14, 'producao', 1, 'Conte uma novidade que ouviu: "Ouvi dizer que o Tanaka vai se casar no mês que vem."', 'たなかさんは来月結婚するそうです。', 'たなかさんはらいげつけっこんするそうです。', {
    alts: ['たなかさんが来月結婚するそうです。', 'たなかさんがらいげつけっこんするそうです。'],
    wrong: ['たなかさんは来月結婚しそうです。', 'たなかさんはらいげつけっこんしそうです。'], targets: T14, hints: ['結婚する + そうです.'],
  }),
  S(L14, 'producao', 2, 'Pela capa (aparência): "Este livro parece interessante."', 'この本はおもしろそうです。', 'このほんはおもしろそうです。', {
    alts: ['この本は面白そうです。', 'この本、おもしろそうですね。', 'この本はおもしろそうですね。'],
    wrong: ['この本はおもしろいそうです。', 'このほんはおもしろいそうです。'], targets: [...T14, g('sou-mitai')], hints: ['Aparência: tire o い + そう.'],
  }),
  read(L14, 'avaliacao', 1, 'text-m5-14-previsao', 'Leia o diálogo. Por que mudaram o piquenique para depois de amanhã?', ['amanhã vai chover', 'amanhã é dia de trabalho', 'o parque está fechado', 'o Tanaka está doente'], ['Procure そうです.']),
];

// ---------- Lesson 15 ----------
const L15 = 'lesson-m5-15';
const T15 = [g('kamoshirenai-rashii-youda')];
const L15_EX: AuthoredExercise[] = [
  pick(L15, 'guiado', 1, 'Sem certeza: talvez o Tanaka não venha hoje. Complete: たなかさんはきょう来ない（　）。', ['かもしれません', 'ください', 'ましょう', 'たいです'], T15, ['Possibilidade: かもしれません.']),
  form(L15, 'guiado', 2, 'Escreva "talvez seja mentira" (forma curta): うそ（　）。', 'かもしれない', ['だかもしれない', 'なかもしれない'], T15, ['Substantivo + かもしれない, sem だ.']),
  pick(L15, 'guiado', 3, 'Pelo que dizem, aquele restaurante é popular. Complete: あの店は人気がある（　）。', ['らしいです', 'らしだです', 'らしいだ', 'ようなです'], T15, ['Informação de fora: らしい.']),
  pick(L15, 'guiado', 4, 'Você vê a luz apagada e conclui: "Parece que não tem ninguém." 電気が消えていますね。だれもいない（　）。', ['ようです', 'ようだです', 'のようです', 'ようなです'], T15, ['Observação própria: ようです.']),
  form(L15, 'livre', 1, 'Complete: 熱がありますね。かぜ（　）ようです。 (Parece que é resfriado.)', 'の', ['な', 'だ'], T15, ['Substantivo + のようだ.']),
  S(L15, 'livre', 2, 'Avise: "Talvez eu me atrase amanhã."', 'あしたはおくれるかもしれません。', 'あしたはおくれるかもしれません。', {
    alts: ['あしたは遅れるかもしれません。', 'あした遅れるかもしれません。', 'あしたおくれるかもしれません。'],
    wrong: ['あしたはおくれるかもしりません。'], targets: T15, hints: ['Forma de dicionário + かもしれません.'],
  }),
  S(L15, 'producao', 1, 'Você vê uma fila enorme e conclui: "Tem muita gente na fila. Parece que esta loja é popular."', '人がたくさん並んでいます。この店は人気があるようです。', 'ひとがたくさんならんでいます。このみせはにんきがあるようです。', {
    alts: ['人がたくさん並んでいますね。この店は人気があるようです。', '人がたくさん並んでいます。この店は人気があるみたいです。', 'ひとがたくさんならんでいます。このみせはにんきがあるみたいです。', '人がたくさん並んでいます。この店は人気があるらしいです。'],
    wrong: ['人がたくさん並んでいます。この店は人気があるようだです。'], targets: T15, hints: ['Conclusão própria: ようです (ou みたいです).'],
  }),
  S(L15, 'producao', 2, 'No trânsito: "A rua está congestionada. Talvez tenha sido um acidente."', '道が込んでいます。事故かもしれません。', 'みちがこんでいます。じこかもしれません。', {
    alts: ['道がこんでいます。事故かもしれません。', '道が込んでいますね。事故かもしれません。', '道が込んでいます。事故があったかもしれません。', 'みちがこんでいます。じこがあったかもしれません。', '道が混んでいます。事故かもしれません。'],
    wrong: ['道が込んでいます。事故だかもしれません。', 'みちがこんでいます。じこだかもしれません。'], targets: T15, hints: ['Substantivo + かもしれません, sem だ.'],
  }),
  read(L15, 'avaliacao', 1, 'text-m5-15-ausente', 'Leia o diálogo. Como o professor sabe que o Tanaka está doente?', ['ouviu de alguém (らしい)', 'viu o Tanaka', 'o Tanaka telefonou para a Maria', 'não sabe; está inventando'], ['らしい = informação de fora.']),
];

// ---------- Lesson 16 ----------
const L16 = 'lesson-m5-16';
const T16 = [g('embedded-question')];
const L16_EX: AuthoredExercise[] = [
  pick(L16, 'guiado', 1, 'Você sabe a que horas começa a aula? Complete: じゅぎょうが何時に始まる（　）知っていますか。', ['か', 'かどうか', 'を', 'と'], T16, ['Com palavra interrogativa (何時): só か.']),
  pick(L16, 'guiado', 2, 'Não sei se o Tanaka vem ou não. Complete: たなかさんが来る（　）わかりません。', ['かどうか', 'を', 'に', 'が'], T16, ['Sim ou não: かどうか.']),
  form(L16, 'guiado', 3, 'Complete: その話が本当（　）教えてください。 (Diga-me se essa história é verdade.)', 'かどうか', ['だかどうか', 'なかどうか'], T16, ['Substantivo + かどうか, sem だ.']),
  S(L16, 'livre', 1, 'Escreva em japonês: "Não sei onde fica a estação."', '駅がどこにあるかわかりません。', 'えきがどこにあるかわかりません。', {
    alts: ['駅がどこにあるか、わかりません。', 'どこに駅があるかわかりません。', '駅がどこかわかりません。', 'えきがどこかわかりません。', '駅がどこにあるか知りません。', 'えきがどこにあるかしりません。'],
    wrong: ['駅がどこにありますかわかりません。', 'えきがどこにありますかわかりません。'], targets: T16, hints: ['Dentro da frase, forma curta: あるか.'],
  }),
  S(L16, 'producao', 1, 'Escreva em japonês: "Vou verificar se a loja está aberta." (verificar = 調べる)', '店が開いているかどうか、調べます。', 'みせがあいているかどうか、しらべます。', {
    alts: ['店があいているかどうか、調べます。', '店が開いているかどうか調べます。', 'みせがあいているかどうかしらべます。', '店が開いているかどうか、調べてみます。', 'みせがあいているかどうか、しらべてみます。'],
    wrong: ['店が開いていますかどうか、調べます。', 'みせがあいていますかどうか、しらべます。'], targets: T16, hints: ['Sim ou não: かどうか, com forma curta.'],
  }),
  S(L16, 'producao', 2, 'Pergunte: "Você lembra o que comeu ontem?"', 'きのう何を食べたか覚えていますか。', 'きのうなにをたべたかおぼえていますか。', {
    alts: ['きのう何を食べたか、覚えていますか。', 'きのうなにをたべたか、おぼえていますか。'],
    wrong: ['きのう何を食べましたか覚えていますか。', 'きのうなにをたべましたかおぼえていますか。'], targets: T16, hints: ['Forma curta do passado: 食べたか.'],
  }),
  read(L16, 'avaliacao', 1, 'text-m5-16-estacao', 'Leia o diálogo. Onde a Maria deve pegar o trem para o aeroporto?', ['na plataforma ao lado', 'nesta plataforma', 'em outra estação', 'no ônibus'], ['空港なら、となりのホーム.']),
];

// ---------- Lesson 17 ----------
const L17 = 'lesson-m5-17';
const T17 = [g('tokoro-bakari')];
const L17_EX: AuthoredExercise[] = [
  pick(L17, 'guiado', 1, 'Estou prestes a sair. Complete: 今から出かける（　）です。', ['ところ', 'ばかり', 'ように', 'ために'], T17, ['Forma de dicionário + ところ.']),
  pick(L17, 'guiado', 2, 'Estou no meio do jantar. Complete: 今、晩ごはんを（　）ところです。', ['食べている', '食べた', '食べる', '食べて'], T17, ['No meio da ação: ている + ところ.']),
  pick(L17, 'guiado', 3, 'Acabei de chegar à estação (agora mesmo). Complete: 今、駅に（　）ところです。', ['着いた', '着く', '着いている', '着いて'], T17, ['Acabou de: forma た + ところ.']),
  form(L17, 'guiado', 4, 'Complete com a forma certa de 買う: このスマホは先週（　）ばかりです。 (Comprei este celular semana passada.)', 'かった', ['かう', 'かって'], T17, ['Forma た + ばかり.'], { kanji: '買った' }),
  S(L17, 'livre', 1, 'Escreva em japonês: "Acabei de começar a estudar japonês."', '日本語の勉強を始めたばかりです。', 'にほんごのべんきょうをはじめたばかりです。', {
    alts: ['日本語の勉強をはじめたばかりです。', '日本語を勉強しはじめたばかりです。', 'にほんごをべんきょうしはじめたばかりです。', '日本語を始めたばかりです。', 'にほんごをはじめたばかりです。'],
    wrong: ['日本語の勉強を始めるばかりです。', 'にほんごのべんきょうをはじめるばかりです。'], targets: T17, hints: ['Forma た + ばかり.'],
  }),
  S(L17, 'producao', 1, 'Ao telefone: "Estou saindo de casa agora." (prestes a sair)', '今、家を出るところです。', 'いま、いえをでるところです。', {
    alts: ['今から家を出るところです。', 'いまからいえをでるところです。', '今、うちを出るところです。', 'いま、うちをでるところです。'],
    wrong: ['今、家を出たところです。', 'いま、いえをでたところです。'], targets: T17, hints: ['Prestes a: forma de dicionário + ところ.'],
  }),
  S(L17, 'producao', 2, 'Explique: "Entrei na empresa há pouco, então ainda não estou acostumado."', '会社に入ったばかりなので、まだ慣れていません。', 'かいしゃにはいったばかりなので、まだなれていません。', {
    alts: ['会社に入ったばかりなので、まだなれていません。', '会社に入ったばかりだから、まだ慣れていません。', 'かいしゃにはいったばかりだから、まだなれていません。', '会社に入ったばかりなので、まだ仕事に慣れていません。'],
    wrong: ['会社に入るばかりなので、まだ慣れていません。', 'かいしゃにはいるばかりなので、まだなれていません。'], targets: [...T17, g('shi-node')], hints: ['たばかり + なので.'],
  }),
  read(L17, 'avaliacao', 1, 'text-m5-17-telefone', 'Leia o diálogo. Onde está o Tanaka?', ['em casa, prestes a sair', 'no café', 'na estação', 'no trem'], ['出るところ = prestes a sair.']),
];

// ---------- Prova 5.3 ----------
const P = 'exam-m5-3';
const P_MC: AuthoredExercise[] = [
  pick(P, 'prova', 1, 'Complete: 春になる（　）、あたたかくなります。', ['と', 'なら', 'ために', 'のに'], [g('to-nara')]),
  pick(P, 'prova', 2, 'Complete: A: 新しいパソコンがほしいんです。 B: パソコン（　）、あの店が安いですよ。', ['なら', 'と', 'ば', 'ので'], [g('to-nara')]),
  pick(P, 'prova', 3, 'Complete: 日本語が話せる（　）、毎日練習しています。', ['ように', 'ために', 'なら', 'と'], [g('tameni-youni')]),
  pick(P, 'prova', 4, 'Complete: ニュースによると、きのう大きい地震があった（　）。', ['そうです', 'そうだです', 'ようだです', 'らしいだ'], [g('souda-hearsay')]),
  pick(P, 'prova', 5, 'Complete: 空が暗いですね。雨が（　）かもしれません。', ['降る', '降り', '降って', '降るだ'], [g('kamoshirenai-rashii-youda')]),
  pick(P, 'prova', 6, 'Complete: パーティーに行く（　）、まだ決めていません。', ['かどうか', 'か何', 'を', 'なら'], [g('embedded-question')]),
  pick(P, 'prova', 7, 'Complete: 今、駅に着いた（　）です。', ['ところ', 'ように', 'ために', 'そう'], [g('tokoro-bakari')]),
];
const P_TF: AuthoredExercise[] = [
  tf(P, 8, 'Depois de と pode vir um convite: 時間があると、行きませんか。', false, [g('to-nara')]),
  tf(P, 9, 'ために pede um verbo de vontade: 留学するために.', true, [g('tameni-youni')]),
  tf(P, 10, '雨が降るそうです quer dizer "ouvi dizer que vai chover".', true, [g('souda-hearsay')]),
  tf(P, 11, 'O certo é 雨だかもしれません.', false, [g('kamoshirenai-rashii-youda')]),
  tf(P, 12, '買ったばかり significa "estou prestes a comprar".', false, [g('tokoro-bakari')]),
];
const fill = (n: number, sentence: string, pt: string, answer: string, wrong: string[], gram: string, kanji?: string) =>
  form(P, 'prova', n, `Complete com a forma certa: ${sentence} (${pt})`, answer, wrong, [g(gram)], [], kanji ? { kanji } : {});
const P_FILL: AuthoredExercise[] = [
  fill(13, '（わすれる）ように、メモします。', 'Anoto para não esquecer.', 'わすれない', ['わすれる', 'わすれて'], 'tameni-youni', '忘れない'),
  fill(14, 'あの人は（先生）そうです。', 'Dizem que aquela pessoa é professora.', 'せんせいだ', ['せんせい', 'せんせいな'], 'souda-hearsay', '先生だ'),
  fill(15, 'じゅぎょうが何時に（はじまります）か、知っていますか。', 'Sabe a que horas começa a aula? Dentro da frase, use a forma curta.', 'はじまる', ['はじまります', 'はじまって'], 'embedded-question', '始まる'),
  fill(16, '今、ごはんを（たべる）ところです。', 'Estou comendo agora (no meio).', 'たべている', ['たべた', 'たべて'], 'tokoro-bakari', '食べている'),
];
const P_TRAD: AuthoredExercise[] = [
  S(P, 'prova', 17, 'Traduza: "Virando à esquerda, tem a estação."', '左に曲がると、駅があります。', 'ひだりにまがると、えきがあります。', {
    alts: ['左に曲がったら、駅があります。', 'ひだりにまがったら、えきがあります。'], wrong: ['左に曲がるなら、駅があります。'], targets: [g('to-nara')],
  }),
  S(P, 'prova', 18, 'Traduza: "Procuro dormir cedo."', '早く寝るようにしています。', 'はやくねるようにしています。', {
    alts: ['早くねるようにしています。'], wrong: ['早く寝るようになっています。', 'はやくねるようになっています。'], targets: [g('tameni-youni')],
  }),
  S(P, 'prova', 19, 'Traduza: "Segundo a previsão do tempo, amanhã vai nevar."', '天気予報によると、あしたは雪が降るそうです。', 'てんきよほうによると、あしたはゆきがふるそうです。', {
    alts: ['天気予報によると、あした雪が降るそうです。', 'てんきよほうによると、あしたゆきがふるそうです。'], wrong: ['天気予報によると、あしたは雪が降りそうです。'], targets: [g('souda-hearsay')],
  }),
  S(P, 'prova', 20, 'Traduza: "Não sei se ele vem."', '彼が来るかどうかわかりません。', 'かれがくるかどうかわかりません。', {
    alts: ['彼が来るかどうか、わかりません。', 'かれがくるかどうか、わかりません。', '彼が来るかどうか知りません。'], wrong: ['彼が来ますかどうかわかりません。', 'かれがきますかどうかわかりません。'], targets: [g('embedded-question')],
  }),
  S(P, 'prova', 21, 'Traduza: "Acabei de comer (agora mesmo)."', '今、食べたところです。', 'いま、たべたところです。', {
    alts: ['今食べたところです。', 'いまたべたところです。', '食べたところです。', 'たべたところです。', '今、食べたばかりです。', 'いま、たべたばかりです。'], wrong: ['今、食べるところです。', 'いま、たべるところです。'], targets: [g('tokoro-bakari')],
  }),
  read(P, 'prova', 22, 'text-m5-14-previsao', 'Leia o diálogo. Como está o céu?', ['escuro, parece que vai chover', 'limpo', 'nevando', 'com sol forte']),
];

export function buildM5c() {
  const lessons = [
    lessonItem('M5', L12, 12, 'と e なら (× たら)', ['Usar と para consequências naturais e caminhos.', 'Usar なら para aconselhar sobre o tema do outro.', 'Saber quando só たら serve (convites e pedidos).'],
      [uid('text-m5-12-hokkaido'), g('to-nara'), ...['botan', 'magaru', 'kado', 'migi', 'hidari', 'fuyu', 'hokkaidou', 'osusume'].map(v)], L12_EX, [uid('exam-m5-2')]),
    lessonItem('M5', L13, 13, 'ために × ように; ようにする, ようになる', ['Dar a finalidade com ために e ように.', 'Falar de hábitos (ようにしている) e de mudanças (ようになった).'],
      [uid('text-m5-13-objetivo'), g('tameni-youni'), ...['kenkou', 'shourai', 'chokin', 'wasureru', 'kikoeru', 'memo', 'maiasa'].map(v)], L13_EX, [uid(L12)]),
    lessonItem('M5', L14, 14, 'そうだ (ouvi dizer) × そう (parece)', ['Passar adiante uma informação com そうです e 〜によると.', 'Não confundir com a aparência (降りそう, おいしそう).'],
      [uid('text-m5-14-previsao'), g('souda-hearsay'), ...['tenkiyohou', 'taifuu', 'kekkon', 'raigetsu', 'furu', 'ni-yoru-to'].map(v)], L14_EX, [uid(L13)]),
    lessonItem('M5', L15, 15, 'かもしれない, らしい e ようだ', ['Dizer "talvez" com かもしれない.', 'Distinguir らしい (ouvi falar) de ようだ (eu observo).'],
      [uid('text-m5-15-ausente'), g('kamoshirenai-rashii-youda'), ...['jiko', 'komu', 'ninki', 'narabu', 'kyoushitsu', 'uso'].map(v)], L15_EX, [uid(L14)]),
    lessonItem('M5', L16, 16, 'Perguntas dentro da frase: か e かどうか', ['Encaixar perguntas com palavra interrogativa + か.', 'Perguntar "se" com かどうか.'],
      [uid('text-m5-16-estacao'), g('embedded-question'), ...['shiru', 'hontou', 'kuukou', 'tsugi', 'ekiin'].map(v)], L16_EX, [uid(L15)]),
    lessonItem('M5', L17, 17, 'ところだ e たばかり', ['Dizer se a ação vai começar, está acontecendo ou acabou (ところ).', 'Dizer que fez algo há pouco (たばかり).'],
      [uid('text-m5-17-telefone'), g('tokoro-bakari'), ...['tsuku-arrive', 'dekakeru', 'okiru', 'ekimae', 'nareru'].map(v)], L17_EX, [uid(L16)]),
  ];
  const exam = examItem(P, 'Prova 5.3: lições 12 a 17', 'M5', [uid(L17)], [
    ['escolha', 'GRAMMAR_READING', 'Parte 1: múltipla escolha', 5, P_MC],
    ['vf', 'GRAMMAR_READING', 'Parte 2: verdadeiro ou falso', 3, P_TF],
    ['completar', 'PRODUCTION', 'Parte 3: complete com a forma certa', 6, P_FILL],
    ['traducao', 'PRODUCTION', 'Parte 4: tradução e leitura', 16, P_TRAD],
  ], 'Prova interna do Michi, no formato das provas de revisão das apostilas. O mínimo de 70% por parte é uma regra do curso, não uma nota do JLPT.');
  const exercises = [...L12_EX, ...L13_EX, ...L14_EX, ...L15_EX, ...L16_EX, ...L17_EX, ...P_MC, ...P_TF, ...P_FILL, ...P_TRAD];
  return { lessons, exercises, exam, texts: TEXTS_M5C };
}
