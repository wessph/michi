// N5 complement, lessons 13–16 (まえに/あとで/てから, もう/まだ, でしょう, どちら/いちばん/じょうず), the block 3 review,
// Provas A (vocabulary, kanji and writing), B (grammar and composition), C (reading and listening, reported separately)
// and the JLPT N5 mock (3 timed sections in the official order). JLPT-style formats (choice, gap, ordering) live only here.
// All sentences and questions are original; the 70% pass mark is an internal rule, not a JLPT score.
import type { TextItem } from '@michi/contract';
import { form, examItem, lessonItem, pick, read, sent, tf } from './authoring.ts';
import { choice, q, text, typed } from './lessons.ts';
import { grammarId as g, kanjiId, vocabId as v } from './lexicon.ts';
import { uid, type AuthoredExercise } from './lib.ts';

const M = 'N5_COMPLEMENT';

export const TEXTS_N5C_C: TextItem[] = [
  text('text-n5c-13-rotina', 'Leitura: a rotina da noite', 'SHORT_80',
    'しごとのあとで、ジムに行きます。いえにかえってから、ばんごはんを食べます。ねるまえに、日本ごの本をよみます。',
    'しごとのあとで、ジムにいきます。いえにかえってから、ばんごはんをたべます。ねるまえに、にほんごのほんをよみます。',
    'Depois do trabalho, vou à academia. Depois de voltar para casa, janto. Antes de dormir, leio um livro em japonês.',
    [q('q1', 'O que a pessoa faz antes de dormir?', ['lê um livro em japonês', 'vai à academia', 'janta'], 'ねるまえに、日本ごの本をよみます。'),
     q('q2', 'Quando ela vai à academia?', ['depois do trabalho', 'antes do trabalho', 'antes de dormir'], 'しごとのあとで、ジムに行きます。')]),
  text('text-n5c-14-ja', 'Situação: você já…?', 'DIALOGUE',
    'たなか：もうひるごはんを食べましたか。\nマリア：いいえ、まだです。たなかさんは？\nたなか：わたしはもう食べました。\nマリア：じゃあ、ひとりで食べに行きます。',
    'たなか：もうひるごはんをたべましたか。\nマリア：いいえ、まだです。たなかさんは？\nたなか：わたしはもうたべました。\nマリア：じゃあ、ひとりでたべにいきます。',
    'Tanaka: Você já almoçou?\nMaria: Não, ainda não. E você?\nTanaka: Eu já comi.\nMaria: Então vou comer sozinha.',
    [q('q1', 'A Maria já almoçou?', ['ainda não', 'sim', 'vai jantar'], 'いいえ、まだです。'),
     q('q2', 'Com quem ela vai comer?', ['sozinha', 'com o Tanaka', 'com amigos'], 'ひとりで食べに行きます。')]),
  text('text-n5c-15-tempo', 'Leitura: a previsão do tempo', 'SHORT_80',
    'あしたのてんきです。あさははれでしょう。ごごはあめがふるでしょう。よるはさむくなるでしょう。かさをもってください。',
    'あしたのてんきです。あさははれでしょう。ごごはあめがふるでしょう。よるはさむくなるでしょう。かさをもってください。',
    'Previsão para amanhã. De manhã, provavelmente sol. À tarde, deve chover. À noite, deve esfriar. Levem guarda-chuva.',
    [q('q1', 'Como deve estar a tarde?', ['com chuva', 'com sol', 'com neve'], 'ごごはあめがふるでしょう。'),
     q('q2', 'O que a previsão pede?', ['levar guarda-chuva', 'ficar em casa', 'usar casaco'], 'かさをもってください。')]),
  text('text-n5c-16-preferencias', 'Situação: do que você gosta mais?', 'DIALOGUE',
    'たなか：すしとラーメンと、どちらがすきですか。\nマリア：すしのほうがすきです。\nたなか：くだものの中で、なにがいちばんすきですか。\nマリア：バナナがいちばんすきです。たなかさんはりょうりがじょうずですね。',
    'たなか：すしとラーメンと、どちらがすきですか。\nマリア：すしのほうがすきです。\nたなか：くだもののなかで、なにがいちばんすきですか。\nマリア：バナナがいちばんすきです。たなかさんはりょうりがじょうずですね。',
    'Tanaka: Do que você gosta mais, sushi ou lámen?\nMaria: Gosto mais de sushi.\nTanaka: Entre as frutas, de qual você gosta mais?\nMaria: Gosto mais de banana. Você cozinha bem, Tanaka.',
    [q('q1', 'Qual fruta a Maria prefere?', ['banana', 'maçã', 'não diz'], 'バナナがいちばんすきです。'),
     q('q2', 'Em que o Tanaka é bom?', ['cozinhar', 'cantar', 'nadar'], 'りょうりがじょうずですね。')]),
  text('text-n5-prova-c-aviso', 'Leitura: aviso da biblioteca', 'NOTICE_250',
    'としょかんのおしらせ\nあいているじかん：ごぜん9じ〜ごご8じ\nやすみ：げつようび\n・本は2しゅうかんかりることができます。\n・としょかんの中で食べないでください。',
    'としょかんのおしらせ\nあいているじかん：ごぜんくじ〜ごごはちじ\nやすみ：げつようび\n・ほんはにしゅうかんかりることができます。\n・としょかんのなかでたべないでください。',
    'Aviso da biblioteca\nHorário: das 9h às 20h\nFechada: segunda-feira\n· Os livros podem ser emprestados por 2 semanas.\n· Não coma dentro da biblioteca.',
    [q('q1', 'Em que dia a biblioteca fecha?', ['segunda-feira', 'domingo', 'sábado'], 'やすみ：げつようび'),
     q('q2', 'Por quanto tempo se pode pegar um livro?', ['2 semanas', '2 dias', '1 mês'], '2しゅうかんかりることができます。')]),
  text('text-n5-prova-c-mail', 'Leitura: a mensagem da Maria', 'MEDIUM_250',
    'たなかさん\nこんにちは。マリアです。らいしゅうのどようびはひまですか。わたしのいえでパーティーをします。ごご3じからです。ともだちが5人来ます。たなかさんも来ませんか。のみものはわたしがかいますから、なにももってこなくてもいいですよ。へんじをまっています。',
    'たなかさん\nこんにちは。マリアです。らいしゅうのどようびはひまですか。わたしのいえでパーティーをします。ごごさんじからです。ともだちがごにんきます。たなかさんもきませんか。のみものはわたしがかいますから、なにももってこなくてもいいですよ。へんじをまっています。',
    'Tanaka,\nOlá. É a Maria. Você está livre no sábado da semana que vem? Vou fazer uma festa em casa. Começa às 15h. Vêm 5 amigos. Não quer vir também? Eu compro as bebidas, então não precisa trazer nada. Aguardo a resposta.',
    [q('q1', 'A que horas começa a festa?', ['às 15h', 'às 13h', 'às 5h'], 'ごご3じからです。'),
     q('q2', 'O que o Tanaka precisa levar?', ['nada', 'bebidas', 'comida'], 'なにももってこなくてもいいですよ。')]),
];

