// M1 topics 6–10 (verb groups, past ました, に, する, negatives) and the M1 final exam.
// Topics follow Nihongo Easy 1; the final exam follows the format of the book's "Prova de Revisão 1" (multiple choice,
// true/false, verb completion, translation; 30 min). All sentences and questions are original.
import type { ExamDefinition, LessonItem, TextItem } from '@michi/contract';
import { choice, q, text, typed } from './lessons.ts';
import { grammarId, kanjiId, vocabId as v } from './lexicon.ts';
import { SRC, V, base, clozeSlot, particleSlot, uid, type AuthoredExercise, type Case } from './lib.ts';

const SOURCES = [SRC.michi, SRC.nihongoEasy];
const OBJ = 'OBJECT_PARTICLE' as const;
const DEST = 'DESTINATION_PARTICLE' as const;
const TOPIC = 'TOPIC_PARTICLE' as const;
const obj = (before: [string, string?]) => particleSlot('obj', OBJ, ['を'], before, undefined, ['は', 'が', 'に']);
const dest = (before: [string, string?]) => particleSlot('dest', DEST, ['に'], before, undefined, ['を', 'で']);

// ---------- Texts ----------

export const TEXTS_M1C: TextItem[] = [
  text('text-m1-06-rotina', 'Situação: a rotina da Maria', 'SHORT_80',
    'マリアさんはあさ6じにおきます。コーヒーをのみます。よる11じにねます。',
    'マリアさんはあさろくじにおきます。コーヒーをのみます。よるじゅういちじにねます。',
    'A Maria acorda às 6 da manhã. Bebe café. Dorme às 11 da noite.',
    [q('q1', 'O que a Maria bebe de manhã?', ['café', 'chá', 'água'], 'コーヒーをのみます。'),
     q('q2', 'A que horas ela dorme?', ['às 11', 'às 6', 'às 10'], 'よる11じにねます。')]),
  text('text-m1-07-ontem', 'Situação: o que você fez ontem?', 'DIALOGUE',
    'たなか：きのうえいがを見ましたか。\nマリア：はい、見ました。たのしかったです。\nたなか：ばんごはんは。\nマリア：ラーメンを食べました。あしたはすしを食べます。',
    'たなか：きのうえいがをみましたか。\nマリア：はい、みました。たのしかったです。\nたなか：ばんごはんは。\nマリア：ラーメンをたべました。あしたはすしをたべます。',
    'Tanaka: Você assistiu ao filme ontem?\nMaria: Sim, assisti. Foi divertido.\nTanaka: E o jantar?\nMaria: Comi lámen. Amanhã vou comer sushi.',
    [q('q1', 'O que a Maria jantou ontem?', ['lámen', 'sushi', 'yakisoba'], 'ラーメンを食べました。'),
     q('q2', 'O que ela vai comer amanhã?', ['sushi', 'lámen', 'nada'], 'あしたはすしを食べます。')]),
  text('text-m1-08-sabado', 'Situação: os planos de sábado', 'DIALOGUE',
    'マリア：あしたうみに行きます。たなかさんは。\nたなか：わたしは9じに大学に行きます。\nマリア：そうですか。わたしはおかあさんに花をかいます。',
    'マリア：あしたうみにいきます。たなかさんは。\nたなか：わたしはくじにだいがくにいきます。\nマリア：そうですか。わたしはおかあさんにはなをかいます。',
    'Maria: Amanhã vou à praia. E você, Tanaka?\nTanaka: Eu vou para a faculdade às 9.\nMaria: Ah, é? Eu vou comprar flores para a minha mãe.',
    [q('q1', 'Para onde o Tanaka vai às 9?', ['para a faculdade', 'para a praia', 'para o Japão'], '9じに大学に行きます。'),
     q('q2', 'Para quem a Maria vai comprar flores?', ['para a mãe', 'para o pai', 'para o Tanaka'], 'おかあさんに花をかいます。')]),
  text('text-m1-09-estudo', 'Situação: estudar e trabalhar', 'DIALOGUE',
    'たなか：マリアさんはしごとをしますか。\nマリア：はい、あさしごとします。よる日本ごをべんきょうします。\nたなか：そうですか。わたしはよるうんどうをします。',
    'たなか：マリアさんはしごとをしますか。\nマリア：はい、あさしごとします。よるにほんごをべんきょうします。\nたなか：そうですか。わたしはよるうんどうをします。',
    'Tanaka: Você trabalha, Maria?\nMaria: Sim, trabalho de manhã. À noite estudo japonês.\nTanaka: Ah, é? Eu faço exercício à noite.',
    [q('q1', 'Quando a Maria estuda japonês?', ['à noite', 'de manhã', 'nunca'], 'よる日本ごをべんきょうします。'),
     q('q2', 'O que o Tanaka faz à noite?', ['exercício', 'trabalha', 'estuda'], 'わたしはよるうんどうをします。')]),
  text('text-m1-10-nao', 'Situação: nada deu certo', 'DIALOGUE',
    'たなか：きのうこうえんに行きましたか。\nマリア：いいえ、行きませんでした。さむかったです。\nたなか：きょうはさむくないですね。\nマリア：はい。でも、きょうはしごとです。',
    'たなか：きのうこうえんにいきましたか。\nマリア：いいえ、いきませんでした。さむかったです。\nたなか：きょうはさむくないですね。\nマリア：はい。でも、きょうはしごとです。',
    'Tanaka: Você foi ao parque ontem?\nMaria: Não, não fui. Estava frio.\nTanaka: Hoje não está frio, né?\nMaria: É. Mas hoje é dia de trabalho.',
    [q('q1', 'A Maria foi ao parque ontem?', ['não', 'sim', 'não diz'], 'いいえ、行きませんでした。'),
     q('q2', 'Por quê?', ['estava frio', 'estava quente', 'ela trabalhou'], 'さむかったです。')]),
];

const k = (n: number) => kanjiId(['山', '食', '見', '行', '花', '大'][n]!);

// ---------- Topic 6: verb groups ----------

