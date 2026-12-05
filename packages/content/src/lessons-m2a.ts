// M2 topics 11–15 (と, で, て form, joining actions, ています) and Prova 2.1.
// Topics follow Nihongo Easy 2; all sentences, dialogues and exercises are original.
import type { ExamDefinition, LessonItem, TextItem } from '@michi/contract';
import { choice, q, text, typed } from './lessons.ts';
import { grammarId, vocabId as v } from './lexicon.ts';
import { SRC, V, base, clozeSlot, particleSlot, uid, type AuthoredExercise, type Case } from './lib.ts';

const SOURCES = [SRC.michi, SRC.nihongoEasy];
const slot = (id: string, role: Parameters<typeof particleSlot>[1], p: string, before: [string, string?], wrong: string[]) =>
  particleSlot(id, role, [p], before, undefined, wrong);
const obj = (before: [string, string?]) => slot('obj', 'OBJECT_PARTICLE', 'を', before, ['は', 'が', 'に', 'で']);
const dest = (before: [string, string?]) => slot('dest', 'DESTINATION_PARTICLE', 'に', before, ['を', 'で']);
const comp = (before: [string, string?]) => slot('comp', 'COMPANION_PARTICLE', 'と', before, ['で', 'に', 'を']);
const place = (before: [string, string?], id = 'place') => particleSlot(id, 'LOCATION_ACTION_PARTICLE', ['で'], before, undefined, ['に', 'を']);
/** A sentence with and without わたしは, in kanji and in kana. */
const withTopic = (kanji: string, kana: string) => [
  V.alias('v-w', 'わたしは' + kanji, 'Também está certo com o assunto.'),
  ...(kana !== kanji ? [V.alias('v-wk', 'わたしは' + kana, 'Também está certo com o assunto.')] : []),
];
const form = (lesson: string, n: number, dict: string, answer: string, wrong: string[], hint: string, cases: Case[] = []) =>
  typed(lesson, 'guiado', n, {
    prompt_pt: `Escreva a forma て de ${dict}.`, answer, reading: answer, forbidden: wrong, targets: [grammarId('te-form')], hints: [hint],
  }, [{ input: answer, expect: 'EXACT_MATCH' }, ...cases]);

// ---------- Texts ----------

export const TEXTS_M2A: TextItem[] = [
  text('text-m2-11-viagem', 'Situação: com quem você foi?', 'DIALOGUE',
    'たなか：きのうはなにをしましたか。\nマリア：かぞくとうみに行きました。\nたなか：いいですね。わたしはともだちとこうえんに行きました。',
    'たなか：きのうはなにをしましたか。\nマリア：かぞくとうみにいきました。\nたなか：いいですね。わたしはともだちとこうえんにいきました。',
    'Tanaka: O que você fez ontem?\nMaria: Fui à praia com a minha família.\nTanaka: Que bom! Eu fui ao parque com amigos.',
    [q('q1', 'Com quem a Maria foi à praia?', ['com a família', 'com amigos', 'com o Tanaka'], 'かぞくとうみに行きました。'),
     q('q2', 'Para onde o Tanaka foi?', ['ao parque', 'à praia', 'à faculdade'], 'ともだちとこうえんに行きました。')]),
  text('text-m2-12-onde', 'Situação: onde e como', 'DIALOGUE',
    'マリア：たなかさんはどこでべんきょうしますか。\nたなか：大学でべんきょうします。マリアさんは。\nマリア：いえでパソコンでべんきょうします。\nたなか：大学にバスで行きますか。\nマリア：いいえ、くるまで行きます。',
    'マリア：たなかさんはどこでべんきょうしますか。\nたなか：だいがくでべんきょうします。マリアさんは。\nマリア：いえでパソコンでべんきょうします。\nたなか：だいがくにバスでいきますか。\nマリア：いいえ、くるまでいきます。',
    'Maria: Onde você estuda, Tanaka?\nTanaka: Estudo na faculdade. E você, Maria?\nMaria: Estudo em casa, no computador.\nTanaka: Você vai para a faculdade de ônibus?\nMaria: Não, vou de carro.',
    [q('q1', 'Onde a Maria estuda?', ['em casa', 'na faculdade', 'na empresa'], 'いえでパソコンでべんきょうします。'),
     q('q2', 'Como a Maria vai para a faculdade?', ['de carro', 'de ônibus', 'de avião'], 'くるまで行きます。')]),
  text('text-m2-13-lista', 'Leitura: a lista de verbos da Maria', 'SHORT_80',
    'マリアさんはかきました。のむ、のんで。かく、かいて。行く、行って。はなす、はなして。',
    'マリアさんはかきました。のむ、のんで。かく、かいて。いく、いって。はなす、はなして。',
    'A Maria escreveu: beber, bebendo… (forma て de のむ, かく, 行く e はなす).',
    [q('q1', 'Qual é a forma て de のむ, segundo a lista?', ['のんで', 'のみて', 'のって'], 'のむ、のんで。'),
     q('q2', 'E de 行く?', ['行って', '行いて', '行きて'], '行く、行って。')]),
  text('text-m2-14-dia', 'Leitura: o sábado do Tanaka', 'SHORT_80',
    'たなかさんは8じにおきて、パンを食べました。それから、ジムに行って、うんどうしました。よるはともだちにあって、たくさんはなしました。',
    'たなかさんははちじにおきて、パンをたべました。それから、ジムにいって、うんどうしました。よるはともだちにあって、たくさんはなしました。',
    'O Tanaka acordou às 8 e comeu pão. Depois foi à academia e fez exercício. À noite encontrou amigos e conversou bastante.',
    [q('q1', 'O que o Tanaka comeu?', ['pão', 'sushi', 'lámen'], 'パンを食べました。'),
     q('q2', 'O que ele fez à noite?', ['encontrou amigos', 'foi à academia', 'dormiu cedo'], 'よるはともだちにあって…')]),
  text('text-m2-15-agora', 'Situação: o que você está fazendo?', 'DIALOGUE',
    'たなか：マリアさん、いまなにをしていますか。\nマリア：いえで日本ごをべんきょうしています。\nたなか：そうですか。わたしはつかれています。きのうはしごとをしていました。',
    'たなか：マリアさん、いまなにをしていますか。\nマリア：いえでにほんごをべんきょうしています。\nたなか：そうですか。わたしはつかれています。きのうはしごとをしていました。',
    'Tanaka: Maria, o que você está fazendo agora?\nMaria: Estou estudando japonês em casa.\nTanaka: Ah, é? Eu estou cansado. Ontem estive trabalhando.',
    [q('q1', 'O que a Maria está fazendo agora?', ['estudando japonês', 'trabalhando', 'dormindo'], '日本ごをべんきょうしています。'),
     q('q2', 'Como o Tanaka está?', ['cansado', 'acordado agora há pouco', 'na academia'], 'わたしはつかれています。')]),
];

