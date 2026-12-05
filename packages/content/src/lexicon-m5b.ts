// Vocabulary and grammar of M5 lessons 6–11 (N4): すぎる/やすい/にくい, し and ので, giving and receiving (objects and
// actions), imperative and prohibition, the ば conditional. Every sentence here is original.
import type { W, GrammarData } from './lexicon-m1b.ts';
import { ex } from './lib.ts';

export const WORDS_M5B: W[] = [
  // Lesson 6
  { key: 'karai', w: '辛い', r: 'からい', pt: ['apimentado', 'picante'], pos: 'I_ADJECTIVE', kanji: ['辛'] },
  { key: 'omoi', w: '重い', r: 'おもい', pt: ['pesado'], pos: 'I_ADJECTIVE', kanji: ['重'] },
  { key: 'karui', w: '軽い', r: 'かるい', pt: ['leve'], pos: 'I_ADJECTIVE', kanji: ['軽'] },
  { key: 'ji-letter', w: '字', r: 'じ', pt: ['letra', 'caractere', 'caligrafia'], pos: 'NOUN', kanji: ['字'] },
  { key: 'michi', w: '道', r: 'みち', pt: ['rua', 'caminho'], pos: 'NOUN', kanji: ['道'] },
  { key: 'oboeru', w: '覚える', r: 'おぼえる', pt: ['memorizar', 'aprender (de cor)'], pos: 'VERB', verb: 'ICHIDAN', kanji: ['覚'] },
  { key: 'setsumei', w: '説明', r: 'せつめい', pt: ['explicação'], pos: 'NOUN', kanji: ['説', '明'], note: '説明する = explicar.' },
  { key: 'tsukaikata', w: '使い方', r: 'つかいかた', pt: ['modo de usar'], pos: 'NOUN', kanji: ['使', '方'], note: 'Radical + 方 = modo de fazer: 読み方, 書き方.' },
  // Lesson 7
  { key: 'hiroi', w: '広い', r: 'ひろい', pt: ['amplo', 'espaçoso'], pos: 'I_ADJECTIVE', kanji: ['広'] },
  { key: 'semai', w: 'せまい', r: 'せまい', pt: ['apertado', 'estreito', 'pequeno (espaço)'], pos: 'I_ADJECTIVE' },
  { key: 'yachin', w: '家賃', r: 'やちん', pt: ['aluguel (de moradia)'], pos: 'NOUN', kanji: ['家', '賃'] },
  { key: 'tsukareru-verb', w: '疲れる', r: 'つかれる', pt: ['cansar-se', 'ficar cansado'], pos: 'VERB', verb: 'ICHIDAN', kanji: ['疲'], note: '疲れました / 疲れている = estou cansado.' },
  { key: 'apaato', w: 'アパート', r: 'アパート', pt: ['apartamento', 'prédio de apartamentos'], pos: 'NOUN' },
  // Lesson 8
  { key: 'ageru', w: 'あげる', r: 'あげる', pt: ['dar (eu ou alguém dá a outra pessoa)'], pos: 'VERB', verb: 'ICHIDAN', note: 'わたしは友だちに花をあげました.' },
  { key: 'kureru', w: 'くれる', r: 'くれる', pt: ['dar (alguém me dá, ou dá a alguém do meu grupo)'], pos: 'VERB', verb: 'ICHIDAN', note: '友だちがわたしに本をくれました.' },
  { key: 'morau', w: 'もらう', r: 'もらう', pt: ['receber, ganhar (de alguém)'], pos: 'VERB', verb: 'GODAN', note: 'わたしは友だちに(から)本をもらいました.' },
  { key: 'purezento', w: 'プレゼント', r: 'プレゼント', pt: ['presente'], pos: 'NOUN' },
  { key: 'omiyage', w: 'おみやげ', r: 'おみやげ', pt: ['lembrança de viagem', 'presente trazido de viagem'], pos: 'NOUN', note: 'O kanji é お土産.' },
  { key: 'haha', w: '母', r: 'はは', pt: ['(minha) mãe'], pos: 'NOUN', kanji: ['母'], note: 'Falando da própria mãe. A mãe dos outros: おかあさん.' },
  { key: 'chichi', w: '父', r: 'ちち', pt: ['(meu) pai'], pos: 'NOUN', kanji: ['父'], note: 'Falando do próprio pai. O pai dos outros: おとうさん.' },
  { key: 'ane', w: '姉', r: 'あね', pt: ['(minha) irmã mais velha'], pos: 'NOUN', kanji: ['姉'] },
  { key: 'ani', w: '兄', r: 'あに', pt: ['(meu) irmão mais velho'], pos: 'NOUN', kanji: ['兄'] },
  { key: 'imouto', w: '妹', r: 'いもうと', pt: ['irmã mais nova'], pos: 'NOUN', kanji: ['妹'] },
  { key: 'otouto', w: '弟', r: 'おとうと', pt: ['irmão mais novo'], pos: 'NOUN', kanji: ['弟'] },
  { key: 'chokoreeto', w: 'チョコレート', r: 'チョコレート', pt: ['chocolate'], pos: 'NOUN' },
  { key: 'nekutai', w: 'ネクタイ', r: 'ネクタイ', pt: ['gravata'], pos: 'NOUN' },
  // Lesson 9
  { key: 'oshieru', w: '教える', r: 'おしえる', pt: ['ensinar', 'informar'], pos: 'VERB', verb: 'ICHIDAN', kanji: ['教'] },
  { key: 'kasu', w: '貸す', r: 'かす', pt: ['emprestar (a alguém)'], pos: 'VERB', verb: 'GODAN', kanji: ['貸'], note: 'Par: 借りる (pegar emprestado).' },
  { key: 'naosu', w: '直す', r: 'なおす', pt: ['consertar', 'corrigir'], pos: 'VERB', verb: 'GODAN', kanji: ['直'] },
  { key: 'toru-photo', w: 'とる', r: 'とる', pt: ['tirar (foto)', 'pegar'], pos: 'VERB', verb: 'GODAN', note: 'Para foto, o kanji é 撮る.' },
  { key: 'okuru', w: '送る', r: 'おくる', pt: ['enviar', 'levar alguém (até um lugar)'], pos: 'VERB', verb: 'GODAN', kanji: ['送'] },
  { key: 'annai', w: '案内', r: 'あんない', pt: ['guia', 'orientação'], pos: 'NOUN', kanji: ['案', '内'], note: '案内する = mostrar o caminho, guiar.' },
  // Lesson 10
  { key: 'isogu', w: '急ぐ', r: 'いそぐ', pt: ['apressar-se'], pos: 'VERB', verb: 'GODAN', kanji: ['急'] },
  { key: 'hashiru', w: '走る', r: 'はしる', pt: ['correr'], pos: 'VERB', verb: 'GODAN', kanji: ['走'], note: 'Grupo 5, mesmo terminando em -iru: 走って, 走らない.' },
  { key: 'sawaru', w: 'さわる', r: 'さわる', pt: ['tocar (com a mão)'], pos: 'VERB', verb: 'GODAN', note: '[coisa] にさわる.' },
  { key: 'osu', w: '押す', r: 'おす', pt: ['empurrar', 'apertar (botão)'], pos: 'VERB', verb: 'GODAN', kanji: ['押'] },
  { key: 'ganbaru', w: 'がんばる', r: 'がんばる', pt: ['esforçar-se', 'dar o melhor'], pos: 'VERB', verb: 'GODAN', note: 'がんばれ! = força! vai!' },
  { key: 'nigeru', w: '逃げる', r: 'にげる', pt: ['fugir'], pos: 'VERB', verb: 'ICHIDAN', kanji: ['逃'] },
  { key: 'kinshi', w: '禁止', r: 'きんし', pt: ['proibição', 'proibido'], pos: 'NOUN', kanji: ['禁', '止'] },
  { key: 'shingou', w: '信号', r: 'しんごう', pt: ['semáforo', 'sinal'], pos: 'NOUN', kanji: ['信', '号'] },
  { key: 'tomare', w: '止まれ', r: 'とまれ', pt: ['pare (placa de trânsito)'], pos: 'EXPRESSION', kanji: ['止'] },
  // Lesson 11
  { key: 'renshuu', w: '練習', r: 'れんしゅう', pt: ['treino', 'prática'], pos: 'NOUN', kanji: ['練', '習'], note: '練習する = praticar.' },
  { key: 'hareru', w: '晴れる', r: 'はれる', pt: ['fazer tempo bom', 'clarear'], pos: 'VERB', verb: 'ICHIDAN', kanji: ['晴'] },
  { key: 'dousureba', w: 'どうすればいい', r: 'どうすればいい', pt: ['o que eu devo fazer', 'como faço'], pos: 'EXPRESSION' },
];