// ---------- Lesson 13: まえに, あとで, てから ----------
const C13 = 'lesson-n5c-13';
const T13 = [g('mae-ato-tekara')];
const C13_EX: AuthoredExercise[] = [
  pick(C13, 'guiado', 1, 'Como se diz "antes de dormir"?', ['ねるまえに', 'ねたまえに', 'ねますまえに', 'ねてまえに'], T13, ['Dicionário + まえに.']),
  pick(C13, 'guiado', 2, 'Como se diz "depois de comer"?', ['食べたあとで', '食べるあとで', '食べますあとで', '食べあとで'], T13, ['Forma た + あとで.']),
  pick(C13, 'guiado', 3, 'Como se diz "depois do trabalho"?', ['しごとのあとで', 'しごとあとで', 'しごとしたのあとで', 'しごとのまえに'], T13, ['Substantivo + の + あとで.']),
  sent(C13, 'livre', 1, 'Escreva em japonês: "Antes de dormir, leio um livro."', 'ねるまえに、本をよみます。', 'ねるまえに、ほんをよみます。', {
    kanji: ['本'], wrong: ['ねたまえに、本をよみます。', 'ねたまえに、ほんをよみます。'], targets: T13, hints: ['ねる + まえに.'],
  }),
  sent(C13, 'livre', 2, 'Escreva em japonês: "Como depois de lavar as mãos." (use てから)', 'てをあらってから、食べます。', 'てをあらってから、たべます。', {
    kanji: ['食'], alts: ['てをあらってから、ごはんを食べます。', 'てをあらってから、ごはんをたべます。'], wrong: ['てをあらうから、食べます。', 'てをあらうから、たべます。'], targets: [...T13, v('te'), v('araimasu')], hints: ['あらう → あらって + から.'],
  }),
  sent(C13, 'producao', 1, 'Escreva em japonês: "Depois do trabalho, vou à academia."', 'しごとのあとで、ジムに行きます。', 'しごとのあとで、ジムにいきます。', {
    kanji: ['行'], wrong: ['しごとあとで、ジムに行きます。', 'しごとあとで、ジムにいきます。'], targets: T13, hints: ['しごと + の + あとで.'],
  }),
  sent(C13, 'producao', 2, 'Escreva em japonês: "Depois de ver o filme, jantamos."', 'えいがを見たあとで、ばんごはんを食べました。', 'えいがをみたあとで、ばんごはんをたべました。', {
    kanji: ['見', '食'], wrong: ['えいがを見るあとで、ばんごはんを食べました。', 'えいがをみるあとで、ばんごはんをたべました。'], targets: T13, hints: ['見た + あとで.'],
  }),
  sent(C13, 'producao', 3, 'Escreva em japonês: "Antes de comer, lavei as mãos."', '食べるまえに、てをあらいました。', 'たべるまえに、てをあらいました。', {
    kanji: ['食'], alts: ['ごはんを食べるまえに、てをあらいました。', 'ごはんのまえに、てをあらいました。'], wrong: ['食べたまえに、てをあらいました。', 'たべたまえに、てをあらいました。'], targets: T13, hints: ['Mesmo no passado: 食べる + まえに.'],
  }),
  read(C13, 'avaliacao', 1, 'text-n5c-13-rotina', 'Leia o texto. O que a pessoa faz antes de dormir?', ['lê um livro em japonês', 'vai à academia', 'janta', 'toma banho'], ['Procure まえに.']),
];