// ---------- Topic 11: と ----------

const L11 = 'lesson-m2-11';
const L11_EX: AuthoredExercise[] = [
  typed(L11, 'guiado', 1, {
    type: 'PARTICLE_CLOZE', prompt_pt: 'Complete: "Viajei com a minha família."', prompt_ja: 'かぞく（　）りょこうしました。', answer: 'と', reading: 'と',
    slots: [clozeSlot('comp', 'COMPANION_PARTICLE', ['と'], ['で', 'に', 'を'])], targets: [grammarId('to-companion')],
    hints: ['Com quem? A partícula é "com".', 'É と.'],
  }, [{ input: 'と', expect: 'EXACT_MATCH' }, { input: 'で', expect: 'PARTICLE_ERROR' }]),
  choice(L11, 'guiado', 2, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Como se diz "com a minha família" de forma natural?', options: ['かぞくと', 'わたしのかぞくで', 'かぞくに', 'かぞくを'],
    targets: [grammarId('to-companion'), v('kazoku')], skill: 'GRAMMAR', hints: ['Para a própria família, わたしの não é necessário.'],
  }),
  typed(L11, 'livre', 1, {
    prompt_pt: 'Escreva em japonês: "Viajei com amigos."', answer: 'ともだちとりょこうしました。', reading: 'ともだちとりょこうしました。',
    slots: [comp(['ともだち'])], variants: withTopic('ともだちとりょこうしました。', 'ともだちとりょこうしました。'),
    forbidden: ['ともだちとりょこうします。', 'ともだちでりょこうしました。'], targets: [grammarId('to-companion'), v('tomodachi')],
    hints: ['Amigos = ともだち.', 'ともだちと + りょこうしました.'],
  }, [
    { input: 'ともだちとりょこうしました。', expect: 'EXACT_MATCH' },
    { input: 'ともだちでりょこうしました', expect: 'CONTEXT_MISMATCH', note: 'で no lugar de と (cadastrado)' },
    { input: 'ともだちとりょこうします', expect: 'CONTEXT_MISMATCH' },
  ]),
  typed(L11, 'livre', 2, {
    prompt_pt: 'Escreva em japonês: "Estudo com o Tanaka."', answer: 'たなかさんとべんきょうします。', reading: 'たなかさんとべんきょうします。',
    slots: [comp(['たなかさん'])], forbidden: ['たなかさんとべんきょうしました。', 'たなかさんにべんきょうします。'], targets: [grammarId('to-companion')],
    hints: ['Com o Tanaka = たなかさんと.'],
  }, [
    { input: 'たなかさんとべんきょうします。', expect: 'EXACT_MATCH' },
    { input: 'たなかさんにべんきょうします', expect: 'CONTEXT_MISMATCH', note: 'に no lugar de と (cadastrado)' },
  ]),
  typed(L11, 'producao', 1, {
    prompt_pt: 'Escreva em japonês: "Fui à praia com a minha família."', answer: 'かぞくとうみに行きました。', reading: 'かぞくとうみにいきました。',
    slots: [comp(['かぞく']), dest(['うみ'])],
    variants: [V.kanaForKanji(['行']), V.alias('v-ordem', 'うみにかぞくと行きました。', 'Também está certo; o mais comum é と antes de に.'), V.alias('v-ordem-k', 'うみにかぞくといきました。', 'Também está certo; o mais comum é と antes de に.')],
    forbidden: ['かぞくとうみに行きます。', 'かぞくとうみにいきます。'], targets: [grammarId('to-companion'), v('kazoku')],
    hints: ['Com quem: かぞくと.', 'Para onde: うみに.', 'Verbo no fim: 行きました.'],
  }, [
    { input: 'かぞくとうみに行きました。', expect: 'EXACT_MATCH' },
    { input: 'かぞくとうみにいきました', expect: 'VALID_VARIANT' },
    { input: 'うみにかぞくといきました', expect: 'VALID_VARIANT' },
    { input: 'かぞくでうみにいきました', expect: 'PARTICLE_ERROR' },
  ]),
  typed(L11, 'producao', 2, {
    prompt_pt: 'Escreva em japonês: "Comprei flores com a minha mãe."', answer: 'おかあさんと花をかいました。', reading: 'おかあさんとはなをかいました。',
    slots: [comp(['おかあさん']), obj(['花', 'はな'])], variants: [V.kanaForKanji(['花'])],
    forbidden: ['おかあさんと花をかいます。', 'おかあさんとはなをかいます。'], targets: [grammarId('to-companion'), v('okaasan')],
    hints: ['Com a mãe = おかあさんと (não "para": に).'],
  }, [
    { input: 'おかあさんと花をかいました。', expect: 'EXACT_MATCH' },
    { input: 'おかあさんとはなをかいました', expect: 'VALID_VARIANT' },
    { input: 'おかあさんではなをかいました', expect: 'PARTICLE_ERROR' },
  ]),
  typed(L11, 'producao', 3, {
    prompt_pt: 'Escreva em japonês: "Amanhã vou ao parque com o Suzuki."', answer: 'あしたすずきさんとこうえんに行きます。', reading: 'あしたすずきさんとこうえんにいきます。',
    slots: [comp(['すずきさん']), dest(['こうえん'])], variants: [V.kanaForKanji(['行'])],
    forbidden: ['あしたすずきさんとこうえんに行きました。', 'あしたすずきさんとこうえんにいきました。'], targets: [grammarId('to-companion'), v('kouen')],
    hints: ['あした no começo.', 'すずきさんと + こうえんに + 行きます.'],
  }, [
    { input: 'あしたすずきさんとこうえんに行きます。', expect: 'EXACT_MATCH' },
    { input: 'あしたすずきさんとこうえんにいきます', expect: 'VALID_VARIANT' },
    { input: 'あしたすずきさんとこうえんにいきました', expect: 'CONTEXT_MISMATCH' },
  ]),
  choice(L11, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o diálogo. Com quem a Maria foi à praia?', options: ['com a família', 'com amigos', 'com o Tanaka', 'sozinha'],
    targets: [uid('text-m2-11-viagem')], skill: 'READING', text: 'text-m2-11-viagem', hints: ['Procure と.'],
  }),
];