const L6 = 'lesson-m1-06';
const L6_EX: AuthoredExercise[] = [
  choice(L6, 'guiado', 1, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Qual é a forma ます de のむ (beber)?', options: ['のみます', 'のむます', 'のめます', 'のまます'],
    targets: [grammarId('verb-groups'), v('nomimasu')], skill: 'GRAMMAR', hints: ['のむ é do grupo 5: o "u" final vira "i".'],
  }),
  choice(L6, 'guiado', 2, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'かえる (voltar) termina em る, mas é do grupo 5. Qual é a forma ます?', options: ['かえります', 'かえます', 'かえるます', 'かいます'],
    targets: [grammarId('verb-groups'), v('kaerimasu')], skill: 'GRAMMAR', hints: ['Grupo 5: る vira り.'],
  }),
  typed(L6, 'guiado', 3, {
    prompt_pt: 'Escreva a forma ます de かう (comprar).', answer: 'かいます', reading: 'かいます',
    forbidden: ['かうます', 'かえます'], targets: [grammarId('verb-groups'), v('kaimasu')],
    hints: ['かう é do grupo 5.', 'O う final vira い.', 'かい + ます.'],
  }, [{ input: 'かいます', expect: 'EXACT_MATCH' }, { input: 'かうます', expect: 'CONTEXT_MISMATCH' }]),
  typed(L6, 'livre', 1, {
    prompt_pt: 'Escreva em japonês: "Bebo água."', answer: 'みずをのみます。', reading: 'みずをのみます。',
    slots: [obj(['みず'])], variants: [V.alias('v-watashi', 'わたしはみずをのみます。', 'Também está certo com o assunto.')],
    forbidden: ['みずをのむ。', 'みずをたべます。', 'みずをのむます。'], targets: [grammarId('verb-groups'), v('mizu'), v('nomimasu')],
    hints: ['Água = みず.', 'のむ → のみます.', 'みずを…'],
  }, [
    { input: 'みずをのみます。', expect: 'EXACT_MATCH' },
    { input: 'わたしはみずをのみます', expect: 'VALID_VARIANT' },
    { input: 'みずがのみます', expect: 'PARTICLE_ERROR' },
    { input: 'みずをのむ', expect: 'CONTEXT_MISMATCH', note: 'forma de dicionário' },
  ]),
  typed(L6, 'livre', 2, {
    prompt_pt: 'Escreva em japonês: "Acordo de manhã."', answer: 'あさおきます。', reading: 'あさおきます。',
    variants: [V.alias('v-watashi', 'わたしはあさおきます。', 'Também está certo com o assunto.')],
    forbidden: ['あさおきる。', 'あさねます。', 'あさをおきます。'], targets: [grammarId('verb-groups'), v('asa'), v('okimasu')],
    hints: ['Manhã = あさ (sem partícula).', 'おきる é do grupo 1: おきます.'],
  }, [
    { input: 'あさおきます。', expect: 'EXACT_MATCH' },
    { input: 'わたしはあさおきます', expect: 'VALID_VARIANT' },
    { input: 'あさねます', expect: 'CONTEXT_MISMATCH', note: 'dormir, não acordar' },
    { input: 'あさをおきます', expect: 'CONTEXT_MISMATCH', note: 'あさ não leva を' },
  ]),
  typed(L6, 'producao', 1, {
    prompt_pt: 'Escreva em japonês: "Compro um livro."', answer: '本をかいます。', reading: 'ほんをかいます。',
    slots: [obj(['本', 'ほん'])], variants: [V.kanaForKanji(['本']), V.alias('v-watashi', 'わたしは本をかいます。', 'Também está certo com o assunto.')],
    forbidden: ['本をかう。', 'ほんをかう。', '本をかうます。', 'ほんをかうます。'], targets: [grammarId('verb-groups'), v('kaimasu'), v('hon')],
    hints: ['Livro = 本.', 'かう → かいます.'],
  }, [
    { input: '本をかいます。', expect: 'EXACT_MATCH' },
    { input: 'ほんをかいます', expect: 'VALID_VARIANT' },
    { input: 'ほんをかうます', expect: 'CONTEXT_MISMATCH', note: 'não trocou o "u"' },
    { input: 'ほんはかいます', expect: 'PARTICLE_ERROR' },
  ]),
  typed(L6, 'producao', 2, {
    prompt_pt: 'Escreva em japonês: "Durmo à noite."', answer: 'よるねます。', reading: 'よるねます。',
    variants: [V.alias('v-watashi', 'わたしはよるねます。', 'Também está certo com o assunto.')],
    forbidden: ['よるねる。', 'よるおきます。', 'よるをねます。'], targets: [grammarId('verb-groups'), v('yoru'), v('nemasu')],
    hints: ['Noite = よる.', 'ねる → ねます.'],
  }, [
    { input: 'よるねます。', expect: 'EXACT_MATCH' },
    { input: 'よるおきます', expect: 'CONTEXT_MISMATCH' },
  ]),
  typed(L6, 'producao', 3, {
    prompt_pt: 'Escreva em japonês: "Volto para casa à noite." (para casa = うちに)', answer: 'よるうちにかえります。', reading: 'よるうちにかえります。',
    variants: [V.alias('v-watashi', 'わたしはよるうちにかえります。', 'Também está certo com o assunto.')],
    forbidden: ['よるうちにかえます。', 'よるうちにかえる。', 'よるうちをかえります。'], targets: [grammarId('verb-groups'), v('kaerimasu')],
    hints: ['うちに = para casa.', 'かえる é grupo 5: かえります.'],
  }, [
    { input: 'よるうちにかえります。', expect: 'EXACT_MATCH' },
    { input: 'よるうちにかえます', expect: 'CONTEXT_MISMATCH', note: 'tratou かえる como grupo 1' },
  ]),
  choice(L6, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o texto. O que a Maria bebe de manhã?', options: ['café', 'chá', 'água', 'nada'],
    targets: [uid('text-m1-06-rotina')], skill: 'READING', text: 'text-m1-06-rotina', hints: ['Procure のみます.'],
  }),
];

// ---------- Topic 7: present/future and past ----------

const L7 = 'lesson-m1-07';
const reading = (n: number, kanji: string, answer: string, targets: string[], wrong: Case) =>
  typed(L7, 'guiado', n, { type: 'KANJI_READING', prompt_pt: 'Como se lê?', prompt_ja: kanji, answer, reading: answer, targets, hints: ['Kanji novo desta lição.'] },
    [{ input: answer, expect: 'EXACT_MATCH' }, wrong]);
