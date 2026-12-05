// Vocabulary and grammar of M5 lessons 12–17 (N4): と and なら (× たら), ために × ように, hearsay そうだ, かもしれない /
// らしい / ようだ, embedded questions, ところだ and たばかり. Every sentence here is original.
import type { W, GrammarData } from './lexicon-m1b.ts';
import { ex } from './lib.ts';

export const WORDS_M5C: W[] = [
  // Lesson 12
  { key: 'botan', w: 'ボタン', r: 'ボタン', pt: ['botão'], pos: 'NOUN' },
  { key: 'magaru', w: '曲がる', r: 'まがる', pt: ['virar (numa esquina)', 'dobrar'], pos: 'VERB', verb: 'GODAN', kanji: ['曲'], note: 'O lugar onde se vira leva を: 角を右に曲がる.' },
  { key: 'kado', w: '角', r: 'かど', pt: ['esquina', 'canto'], pos: 'NOUN', kanji: ['角'] },
  { key: 'migi', w: '右', r: 'みぎ', pt: ['direita'], pos: 'NOUN', kanji: ['右'] },
  { key: 'hidari', w: '左', r: 'ひだり', pt: ['esquerda'], pos: 'NOUN', kanji: ['左'] },
  { key: 'fuyu', w: '冬', r: 'ふゆ', pt: ['inverno'], pos: 'NOUN', kanji: ['冬'] },
  { key: 'hokkaidou', w: '北海道', r: 'ほっかいどう', pt: ['Hokkaido (ilha do norte do Japão)'], pos: 'NOUN', kanji: ['北', '海', '道'] },
  { key: 'osusume', w: 'おすすめ', r: 'おすすめ', pt: ['recomendação', 'recomendado'], pos: 'NOUN', note: 'この店がおすすめです = recomendo esta loja.' },
  // Lesson 13
  { key: 'kenkou', w: '健康', r: 'けんこう', pt: ['saúde'], pos: 'NOUN', kanji: ['健', '康'] },
  { key: 'shourai', w: '将来', r: 'しょうらい', pt: ['futuro'], pos: 'NOUN', kanji: ['将', '来'] },
  { key: 'chokin', w: '貯金', r: 'ちょきん', pt: ['poupança', 'economizar dinheiro'], pos: 'NOUN', kanji: ['貯', '金'], note: '貯金する = economizar, guardar dinheiro.' },
  { key: 'wasureru', w: '忘れる', r: 'わすれる', pt: ['esquecer'], pos: 'VERB', verb: 'ICHIDAN', kanji: ['忘'] },
  { key: 'kikoeru', w: '聞こえる', r: 'きこえる', pt: ['ouvir-se', 'dar para ouvir'], pos: 'VERB', verb: 'ICHIDAN', kanji: ['聞'], note: 'Não é voluntário: 音が聞こえる = dá para ouvir o som.' },
  { key: 'memo', w: 'メモ', r: 'メモ', pt: ['anotação'], pos: 'NOUN', note: 'メモする = anotar.' },
  { key: 'maiasa', w: '毎朝', r: 'まいあさ', pt: ['toda manhã'], pos: 'NOUN', kanji: ['毎', '朝'] },
  // Lesson 14
  { key: 'tenkiyohou', w: '天気予報', r: 'てんきよほう', pt: ['previsão do tempo'], pos: 'NOUN', kanji: ['天', '気', '予', '報'] },
  { key: 'taifuu', w: '台風', r: 'たいふう', pt: ['tufão'], pos: 'NOUN', kanji: ['台', '風'] },
  { key: 'kekkon', w: '結婚', r: 'けっこん', pt: ['casamento'], pos: 'NOUN', kanji: ['結', '婚'], note: '結婚する = casar-se.' },
  { key: 'raigetsu', w: '来月', r: 'らいげつ', pt: ['mês que vem'], pos: 'NOUN', kanji: ['来', '月'] },
  { key: 'furu', w: '降る', r: 'ふる', pt: ['cair (chuva, neve)'], pos: 'VERB', verb: 'GODAN', kanji: ['降'] },
  { key: 'ni-yoru-to', w: '〜によると', r: 'によると', pt: ['segundo…', 'de acordo com…'], pos: 'EXPRESSION', note: 'Indica a fonte da informação: ニュースによると.' },
  // Lesson 15
  { key: 'jiko', w: '事故', r: 'じこ', pt: ['acidente'], pos: 'NOUN', kanji: ['事', '故'] },
  { key: 'komu', w: '込む', r: 'こむ', pt: ['ficar cheio', 'congestionar'], pos: 'VERB', verb: 'GODAN', kanji: ['込'], note: 'Quase sempre como 込んでいる: 道が込んでいる (a rua está congestionada).' },
  { key: 'ninki', w: '人気', r: 'にんき', pt: ['popularidade'], pos: 'NOUN', kanji: ['人', '気'], note: '人気がある = ser popular.' },
  { key: 'narabu', w: '並ぶ', r: 'ならぶ', pt: ['fazer fila', 'enfileirar-se'], pos: 'VERB', verb: 'GODAN', kanji: ['並'] },
  { key: 'kyoushitsu', w: '教室', r: 'きょうしつ', pt: ['sala de aula'], pos: 'NOUN', kanji: ['教', '室'] },
  { key: 'uso', w: 'うそ', r: 'うそ', pt: ['mentira'], pos: 'NOUN' },
  // Lesson 16
  { key: 'shiru', w: '知る', r: 'しる', pt: ['saber', 'conhecer'], pos: 'VERB', verb: 'GODAN', kanji: ['知'], note: 'Exceção: parece grupo 1, mas é grupo 5. "Sei" = 知っています; "não sei" = 知りません.' },
  { key: 'hontou', w: '本当', r: 'ほんとう', pt: ['verdade'], pos: 'NOUN', kanji: ['本', '当'] },
  { key: 'kuukou', w: '空港', r: 'くうこう', pt: ['aeroporto'], pos: 'NOUN', kanji: ['空', '港'] },
  { key: 'tsugi', w: '次', r: 'つぎ', pt: ['próximo', 'seguinte'], pos: 'NOUN', kanji: ['次'] },
  { key: 'ekiin', w: '駅員', r: 'えきいん', pt: ['funcionário da estação'], pos: 'NOUN', kanji: ['駅', '員'] },
  // Lesson 17
  { key: 'tsuku-arrive', w: '着く', r: 'つく', pt: ['chegar'], pos: 'VERB', verb: 'GODAN', kanji: ['着'], note: 'O destino leva に: 駅に着く. Não confundir com つく (acender).' },
  { key: 'dekakeru', w: '出かける', r: 'でかける', pt: ['sair (de casa)'], pos: 'VERB', verb: 'ICHIDAN', kanji: ['出'] },
  { key: 'okiru', w: '起きる', r: 'おきる', pt: ['acordar', 'levantar-se'], pos: 'VERB', verb: 'ICHIDAN', kanji: ['起'] },
  { key: 'ekimae', w: '駅前', r: 'えきまえ', pt: ['em frente à estação'], pos: 'NOUN', kanji: ['駅', '前'] },
  { key: 'nareru', w: '慣れる', r: 'なれる', pt: ['acostumar-se'], pos: 'VERB', verb: 'ICHIDAN', kanji: ['慣'], note: 'Aquilo a que se acostuma leva に: 仕事に慣れる.' },
];