// ---------- Topic 12: で ----------

const L12 = 'lesson-m2-12';
const L12_EX: AuthoredExercise[] = [
  typed(L12, 'guiado', 1, {
    type: 'PARTICLE_CLOZE', prompt_pt: 'Complete: "Estudo na faculdade."', prompt_ja: '大学（　）べんきょうします。', answer: 'で', reading: 'で',
    slots: [clozeSlot('place', 'LOCATION_ACTION_PARTICLE', ['で'], ['に', 'を'])], targets: [grammarId('de-place-means')],
    hints: ['É o lugar onde a ação acontece.', 'É で.'],
  }, [{ input: 'で', expect: 'EXACT_MATCH' }, { input: 'に', expect: 'PARTICLE_ERROR' }]),
  choice(L12, 'guiado', 2, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Qual quer dizer "corro NO parque"?', options: ['こうえんではしります。', 'こうえんにはしります。', 'こうえんをはしります。', 'こうえんとはしります。'],
    targets: [grammarId('de-place-means'), v('hashirimasu')], skill: 'GRAMMAR', hints: ['に = para o parque; で = no parque.'],
  }),
  typed(L12, 'guiado', 3, {
    type: 'PARTICLE_CLOZE', prompt_pt: 'Complete: "Vou de ônibus."', prompt_ja: 'バス（　）行きます。', answer: 'で', reading: 'で',
    slots: [clozeSlot('means', 'LOCATION_ACTION_PARTICLE', ['で'], ['に', 'を', 'と'])], targets: [grammarId('de-place-means')],
    hints: ['O meio de transporte também usa で.'],
  }, [{ input: 'で', expect: 'EXACT_MATCH' }, { input: 'に', expect: 'PARTICLE_ERROR' }]),
  typed(L12, 'livre', 1, {
    prompt_pt: 'Escreva em japonês: "Estudo na escola."', answer: 'がっこうでべんきょうします。', reading: 'がっこうでべんきょうします。',
    slots: [place(['がっこう'])], variants: withTopic('がっこうでべんきょうします。', 'がっこうでべんきょうします。'),
    forbidden: ['がっこうでべんきょうしました。', 'がこうでべんきょうします。'], targets: [grammarId('de-place-means'), v('gakkou')],
    hints: ['Escola = がっこう (com っ).', 'Lugar da ação + で.'],
  }, [
    { input: 'がっこうでべんきょうします。', expect: 'EXACT_MATCH' },
    { input: 'がっこうにべんきょうします', expect: 'PARTICLE_ERROR' },
    { input: 'がこうでべんきょうします', expect: 'CONTEXT_MISMATCH', note: 'faltou っ (cadastrado)' },
  ]),
  typed(L12, 'livre', 2, {
    prompt_pt: 'Escreva em japonês: "Viajei de carro."', answer: 'くるまでりょこうしました。', reading: 'くるまでりょこうしました。',
    slots: [particleSlot('means', 'LOCATION_ACTION_PARTICLE', ['で'], ['くるま'], undefined, ['に', 'を', 'と'])],
    forbidden: ['くるまでりょこうします。', 'くるまとりょこうしました。'], targets: [grammarId('de-place-means'), v('kuruma')],
    hints: ['De carro = くるまで.'],
  }, [
    { input: 'くるまでりょこうしました。', expect: 'EXACT_MATCH' },
    { input: 'くるまにりょこうしました', expect: 'PARTICLE_ERROR' },
  ]),
  typed(L12, 'producao', 1, {
    prompt_pt: 'Escreva em japonês: "Assisti a um filme no computador."', answer: 'パソコンでえいがを見ました。', reading: 'パソコンでえいがをみました。',
    slots: [particleSlot('means', 'LOCATION_ACTION_PARTICLE', ['で'], ['パソコン', 'ぱそこん'], undefined, ['に', 'を']), obj(['えいが'])],
    variants: [V.kanaForKanji(['見']), V.hiraganaForKatakana()], forbidden: ['パソコンでえいがを見ます。', 'パソコンでえいがをみます。'],
    targets: [grammarId('de-place-means'), v('pasokon')],
    hints: ['Computador = パソコン.', 'パソコンで + えいがを + 見ました.'],
  }, [
    { input: 'パソコンでえいがを見ました。', expect: 'EXACT_MATCH' },
    { input: 'パソコンでえいがをみました', expect: 'VALID_VARIANT' },
    { input: 'ぱそこんでえいがをみました', expect: 'VALID_VARIANT', note: 'katakana em hiragana' },
    { input: 'パソコンにえいがをみました', expect: 'PARTICLE_ERROR' },
  ]),
  typed(L12, 'producao', 2, {
    prompt_pt: 'Escreva em japonês: "Fui à praia de carro."', answer: 'くるまでうみに行きました。', reading: 'くるまでうみにいきました。',
    slots: [particleSlot('means', 'LOCATION_ACTION_PARTICLE', ['で'], ['くるま'], undefined, ['に', 'を']), dest(['うみ'])],
    variants: [V.kanaForKanji(['行']), V.alias('v-ordem', 'うみにくるまで行きました。', 'Também está certo.'), V.alias('v-ordem-k', 'うみにくるまでいきました。', 'Também está certo.')],
    forbidden: ['くるまでうみに行きます。', 'くるまでうみにいきます。'], targets: [grammarId('de-place-means')],
    hints: ['De carro = くるまで; para a praia = うみに.'],
  }, [
    { input: 'くるまでうみに行きました。', expect: 'EXACT_MATCH' },
    { input: 'くるまでうみにいきました', expect: 'VALID_VARIANT' },
    { input: 'くるまでうみでいきました', expect: 'NEEDS_REVIEW', note: 'dois で: revisão humana (limitação)' },
  ]),
  typed(L12, 'producao', 3, {
    prompt_pt: 'Escreva em japonês: "Leio um livro em casa."', answer: 'いえで本をよみます。', reading: 'いえでほんをよみます。',
    slots: [place(['いえ']), obj(['本', 'ほん'])],
    variants: [V.kanaForKanji(['本']), V.alias('v-uchi', 'うちで本をよみます。', 'うち também quer dizer casa.'), V.alias('v-uchi-k', 'うちでほんをよみます。', 'うち também quer dizer casa.')],
    forbidden: ['いえで本をよみました。', 'いえでほんをよみました。'], targets: [grammarId('de-place-means'), v('ie'), v('yomimasu')],
    hints: ['Em casa = いえで.', 'Ler = よみます.'],
  }, [
    { input: 'いえで本をよみます。', expect: 'EXACT_MATCH' },
    { input: 'いえでほんをよみます', expect: 'VALID_VARIANT' },
    { input: 'うちでほんをよみます', expect: 'VALID_VARIANT' },
    { input: 'いえにほんをよみます', expect: 'PARTICLE_ERROR' },
  ]),
  choice(L12, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o diálogo. Como a Maria vai para a faculdade?', options: ['de carro', 'de ônibus', 'de avião', 'a pé'],
    targets: [uid('text-m2-12-onde')], skill: 'READING', text: 'text-m2-12-onde', hints: ['Procure で depois de um transporte.'],
  }),
];