// ---------- Lesson 14: もう, まだ ----------
const C14 = 'lesson-n5c-14';
const T14 = [g('mou-mada')];
const C14_EX: AuthoredExercise[] = [
  pick(C14, 'guiado', 1, 'Como se diz "Ainda não comi"?', ['まだ食べていません。', 'まだ食べませんでした。', 'もう食べていません。', 'まだ食べました。'], T14, ['まだ + ていません.']),
  pick(C14, 'guiado', 2, 'Pergunta: もうしゅくだいをしましたか。 Resposta "ainda não":', ['いいえ、まだです。', 'いいえ、もうです。', 'はい、まだです。', 'いいえ、しませんでした。'], T14, []),
  sent(C14, 'livre', 1, 'Escreva em japonês: "Já fiz a lição de casa."', 'もうしゅくだいをしました。', 'もうしゅくだいをしました。', {
    wrong: ['まだしゅくだいをしました。'], targets: [...T14, v('mou')], hints: ['もう + passado.'],
  }),
  sent(C14, 'livre', 2, 'Escreva em japonês: "Ainda não vi esse filme."', 'そのえいがはまだ見ていません。', 'そのえいがはまだみていません。', {
    kanji: ['見'], alts: ['まだそのえいがを見ていません。', 'まだそのえいがをみていません。'], wrong: ['そのえいがはまだ見ませんでした。', 'そのえいがはまだみませんでした。'], targets: T14, hints: ['まだ + 見ていません.'],
  }),
  sent(C14, 'producao', 1, 'Pergunte em japonês: "Você já almoçou?"', 'もうひるごはんを食べましたか。', 'もうひるごはんをたべましたか。', {
    kanji: ['食'], wrong: ['まだひるごはんを食べましたか。', 'まだひるごはんをたべましたか。'], targets: T14, hints: ['もう + 食べましたか.'],
  }),
  sent(C14, 'producao', 2, 'Escreva em japonês: "Ainda sou estudante."', 'まだ学生です。', 'まだがくせいです。', {
    kanji: ['学', '生'], alts: ['わたしはまだ学生です。', 'わたしはまだがくせいです。'], wrong: ['もう学生です。', 'もうがくせいです。'], targets: T14, hints: ['まだ + afirmativo = ainda.'],
  }),
  read(C14, 'avaliacao', 1, 'text-n5c-14-ja', 'Leia o diálogo. A Maria já almoçou?', ['ainda não', 'sim', 'vai jantar', 'não diz'], ['Procure まだ.']),
];

// ---------- Lesson 15: でしょう ----------
const C15 = 'lesson-n5c-15';
const T15 = [g('deshou')];
const C15_EX: AuthoredExercise[] = [
  pick(C15, 'guiado', 1, 'Como se diz "Amanhã provavelmente vai chover"?', ['あしたはあめでしょう。', 'あしたはあめだでしょう。', 'あしたはあめですでしょう。', 'あしたはあめのでしょう。'], T15, ['Substantivo + でしょう, sem だ.']),
  pick(C15, 'guiado', 2, 'Qual combina com でしょう para "provavelmente"?', ['たぶん', 'もう', 'まだ', 'いつも'], [...T15, v('tabun')], []),
  sent(C15, 'livre', 1, 'Escreva em japonês: "Tóquio deve estar frio."', 'とうきょうはさむいでしょう。', 'とうきょうはさむいでしょう。', {
    wrong: ['とうきょうはさむいだでしょう。'], targets: T15, hints: ['Adjetivo い + でしょう.'],
  }),
  sent(C15, 'livre', 2, 'Escreva em japonês: "Provavelmente o Tanaka também vem."', 'たぶんたなかさんも来るでしょう。', 'たぶんたなかさんもくるでしょう。', {
    kanji: ['来'], wrong: ['たぶんたなかさんも来ますでしょう。', 'たぶんたなかさんもきますでしょう。'], targets: T15, hints: ['来る + でしょう.'],
  }),
  sent(C15, 'producao', 1, 'Escreva em japonês: "Amanhã provavelmente vai fazer sol." (sol, tempo bom = はれ)', 'あしたははれでしょう。', 'あしたははれでしょう。', {
    alts: ['あしたはたぶんはれでしょう。', 'たぶんあしたははれでしょう。'], wrong: ['あしたははれだでしょう。'], targets: [...T15, v('hare')], hints: ['はれ + でしょう.'],
  }),
  sent(C15, 'producao', 2, 'Escreva em japonês: "Esta prova deve ser difícil."', 'このテストはむずかしいでしょう。', 'このテストはむずかしいでしょう。', {
    wrong: ['このテストはむずかしいだでしょう。'], targets: T15, hints: ['むずかしい + でしょう.'],
  }),
  read(C15, 'avaliacao', 1, 'text-n5c-15-tempo', 'Leia o texto. Como deve estar a tarde?', ['com chuva', 'com sol', 'com neve', 'quente'], ['Procure ごご.']),
];