export const GRAMMAR_M5B: GrammarData[] = [
  ['sugiru-yasui-nikui', 'Demais, fácil e difícil de fazer: すぎる, やすい, にくい', {
    formation_rule: 'すぎる: radical do verbo (食べすぎる), adjetivo い sem い (高すぎる; いい → よすぎる), adjetivo な sem な (静かすぎる). やすい / にくい: radical do verbo + やすい / にくい (読みやすい, わかりにくい).',
    meaning_pt: 'すぎる = "demais", além da conta (conjuga como verbo do grupo 1: 食べすぎました). やすい = fácil de fazer; にくい = difícil de fazer (conjugam como adjetivo い).',
    usage_conditions: 'すぎる quase sempre indica algo ruim ou exagerado. やすい/にくい falam de como é fazer a ação com aquela coisa: この本は読みやすい (este livro é fácil de ler).',
    register: 'STANDARD_POLITE',
    contrast_points: ['やすい (barato) × 〜やすい (fácil de): 読みやすい não tem nada a ver com preço.', 'むずかしい (difícil, em geral) × 〜にくい (difícil de fazer, por causa da coisa): 字が小さくて読みにくい.'],
    common_errors: ['高いすぎる: tire o い: 高すぎる.', '食べるすぎる: use o radical: 食べすぎる.', 'いいすぎる para "bom demais": a forma é よすぎる.'],
    examples: [
      ex('g-sugi-1', 'きのうは食べすぎました。', 'きのうはたべすぎました。', 'Ontem comi demais.'),
      ex('g-sugi-2', 'このカレーは辛すぎます。', 'このカレーはからすぎます。', 'Este curry é apimentado demais.'),
      ex('g-yasui-1', 'このペンは書きやすいです。', 'このペンはかきやすいです。', 'Esta caneta é boa de escrever (fácil de escrever).'),
      ex('g-nikui-1', '字が小さくて、読みにくいです。', 'じがちいさくて、よみにくいです。', 'A letra é pequena e difícil de ler.'),
    ],
  }],
  ['shi-node', 'Motivos: ので e 〜し、〜し', {
    formation_rule: 'ので: forma curta + ので (雨がふっているので); substantivo e adjetivo な + なので (休みなので). し: forma curta + し, para listar motivos (安いし、近いし).',
    meaning_pt: 'ので dá o motivo de forma mais objetiva e educada que から. し junta dois ou mais motivos ("além de…, também…") e deixa a conclusão às vezes subentendida.',
    usage_conditions: 'ので é comum em pedidos e desculpas: 熱があるので、休んでもいいですか. Depois de ので evite ordens diretas fortes. し: 安いし、駅に近いし、このアパートにします.',
    register: 'STANDARD_POLITE',
    contrast_points: ['から (mais pessoal, opinião) × ので (mais objetivo e educado).', 'し também pode listar um motivo só, deixando os outros subentendidos: 雨だし、きょうは家にいます.'],
    common_errors: ['休みので: substantivo leva な: 休みなので.', 'しずかし: adjetivo な leva だ antes de し: しずかだし.'],
    examples: [
      ex('g-node-1', '雨がふっているので、家にいます。', 'あめがふっているので、いえにいます。', 'Como está chovendo, vou ficar em casa.'),
      ex('g-node-2', 'あしたは休みなので、映画を見に行きます。', 'あしたはやすみなので、えいがをみにいきます。', 'Amanhã é folga, então vou ao cinema.'),
      ex('g-shi-1', 'このアパートは家賃も安いし、駅にも近いし、とてもいいです。', 'このアパートはやちんもやすいし、えきにもちかいし、とてもいいです。', 'Este apartamento tem aluguel barato, é perto da estação… é muito bom.'),
    ],
  }],
  ['ageru-kureru-morau', 'Dar e receber coisas: あげる, くれる, もらう', {
    formation_rule: '[quem dá] は [quem recebe] に [coisa] をあげる. [alguém] が わたしに [coisa] をくれる. わたし は [quem dá] に / から [coisa] をもらう.',
    meaning_pt: 'あげる: dar "para fora" (eu dou, ou alguém dá a uma terceira pessoa). くれる: alguém dá "para dentro", para mim ou para alguém do meu grupo (família). もらう: receber, do ponto de vista de quem recebe.',
    usage_conditions: 'Em português tudo é "dar", mas em japonês a direção importa. Nunca use あげる quando quem recebe é você. Em situação formal: さしあげる, くださる, いただく (veremos no keigo).',
    register: 'STANDARD_POLITE',
    contrast_points: ['友だちがわたしにプレゼントをくれました = わたしは友だちにプレゼントをもらいました (mesma cena, ponto de vista diferente).', 'わたしは妹に本をあげました (eu dei à minha irmã).'],
    common_errors: ['友だちがわたしにプレゼントをあげました: quando você recebe, use くれました.', 'わたしは母にプレゼントをくれました: quando você dá, use あげました.'],
    examples: [
      ex('g-ageru-1', 'わたしは母に花をあげました。', 'わたしはははにはなをあげました。', 'Dei flores para a minha mãe.'),
      ex('g-kureru-1', '友だちがわたしにチョコレートをくれました。', 'ともだちがわたしにチョコレートをくれました。', 'Um amigo me deu chocolate.'),
      ex('g-morau-1', 'たんじょうびに父から時計をもらいました。', 'たんじょうびにちちからとけいをもらいました。', 'No meu aniversário, ganhei um relógio do meu pai.'),
    ],
  }],
  ['te-ageru-kureru-morau', 'Fazer algo por alguém: てあげる, てくれる, てもらう', {
    formation_rule: '[forma て] + あげる / くれる / もらう. 妹に本を読んであげる. 友だちが宿題を手伝ってくれる. わたしは友だちに宿題を手伝ってもらう.',
    meaning_pt: 'Mostra que uma ação foi um favor e para quem. てくれる: alguém fez por mim (gratidão). てもらう: eu recebi o favor (às vezes porque pedi). てあげる: eu fiz por alguém.',
    usage_conditions: 'てあげる para superiores pode soar arrogante ("fiz o favor"); com professores e chefes, prefira oferecer: 手伝いましょうか. Pedido: 〜てくれませんか / 〜てもらえませんか.',
    register: 'STANDARD_POLITE',
    contrast_points: ['先生が説明してくれました (o professor explicou para mim: gratidão) × 先生が説明しました (fato neutro).', '友だちに写真をとってもらいました (pedi e um amigo tirou a foto para mim).'],
    common_errors: ['友だちが手伝ってもらいました: com もらう quem recebe é o sujeito: わたしは友だちに手伝ってもらいました.', 'Usar てあげる com o chefe: soa como se você fizesse um favor a ele.'],
    examples: [
      ex('g-tekureru-1', '友だちが宿題を手伝ってくれました。', 'ともだちがしゅくだいをてつだってくれました。', 'Um amigo me ajudou com a lição de casa.'),
      ex('g-temorau-1', '駅の人に道を教えてもらいました。', 'えきのひとにみちをおしえてもらいました。', 'Um funcionário da estação me ensinou o caminho.'),
      ex('g-teageru-1', '妹に本を読んであげました。', 'いもうとにほんをよんであげました。', 'Li um livro para a minha irmã mais nova.'),
      ex('g-tekureru-2', 'すみません、写真をとってくれませんか。', 'すみません、しゃしんをとってくれませんか。', 'Com licença, pode tirar uma foto para mim?'),
    ],
  }],
  ['meireikei', 'Imperativo e proibição: 行け, 食べろ, 行くな', {
    formation_rule: 'Imperativo: grupo 5, u → e (行く → 行け, 飲む → 飲め, 止まる → 止まれ); grupo 1, る → ろ (食べろ, 見ろ); する → しろ; 来る → こい. Proibição: forma de dicionário + な (行くな, さわるな).',
    meaning_pt: 'Ordem direta e forte: "vá!", "pare!", "não toque!". Aparece em placas (止まれ), em gritos de torcida (がんばれ!), em emergências, em mangás e animes, e na fala de homens entre amigos.',
    usage_conditions: 'No dia a dia, com outras pessoas, é rude. Use 〜てください e 〜ないでください. 〜なさい (食べなさい) é a ordem dos pais e professores. Reconhecer estas formas é mais importante do que usá-las.',
    register: 'CASUAL',
    contrast_points: ['止まれ (placa: pare) × 止まってください (pedido educado).', 'さわるな (não toque!) × さわらないでください (por favor, não toque).'],
    common_errors: ['食べれ: grupo 1 usa ろ: 食べろ.', '行かな para proibir: a proibição usa a forma de dicionário: 行くな.'],
    examples: [
      ex('g-meirei-1', '信号が赤です。止まれ！', 'しんごうがあかです。とまれ！', 'O sinal está vermelho. Pare!'),
      ex('g-meirei-2', 'がんばれ！もうすこしだ！', 'がんばれ！もうすこしだ！', 'Força! Falta pouco!'),
      ex('g-meirei-3', 'あぶない！それにさわるな！', 'あぶない！それにさわるな！', 'Perigo! Não toque nisso!'),
    ],
  }],
  ['ba-conditional', 'Condicional ば', {
    formation_rule: 'Verbo grupo 5: u → e + ば (行く → 行けば, ある → あれば). Grupo 1: る → れば (食べれば). する → すれば, 来る → くれば. Adjetivo い: い → ければ (安い → 安ければ; いい → よければ; ない → なければ). Substantivo e adjetivo な: なら (ひまなら).',
    meaning_pt: '"Se…": a condição necessária para o resultado. 練習すれば、上手になります = se praticar, vai ficar bom. どうすればいいですか = o que eu devo fazer?',
    usage_conditions: 'ば foca na condição. Se a segunda parte é um pedido, convite ou intenção, prefira たら, a não ser que a condição seja um estado (あれば, 安ければ). 〜ばよかった = "devia ter…" (arrependimento).',
    register: 'STANDARD_POLITE',
    contrast_points: ['安ければ買います (se for barato, compro) × 安かったら買います (quase igual; たら é mais coloquial e mais flexível).', '行けばよかった (devia ter ido).'],
    common_errors: ['いいければ: いい vira よければ.', '食べば: grupo 1 usa れば: 食べれば.'],
    examples: [
      ex('g-ba-1', '毎日練習すれば、上手になりますよ。', 'まいにちれんしゅうすれば、じょうずになりますよ。', 'Se praticar todos os dias, você vai ficar bom.'),
      ex('g-ba-2', '時間があれば、京都にも行きたいです。', 'じかんがあれば、きょうとにもいきたいです。', 'Se tiver tempo, quero ir a Quioto também.'),
      ex('g-ba-3', 'すみません、駅に行きたいんですが、どうすればいいですか。', 'すみません、えきにいきたいんですが、どうすればいいですか。', 'Com licença, quero ir à estação. Como faço?'),
    ],
  }],
];