// ---------- Topic 13: て form ----------

const L13 = 'lesson-m2-13';
const L13_EX: AuthoredExercise[] = [
  choice(L13, 'guiado', 1, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Qual é a forma て de 食べる?', options: ['食べて', '食べって', '食べんで', '食べいて'],
    targets: [grammarId('te-form')], skill: 'GRAMMAR', hints: ['Grupo 1: る → て.'],
  }),
  form(L13, 2, 'のむ (beber)', 'のんで', ['のみて', 'のむて', 'のって'], 'む → んで.', [{ input: 'のみて', expect: 'CONTEXT_MISMATCH' }]),
  form(L13, 3, 'かう (comprar)', 'かって', ['かいて', 'かうて', 'かんで'], 'う → って.', [{ input: 'かいて', expect: 'CONTEXT_MISMATCH' }]),
  form(L13, 4, 'かく (escrever)', 'かいて', ['かきて', 'かって', 'かくて'], 'く → いて.', [{ input: 'かきて', expect: 'CONTEXT_MISMATCH' }]),
  form(L13, 5, '行く (ir)', 'いって', ['いいて', 'いきて', 'いくて'], 'Exceção: 行く → 行って.', [{ input: '行って', expect: 'VALID_VARIANT', note: 'com kanji' }, { input: 'いいて', expect: 'CONTEXT_MISMATCH' }]),
  form(L13, 6, 'はなす (conversar)', 'はなして', ['はなしって', 'はなすて', 'はなんで'], 'す → して.'),
  form(L13, 7, 'およぐ (nadar)', 'およいで', ['およいて', 'およぎて', 'およって'], 'ぐ → いで.', [{ input: 'およいて', expect: 'CONTEXT_MISMATCH', note: 'faltou o dakuten' }]),
  form(L13, 8, 'べんきょうする (estudar)', 'べんきょうして', ['べんきょうすて', 'べんきょうしって'], 'する → して.'),
  form(L13, 9, 'かえる (voltar, grupo 5)', 'かえって', ['かえて', 'かえりて'], 'Grupo 5 em る: って.', [{ input: 'かえて', expect: 'CONTEXT_MISMATCH', note: 'tratou como grupo 1' }]),
  choice(L13, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia a lista da Maria. Qual é a forma て de 行く?', options: ['行って', '行いて', '行きて', '行んで'],
    targets: [uid('text-m2-13-lista')], skill: 'READING', text: 'text-m2-13-lista', hints: ['É a exceção da regra.'],
  }),
];
// The 行く exercise accepts the kanji form.
L13_EX[4]!.def.answer_policy.accepted_variants = [V.alias('v-kanji', '行って', 'Com kanji também está certo.')];