// ---------- Lesson 16: どちら, いちばん, じょうず ----------
const C16 = 'lesson-n5c-16';
const T16 = [g('ichiban-dochira')];
const C16_EX: AuthoredExercise[] = [
  pick(C16, 'guiado', 1, 'Para comparar dois itens, qual palavra se usa?', ['どちら', 'どれ', 'どこ', 'だれ'], [...T16, v('dochira')], []),
  pick(C16, 'guiado', 2, 'Como se diz "A Maria toca bem violão"?', ['マリアさんはギターがじょうずです。', 'マリアさんはギターをじょうずです。', 'マリアさんはギターがじょうずいです。', 'マリアさんのギターはじょうずにです。'], [...T16, v('jouzu')], ['じょうず leva が.']),
  sent(C16, 'livre', 1, 'Pergunte em japonês: "Do que você gosta mais, sushi ou lámen?"', 'すしとラーメンと、どちらがすきですか。', 'すしとラーメンと、どちらがすきですか。', {
    alts: ['すしとラーメンとどっちがすきですか。', 'すしとラーメン、どちらがすきですか。'], wrong: ['すしとラーメンと、どれがすきですか。'], targets: T16, hints: ['A と B と、どちらが….'],
  }),
  sent(C16, 'livre', 2, 'Escreva em japonês: "Entre as frutas, gosto mais de maçã."', 'くだものの中で、りんごがいちばんすきです。', 'くだもののなかで、りんごがいちばんすきです。', {
    kanji: ['中'], wrong: ['くだものの中で、りんごがいちばんすきでした。'], targets: [...T16, v('ichiban')], hints: ['…の中で + いちばん.'],
  }),
  sent(C16, 'producao', 1, 'Escreva em japonês: "O Tanaka cozinha bem."', 'たなかさんはりょうりがじょうずです。', 'たなかさんはりょうりがじょうずです。', {
    wrong: ['たなかさんはりょうりをじょうずです。'], targets: T16, hints: ['りょうり + が + じょうず.'],
  }),
  sent(C16, 'producao', 2, 'Escreva em japonês: "Sou ruim em cantar." (cantar = うた)', 'わたしはうたがへたです。', 'わたしはうたがへたです。', {
    alts: ['うたがへたです。'], wrong: ['わたしはうたをへたです。'], targets: [...T16, v('heta')], hints: ['うた + が + へた.'],
  }),
  sent(C16, 'producao', 3, 'Pergunte em japonês: "Na família, quem é o mais alto?" (alto = せがたかい)', 'かぞくの中で、だれがいちばんせがたかいですか。', 'かぞくのなかで、だれがいちばんせがたかいですか。', {
    kanji: ['中'], wrong: ['かぞくの中で、だれはいちばんせがたかいですか。'], targets: T16, hints: ['だれ + が + いちばん.'],
  }),
  read(C16, 'avaliacao', 1, 'text-n5c-16-preferencias', 'Leia o diálogo. Qual fruta a Maria prefere?', ['banana', 'maçã', 'não diz', 'laranja'], ['Procure いちばん.']),
];

// ---------- Block 3 review (lessons 13–16) ----------
const R3 = 'exam-n5c-bloco-3';
const R3_GRAMMAR = [
  pick(R3, 'prova', 1, 'Complete: ねる（　）、はをみがきます。 (Antes de dormir, escovo os dentes.)', ['まえに', 'あとで', 'てから', 'とき'], [g('mae-ato-tekara')]),
  pick(R3, 'prova', 2, 'Qual é a forma certa de "ainda não li"?', ['まだよんでいません', 'まだよみませんでした', 'もうよんでいません', 'まだよみます'], [g('mou-mada')]),
  pick(R3, 'prova', 3, 'Complete: あしたはさむい（　）。 (Amanhã deve fazer frio.)', ['でしょう', 'だでしょう', 'ですでしょう', 'のでしょう'], [g('deshou')]),
  pick(R3, 'prova', 4, 'Complete: いぬとねこと、（　）がすきですか。', ['どちら', 'どれ', 'いちばん', 'なに'], [g('ichiban-dochira')]),
  tf(R3, 5, 'あとで vem depois da forma た: 食べたあとで.', true, [g('mae-ato-tekara')]),
  tf(R3, 6, 'もう + passado quer dizer "já".', true, [g('mou-mada')]),
  tf(R3, 7, 'じょうず é usado para elogiar a si mesmo.', false, [g('ichiban-dochira')]),
];
const R3_WRITE = [
  sent(R3, 'prova', 8, 'Escreva em japonês: "Depois de voltar para casa, tomo banho." (use てから)', 'いえにかえってから、シャワーをあびます。', 'いえにかえってから、シャワーをあびます。', {
    alts: ['うちにかえってから、シャワーをあびます。'], wrong: ['いえにかえるから、シャワーをあびます。'], targets: [g('mae-ato-tekara')],
  }),
  sent(R3, 'prova', 9, 'Escreva em japonês: "Já comprei a passagem."', 'もうチケットをかいました。', 'もうチケットをかいました。', { alts: ['もうチケットを買いました。'], wrong: ['まだチケットをかいました。'], targets: [g('mou-mada')] }),
  sent(R3, 'prova', 10, 'Escreva em japonês: "Provavelmente amanhã vai nevar."', 'あしたはゆきがふるでしょう。', 'あしたはゆきがふるでしょう。', {
    alts: ['たぶんあしたはゆきがふるでしょう。', 'あしたはゆきでしょう。'], wrong: ['あしたはゆきがふりますでしょう。'], targets: [g('deshou')],
  }),
  sent(R3, 'prova', 11, 'Escreva em japonês: "Entre as estações do ano, gosto mais do verão." (estações = きせつ, verão = なつ)', 'きせつの中で、なつがいちばんすきです。', 'きせつのなかで、なつがいちばんすきです。', {
    kanji: ['中'], wrong: ['きせつの中で、なつはいちばんすきです。'], targets: [g('ichiban-dochira')],
  }),
  read(R3, 'prova', 12, 'text-n5c-15-tempo', 'Leia o texto. O que a previsão pede?', ['levar guarda-chuva', 'ficar em casa', 'usar casaco', 'sair cedo']),
];