const L7_EX: AuthoredExercise[] = [
  reading(1, '食べます', 'たべます', [k(1), v('tabemasu')], { input: 'しょくべます', expect: 'READING_ERROR', note: 'leitura chinesa' }),
  reading(2, '行きます', 'いきます', [k(3), v('ikimasu')], { input: 'こうきます', expect: 'READING_ERROR' }),
  typed(L7, 'guiado', 3, {
    prompt_pt: 'Passe para o passado: のみます.', answer: 'のみました', reading: 'のみました',
    forbidden: ['のみます', 'のむました'], targets: [grammarId('masu-past'), v('nomimasu')],
    hints: ['ます vira ました.'],
  }, [{ input: 'のみました', expect: 'EXACT_MATCH' }, { input: 'のみます', expect: 'CONTEXT_MISMATCH' }]),
  typed(L7, 'livre', 1, {
    prompt_pt: 'Escreva em japonês: "Comi sushi."', answer: 'すしを食べました。', reading: 'すしをたべました。',
    slots: [obj(['すし'])], variants: [V.kanaForKanji(['食']), V.alias('v-watashi', 'わたしはすしを食べました。', 'Também está certo com o assunto.')],
    forbidden: ['すしを食べます。', 'すしをたべます。'], targets: [grammarId('masu-past'), v('tabemasu')],
    hints: ['Passado: ました.', '食べ + ました.'],
  }, [
    { input: 'すしを食べました。', expect: 'EXACT_MATCH' },
    { input: 'すしをたべました', expect: 'VALID_VARIANT', note: 'kana' },
    { input: 'すしをたべます', expect: 'CONTEXT_MISMATCH', note: 'presente' },
    { input: 'すしがたべました', expect: 'PARTICLE_ERROR' },
  ]),
  typed(L7, 'livre', 2, {
    prompt_pt: 'Escreva em japonês: "Ontem assisti anime."', answer: 'きのうアニメを見ました。', reading: 'きのうアニメをみました。',
    slots: [obj(['アニメ', 'あにめ'])],
    variants: [V.kanaForKanji(['見']), V.hiraganaForKatakana(), V.alias('v-watashi', 'わたしはきのうアニメを見ました。', 'Também está certo com o assunto.'), V.alias('v-watashi2', 'きのうわたしはアニメを見ました。', 'Também está certo com o assunto.')],
    forbidden: ['きのうアニメを見ます。', 'きのうアニメをみます。'], targets: [grammarId('masu-past'), v('mimasu'), v('kinou')],
    hints: ['Ontem = きのう, no começo.', '見ます → 見ました.'],
  }, [
    { input: 'きのうアニメを見ました。', expect: 'EXACT_MATCH' },
    { input: 'きのうあにめをみました', expect: 'VALID_VARIANT' },
    { input: 'きのうアニメをみます', expect: 'CONTEXT_MISMATCH', note: 'きのう pede passado' },
  ]),
  typed(L7, 'producao', 1, {
    prompt_pt: 'Escreva em japonês: "Amanhã vou comprar um carro."', answer: 'あしたくるまをかいます。', reading: 'あしたくるまをかいます。',
    slots: [obj(['くるま'])], variants: [V.alias('v-watashi', 'わたしはあしたくるまをかいます。', 'Também está certo com o assunto.')],
    forbidden: ['あしたくるまをかいました。', 'あしたにくるまをかいます。'], targets: [grammarId('masu-past'), v('ashita'), v('kaimasu')],
    hints: ['Futuro usa a mesma forma ます.', 'あした sem に.'],
  }, [
    { input: 'あしたくるまをかいます。', expect: 'EXACT_MATCH' },
    { input: 'あしたくるまをかいました', expect: 'CONTEXT_MISMATCH', note: 'passado com あした' },
    { input: 'あしたにくるまをかいます', expect: 'CONTEXT_MISMATCH', note: 'あした não leva に' },
  ]),
  typed(L7, 'producao', 2, {
    prompt_pt: 'Escreva em japonês: "Acordei de manhã."', answer: 'あさおきました。', reading: 'あさおきました。',
    variants: [V.alias('v-watashi', 'わたしはあさおきました。', 'Também está certo com o assunto.')],
    forbidden: ['あさおきます。', 'あさねました。'], targets: [grammarId('masu-past'), v('okimasu')],
    hints: ['おきます → おきました.'],
  }, [{ input: 'あさおきました。', expect: 'EXACT_MATCH' }, { input: 'あさおきます', expect: 'CONTEXT_MISMATCH' }]),
  typed(L7, 'producao', 3, {
    prompt_pt: 'Escreva em japonês: "Bebi chá do Japão."', answer: '日本のおちゃをのみました。', reading: 'にほんのおちゃをのみました。',
    slots: [particleSlot('poss', 'POSSESSIVE_PARTICLE', ['の'], ['日本', 'にほん'], undefined, ['は', 'が']), obj(['おちゃ'])],
    variants: [V.kanaForKanji(['日', '本'])], forbidden: ['日本のおちゃをのみます。', 'にほんのおちゃをのみます。'],
    targets: [grammarId('masu-past'), grammarId('no-possessive'), v('ocha')],
    hints: ['Chá do Japão = 日本のおちゃ.', 'のみます → のみました.'],
  }, [
    { input: '日本のおちゃをのみました。', expect: 'EXACT_MATCH' },
    { input: 'にほんのおちゃをのみました', expect: 'VALID_VARIANT' },
    { input: 'にほんのおちゃをのみます', expect: 'CONTEXT_MISMATCH' },
  ]),
  choice(L7, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o diálogo. O que a Maria vai comer amanhã?', options: ['sushi', 'lámen', 'yakisoba', 'nada'],
    targets: [uid('text-m1-07-ontem')], skill: 'READING', text: 'text-m1-07-ontem', hints: ['Procure あした.'],
  }),
];

// ---------- Topic 8: に ----------