// ---------- Topic 14: joining actions ----------

const L14 = 'lesson-m2-14';
const L14_EX: AuthoredExercise[] = [
  choice(L14, 'guiado', 1, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Qual frase quer dizer "Acordei às 7 e comi pão"?', options: ['7じにおきて、パンを食べました。', '7じにおきました、パンを食べて。', '7じにおきて、パンを食べて。', '7じにおきます、パンを食べました。'],
    targets: [grammarId('te-sequence')], skill: 'GRAMMAR', hints: ['Só a última ação leva o tempo.'],
  }),
  choice(L14, 'guiado', 2, {
    type: 'VOCABULARY_CONTEXT', prompt_pt: 'Complete: "Fui ao restaurante. ( ), comi sorvete."', options: ['それから', 'でも', 'だれ', 'なん'],
    targets: [v('sorekara')], skill: 'MEANING', hints: ['"Depois disso".'],
  }),
  typed(L14, 'livre', 1, {
    prompt_pt: 'Escreva em japonês: "Fui à academia e fiz exercício."', answer: 'ジムに行って、うんどうしました。', reading: 'ジムにいって、うんどうしました。',
    slots: [dest(['ジム', 'じむ'])],
    variants: [V.kanaForKanji(['行']), V.hiraganaForKatakana(), V.alias('v-semvirg', 'ジムに行ってうんどうしました。', 'Sem a vírgula também está certo.'), V.alias('v-semvirg-k', 'ジムにいってうんどうしました。', 'Sem a vírgula também está certo.'), V.alias('v-wo', 'ジムに行って、うんどうをしました。', 'うんどうをしました também está certo.')],
    forbidden: ['ジムに行きました、うんどうしました。', 'ジムに行って、うんどうして。', 'ジムに行って、うんどうします。'], targets: [grammarId('te-sequence'), v('jimu')],
    hints: ['行く → 行って.', 'A última ação no passado: うんどうしました.'],
  }, [
    { input: 'ジムに行って、うんどうしました。', expect: 'EXACT_MATCH' },
    { input: 'ジムにいってうんどうしました', expect: 'VALID_VARIANT' },
    { input: 'ジムにいって、うんどうして', expect: 'NEEDS_REVIEW', note: 'terminou na forma て: revisão (o kanji não bate com a forma proibida)' },
    { input: 'ジムに行って、うんどうします', expect: 'CONTEXT_MISMATCH', note: 'tempo errado' },
  ]),
  typed(L14, 'livre', 2, {
    prompt_pt: 'Escreva em japonês: "Acordei às 7 e comi pão."', answer: '7じにおきて、パンを食べました。', reading: 'しちじにおきて、パンをたべました。',
    slots: [obj(['パン', 'ぱん'])],
    variants: [V.kanaForKanji(['食']), V.hiraganaForKatakana(), V.alias('v-k', '7じにおきて、パンをたべました。', 'Em kana também está certo.'), V.alias('v-semvirg', '7じにおきてパンを食べました。', 'Sem a vírgula também está certo.'), V.alias('v-semvirg-k', '7じにおきてパンをたべました。', 'Sem a vírgula também está certo.')],
    forbidden: ['7じにおきました、パンを食べました。', '7じにおきて、パンを食べます。'], targets: [grammarId('te-sequence'), v('pan')],
    hints: ['おきる → おきて.', 'パンを食べました no fim.'],
  }, [
    { input: '7じにおきて、パンを食べました。', expect: 'EXACT_MATCH' },
    { input: '7じにおきてパンをたべました', expect: 'VALID_VARIANT' },
    { input: '7じにおきて、パンを食べます', expect: 'CONTEXT_MISMATCH' },
  ]),
  typed(L14, 'producao', 1, {
    prompt_pt: 'Escreva em japonês: "Encontrei amigos e conversamos bastante."', answer: 'ともだちにあって、たくさんはなしました。', reading: 'ともだちにあって、たくさんはなしました。',
    slots: [particleSlot('meet', 'DESTINATION_PARTICLE', ['に'], ['ともだち'], undefined, ['を', 'で'])],
    variants: [V.alias('v-semvirg', 'ともだちにあってたくさんはなしました。', 'Sem a vírgula também está certo.'), V.alias('v-to', 'ともだちとあって、たくさんはなしました。', 'ともだちとあう também se usa (encontrar-se com).')],
    forbidden: ['ともだちにあって、たくさんはなします。', 'ともだちにあいて、たくさんはなしました。'], targets: [grammarId('te-sequence'), v('aimasu'), v('takusan')],
    hints: ['Encontrar alguém: ともだちにあう.', 'あう → あって.', 'たくさんはなしました no fim.'],
  }, [
    { input: 'ともだちにあって、たくさんはなしました。', expect: 'EXACT_MATCH' },
    { input: 'ともだちをあって、たくさんはなしました', expect: 'PARTICLE_ERROR' },
    { input: 'ともだちにあいて、たくさんはなしました', expect: 'CONTEXT_MISMATCH', note: 'あう → あって' },
  ]),
  typed(L14, 'producao', 2, {
    prompt_pt: 'Escreva em japonês: "Jantei, tomei banho e dormi."', answer: 'ばんごはんを食べて、おふろにはいって、ねました。', reading: 'ばんごはんをたべて、おふろにはいって、ねました。',
    slots: [obj(['ばんごはん'])],
    variants: [V.kanaForKanji(['食']), V.alias('v-semvirg', 'ばんごはんを食べておふろにはいってねました。', 'Sem as vírgulas também está certo.'), V.alias('v-semvirg-k', 'ばんごはんをたべておふろにはいってねました。', 'Sem as vírgulas também está certo.')],
    forbidden: ['ばんごはんを食べて、おふろにはいって、ねます。', 'ばんごはんを食べて、おふろにはいて、ねました。'], targets: [grammarId('te-sequence'), v('ofuro')],
    hints: ['Três ações: 食べて, はいって, ねました.', 'はいる é do grupo 5: はいって.'],
  }, [
    { input: 'ばんごはんを食べて、おふろにはいって、ねました。', expect: 'EXACT_MATCH' },
    { input: 'ばんごはんをたべて、おふろにはいって、ねました', expect: 'VALID_VARIANT' },
    { input: 'ばんごはんを食べて、おふろにはいて、ねました', expect: 'CONTEXT_MISMATCH', note: 'はいる é grupo 5' },
  ]),
  choice(L14, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o texto. O que o Tanaka fez à noite?', options: ['encontrou amigos', 'foi à academia', 'dormiu cedo', 'comeu pão'],
    targets: [uid('text-m2-14-dia')], skill: 'READING', text: 'text-m2-14-dia', hints: ['Procure よるは.'],
  }),
];