export const GRAMMAR_M5C: GrammarData[] = [
  ['to-nara', 'Condicionais と e なら (comparados com たら)', {
    formation_rule: 'と: forma de dicionário (ou ない) + と: 押すと, 押さないと. なら: forma curta + なら, e substantivo + なら: 行くなら, 京都なら.',
    meaning_pt: 'と: "sempre que / quando X, Y acontece" — consequência natural, automática ou um caminho (右に曲がると、駅があります). なら: "se for o caso de X / já que é X" — retoma o que o outro disse e dá conselho ou opinião (京都なら、秋がいいですよ).',
    usage_conditions: 'Depois de と não vem vontade, convite, pedido nem ordem (×押すと、ください). Com なら, a ação da segunda parte pode vir antes da primeira: 日本に行くなら、JRパスを買ったほうがいい (compra antes de ir). たら é o mais geral, serve para convite e pedido: 時間があったら、来てください.',
    register: 'STANDARD_POLITE',
    contrast_points: ['と (resultado automático) × たら (condição única, aceita pedido e convite).', 'なら (conselho sobre o tema que o outro trouxe) × たら (quando/depois que X acontecer).'],
    common_errors: ['時間があると、映画を見に行きませんか: convite pede たら: 時間があったら.', '駅に行くと、この道をまっすぐ行ってください: conselho/pedido pede なら ou たら.'],
    examples: [
      ex('g-to-1', 'このボタンを押すと、水が出ます。', 'このボタンをおすと、みずがでます。', 'Apertando este botão, sai água.'),
      ex('g-to-2', 'あの角を右に曲がると、銀行があります。', 'あのかどをみぎにまがると、ぎんこうがあります。', 'Virando à direita naquela esquina, tem um banco.'),
      ex('g-nara-1', '京都なら、秋がいちばんいいですよ。', 'きょうとなら、あきがいちばんいいですよ。', 'Se é Quioto, o outono é a melhor época.'),
      ex('g-nara-2', '日本に行くなら、JRパスを買ったほうがいいですよ。', 'にほんにいくなら、ジェイアールパスをかったほうがいいですよ。', 'Se você vai ao Japão, é melhor comprar o JR Pass.'),
    ],
  }],
  ['tameni-youni', 'Finalidade: ために × ように; ようにする, ようになる', {
    formation_rule: 'ために: verbo de vontade (forma de dicionário) + ために; substantivo + のために. ように: verbo que não depende de vontade (potencial, わかる, 聞こえる) ou forma ない + ように. ようにする / ようになる: forma de dicionário ou ない + ようにする / ようになる.',
    meaning_pt: 'ために = "para" com um objetivo que eu mesmo realizo (留学するために貯金する). ように = "para que" um estado aconteça (わかるように, 忘れないように). ようにしている = procurar fazer, ter o hábito. ようになった = passou a (conseguir) fazer.',
    usage_conditions: 'Com ために, o sujeito das duas partes é o mesmo. Com ように, o verbo da primeira parte geralmente é potencial, negativo ou involuntário. ために também dá causa: 雨のために中止です (formal).',
    register: 'STANDARD_POLITE',
    contrast_points: ['日本語を勉強するために (ação minha) × 日本語がわかるように (estado que quero alcançar).', 'ようにする (esforço, hábito) × ようになる (mudança que aconteceu).'],
    common_errors: ['ニュースがわかるために: わかる não é verbo de vontade: わかるように.', '健康ために: substantivo leva の: 健康のために.'],
    examples: [
      ex('g-tameni-1', '日本に留学するために、貯金しています。', 'にほんにりゅうがくするために、ちょきんしています。', 'Estou economizando para fazer intercâmbio no Japão.'),
      ex('g-tameni-2', '健康のために、毎朝歩いています。', 'けんこうのために、まいあさあるいています。', 'Caminho toda manhã pela saúde.'),
      ex('g-youni-1', '忘れないように、メモします。', 'わすれないように、メモします。', 'Vou anotar para não esquecer.'),
      ex('g-youni-2', '毎日野菜を食べるようにしています。', 'まいにちやさいをたべるようにしています。', 'Procuro comer legumes todos os dias.'),
      ex('g-youni-3', 'ひらがなが読めるようになりました。', 'ひらがながよめるようになりました。', 'Passei a conseguir ler hiragana.'),
    ],
  }],
  ['souda-hearsay', 'Ouvi dizer: forma curta + そうだ (× aparência そう)', {
    formation_rule: 'Forma curta + そうだ / そうです: 降るそうです, 高いそうです, 静かだそうです, 学生だそうです. A fonte vem com 〜によると.',
    meaning_pt: 'Passa adiante uma informação que você ouviu ou leu: "dizem que / ouvi dizer que". A aparência (M4) usa outra forma: 降りそう (parece que vai chover), 高そう (parece caro).',
    usage_conditions: 'Não vai para o passado nem para a negativa: ×降るそうでした, ×降るそうではありません. Para dizer que ouviu que não vai chover: 降らないそうです.',
    register: 'STANDARD_POLITE',
    contrast_points: ['雨が降るそうです (a previsão disse) × 雨が降りそうです (olhando o céu, parece).', 'おいしいそうです (ouvi dizer que é gostoso) × おいしそうです (parece gostoso).'],
    common_errors: ['静かそうです quando é informação ouvida: 静かだそうです.', '学生そうです: substantivo leva だ: 学生だそうです.'],
    examples: [
      ex('g-souda-1', '天気予報によると、あしたは雨が降るそうです。', 'てんきよほうによると、あしたはあめがふるそうです。', 'Segundo a previsão do tempo, amanhã vai chover.'),
      ex('g-souda-2', 'たなかさんは来月結婚するそうです。', 'たなかさんはらいげつけっこんするそうです。', 'Ouvi dizer que o Tanaka vai se casar no mês que vem.'),
      ex('g-souda-3', 'あの町はとても静かだそうです。', 'あのまちはとてもしずかだそうです。', 'Dizem que aquela cidade é muito tranquila.'),
    ],
  }],
  ['kamoshirenai-rashii-youda', 'Talvez e parece: かもしれない, らしい, ようだ', {
    formation_rule: 'Forma curta + かもしれない / らしい / ようだ. Substantivo e adjetivo な: sem だ antes de かもしれない e らしい (雨かもしれない, 学生らしい); com ようだ: 雨のようだ, 静かなようだ.',
    meaning_pt: 'かもしれない: "talvez", possibilidade sem certeza. らしい: "parece / pelo que dizem", com base no que ouviu ou leu. ようだ: "parece", conclusão sua a partir do que vê ou sente. みたいだ é a versão casual de ようだ.',
    usage_conditions: 'かもしれません é a forma educada. らしい soa mais distante, como algo que você não confirmou. ようだ é usado quando você mesmo observa sinais: 電気が消えている → だれもいないようです.',
    register: 'STANDARD_POLITE',
    contrast_points: ['らしい (informação de fora) × ようだ (observação própria).', 'かもしれない (pode ser, uns 50%) × でしょう (provavelmente, mais certo).'],
    common_errors: ['雨だかもしれない: tire o だ: 雨かもしれない.', 'かぜなようです: substantivo leva の: かぜのようです.'],
    examples: [
      ex('g-kamo-1', 'あしたは雨が降るかもしれません。', 'あしたはあめがふるかもしれません。', 'Talvez chova amanhã.'),
      ex('g-rashii-1', 'あの店はとても人気があるらしいです。', 'あのみせはとてもにんきがあるらしいです。', 'Parece que aquela loja é muito popular (pelo que dizem).'),
      ex('g-youda-1', '電気が消えていますね。だれもいないようです。', 'でんきがきえていますね。だれもいないようです。', 'A luz está apagada. Parece que não tem ninguém.'),
    ],
  }],
  ['embedded-question', 'Pergunta dentro da frase: か e かどうか', {
    formation_rule: 'Com palavra interrogativa: forma curta + か (何時に始まるか). Sem palavra interrogativa (sim ou não): forma curta + かどうか (来るかどうか). Substantivo e adjetivo な sem だ: 本当かどうか, 学生か.',
    meaning_pt: 'Encaixa uma pergunta dentro de outra frase: "você sabe a que horas começa?", "não sei se ele vem".',
    usage_conditions: 'Seguem verbos como わかる, 知っている, 教える, 調べる, 覚えている. Dentro da frase use a forma curta, nunca です/ます.',
    register: 'STANDARD_POLITE',
    contrast_points: ['どこにあるか (há palavra interrogativa) × あるかどうか (sim ou não).'],
    common_errors: ['何時に始まりますか知っていますか: dentro da frase, forma curta: 始まるか.', '本当だかどうか: tire o だ: 本当かどうか.'],
    examples: [
      ex('g-ka-1', 'じゅぎょうが何時に始まるか知っていますか。', 'じゅぎょうがなんじにはじまるかしっていますか。', 'Você sabe a que horas começa a aula?'),
      ex('g-kadouka-1', 'たなかさんが来るかどうか、わかりません。', 'たなかさんがくるかどうか、わかりません。', 'Não sei se o Tanaka vem ou não.'),
      ex('g-kadouka-2', 'その話が本当かどうか、調べてみます。', 'そのはなしがほんとうかどうか、しらべてみます。', 'Vou verificar se essa história é verdade.'),
    ],
  }],
  ['tokoro-bakari', 'Momento da ação: ところだ e たばかり', {
    formation_rule: 'Forma de dicionário + ところだ (prestes a), forma ている + ところだ (no meio), forma た + ところだ (acabou de). Forma た + ばかりだ (fez há pouco).',
    meaning_pt: '出るところです = estou prestes a sair. 食べているところです = estou comendo agora. 着いたところです = acabei de chegar (agora mesmo). 買ったばかりです = comprei há pouco (pode ser dias atrás, se parece pouco para quem fala).',
    usage_conditions: 'たところ é bem colado ao momento atual; たばかり é a sensação de "faz pouco tempo" e combina com explicações: 入ったばかりなので、まだ慣れていません.',
    register: 'STANDARD_POLITE',
    contrast_points: ['着いたところ (minutos atrás) × 日本に来たばかり (pode ser um mês atrás).', '出るところ (vai sair) × 出たところ (acabou de sair).'],
    common_errors: ['買うばかりです para "acabei de comprar": use a forma た: 買ったばかり.'],
    examples: [
      ex('g-tokoro-1', '今から出かけるところです。', 'いまからでかけるところです。', 'Estou prestes a sair agora.'),
      ex('g-tokoro-2', '今、晩ごはんを食べているところです。', 'いま、ばんごはんをたべているところです。', 'Estou jantando agora.'),
      ex('g-tokoro-3', '今、駅に着いたところです。', 'いま、えきについたところです。', 'Acabei de chegar à estação.'),
      ex('g-bakari-1', 'このスマホは先週買ったばかりです。', 'このスマホはせんしゅうかったばかりです。', 'Comprei este celular semana passada (é novinho).'),
    ],
  }],
];