// ---------- Prova A: vocabulary, kanji and writing ----------
const PA = 'exam-n5-prova-a';
const kanjiRead = (n: number, written: string, answer: string, targets: string[]) =>
  typed(PA, 'prova', n, { type: 'KANJI_READING', prompt_pt: 'Como se lê a palavra?', prompt_ja: written, answer, reading: answer, targets, hints: [] }, [{ input: answer, expect: 'EXACT_MATCH' }]);
const vocab = (n: number, prompt: string, options: [string, ...string[]], targets: string[]) =>
  choice(PA, 'prova', n, { type: 'VOCABULARY_CONTEXT', prompt_pt: prompt, options, targets, skill: 'MEANING', hints: [] });
const PA_KANJI = [
  kanjiRead(1, '先生', 'せんせい', [kanjiId('先'), kanjiId('生')]),
  kanjiRead(2, '日本人', 'にほんじん', [kanjiId('日'), kanjiId('本'), kanjiId('人')]),
  kanjiRead(3, '大学', 'だいがく', [kanjiId('大'), kanjiId('学')]),
  kanjiRead(4, '山', 'やま', [kanjiId('山')]),
  kanjiRead(5, '三つ', 'みっつ', [kanjiId('三')]),
  kanjiRead(6, '一人', 'ひとり', [kanjiId('一'), kanjiId('人')]),
  kanjiRead(7, '中', 'なか', [kanjiId('中')]),
  kanjiRead(8, '十円', 'じゅうえん', [kanjiId('十'), kanjiId('円')]),
];
const PA_VOCAB = [
  vocab(9, 'Qual é o significado de いそがしい?', ['ocupado', 'divertido', 'difícil', 'perigoso'], [v('isogashii')]),
  vocab(10, 'Qual é o significado de わすれます?', ['esquecer', 'lembrar', 'perder', 'quebrar'], [v('wasuremasu')]),
  vocab(11, 'Complete: あめがふっていますから、（　）をもって行きます。', ['かさ', 'かぎ', 'さいふ', 'くすり'], [v('kasa')]),
  vocab(12, 'Complete: あついですから、つめたい（　）をのみたいです。', ['みず', 'パン', 'りんご', 'ほん'], [v('mizu')]),
  vocab(13, 'Qual é o contrário de たかい (caro)?', ['やすい', 'ちいさい', 'ひくい', 'ふるい'], [v('yasui')]),
  vocab(14, 'Complete: きのうは（　）でしたから、しごとに行きませんでした。', ['やすみ', 'てんき', 'しゅくだい', 'えき'], [v('yasumi')]),
  vocab(15, 'Qual frase tem o mesmo sentido de たなかさんはりょうりがじょうずです?', ['たなかさんはりょうりをするのがとくいです。', 'たなかさんはりょうりがきらいです。', 'たなかさんはりょうりをしません。', 'たなかさんはりょうりがへたです。'], [v('jouzu')]),
  vocab(16, 'Qual é o significado de しずか?', ['silencioso', 'animado', 'gentil', 'prático'], [v('shizuka')]),
];
const PA_WRITE = [
  form(PA, 'prova', 17, 'Escreva em katakana: café (bebida).', 'コーヒー', ['コヒー', 'コーヒ'], [v('koohii')]),
  form(PA, 'prova', 18, 'Escreva em katakana: computador (abreviado).', 'パソコン', ['パソコソ', 'ぱそこん'], [v('pasokon')]),
  form(PA, 'prova', 19, 'Escreva em hiragana: estação.', 'えき', ['えぎ'], [v('eki')]),
  form(PA, 'prova', 20, 'Escreva com kanji: やま (montanha).', '山', ['やま'], [kanjiId('山')], [], { reading: 'やま' }),
  form(PA, 'prova', 21, 'Escreva com kanji: みます (ver), na forma ます.', '見ます', ['みます'], [kanjiId('見')], [], { reading: 'みます' }),
  form(PA, 'prova', 22, 'Escreva com kanji: いきます (ir), na forma ます.', '行きます', ['いきます'], [kanjiId('行')], [], { reading: 'いきます' }),
];