// ---------- Topic 15: ています ----------

const L15 = 'lesson-m2-15';
const L15_EX: AuthoredExercise[] = [
  choice(L15, 'guiado', 1, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Como se diz "estou comendo"?', options: ['食べています', '食べます', '食べますいます', '食べいます'],
    targets: [grammarId('te-iru')], skill: 'GRAMMAR', hints: ['Forma て + います.'],
  }),
  choice(L15, 'guiado', 2, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'おきています quer dizer…', options: ['estou acordado', 'vou acordar', 'acordei', 'não acordo'],
    targets: [grammarId('te-iru')], skill: 'GRAMMAR', hints: ['Com verbos de mudança, ています é o estado.'],
  }),
  typed(L15, 'livre', 1, {
    prompt_pt: 'Escreva em japonês: "Estou comendo sushi."', answer: 'すしを食べています。', reading: 'すしをたべています。',
    slots: [obj(['すし'])], variants: [V.kanaForKanji(['食']), ...withTopic('すしを食べています。', 'すしをたべています。')],
    forbidden: ['すしを食べます。', 'すしをたべます。', 'すしを食べていました。', 'すしをたべていました。'], targets: [grammarId('te-iru')],
    hints: ['食べる → 食べて.', '+ います.'],
  }, [
    { input: 'すしを食べています。', expect: 'EXACT_MATCH' },
    { input: 'すしをたべています', expect: 'VALID_VARIANT' },
    { input: 'すしをたべます', expect: 'CONTEXT_MISMATCH' },
  ]),
  typed(L15, 'livre', 2, {
    prompt_pt: 'Escreva em japonês: "Às 11 eu estava dormindo."', answer: '11じにねていました。', reading: 'じゅういちじにねていました。',
    variants: [V.alias('v-w', 'わたしは11じにねていました。', 'Também está certo com o assunto.'), V.alias('v-kanji', '11時にねていました。', 'Com o kanji 時 também está certo.')],
    forbidden: ['11じにねています。', '11じにねました。', '11じでねていました。'], targets: [grammarId('te-iru'), v('nemasu')],
    hints: ['ねる → ねて.', 'Passado: ていました.'],
  }, [
    { input: '11じにねていました。', expect: 'EXACT_MATCH' },
    { input: '11じにねています', expect: 'CONTEXT_MISMATCH' },
    { input: '11じにねました', expect: 'CONTEXT_MISMATCH', note: '"dormi", não "estava dormindo"' },
  ]),
  typed(L15, 'producao', 1, {
    prompt_pt: 'Escreva em japonês: "Agora estou estudando japonês em casa."', answer: 'いまいえで日本ごをべんきょうしています。', reading: 'いまいえでにほんごをべんきょうしています。',
    slots: [place(['いえ']), obj(['日本ご', 'にほんご'])],
    variants: [V.kanaForKanji(['日', '本']), V.alias('v-go', 'いまいえで日本語をべんきょうしています。', 'Com o kanji 語 também está certo.')],
    forbidden: ['いまいえで日本ごをべんきょうします。', 'いまいえでにほんごをべんきょうします。'], targets: [grammarId('te-iru'), v('ima')],
    hints: ['Agora = いま.', 'Em casa = いえで.', 'べんきょうしています.'],
  }, [
    { input: 'いまいえで日本ごをべんきょうしています。', expect: 'EXACT_MATCH' },
    { input: 'いまいえでにほんごをべんきょうしています', expect: 'VALID_VARIANT' },
    { input: 'いまいえでにほんごをべんきょうします', expect: 'CONTEXT_MISMATCH' },
  ]),
  typed(L15, 'producao', 2, {
    prompt_pt: 'Escreva em japonês: "Hoje estou cansado."', answer: 'きょうはつかれています。', reading: 'きょうはつかれています。',
    slots: [particleSlot('topic', 'TOPIC_PARTICLE', ['は'], ['きょう'], undefined, ['が', 'を'])],
    forbidden: ['きょうはつかれます。', 'きょうはつかれました。'], targets: [grammarId('te-iru'), v('tsukaremasu')],
    hints: ['Estado: つかれています.'],
  }, [
    { input: 'きょうはつかれています。', expect: 'EXACT_MATCH' },
    { input: 'きょうはつかれます', expect: 'CONTEXT_MISMATCH' },
  ]),
  typed(L15, 'producao', 3, {
    prompt_pt: 'Escreva em japonês: "Não estou indo à praia."', answer: 'うみに行っていません。', reading: 'うみにいっていません。',
    slots: [dest(['うみ'])], variants: [V.kanaForKanji(['行'])],
    forbidden: ['うみに行きません。', 'うみにいきません。', 'うみに行っています。', 'うみにいっています。'], targets: [grammarId('te-iru')],
    hints: ['行く → 行って.', 'Negativo: ていません.'],
  }, [
    { input: 'うみに行っていません。', expect: 'EXACT_MATCH' },
    { input: 'うみにいっていません', expect: 'VALID_VARIANT' },
    { input: 'うみにいきません', expect: 'CONTEXT_MISMATCH' },
  ]),
  choice(L15, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o diálogo. Como o Tanaka está?', options: ['cansado', 'estudando', 'dormindo', 'na praia'],
    targets: [uid('text-m2-15-agora')], skill: 'READING', text: 'text-m2-15-agora', hints: ['Procure つかれています.'],
  }),
];