const L8 = 'lesson-m1-08';
const L8_EX: AuthoredExercise[] = [
  typed(L8, 'guiado', 1, { type: 'KANJI_READING', prompt_pt: 'Como se lê?', prompt_ja: '大学', answer: 'だいがく', reading: 'だいがく', targets: [k(5), v('daigaku')], hints: ['Significa "faculdade".', '大 = だい, 学 = がく.'] },
    [{ input: 'だいがく', expect: 'EXACT_MATCH' }, { input: 'おおがく', expect: 'READING_ERROR' }]),
  typed(L8, 'guiado', 2, { type: 'KANJI_READING', prompt_pt: 'Como se lê?', prompt_ja: '花', answer: 'はな', reading: 'はな', targets: [k(4), v('hana')], hints: ['Significa "flor".'] },
    [{ input: 'はな', expect: 'EXACT_MATCH' }, { input: 'か', expect: 'READING_ERROR' }]),
  typed(L8, 'guiado', 3, {
    type: 'PARTICLE_CLOZE', prompt_pt: 'Complete: "Vou para a praia."', prompt_ja: 'うみ（　）行きます。', answer: 'に', reading: 'に',
    slots: [clozeSlot('dest', DEST, ['に'], ['を', 'で', 'は'])], targets: [grammarId('ni-dest-time')],
    hints: ['A partícula aponta para onde se vai.', 'É に.'],
  }, [{ input: 'に', expect: 'EXACT_MATCH' }, { input: 'を', expect: 'PARTICLE_ERROR' }]),
  choice(L8, 'guiado', 4, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Qual frase está certa?', options: ['8じにおきます。', 'あしたにおきます。', '8じをおきます。', '8じでおきます。'],
    targets: [grammarId('ni-dest-time')], skill: 'GRAMMAR', hints: ['Hora exata leva に; あした não leva nada.'],
  }),
  typed(L8, 'livre', 1, {
    prompt_pt: 'Escreva em japonês: "Fui para a faculdade."', answer: '大学に行きました。', reading: 'だいがくにいきました。',
    slots: [dest(['大学', 'だいがく'])], variants: [V.kanaForKanji(['大', '学', '行']), V.alias('v-watashi', 'わたしは大学に行きました。', 'Também está certo com o assunto.')],
    forbidden: ['大学に行きます。', 'だいがくにいきます。'], targets: [grammarId('ni-dest-time'), v('daigaku'), v('ikimasu')],
    hints: ['Faculdade = 大学.', 'Destino + に + 行きました.'],
  }, [
    { input: '大学に行きました。', expect: 'EXACT_MATCH' },
    { input: 'だいがくにいきました', expect: 'VALID_VARIANT' },
    { input: 'だいがくをいきました', expect: 'PARTICLE_ERROR' },
    { input: 'だいがくにいきます', expect: 'CONTEXT_MISMATCH', note: 'presente' },
  ]),
  typed(L8, 'livre', 2, {
    prompt_pt: 'Escreva em japonês: "Acordo às 8." (use o número 8)', answer: '8じにおきます。', reading: 'はちじにおきます。',
    variants: [V.alias('v-kana', 'はちじにおきます。', 'Por extenso também está certo.'), V.alias('v-kanji', '8時におきます。', 'Com o kanji 時 também está certo.'), V.alias('v-watashi', 'わたしは8じにおきます。', 'Também está certo com o assunto.')],
    forbidden: ['8じをおきます。', '8じでおきます。', '8じにねます。', '8じおきます。'], targets: [grammarId('ni-dest-time'), v('ji'), v('okimasu')],
    hints: ['Hora: 8じ.', 'Hora exata + に.', '8じに…'],
  }, [
    { input: '8じにおきます。', expect: 'EXACT_MATCH' },
    { input: '８じにおきます', expect: 'EXACT_MATCH', note: 'número de largura cheia' },
    { input: 'はちじにおきます', expect: 'VALID_VARIANT' },
    { input: '8じでおきます', expect: 'CONTEXT_MISMATCH' },
    { input: '8じおきます', expect: 'CONTEXT_MISMATCH', note: 'faltou に' },
  ]),
  typed(L8, 'producao', 1, {
    prompt_pt: 'Escreva em japonês: "Ontem dormi às 11."', answer: 'きのう11じにねました。', reading: 'きのうじゅういちじにねました。',
    variants: [V.alias('v-kana', 'きのうじゅういちじにねました。', 'Por extenso também está certo.'), V.alias('v-wa', 'きのうは11じにねました。', 'Com は depois de きのう também está certo.'), V.alias('v-kanji', 'きのう11時にねました。', 'Com o kanji 時 também está certo.')],
    forbidden: ['きのう11じにねます。', 'きのう11じでねました。', 'きのう11じねました。'], targets: [grammarId('ni-dest-time'), v('nemasu')],
    hints: ['Ontem no começo: きのう.', '11じに + ねました.'],
  }, [
    { input: 'きのう11じにねました。', expect: 'EXACT_MATCH' },
    { input: 'きのうは11じにねました', expect: 'VALID_VARIANT' },
    { input: 'きのう11じにねます', expect: 'CONTEXT_MISMATCH' },
  ]),
  typed(L8, 'producao', 2, {
    prompt_pt: 'Escreva em japonês: "Comprei flores para a minha mãe."', answer: 'おかあさんに花をかいました。', reading: 'おかあさんにはなをかいました。',
    slots: [obj(['花', 'はな'])], variants: [V.kanaForKanji(['花'])],
    forbidden: ['おかあさんに花をかいます。', 'おかあさんにはなをかいます。', 'おかあさんを花にかいました。'], targets: [grammarId('ni-dest-time'), v('okaasan'), v('hana')],
    hints: ['Para quem: おかあさんに.', 'O que: 花を.', 'かいました no fim.'],
  }, [
    { input: 'おかあさんに花をかいました。', expect: 'EXACT_MATCH' },
    { input: 'おかあさんにはなをかいました', expect: 'VALID_VARIANT' },
    { input: 'おかあさんにはなをかいます', expect: 'CONTEXT_MISMATCH' },
  ]),
  typed(L8, 'producao', 3, {
    prompt_pt: 'Escreva em japonês: "Vou para a faculdade às 9."', answer: '9じに大学に行きます。', reading: 'くじにだいがくにいきます。',
    slots: [dest(['大学', 'だいがく'])],
    variants: [V.kanaForKanji(['大', '学', '行']), V.alias('v-extenso', 'くじにだいがくにいきます。', 'Por extenso também está certo.'), V.alias('v-kana9', '9じにだいがくにいきます。', 'Em kana também está certo enquanto você aprende estes kanji.'), V.alias('v-ordem', '大学に9じに行きます。', 'Também está certo, mas o tempo costuma vir antes.')],
    forbidden: ['9じに大学に行きました。', '9じにだいがくにいきました。', '9じに大学を行きます。'], targets: [grammarId('ni-dest-time'), v('daigaku')],
    hints: ['Tempo primeiro: 9じに.', 'Depois o destino: 大学に.'],
  }, [
    { input: '9じに大学に行きます。', expect: 'EXACT_MATCH' },
    { input: '9じにだいがくにいきます', expect: 'VALID_VARIANT' },
    { input: '9じにだいがくをいきます', expect: 'PARTICLE_ERROR' },
  ]),
  choice(L8, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o diálogo. Para onde o Tanaka vai às 9?', options: ['para a faculdade', 'para a praia', 'para o Japão', 'para casa'],
    targets: [uid('text-m1-08-sabado')], skill: 'READING', text: 'text-m1-08-sabado', hints: ['Procure 9じに.'],
  }),
];

// ---------- Topic 9: する ----------