// ---------- Prova B: grammar and composition ----------
const PB = 'exam-n5-prova-b';
const PB_GRAMMAR = [
  pick(PB, 'prova', 1, 'Complete: わたし（　）ブラジル人です。', ['は', 'を', 'に', 'で'], [g('wa-desu')]),
  pick(PB, 'prova', 2, 'Complete: こうえん（　）はしります。', ['で', 'に', 'を', 'が'], [g('de-place-means')]),
  pick(PB, 'prova', 3, 'Complete: つくえの上にねこ（　）います。', ['が', 'を', 'で', 'へ'], [g('arimasu-imasu')]),
  pick(PB, 'prova', 4, 'Complete: きのうはさむ（　）です。', ['かった', 'いでした', 'くなかった', 'かったでした'], [g('i-adj-past')]),
  pick(PB, 'prova', 5, 'Complete: ここでしゃしんをとって（　）。 (Não pode tirar fotos.)', ['はいけません', 'もいいです', 'ください', 'ましょう'], [g('te-mo-ii')]),
  pick(PB, 'prova', 6, 'Complete: ごはんを食べた（　）、はをみがきます。 (Depois de comer, escovo os dentes.)', ['あとで', 'まえに', 'ながら', 'から'], [g('mae-ato-tekara')]),
  pick(PB, 'prova', 7, 'Ordene: ★ é a terceira palavra. わたしは ___ ___ ★ ___ です。 (りんご / が / いちばん / すき)', ['いちばん', 'りんご', 'が', 'すき'], [g('ichiban-dochira')]),
  pick(PB, 'prova', 8, 'Complete: いっしょにえいがを見（　）か。 (convite)', ['ません', 'ました', 'ましょう', 'たい'], [g('masenka')]),
  pick(PB, 'prova', 9, 'Complete: 日本に行った（　）があります。', ['こと', 'の', 'もの', 'とき'], [g('ta-koto-ga-aru')]),
  pick(PB, 'prova', 10, 'Complete: あめがふっ（　）、いえにいます。', ['たら', 'て', 'たり', 'ながら'], [g('tara')]),
];
const PB_COMP = [
  sent(PB, 'prova', 11, 'Escreva em japonês: "Todos os dias acordo às sete e tomo café." (números em hiragana)', 'まいにちしちじにおきて、コーヒーをのみます。', 'まいにちしちじにおきて、コーヒーをのみます。', {
    alts: ['まいにち7じにおきて、コーヒーをのみます。', 'まいにち7時におきて、コーヒーをのみます。'], wrong: ['まいにちしちじにおきって、コーヒーをのみます。'], targets: [g('te-sequence')],
  }),
  sent(PB, 'prova', 12, 'Escreva em japonês: "O livro que li ontem era interessante."', 'きのうよんだ本はおもしろかったです。', 'きのうよんだほんはおもしろかったです。', {
    kanji: ['本'], wrong: ['きのうよみました本はおもしろかったです。', 'きのうよみましたほんはおもしろかったです。'], targets: [g('relative-clause')],
  }),
  sent(PB, 'prova', 13, 'Escreva em japonês: "Quero ir ao Japão, então estudo japonês."', '日本に行きたいから、日本ごをべんきょうします。', 'にほんにいきたいから、にほんごをべんきょうします。', {
    kanji: ['日', '本', '行'], alts: ['日本に行きたいですから、日本ごをべんきょうします。', 'にほんにいきたいですから、にほんごをべんきょうします。'], wrong: ['日本に行きたいけど、日本ごをべんきょうします。'], targets: [g('kedo-kara')],
  }),
  sent(PB, 'prova', 14, 'Escreva em japonês: "Não precisa vir amanhã."', 'あしたは来なくてもいいです。', 'あしたはこなくてもいいです。', {
    kanji: ['来'], alts: ['あした来なくてもいいです。', 'あしたこなくてもいいです。'], wrong: ['あしたは来なくてはいけません。'], targets: [g('nakute-wa')],
  }),
  sent(PB, 'prova', 15, 'Escreva em japonês: "Estou pensando em fazer intercâmbio no ano que vem."', 'らいねんりゅうがくしようとおもいます。', 'らいねんりゅうがくしようとおもいます。', {
    alts: ['らいねんりゅうがくしようとおもっています。', 'らいねん、りゅうがくしようとおもいます。', 'らいねんりゅうがくするつもりです。'], wrong: ['らいねんりゅうがくするようとおもいます。'], targets: [g('you-to-omou')],
  }),
];

// ---------- Prova C: reading and listening (reported separately) ----------
const PC = 'exam-n5-prova-c';
const listen = (exam: string, n: number, audio: string, prompt: string, options: [string, ...string[]]) =>
  choice(exam, 'prova', n, { type: 'LISTENING_CHOICE', prompt_pt: `Ouça. ${prompt}`, options, targets: [uid(audio)], skill: 'LISTENING', audio, hints: [] });
const PC_READ = [
  read(PC, 'prova', 1, 'text-n5-prova-c-aviso', 'Leia o aviso. Em que dia a biblioteca fecha?', ['segunda-feira', 'domingo', 'sábado', 'todos os dias']),
  read(PC, 'prova', 2, 'text-n5-prova-c-aviso', 'Leia o aviso. O que não se pode fazer na biblioteca?', ['comer', 'ler', 'pegar livros', 'estudar']),
  read(PC, 'prova', 3, 'text-n5-prova-c-mail', 'Leia a mensagem. A que horas começa a festa?', ['às 15h', 'às 13h', 'às 5h', 'às 20h']),
  read(PC, 'prova', 4, 'text-n5-prova-c-mail', 'Leia a mensagem. O que o Tanaka precisa levar?', ['nada', 'bebidas', 'comida', 'um presente']),
  read(PC, 'prova', 5, 'text-n5c-13-rotina', 'Leia o texto. Quando a pessoa vai à academia?', ['depois do trabalho', 'antes do trabalho', 'antes de dormir', 'de manhã']),
];
const PC_LISTEN = [
  listen(PC, 6, 'audio-n5-c-1', 'Onde fica a estação?', ['ao lado do supermercado', 'atrás do supermercado', 'na frente da escola', 'longe daqui']),
  listen(PC, 7, 'audio-n5-c-2', 'A que horas e onde eles vão se encontrar?', ['às 9, na frente da estação', 'às 9, no supermercado', 'às 7, na estação', 'às 2, na frente da escola']),
  listen(PC, 8, 'audio-n5-c-3', 'Quanto custam as maçãs?', ['300 ienes as três', '300 ienes cada', '3000 ienes', '100 ienes as três']),
  listen(PC, 9, 'audio-n5-c-4', 'O que a pessoa fez ontem?', ['leu um livro em casa', 'foi ao parque', 'trabalhou', 'viu um filme']),
  listen(PC, 10, 'audio-n5-c-5', 'O que a pessoa pede?', ['para fechar a janela', 'para abrir a janela', 'um casaco', 'para ir embora']),
  listen(PC, 11, 'audio-n5-c-6', 'O que a pessoa faz antes de ir ao trabalho?', ['toma café', 'corre', 'lê o jornal', 'toma banho']),
];