// ---------- Prova 2.1 (topics 11–15) ----------

const P = 'exam-m2-1';
const EXAM = {
  vocab: [
    choice(P, 'prova', 1, { type: 'VOCABULARY_CONTEXT', prompt_pt: 'Qual palavra quer dizer "família"?', options: ['かぞく', 'ともだち', 'かいしゃ', 'がっこう'], targets: [v('kazoku')], skill: 'MEANING', hints: [] }),
    choice(P, 'prova', 2, { type: 'VOCABULARY_CONTEXT', prompt_pt: 'Complete: ひこうき（　）日本に行きました。', options: ['で', 'に', 'を', 'と'], targets: [grammarId('de-place-means')], skill: 'GRAMMAR', hints: [] }),
    choice(P, 'prova', 3, { type: 'GRAMMAR_SELECTION', prompt_pt: 'Qual é a forma て de よむ (ler)?', options: ['よんで', 'よみて', 'よって', 'よいて'], targets: [grammarId('te-form')], skill: 'GRAMMAR', hints: [] }),
    choice(P, 'prova', 4, { type: 'GRAMMAR_SELECTION', prompt_pt: 'つかれています quer dizer…', options: ['estou cansado', 'vou cansar', 'cansei ontem', 'não canso'], targets: [grammarId('te-iru')], skill: 'GRAMMAR', hints: [] }),
  ],
  grammar: [
    typed(P, 'prova', 5, {
      type: 'PARTICLE_CLOZE', prompt_pt: 'Complete com a partícula.', prompt_ja: 'ともだち（　）えいがを見ました。', answer: 'と', reading: 'と',
      slots: [clozeSlot('comp', 'COMPANION_PARTICLE', ['と'], ['で', 'に', 'を'])], targets: [grammarId('to-companion')], hints: [],
    }, [{ input: 'と', expect: 'EXACT_MATCH' }, { input: 'で', expect: 'PARTICLE_ERROR' }]),
    typed(P, 'prova', 6, {
      type: 'PARTICLE_CLOZE', prompt_pt: 'Complete com a partícula.', prompt_ja: 'かいしゃ（　）しごとします。', answer: 'で', reading: 'で',
      slots: [clozeSlot('place', 'LOCATION_ACTION_PARTICLE', ['で'], ['に', 'を'])], targets: [grammarId('de-place-means')], hints: [],
    }, [{ input: 'で', expect: 'EXACT_MATCH' }, { input: 'に', expect: 'PARTICLE_ERROR' }]),
    typed(P, 'prova', 7, {
      prompt_pt: 'Escreva a forma て de のむ.', answer: 'のんで', reading: 'のんで', forbidden: ['のみて', 'のって'], targets: [grammarId('te-form')], hints: [],
    }, [{ input: 'のんで', expect: 'EXACT_MATCH' }, { input: 'のみて', expect: 'CONTEXT_MISMATCH' }]),
    typed(P, 'prova', 8, {
      prompt_pt: 'Escreva em japonês: "Trabalho na empresa com o Tanaka."', answer: 'かいしゃでたなかさんとしごとします。', reading: 'かいしゃでたなかさんとしごとします。',
      slots: [place(['かいしゃ']), comp(['たなかさん'])],
      variants: [V.alias('v-ordem', 'たなかさんとかいしゃでしごとします。', 'Também está certo.')],
      forbidden: ['かいしゃでたなかさんとしごとしました。'], targets: [grammarId('de-place-means'), grammarId('to-companion')], hints: [],
    }, [{ input: 'かいしゃでたなかさんとしごとします。', expect: 'EXACT_MATCH' }, { input: 'たなかさんとかいしゃでしごとします', expect: 'VALID_VARIANT' }, { input: 'かいしゃにたなかさんとしごとします', expect: 'NEEDS_REVIEW', note: 'revisão humana (limitação)' }]),
    typed(P, 'prova', 9, {
      prompt_pt: 'Escreva em japonês: "Fui à escola e estudei japonês."', answer: 'がっこうに行って、日本ごをべんきょうしました。', reading: 'がっこうにいって、にほんごをべんきょうしました。',
      slots: [dest(['がっこう']), obj(['日本ご', 'にほんご'])],
      variants: [V.kanaForKanji(['行', '日', '本']), V.alias('v-semvirg', 'がっこうに行って日本ごをべんきょうしました。', 'Sem a vírgula também está certo.'), V.alias('v-semvirg-k', 'がっこうにいってにほんごをべんきょうしました。', 'Sem a vírgula também está certo.')],
      forbidden: ['がっこうに行って、日本ごをべんきょうします。', 'がっこうにいって、にほんごをべんきょうします。'], targets: [grammarId('te-sequence')], hints: [],
    }, [{ input: 'がっこうにいって、にほんごをべんきょうしました', expect: 'VALID_VARIANT' }, { input: 'がっこうにいって、にほんごをべんきょうします', expect: 'CONTEXT_MISMATCH' }]),
    typed(P, 'prova', 10, {
      prompt_pt: 'Escreva em japonês: "Estou assistindo anime no celular."', answer: 'スマホでアニメを見ています。', reading: 'スマホでアニメをみています。',
      slots: [particleSlot('means', 'LOCATION_ACTION_PARTICLE', ['で'], ['スマホ', 'すまほ'], undefined, ['に', 'を']), obj(['アニメ', 'あにめ'])],
      variants: [V.kanaForKanji(['見']), V.hiraganaForKatakana()], forbidden: ['スマホでアニメを見ます。', 'スマホでアニメをみます。'], targets: [grammarId('te-iru'), v('sumaho')], hints: [],
    }, [{ input: 'スマホでアニメをみています', expect: 'VALID_VARIANT' }, { input: 'スマホでアニメをみます', expect: 'CONTEXT_MISMATCH' }]),
    choice(P, 'prova', 11, { type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o diálogo. Onde a Maria estuda?', options: ['em casa', 'na faculdade', 'na empresa', 'na escola'], targets: [uid('text-m2-12-onde')], skill: 'READING', text: 'text-m2-12-onde', hints: [] }),
  ],
};

// ---------- Assembly ----------

const lesson = (key: string, sequence: number, title: string, objectives: string[], items: string[], exs: AuthoredExercise[], prereq: string[]): LessonItem => ({
  ...base(key, title, SOURCES, { prerequisite_ids: prereq }), content_type: 'LESSON', module_code: 'M2', sequence, learning_objectives_pt: objectives,
  estimated_minutes: 30, content_item_ids: items, exercise_ids: exs.map((e) => e.def.id),
});

export function buildM2a() {
  const lessons = [
    lesson(L11, 11, 'Partícula と', ['Dizer com quem você faz algo: ともだちと行きました.', 'Ordenar と, に e を antes do verbo.'],
      [uid('text-m2-11-viagem'), grammarId('to-companion'), ...['kazoku', 'tomodachi', 'doko'].map(v)], L11_EX, [uid('exam-m1-final')]),
    lesson(L12, 12, 'Partícula で', ['Dizer onde a ação acontece: 大学でべんきょうします.', 'Dizer o meio: バスで行きます.', 'Distinguir に (para) e で (em).'],
      [uid('text-m2-12-onde'), grammarId('de-place-means'), ...['gakkou', 'kaisha', 'ie', 'jimu', 'hikouki', 'basu', 'pasokon', 'sumaho', 'yomimasu', 'hashirimasu'].map(v)], L12_EX, [uid(L11)]),
    lesson(L13, 13, 'Forma て', ['Formar a forma て dos grupos 1 e 5 e de する.', 'Lembrar a exceção 行く → 行って.'],
      [uid('text-m2-13-lista'), grammarId('te-form'), ...['kakimasu', 'oyogimasu', 'hanashimasu'].map(v)], L13_EX, [uid(L12)]),
    lesson(L14, 14, 'Soma de orações', ['Contar ações em sequência com a forma て.', 'Começar frases com そして e それから.'],
      [uid('text-m2-14-dia'), grammarId('te-sequence'), ...['aimasu', 'ofuro', 'takusan', 'pan', 'soshite', 'sorekara'].map(v)], L14_EX, [uid(L13)]),
    lesson(L15, 15, 'Gerúndio (ています)', ['Dizer o que está fazendo: 食べています.', 'Dizer o que estava fazendo: ていました.', 'Descrever estados: つかれています.'],
      [uid('text-m2-15-agora'), grammarId('te-iru'), ...['ima', 'tsukaremasu'].map(v)], L15_EX, [uid(L14)]),
  ];
  const exam: ExamDefinition = {
    ...base(P, 'Prova 2.1: tópicos 11 a 15', SOURCES, { prerequisite_ids: [uid(L15)] }),
    content_type: 'EXAM', exam_kind: 'MODULE_TEST', module_code: 'M2', internal_pass_threshold: 0.7,
    sections: [
      { section_id: 'vocab', section_kind: 'VOCABULARY', title_pt: 'Vocabulário e formas', time_limit_minutes: 5, exercise_ids: EXAM.vocab.map((e) => e.def.id), reported_separately: false },
      { section_id: 'grammar', section_kind: 'GRAMMAR_READING', title_pt: 'Gramática, frases e leitura', time_limit_minutes: 15, exercise_ids: EXAM.grammar.map((e) => e.def.id), reported_separately: false },
    ],
    official_score_disclaimer_pt: 'Prova interna do Michi. O mínimo de 70% por seção é uma regra do curso, não uma nota do JLPT.',
  };
  const exercises = [...L11_EX, ...L12_EX, ...L13_EX, ...L14_EX, ...L15_EX, ...EXAM.vocab, ...EXAM.grammar];
  return { lessons, exercises, exam, texts: TEXTS_M2A };
}