const L9 = 'lesson-m1-09';
const L9_EX: AuthoredExercise[] = [
  choice(L9, 'guiado', 1, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Qual é o passado de します?', options: ['しました', 'すました', 'しまして', 'しますた'],
    targets: [grammarId('suru'), v('shimasu')], skill: 'GRAMMAR', hints: ['ます → ました.'],
  }),
  choice(L9, 'guiado', 2, {
    type: 'VOCABULARY_CONTEXT', prompt_pt: 'Qual quer dizer "viajar"?', options: ['りょこうします', 'しごとします', 'べんきょうします', 'うんどうします'],
    targets: [v('ryokou')], skill: 'MEANING', hints: ['Viagem = りょこう.'],
  }),
  typed(L9, 'guiado', 3, {
    type: 'PARTICLE_CLOZE', prompt_pt: 'Complete: "Estudo japonês."', prompt_ja: '日本ご（　）べんきょうします。', answer: 'を', reading: 'を',
    slots: [clozeSlot('obj', OBJ, ['を'], ['に', 'は', 'が'])], targets: [grammarId('suru')],
    hints: ['O que se estuda é o objeto.'],
  }, [{ input: 'を', expect: 'EXACT_MATCH' }, { input: 'に', expect: 'PARTICLE_ERROR' }]),
  typed(L9, 'livre', 1, {
    prompt_pt: 'Escreva em japonês: "Fiz a lição de casa."', answer: 'しゅくだいをしました。', reading: 'しゅくだいをしました。',
    slots: [obj(['しゅくだい'])], forbidden: ['しゅくだいをします。', 'しゅくだいをすました。'], targets: [grammarId('suru'), v('shukudai')],
    hints: ['Lição de casa = しゅくだい.', 'します → しました.'],
  }, [
    { input: 'しゅくだいをしました。', expect: 'EXACT_MATCH' },
    { input: 'しゅくだいをします', expect: 'CONTEXT_MISMATCH' },
    { input: 'しゅくだいがしました', expect: 'PARTICLE_ERROR' },
  ]),
  typed(L9, 'livre', 2, {
    prompt_pt: 'Escreva em japonês: "Estudo japonês."', answer: '日本ごをべんきょうします。', reading: 'にほんごをべんきょうします。',
    slots: [obj(['日本ご', 'にほんご'])],
    variants: [V.kanaForKanji(['日', '本']), V.alias('v-go', '日本語をべんきょうします。', 'Com o kanji 語 também está certo.'), V.alias('v-watashi', 'わたしは日本ごをべんきょうします。', 'Também está certo com o assunto.')],
    forbidden: ['日本ごをべんきょうしました。', 'にほんごをべんきょうしました。'], targets: [grammarId('suru'), v('nihongo'), v('benkyou')],
    hints: ['Japonês (língua) = 日本ご.', '…をべんきょうします.'],
  }, [
    { input: '日本ごをべんきょうします。', expect: 'EXACT_MATCH' },
    { input: 'にほんごをべんきょうします', expect: 'VALID_VARIANT' },
    { input: '日本語をべんきょうします', expect: 'VALID_VARIANT' },
    { input: 'にほんごをべんきょうしました', expect: 'CONTEXT_MISMATCH' },
  ]),
  typed(L9, 'producao', 1, {
    prompt_pt: 'Escreva em japonês: "Ontem trabalhei."', answer: 'きのうしごとしました。', reading: 'きのうしごとしました。',
    variants: [V.alias('v-wa', 'きのうはしごとしました。', 'Com は depois de きのう também está certo.'), V.alias('v-wo', 'きのうしごとをしました。', 'しごとをしました também está certo.')],
    forbidden: ['きのうしごとします。', 'きのうにしごとしました。'], targets: [grammarId('suru'), v('shigoto')],
    hints: ['Trabalhar = しごとします.', 'Passado: しました.'],
  }, [
    { input: 'きのうしごとしました。', expect: 'EXACT_MATCH' },
    { input: 'きのうはしごとしました', expect: 'VALID_VARIANT' },
    { input: 'きのうしごとします', expect: 'CONTEXT_MISMATCH' },
  ]),
  typed(L9, 'producao', 2, {
    prompt_pt: 'Escreva em japonês: "Viajei para o Japão."', answer: '日本にりょこうしました。', reading: 'にほんにりょこうしました。',
    variants: [V.kanaForKanji(['日', '本']), V.alias('v-wo', '日本をりょこうしました。', 'Com を (viajar pelo Japão) também está certo.'), V.alias('v-wo-k', 'にほんをりょこうしました。', 'Com を (viajar pelo Japão) também está certo.')],
    forbidden: ['日本にりょこうします。', 'にほんにりょこうします。', '日本でりょこうしました。', 'にほんでりょこうしました。'], targets: [grammarId('suru'), grammarId('ni-dest-time'), v('ryokou')],
    hints: ['Destino + に.', 'りょこうしました.'],
  }, [
    { input: '日本にりょこうしました。', expect: 'EXACT_MATCH' },
    { input: 'にほんにりょこうしました', expect: 'VALID_VARIANT' },
    { input: 'にほんをりょこうしました', expect: 'VALID_VARIANT', note: 'viajar pelo Japão' },
    { input: 'にほんでりょこうしました', expect: 'CONTEXT_MISMATCH' },
  ]),
  typed(L9, 'producao', 3, {
    prompt_pt: 'Escreva em japonês: "Faço exercício de manhã."', answer: 'あさうんどうをします。', reading: 'あさうんどうをします。',
    slots: [obj(['うんどう'])],
    variants: [V.alias('v-suru', 'あさうんどうします。', 'うんどうします também está certo.'), V.alias('v-watashi', 'わたしはあさうんどうをします。', 'Também está certo com o assunto.')],
    forbidden: ['あさうんどうをしました。'], targets: [grammarId('suru'), v('undou')],
    hints: ['Exercício = うんどう.', 'あさ + うんどうを + します.'],
  }, [
    { input: 'あさうんどうをします。', expect: 'EXACT_MATCH' },
    { input: 'あさうんどうします', expect: 'VALID_VARIANT' },
    { input: 'あさうんどうをしました', expect: 'CONTEXT_MISMATCH' },
  ]),
  choice(L9, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o diálogo. Quando a Maria estuda japonês?', options: ['à noite', 'de manhã', 'no almoço', 'nunca'],
    targets: [uid('text-m1-09-estudo')], skill: 'READING', text: 'text-m1-09-estudo', hints: ['Procure べんきょうします.'],
  }),
];

// ---------- Topic 10: negatives ----------