// ---------- JLPT N5 mock (3 timed sections, JLPT order and times) ----------
const PS = 'exam-n5-simulado';
const S_VOCAB = [
  choice(PS, 'prova', 1, { type: 'VOCABULARY_CONTEXT', prompt_pt: 'Como se lê a palavra destacada? 【先生】はやさしいです。', options: ['せんせい', 'せんせ', 'さきせい', 'せいせん'], targets: [kanjiId('先')], skill: 'MEANING', hints: [] }),
  choice(PS, 'prova', 2, { type: 'VOCABULARY_CONTEXT', prompt_pt: 'Como se lê a palavra destacada? 【山】にのぼります。', options: ['やま', 'さん', 'かわ', 'うみ'], targets: [kanjiId('山')], skill: 'MEANING', hints: [] }),
  choice(PS, 'prova', 3, { type: 'VOCABULARY_CONTEXT', prompt_pt: 'Como se escreve a palavra destacada? 【だいがく】でべんきょうします。', options: ['大学', '大字', '太学', '大学生'], targets: [kanjiId('大')], skill: 'MEANING', hints: [] }),
  choice(PS, 'prova', 4, { type: 'VOCABULARY_CONTEXT', prompt_pt: 'Como se escreve em katakana? 【てれび】をみます。', options: ['テレビ', 'テレピ', 'デレビ', 'テルビ'], targets: [v('terebi')], skill: 'MEANING', hints: [] }),
  choice(PS, 'prova', 5, { type: 'VOCABULARY_CONTEXT', prompt_pt: 'Complete: さむいですから、まどを（　）ください。', options: ['しめて', 'あけて', 'みて', 'かって'], targets: [v('shimemasu')], skill: 'MEANING', hints: [] }),
  choice(PS, 'prova', 6, { type: 'VOCABULARY_CONTEXT', prompt_pt: 'Complete: この本は（　）ですから、よくわかりません。', options: ['むずかしい', 'おもしろい', 'やすい', 'おおきい'], targets: [v('muzukashii')], skill: 'MEANING', hints: [] }),
  choice(PS, 'prova', 7, { type: 'VOCABULARY_CONTEXT', prompt_pt: 'Qual frase tem o mesmo sentido? 「きょうはひまです。」', options: ['きょうはいそがしくないです。', 'きょうはいそがしいです。', 'きょうはやすみじゃありません。', 'きょうはしごとがたくさんあります。'], targets: [v('hima')], skill: 'MEANING', hints: [] }),
];
const S_GRAMMAR = [
  pick(PS, 'prova', 8, 'Complete: わたしはまいあさ7じ（　）おきます。', ['に', 'で', 'を', 'が'], [g('ni-dest-time')]),
  pick(PS, 'prova', 9, 'Complete: あした、いっしょにこうえんへ（　）。', ['行きませんか', '行きませんでした', '行っています', '行きたかったです'], [g('masenka')]),
  pick(PS, 'prova', 10, 'Complete: すしと（　）と、どちらがすきですか。', ['ラーメン', 'ラーメンが', 'ラーメンを', 'ラーメンで'], [g('ichiban-dochira')]),
  pick(PS, 'prova', 11, 'Ordene: ★ é a segunda palavra. きのう ___ ★ ___ ___ 。 (えいがを / ともだちと / 見ました / いっしょに)', ['いっしょに', 'ともだちと', 'えいがを', '見ました'], [g('to-companion')]),
  pick(PS, 'prova', 12, 'Complete: しゅくだいを（　）から、テレビを見ます。', ['して', 'した', 'する', 'しない'], [g('mae-ato-tekara')]),
  read(PS, 'prova', 13, 'text-n5-prova-c-mail', 'Leia a mensagem. Quantos amigos vão à festa?', ['5', '3', '2', 'não diz']),
  read(PS, 'prova', 14, 'text-n5-prova-c-aviso', 'Leia o aviso. Até que horas a biblioteca fica aberta?', ['até as 20h', 'até as 9h', 'até as 18h', 'o dia todo']),
];
const S_LISTEN = [
  listen(PS, 15, 'audio-n5-s-1', 'O que o Tanaka faz no domingo?', ['descansa em casa', 'vai à montanha', 'trabalha', 'encontra amigos']),
  listen(PS, 16, 'audio-n5-s-2', 'Quanto custa o livro?', ['1200 ienes', '1000 ienes', '2100 ienes', '200 ienes']),
  listen(PS, 17, 'audio-n5-s-3', 'O que eles vão fazer hoje à noite?', ['jantar juntos', 'ver um filme', 'estudar', 'ir à montanha']),
  listen(PS, 18, 'audio-n5-c-2', 'Onde eles vão se encontrar?', ['na frente da estação', 'no supermercado', 'na escola', 'em casa']),
];