const L10 = 'lesson-m1-10';
const L10_EX: AuthoredExercise[] = [
  choice(L10, 'guiado', 1, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Qual é o negativo de たかいです?', options: ['たかくないです', 'たかいくないです', 'たかいません', 'たかいじゃないです'],
    targets: [grammarId('negatives')], skill: 'GRAMMAR', hints: ['Tire o い e ponha くない.'],
  }),
  choice(L10, 'guiado', 2, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Como se diz "não comi"?', options: ['たべませんでした', 'たべません', 'たべなかったです', 'たべましたない'],
    targets: [grammarId('negatives')], skill: 'GRAMMAR', hints: ['ません + でした.'],
  }),
  typed(L10, 'guiado', 3, {
    prompt_pt: 'Negue: いいです (é bom).', answer: 'よくないです', reading: 'よくないです',
    forbidden: ['いくないです', 'いいくないです', 'いいじゃないです'], targets: [grammarId('negatives'), v('ii')],
    hints: ['いい é irregular.', 'Use よい: よ + くないです.'],
  }, [{ input: 'よくないです', expect: 'EXACT_MATCH' }, { input: 'いくないです', expect: 'CONTEXT_MISMATCH' }]),
  typed(L10, 'livre', 1, {
    prompt_pt: 'Escreva em japonês: "Hoje não está frio."', answer: 'きょうはさむくないです。', reading: 'きょうはさむくないです。',
    slots: [particleSlot('topic', TOPIC, ['は'], ['きょう'], undefined, ['が', 'を'])],
    forbidden: ['きょうはさむいくないです。', 'きょうはさむくなかったです。', 'きょうはさむいです。', 'きょうはさむいじゃないです。'],
    targets: [grammarId('negatives'), v('samui')],
    hints: ['さむい → さむくない.', 'きょうは…です。'],
  }, [
    { input: 'きょうはさむくないです。', expect: 'EXACT_MATCH' },
    { input: 'きょうはさむいくないです', expect: 'CONTEXT_MISMATCH', note: 'o い não saiu' },
    { input: 'きょうはさむくなかったです', expect: 'CONTEXT_MISMATCH', note: 'passado' },
  ]),
  typed(L10, 'livre', 2, {
    prompt_pt: 'Escreva em japonês: "Não como wasabi."', answer: 'わさびを食べません。', reading: 'わさびをたべません。',
    slots: [obj(['わさび'])], variants: [V.kanaForKanji(['食']), V.alias('v-watashi', 'わたしはわさびを食べません。', 'Também está certo com o assunto.')],
    forbidden: ['わさびを食べませんです。', 'わさびをたべませんです。', 'わさびを食べます。', 'わさびをたべます。', 'わさびを食べませんでした。', 'わさびをたべませんでした。'],
    targets: [grammarId('negatives'), v('wasabi'), v('tabemasu')],
    hints: ['たべます → たべません.', 'ません já é educado: sem です.'],
  }, [
    { input: 'わさびを食べません。', expect: 'EXACT_MATCH' },
    { input: 'わさびをたべません', expect: 'VALID_VARIANT' },
    { input: 'わさびをたべませんです', expect: 'CONTEXT_MISMATCH' },
    { input: 'わさびをたべます', expect: 'CONTEXT_MISMATCH' },
  ]),
  typed(L10, 'producao', 1, {
    prompt_pt: 'Escreva em japonês: "Não estudei inglês."', answer: 'えいごをべんきょうしませんでした。', reading: 'えいごをべんきょうしませんでした。',
    slots: [obj(['えいご'])], forbidden: ['えいごをべんきょうしません。', 'えいごをべんきょうしました。'],
    targets: [grammarId('negatives'), grammarId('suru'), v('eigo')],
    hints: ['Inglês = えいご.', 'しません + でした.'],
  }, [
    { input: 'えいごをべんきょうしませんでした。', expect: 'EXACT_MATCH' },
    { input: 'えいごをべんきょうしません', expect: 'CONTEXT_MISMATCH', note: 'faltou o passado' },
  ]),
  typed(L10, 'producao', 2, {
    prompt_pt: 'Escreva em japonês: "Ontem não fui ao parque."', answer: 'きのうこうえんに行きませんでした。', reading: 'きのうこうえんにいきませんでした。',
    slots: [dest(['こうえん'])], variants: [V.kanaForKanji(['行']), V.alias('v-wa', 'きのうはこうえんに行きませんでした。', 'Com は depois de きのう também está certo.')],
    forbidden: ['きのうこうえんに行きません。', 'きのうこうえんにいきません。', 'きのうこうえんに行きました。', 'きのうこうえんにいきました。'],
    targets: [grammarId('negatives'), v('kouen'), v('ikimasu')],
    hints: ['Parque = こうえん.', '行きません + でした.'],
  }, [
    { input: 'きのうこうえんに行きませんでした。', expect: 'EXACT_MATCH' },
    { input: 'きのうこうえんにいきませんでした', expect: 'VALID_VARIANT' },
    { input: 'きのうこうえんにいきません', expect: 'CONTEXT_MISMATCH' },
    { input: 'きのうこうえんをいきませんでした', expect: 'PARTICLE_ERROR' },
  ]),
  typed(L10, 'producao', 3, {
    prompt_pt: 'Escreva em japonês: "O anime de hoje não foi divertido."', answer: 'きょうのアニメはたのしくなかったです。', reading: 'きょうのアニメはたのしくなかったです。',
    slots: [particleSlot('poss', 'POSSESSIVE_PARTICLE', ['の'], ['きょう'], undefined, ['は', 'が']), particleSlot('topic', TOPIC, ['は'], ['アニメ', 'あにめ'], undefined, ['が', 'を'])],
    variants: [V.hiraganaForKatakana()], forbidden: ['きょうのアニメはたのしくないです。', 'きょうのアニメはたのしいくなかったです。', 'きょうのアニメはたのしかったです。'],
    targets: [grammarId('negatives'), v('anime'), v('tanoshii')],
    hints: ['Negativo passado: くなかった.', 'たのしい → たのしくなかったです.'],
  }, [
    { input: 'きょうのアニメはたのしくなかったです。', expect: 'EXACT_MATCH' },
    { input: 'きょうのあにめはたのしくなかったです', expect: 'VALID_VARIANT' },
    { input: 'きょうのアニメはたのしくないです', expect: 'CONTEXT_MISMATCH', note: 'presente' },
  ]),
  choice(L10, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o diálogo. Por que a Maria não foi ao parque?', options: ['estava frio', 'estava quente', 'ela trabalhou', 'ela dormiu'],
    targets: [uid('text-m1-10-nao')], skill: 'READING', text: 'text-m1-10-nao', hints: ['Veja a frase depois de 行きませんでした.'],
  }),
];

// ---------- Final exam (format of the book's Prova de Revisão 1) ----------

const P = 'exam-m1-final';
const tf = (n: number, statement: string, correct: 'Verdadeiro' | 'Falso', targets: string[]) =>
  choice(P, 'prova', n, { type: 'GRAMMAR_SELECTION', prompt_pt: `Verdadeiro ou falso? ${statement}`, options: correct === 'Verdadeiro' ? ['Verdadeiro', 'Falso'] : ['Falso', 'Verdadeiro'], targets, skill: 'GRAMMAR', hints: [] });
const conj = (n: number, sentence: string, pt: string, answer: string, wrong: string[], targets: string[], cases: Case[]) =>
  typed(P, 'prova', n, { prompt_pt: `Complete com a forma certa do verbo ou adjetivo entre parênteses. (${pt})`, prompt_ja: sentence, answer, reading: answer, forbidden: wrong, targets, hints: [] }, cases);