export function buildN5cC() {
  const lessons = [
    lessonItem(M, C13, 13, 'まえに, あとで e てから', ['Ordenar ações com まえに, あとで e てから.'],
      [uid('text-n5c-13-rotina'), g('mae-ato-tekara'), ...['te', 'araimasu'].map(v)], C13_EX, [uid('exam-n5c-bloco-2')]),
    lessonItem(M, C14, 14, 'もう e まだ', ['Dizer o que já fez com もう.', 'Dizer o que ainda não fez com まだ…ていません.'],
      [uid('text-n5c-14-ja'), g('mou-mada'), v('mou')], C14_EX, [uid(C13)]),
    lessonItem(M, C15, 15, 'でしょう', ['Fazer suposições com でしょう.', 'Entender a previsão do tempo.'],
      [uid('text-n5c-15-tempo'), g('deshou'), ...['tabun', 'hare', 'ha'].map(v)], C15_EX, [uid(C14)]),
    lessonItem(M, C16, 16, 'より, いちばん, どちら e じょうず', ['Comparar dois itens com どちら.', 'Dizer o mais com いちばん.', 'Dizer em que alguém é bom com じょうず / へた.'],
      [uid('text-n5c-16-preferencias'), g('ichiban-dochira'), ...['ichiban', 'dochira', 'jouzu', 'heta', 'tokui', 'uta', 'kisetsu', 'natsu', 'oshirase', 'karimasu', 'shuukan', 'paatii', 'nomimono', 'henji'].map(v)], C16_EX, [uid(C15)]),
  ];
  const internal = 'Prova interna do Michi. O mínimo de 70% por seção é uma regra do curso, não uma nota do JLPT.';
  const exams = [
    examItem(R3, 'Revisão do bloco 3: lições 13 a 16', M, [uid(C16)], [
      ['gramatica', 'GRAMMAR_READING', 'Gramática', 6, R3_GRAMMAR],
      ['escrita', 'PRODUCTION', 'Escrita e leitura', 10, R3_WRITE],
    ], 'Revisão interna do Michi. O mínimo de 70% por seção é uma regra do curso, não uma nota do JLPT.', 'BLOCK_REVIEW'),
    examItem(PA, 'Prova A: vocabulário, kanji e escrita', M, [uid(R3)], [
      ['kanji', 'VOCABULARY', 'Leitura de kanji', 6, PA_KANJI],
      ['vocab', 'VOCABULARY', 'Vocabulário', 8, PA_VOCAB],
      ['escrita', 'KANA', 'Escrita: kana e kanji', 8, PA_WRITE],
    ], internal, 'N5_PART_A'),
    examItem(PB, 'Prova B: gramática e composição', M, [uid(PA)], [
      ['gramatica', 'GRAMMAR_READING', 'Gramática', 12, PB_GRAMMAR],
      ['composicao', 'PRODUCTION', 'Composição', 18, PB_COMP],
    ], internal, 'N5_PART_B'),
    examItem(PC, 'Prova C: leitura e escuta', M, [uid(PB)], [
      ['leitura', 'READING', 'Leitura', 12, PC_READ],
      ['escuta', 'LISTENING', 'Escuta', 10, PC_LISTEN],
    ], 'Prova interna do Michi. Leitura e escuta têm notas separadas, como no JLPT. O mínimo de 70% por seção é uma regra do curso, não uma nota do JLPT.', 'N5_PART_C'),
    examItem(PS, 'Simulado JLPT N5', M, [uid(PC)], [
      ['moji-goi', 'VOCABULARY', 'Conhecimento da língua: vocabulário (20 min)', 20, S_VOCAB],
      ['bunpou-dokkai', 'GRAMMAR_READING', 'Conhecimento da língua: gramática e leitura (40 min)', 40, S_GRAMMAR],
      ['choukai', 'LISTENING', 'Escuta (30 min)', 30, S_LISTEN],
    ], 'Simulado interno do Michi, com as 3 seções e os tempos do JLPT N5, mas com menos questões. A nota não equivale à nota oficial do JLPT; o mínimo de 70% por seção é uma regra do curso.', 'N5_MOCK'),
  ];
  // Prova C and the mock report listening separately.
  for (const e of exams) for (const s of e.sections) if (s.section_kind === 'LISTENING' || (e.exam_kind === 'N5_PART_C' && s.section_kind === 'READING')) s.reported_separately = true;
  const exercises = [...C13_EX, ...C14_EX, ...C15_EX, ...C16_EX, ...R3_GRAMMAR, ...R3_WRITE, ...PA_KANJI, ...PA_VOCAB, ...PA_WRITE, ...PB_GRAMMAR, ...PB_COMP, ...PC_READ, ...PC_LISTEN, ...S_VOCAB, ...S_GRAMMAR, ...S_LISTEN];
  return { lessons, exercises, exam: exams[0]!, exams, texts: TEXTS_N5C_C };
}