const EXAM = {
  mc: [
    choice(P, 'prova', 1, { type: 'GRAMMAR_SELECTION', prompt_pt: 'Qual partícula marca o objeto do verbo?', options: ['を', 'は', 'の', 'に'], targets: [grammarId('wo-verb')], skill: 'GRAMMAR', hints: [] }),
    choice(P, 'prova', 2, { type: 'GRAMMAR_SELECTION', prompt_pt: 'Como se diz "A praia é divertida"?', options: ['うみはたのしいです。', 'たのしいはうみです。', 'うみはたのしくないです。', 'うみをたのしいです。'], targets: [grammarId('wa-desu')], skill: 'GRAMMAR', hints: [] }),
    choice(P, 'prova', 3, { type: 'GRAMMAR_SELECTION', prompt_pt: 'Qual é o negativo de のみます?', options: ['のみません', 'のみました', 'のむ', 'のみませんです'], targets: [grammarId('negatives')], skill: 'GRAMMAR', hints: [] }),
    choice(P, 'prova', 4, { type: 'GRAMMAR_SELECTION', prompt_pt: 'Em qual frase a hora está certa?', options: ['7じにおきます。', '7じをおきます。', '7じでおきます。', '7じがおきます。'], targets: [grammarId('ni-dest-time')], skill: 'GRAMMAR', hints: [] }),
    choice(P, 'prova', 5, { type: 'GRAMMAR_SELECTION', prompt_pt: 'Qual é o passado de いいです?', options: ['よかったです', 'いかったです', 'いいでした', 'よくないです'], targets: [grammarId('i-adj-past')], skill: 'GRAMMAR', hints: [] }),
  ],
  tf: [
    tf(6, 'A partícula の liga dois substantivos, como em わたしの本.', 'Verdadeiro', [grammarId('no-possessive')]),
    tf(7, 'します quer dizer "beber".', 'Falso', [v('shimasu')]),
    tf(8, 'かえる (voltar) é um verbo do grupo 5: かえります.', 'Verdadeiro', [grammarId('verb-groups')]),
    tf(9, 'あした (amanhã) sempre leva に: あしたに行きます.', 'Falso', [grammarId('ni-dest-time')]),
    tf(10, 'O passado de 見ます é 見ました.', 'Verdadeiro', [grammarId('masu-past')]),
  ],
  conj: [
    conj(11, 'マリアさんはやきそばを（たべる）。', 'A Maria come yakisoba.', 'たべます', ['たべる', 'たべました'], [grammarId('verb-groups')], [{ input: 'たべます', expect: 'EXACT_MATCH' }]),
    conj(12, 'きのうえいがを（みる）。', 'Ontem assisti a um filme.', 'みました', ['みます', 'みる'], [grammarId('masu-past')], [{ input: 'みました', expect: 'EXACT_MATCH' }, { input: 'みます', expect: 'CONTEXT_MISMATCH' }]),
    conj(13, 'あしたうみに（いく）。', 'Amanhã vou para a praia.', 'いきます', ['いきました', 'いく', 'いくます'], [grammarId('verb-groups')], [{ input: 'いきます', expect: 'EXACT_MATCH' }, { input: 'いくます', expect: 'CONTEXT_MISMATCH' }]),
    conj(14, 'きのうのばんごはんは（おいしい）。', 'O jantar de ontem estava gostoso.', 'おいしかったです', ['おいしいでした', 'おいしいです'], [grammarId('i-adj-past')], [{ input: 'おいしかったです', expect: 'EXACT_MATCH' }, { input: 'おいしいでした', expect: 'CONTEXT_MISMATCH' }]),
    conj(15, 'きょうは（あつい）。', 'Hoje não está quente.', 'あつくないです', ['あついくないです', 'あつくなかったです', 'あついです'], [grammarId('negatives')], [{ input: 'あつくないです', expect: 'EXACT_MATCH' }, { input: 'あついくないです', expect: 'CONTEXT_MISMATCH' }]),
  ],
  trad: [
    typed(P, 'prova', 16, {
      prompt_pt: 'Traduza: "Ontem eu comi yakisoba."', answer: 'きのうやきそばを食べました。', reading: 'きのうやきそばをたべました。',
      slots: [obj(['やきそば'])], variants: [V.kanaForKanji(['食']), V.alias('v-w1', 'わたしはきのうやきそばを食べました。', 'Com o assunto também está certo.'), V.alias('v-w2', 'きのうわたしはやきそばを食べました。', 'Com o assunto também está certo.'), V.alias('v-w1k', 'わたしはきのうやきそばをたべました。', 'Com o assunto também está certo.'), V.alias('v-w2k', 'きのうわたしはやきそばをたべました。', 'Com o assunto também está certo.')],
      forbidden: ['きのうやきそばを食べます。', 'きのうやきそばをたべます。'], targets: [grammarId('masu-past')], hints: [],
    }, [{ input: 'きのうやきそばをたべました', expect: 'VALID_VARIANT' }, { input: 'わたしはきのうやきそばをたべました', expect: 'VALID_VARIANT' }, { input: 'きのうやきそばをたべます', expect: 'CONTEXT_MISMATCH' }]),
    typed(P, 'prova', 17, {
      prompt_pt: 'Traduza: "O livro do Tanaka é barato."', answer: 'たなかさんの本はやすいです。', reading: 'たなかさんのほんはやすいです。',
      slots: [particleSlot('poss', 'POSSESSIVE_PARTICLE', ['の'], ['たなかさん'], undefined, ['は', 'が']), particleSlot('topic', TOPIC, ['は'], ['本', 'ほん'], ['やすい'], ['が', 'を'], true)],
      variants: [V.kanaForKanji(['本'])], forbidden: ['たなかさんの本はたかいです。', 'たなかさんのほんはたかいです。'], targets: [grammarId('no-possessive')], hints: [],
    }, [{ input: 'たなかさんのほんはやすいです', expect: 'VALID_VARIANT' }, { input: 'たなかさんのほんがやすいです', expect: 'PARTICLE_ERROR' }]),
    typed(P, 'prova', 18, {
      prompt_pt: 'Traduza: "Hoje eu vou para a praia."', answer: 'きょううみに行きます。', reading: 'きょううみにいきます。',
      slots: [dest(['うみ'])], variants: [V.kanaForKanji(['行']), V.alias('v-w1', 'きょうわたしはうみに行きます。', 'Com o assunto também está certo.'), V.alias('v-w2', 'わたしはきょううみに行きます。', 'Com o assunto também está certo.'), V.alias('v-wa', 'きょうはうみに行きます。', 'Com は depois de きょう também está certo.')],
      forbidden: ['きょううみに行きました。', 'きょううみにいきました。'], targets: [grammarId('ni-dest-time')], hints: [],
    }, [{ input: 'きょううみにいきます', expect: 'VALID_VARIANT' }, { input: 'きょううみをいきます', expect: 'PARTICLE_ERROR' }]),
    typed(P, 'prova', 19, {
      prompt_pt: 'Traduza: "Você (Maria) estudou japonês ontem?"', answer: 'マリアさんはきのう日本ごをべんきょうしましたか。', reading: 'マリアさんはきのうにほんごをべんきょうしましたか。',
      slots: [obj(['日本ご', 'にほんご'])],
      variants: [V.kanaForKanji(['日', '本']), V.hiraganaForKatakana(), V.alias('v-go', 'マリアさんはきのう日本語をべんきょうしましたか。', 'Com o kanji 語 também está certo.'), V.alias('v-ordem', 'きのうマリアさんは日本ごをべんきょうしましたか。', 'Também está certo.')],
      forbidden: ['マリアさんはきのう日本ごをべんきょうしました。', 'マリアさんはきのうにほんごをべんきょうしました。'], targets: [grammarId('suru'), grammarId('ka-question')], hints: [],
    }, [{ input: 'マリアさんはきのうにほんごをべんきょうしましたか', expect: 'VALID_VARIANT' }, { input: 'マリアさんはきのうにほんごをべんきょうしました', expect: 'CONTEXT_MISMATCH', note: 'faltou か' }]),
    typed(P, 'prova', 20, {
      prompt_pt: 'Traduza: "O almoço não estava gostoso."', answer: 'ひるごはんはおいしくなかったです。', reading: 'ひるごはんはおいしくなかったです。',
      slots: [particleSlot('topic', TOPIC, ['は'], ['ひるごはん'], undefined, ['が', 'を'])],
      forbidden: ['ひるごはんはおいしくないです。', 'ひるごはんはおいしかったです。', 'ひるごはんはおいしいくなかったです。'], targets: [grammarId('negatives')], hints: [],
    }, [{ input: 'ひるごはんはおいしくなかったです', expect: 'EXACT_MATCH' }, { input: 'ひるごはんはおいしくないです', expect: 'CONTEXT_MISMATCH' }]),
    typed(P, 'prova', 21, {
      prompt_pt: 'Traduza: "Eu acordo às 7."', answer: '7じにおきます。', reading: 'しちじにおきます。',
      variants: [V.alias('v-w', 'わたしは7じにおきます。', 'Com o assunto também está certo.'), V.alias('v-kana', 'しちじにおきます。', 'Por extenso também está certo.'), V.alias('v-kanji', '7時におきます。', 'Com o kanji 時 também está certo.')],
      forbidden: ['7じをおきます。', '7じでおきます。', '7じおきます。'], targets: [grammarId('ni-dest-time')], hints: [],
    }, [{ input: 'わたしは7じにおきます', expect: 'VALID_VARIANT' }, { input: '7じでおきます', expect: 'CONTEXT_MISMATCH' }]),
    typed(P, 'prova', 22, {
      prompt_pt: 'Traduza: "Amanhã vou comprar um livro."', answer: 'あした本をかいます。', reading: 'あしたほんをかいます。',
      slots: [obj(['本', 'ほん'])], variants: [V.kanaForKanji(['本']), V.alias('v-w1', 'あしたわたしは本をかいます。', 'Com o assunto também está certo.'), V.alias('v-w2', 'わたしはあした本をかいます。', 'Com o assunto também está certo.')],
      forbidden: ['あした本をかいました。', 'あしたほんをかいました。'], targets: [grammarId('masu-past')], hints: [],
    }, [{ input: 'あしたほんをかいます', expect: 'VALID_VARIANT' }, { input: 'あしたほんをかいました', expect: 'CONTEXT_MISMATCH' }]),
    choice(P, 'prova', 23, { type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o diálogo. Para quem a Maria vai comprar flores?', options: ['para a mãe', 'para o pai', 'para o Tanaka', 'para ela mesma'], targets: [uid('text-m1-08-sabado')], skill: 'READING', text: 'text-m1-08-sabado', hints: [] }),
  ],
};

// ---------- Assembly ----------

const lesson = (key: string, sequence: number, title: string, objectives: string[], items: string[], exs: AuthoredExercise[], prereq: string[]): LessonItem => ({
  ...base(key, title, SOURCES, { prerequisite_ids: prereq }), content_type: 'LESSON', module_code: 'M1', sequence, learning_objectives_pt: objectives,
  estimated_minutes: 30, content_item_ids: items, exercise_ids: exs.map((e) => e.def.id),
});

export function buildM1c() {
  const lessons = [
    lesson(L6, 6, 'Grupos verbais', ['Passar o verbo do dicionário para a forma ます.', 'Distinguir grupo 1 (たべる) e grupo 5 (のむ).', 'Lembrar das exceções em る, como かえる.'],
      [uid('text-m1-06-rotina'), grammarId('verb-groups'), ...['okimasu', 'nemasu', 'nomimasu', 'kaimasu', 'kaerimasu', 'mizu', 'asa', 'yoru'].map(v)], L6_EX, [uid('exam-m1-1')]),
    lesson(L7, 7, 'Presente, futuro e passado', ['Falar do que você faz e vai fazer com ます.', 'Falar do que fez com ました.', 'Ler 食べる, 見る e 行く.'],
      [uid('text-m1-07-ontem'), grammarId('masu-past'), ...['ikimasu', 'ashita', 'tabemasu', 'mimasu'].map(v), k(1), k(2), k(3)], L7_EX, [uid(L6)]),
    lesson(L8, 8, 'Partícula に', ['Dizer para onde vai: うみに行きます.', 'Dizer a hora: 8じにおきます.', 'Dizer para quem: おかあさんに花をかいました.'],
      [uid('text-m1-08-sabado'), grammarId('ni-dest-time'), ...['okaasan', 'otousan', 'hana', 'daigaku', 'ji'].map(v), k(4), k(5)], L8_EX, [uid(L7)]),
    lesson(L9, 9, 'Verbo する', ['Usar します e しました.', 'Formar verbos: べんきょうします, しごとします, りょこうします.'],
      [uid('text-m1-09-estudo'), grammarId('suru'), ...['shimasu', 'undou', 'shukudai', 'benkyou', 'shigoto', 'ryokou', 'nihongo'].map(v)], L9_EX, [uid(L8)]),
    lesson(L10, 10, 'Negativos', ['Negar adjetivos: たかくないです, たかくなかったです.', 'Negar verbos: たべません, たべませんでした.', 'Usar o irregular いい → よくないです.'],
      [uid('text-m1-10-nao'), grammarId('negatives'), ...['eigo', 'kouen', 'wasabi'].map(v)], L10_EX, [uid(L9)]),
  ];
  const exam: ExamDefinition = {
    ...base(P, 'Prova final do módulo 1', SOURCES, { prerequisite_ids: [uid(L10)] }),
    content_type: 'EXAM', exam_kind: 'MODULE_TEST', module_code: 'M1', internal_pass_threshold: 0.7,
    sections: [
      { section_id: 'escolha', section_kind: 'GRAMMAR_READING', title_pt: 'Parte 1: múltipla escolha', time_limit_minutes: 4, exercise_ids: EXAM.mc.map((e) => e.def.id), reported_separately: false },
      { section_id: 'vf', section_kind: 'GRAMMAR_READING', title_pt: 'Parte 2: verdadeiro ou falso', time_limit_minutes: 3, exercise_ids: EXAM.tf.map((e) => e.def.id), reported_separately: false },
      { section_id: 'completar', section_kind: 'PRODUCTION', title_pt: 'Parte 3: complete com a forma certa', time_limit_minutes: 6, exercise_ids: EXAM.conj.map((e) => e.def.id), reported_separately: false },
      { section_id: 'traducao', section_kind: 'PRODUCTION', title_pt: 'Parte 4: tradução', time_limit_minutes: 17, exercise_ids: EXAM.trad.map((e) => e.def.id), reported_separately: false },
    ],
    official_score_disclaimer_pt: 'Prova interna do Michi, no formato da prova de revisão da apostila 1. O mínimo de 70% por parte é uma regra do curso, não uma nota do JLPT.',
  };
  const exercises = [...L6_EX, ...L7_EX, ...L8_EX, ...L9_EX, ...L10_EX, ...EXAM.mc, ...EXAM.tf, ...EXAM.conj, ...EXAM.trad];
  return { lessons, exercises, exam, texts: TEXTS_M1C };
}
