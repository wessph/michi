// M2 topics 16–20 (ましょう/たい/ほしい, plain form, けど/から, こと/の, comparison) and the M2 final exam.
// Topics follow Nihongo Easy 2; the final exam follows the format of the book's "Prova de Revisão 2" (multiple choice,
// true/false, completion, translation; 45 min). All sentences and questions are original.
import type { ExamDefinition, LessonItem, TextItem } from '@michi/contract';
import { choice, q, text, typed } from './lessons.ts';
import { grammarId, vocabId as v } from './lexicon.ts';
import { SRC, V, base, particleSlot, uid, type AuthoredExercise, type Case } from './lib.ts';

const SOURCES = [SRC.michi, SRC.nihongoEasy];
const obj = (before: [string, string?]) => particleSlot('obj', 'OBJECT_PARTICLE', ['を'], before, undefined, ['は', 'が', 'に', 'で']);
const ga = (before: [string, string?], wrong = ['を', 'は']) => particleSlot('ga', 'SUBJECT_PARTICLE', ['が'], before, undefined, wrong);
const dest = (before: [string, string?]) => particleSlot('dest', 'DESTINATION_PARTICLE', ['に'], before, undefined, ['を', 'で']);
const alias = (id: string, text: string, why = 'Também está certo.') => V.alias(id, text, why);
/** One typed word/form answer (plain forms, conjugations). `kanji` is the same answer written with kanji. */
const word = (lesson: string, stage: 'guiado' | 'livre' | 'prova', n: number, prompt: string, answer: string, wrong: string[], targets: string[], hints: string[], cases: Case[] = [], prompt_ja?: string, kanji?: string) =>
  typed(lesson, stage, n, {
    prompt_pt: prompt, ...(prompt_ja ? { prompt_ja } : {}), answer, reading: answer, forbidden: wrong, targets, hints,
    ...(kanji ? { variants: [V.alias('v-kanji', kanji, 'Com kanji também está certo.')] } : {}),
  }, [{ input: answer, expect: 'EXACT_MATCH' }, ...cases]);

// ---------- Texts ----------

export const TEXTS_M2B: TextItem[] = [
  text('text-m2-16-convite', 'Situação: um convite', 'DIALOGUE',
    'たなか：あした、いっしょにうみに行きましょう。\nマリア：いいですね。わたしもうみに行きたいです。\nたなか：それから、レストランですしを食べましょう。\nマリア：はい。あ、わたしはあたらしいかばんがほしいです。',
    'たなか：あした、いっしょにうみにいきましょう。\nマリア：いいですね。わたしもうみにいきたいです。\nたなか：それから、レストランですしをたべましょう。\nマリア：はい。あ、わたしはあたらしいかばんがほしいです。',
    'Tanaka: Amanhã, vamos juntos à praia.\nMaria: Boa! Eu também quero ir à praia.\nTanaka: Depois, vamos comer sushi num restaurante.\nMaria: Vamos. Ah, eu quero uma bolsa nova.',
    [q('q1', 'O que o Tanaka sugere depois da praia?', ['comer sushi num restaurante', 'comprar uma bolsa', 'ir ao parque'], 'レストランですしを食べましょう。'),
     q('q2', 'O que a Maria quer ter?', ['uma bolsa nova', 'um celular novo', 'um carro'], 'あたらしいかばんがほしいです。')]),
  text('text-m2-17-amigos', 'Situação: conversa entre amigos (forma curta)', 'DIALOGUE',
    'マリア：きのう、えいが見た？\nたなか：うん、見た。たのしかった。\nマリア：わたしは見なかった。しごとした。\nたなか：そうか。あした、いっしょに行かない？',
    'マリア：きのう、えいがみた？\nたなか：うん、みた。たのしかった。\nマリア：わたしはみなかった。しごとした。\nたなか：そうか。あした、いっしょにいかない？',
    'Maria: Ontem você viu o filme?\nTanaka: Vi. Foi divertido.\nMaria: Eu não vi. Trabalhei.\nTanaka: Ah, é? Amanhã, não quer ir comigo?',
    [q('q1', 'A Maria viu o filme?', ['não, ela trabalhou', 'sim', 'não diz'], 'わたしは見なかった。しごとした。'),
     q('q2', 'Como o Tanaka achou o filme?', ['divertido', 'chato', 'caro'], 'たのしかった。')]),
  text('text-m2-18-motivo', 'Situação: por quê?', 'DIALOGUE',
    'たなか：マリアさんは、なぜ日本ごをべんきょうしていますか。\nマリア：アニメがすきだからです。\nたなか：そうですか。きょうはさむいけど、こうえんに行きますか。\nマリア：いいえ、さむいから、いえでべんきょうします。',
    'たなか：マリアさんは、なぜにほんごをべんきょうしていますか。\nマリア：アニメがすきだからです。\nたなか：そうですか。きょうはさむいけど、こうえんにいきますか。\nマリア：いいえ、さむいから、いえでべんきょうします。',
    'Tanaka: Maria, por que você estuda japonês?\nMaria: Porque gosto de anime.\nTanaka: Ah, é? Hoje está frio, mas você vai ao parque?\nMaria: Não, como está frio, vou estudar em casa.',
    [q('q1', 'Por que a Maria estuda japonês?', ['porque gosta de anime', 'por causa do trabalho', 'porque vai ao Japão'], 'アニメがすきだからです。'),
     q('q2', 'O que ela vai fazer hoje?', ['estudar em casa', 'ir ao parque', 'trabalhar'], 'さむいから、いえでべんきょうします。')]),
  text('text-m2-19-sonho', 'Leitura: o sonho da Maria', 'SHORT_80',
    'わたしのゆめは日本に行くことです。日本ごをはなすことがすきです。かんじをかくことはたいへんですけど、たのしいです。',
    'わたしのゆめはにほんにいくことです。にほんごをはなすことがすきです。かんじをかくことはたいへんですけど、たのしいです。',
    'O meu sonho é ir ao Japão. Gosto de falar japonês. Escrever kanji é trabalhoso, mas é divertido.',
    [q('q1', 'Qual é o sonho da Maria?', ['ir ao Japão', 'escrever kanji', 'trabalhar'], 'わたしのゆめは日本に行くことです。'),
     q('q2', 'Como ela acha escrever kanji?', ['trabalhoso, mas divertido', 'fácil', 'chato'], 'たいへんですけど、たのしいです。')]),
  text('text-m2-20-compras', 'Situação: qual é melhor?', 'DIALOGUE',
    'マリア：えきとスーパーと、どちらがちかいですか。\nたなか：スーパーのほうがちかいです。\nマリア：じてんしゃで行きますか。\nたなか：いいえ、くるまはじてんしゃよりはやいですから、くるまで行きましょう。',
    'マリア：えきとスーパーと、どちらがちかいですか。\nたなか：スーパーのほうがちかいです。\nマリア：じてんしゃでいきますか。\nたなか：いいえ、くるまはじてんしゃよりはやいですから、くるまでいきましょう。',
    'Maria: Qual é mais perto, a estação ou o supermercado?\nTanaka: O supermercado é mais perto.\nMaria: Vamos de bicicleta?\nTanaka: Não, o carro é mais rápido que a bicicleta, então vamos de carro.',
    [q('q1', 'O que é mais perto?', ['o supermercado', 'a estação', 'os dois'], 'スーパーのほうがちかいです。'),
     q('q2', 'Como eles vão?', ['de carro', 'de bicicleta', 'a pé'], 'くるまで行きましょう。')]),
];

// ---------- Topic 16: ましょう, たい, ほしい ----------

const L16 = 'lesson-m2-16';
const L16_EX: AuthoredExercise[] = [
  choice(L16, 'guiado', 1, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Como se diz "vamos comer"?', options: ['食べましょう', '食べたいです', '食べています', '食べました'],
    targets: [grammarId('mashou-tai-hoshii')], skill: 'GRAMMAR', hints: ['Convite: radical + ましょう.'],
  }),
  choice(L16, 'guiado', 2, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Complete "Quero um celular novo": あたらしいスマホ（　）ほしいです。', options: ['が', 'を', 'に', 'で'],
    targets: [grammarId('mashou-tai-hoshii'), v('hoshii')], skill: 'GRAMMAR', hints: ['Com ほしい, a coisa leva が.'],
  }),
  word(L16, 'guiado', 3, 'Escreva "quero ir" (forma educada) a partir de 行きます.', 'いきたいです', ['いくたいです', 'いきたい', 'いきましょう'], [grammarId('mashou-tai-hoshii')],
    ['Radical: 行き.', '+ たいです.'], [{ input: '行きたいです', expect: 'VALID_VARIANT' }, { input: 'いくたいです', expect: 'CONTEXT_MISMATCH' }], undefined, '行きたいです'),
  typed(L16, 'livre', 1, {
    prompt_pt: 'Escreva em japonês: "Vamos à praia."', answer: 'うみに行きましょう。', reading: 'うみにいきましょう。',
    slots: [dest(['うみ'])], variants: [V.kanaForKanji(['行'])], forbidden: ['うみに行きたいです。', 'うみにいきたいです。', 'うみに行きます。', 'うみにいきます。'],
    targets: [grammarId('mashou-tai-hoshii')], hints: ['行き + ましょう.'],
  }, [
    { input: 'うみに行きましょう。', expect: 'EXACT_MATCH' },
    { input: 'うみにいきましょう', expect: 'VALID_VARIANT' },
    { input: 'うみにいきたいです', expect: 'CONTEXT_MISMATCH', note: 'desejo, não convite' },
  ]),
  typed(L16, 'livre', 2, {
    prompt_pt: 'Escreva em japonês: "Quero um computador."', answer: 'パソコンがほしいです。', reading: 'パソコンがほしいです。',
    slots: [ga(['パソコン', 'ぱそこん'])], variants: [V.hiraganaForKatakana(), alias('v-w', 'わたしはパソコンがほしいです。')],
    forbidden: ['パソコンをほしいです。', 'パソコンがほしい。', 'パソコンがほしかったです。'], targets: [grammarId('mashou-tai-hoshii'), v('pasokon')],
    hints: ['Querer uma coisa: が + ほしいです.'],
  }, [
    { input: 'パソコンがほしいです。', expect: 'EXACT_MATCH' },
    { input: 'ぱそこんがほしいです', expect: 'VALID_VARIANT' },
    { input: 'パソコンをほしいです', expect: 'CONTEXT_MISMATCH', note: 'を com ほしい (cadastrado)' },
  ]),
  typed(L16, 'producao', 1, {
    prompt_pt: 'Escreva em japonês: "Quero assistir anime."', answer: 'アニメを見たいです。', reading: 'アニメをみたいです。',
    slots: [obj(['アニメ', 'あにめ'])], variants: [V.kanaForKanji(['見']), V.hiraganaForKatakana(), alias('v-ga', 'アニメが見たいです。', 'Com が também está certo.'), alias('v-ga-k', 'アニメがみたいです。', 'Com が também está certo.')],
    forbidden: ['アニメを見るたいです。', 'アニメをみるたいです。', 'アニメを見ましょう。', 'アニメをみましょう。'], targets: [grammarId('mashou-tai-hoshii')],
    hints: ['見ます → radical 見.', '見 + たいです.'],
  }, [
    { input: 'アニメを見たいです。', expect: 'EXACT_MATCH' },
    { input: 'アニメをみたいです', expect: 'VALID_VARIANT' },
    { input: 'アニメがみたいです', expect: 'VALID_VARIANT' },
    { input: 'アニメをみるたいです', expect: 'CONTEXT_MISMATCH' },
  ]),
  typed(L16, 'producao', 2, {
    prompt_pt: 'Escreva em japonês: "Quero viajar para o Japão com amigos."', answer: 'ともだちと日本にりょこうしたいです。', reading: 'ともだちとにほんにりょこうしたいです。',
    slots: [particleSlot('comp', 'COMPANION_PARTICLE', ['と'], ['ともだち'], undefined, ['で', 'に'])],
    variants: [V.kanaForKanji(['日', '本']), alias('v-wo', 'ともだちと日本をりょこうしたいです。', 'Com を (viajar pelo Japão) também está certo.'), alias('v-wo-k', 'ともだちとにほんをりょこうしたいです。', 'Com を (viajar pelo Japão) também está certo.')],
    forbidden: ['ともだちと日本にりょこうしましょう。', 'ともだちとにほんにりょこうしましょう。'], targets: [grammarId('mashou-tai-hoshii'), v('ryokou')],
    hints: ['ともだちと + 日本に.', 'りょこうし + たいです.'],
  }, [
    { input: 'ともだちと日本にりょこうしたいです。', expect: 'EXACT_MATCH' },
    { input: 'ともだちとにほんにりょこうしたいです', expect: 'VALID_VARIANT' },
    { input: 'ともだちとにほんをりょこうしたいです', expect: 'VALID_VARIANT', note: 'viajar pelo Japão' },
  ]),
  typed(L16, 'producao', 3, {
    prompt_pt: 'Escreva em japonês: "Eu queria comer sushi." (passado)', answer: 'すしを食べたかったです。', reading: 'すしをたべたかったです。',
    slots: [obj(['すし'])], variants: [V.kanaForKanji(['食']), alias('v-w', 'わたしはすしを食べたかったです。'), alias('v-wk', 'わたしはすしをたべたかったです。')],
    forbidden: ['すしを食べたいでした。', 'すしをたべたいでした。', 'すしを食べたいです。', 'すしをたべたいです。'], targets: [grammarId('mashou-tai-hoshii')],
    hints: ['たい funciona como adjetivo い.', 'たい → たかった.'],
  }, [
    { input: 'すしを食べたかったです。', expect: 'EXACT_MATCH' },
    { input: 'すしをたべたかったです', expect: 'VALID_VARIANT' },
    { input: 'すしをたべたいでした', expect: 'CONTEXT_MISMATCH' },
  ]),
  choice(L16, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o diálogo. O que a Maria quer ter?', options: ['uma bolsa nova', 'um celular novo', 'um carro', 'sushi'],
    targets: [uid('text-m2-16-convite')], skill: 'READING', text: 'text-m2-16-convite', hints: ['Procure ほしい.'],
  }),
];

// ---------- Topic 17: plain form ----------

const L17 = 'lesson-m2-17';
const PF = [grammarId('plain-form')];
const L17_EX: AuthoredExercise[] = [
  choice(L17, 'guiado', 1, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Qual é a forma curta de 食べました?', options: ['食べた', '食べる', '食べない', '食べて'],
    targets: PF, skill: 'GRAMMAR', hints: ['Passado curto: forma た.'],
  }),
  word(L17, 'guiado', 2, 'Escreva a forma ない (negativo curto) de 行く.', 'いかない', ['いきない', 'いくない', 'いかなかった'], PF,
    ['Grupo 5: o "u" vira "a".', 'いく → いか + ない.'], [{ input: '行かない', expect: 'VALID_VARIANT' }, { input: 'いきない', expect: 'CONTEXT_MISMATCH' }], undefined, '行かない'),
  word(L17, 'guiado', 3, 'Escreva a forma た (passado curto) de のむ.', 'のんだ', ['のみた', 'のむた', 'のんで'], PF,
    ['Parta da forma て: のんで.', 'て → た, で → だ.'], [{ input: 'のみた', expect: 'CONTEXT_MISMATCH' }]),
  word(L17, 'guiado', 4, 'Escreva a forma ない de あう (encontrar).', 'あわない', ['あない', 'あいない', 'あうない'], PF,
    ['Verbos em う: う vira わ.'], [{ input: 'あない', expect: 'CONTEXT_MISMATCH' }]),
  word(L17, 'livre', 1, 'Escreva o passado negativo curto de する.', 'しなかった', ['しないかった', 'すなかった', 'しなかったです'], PF,
    ['する → しない.', 'ない → なかった.'], [{ input: 'しないかった', expect: 'CONTEXT_MISMATCH' }]),
  word(L17, 'livre', 2, 'Escreva o passado negativo curto de たのしい.', 'たのしくなかった', ['たのしいくなかった', 'たのしくないかった', 'たのしくなかったです'], PF,
    ['Adjetivo い: tire o です de たのしくなかったです.'], [{ input: 'たのしいくなかった', expect: 'CONTEXT_MISMATCH' }]),
  typed(L17, 'producao', 1, {
    prompt_pt: 'Passe para a forma curta: きのうえいがを見ました。', answer: 'きのうえいがを見た。', reading: 'きのうえいがをみた。',
    slots: [obj(['えいが'])], variants: [V.kanaForKanji(['見']), alias('v-semponto', 'きのうえいがを見た')],
    forbidden: ['きのうえいがを見る。', 'きのうえいがをみる。', 'きのうえいがを見ました。', 'きのうえいがをみました。'], targets: PF,
    hints: ['見ました → 見た.'],
  }, [
    { input: 'きのうえいがを見た。', expect: 'EXACT_MATCH' },
    { input: 'きのうえいがをみた', expect: 'VALID_VARIANT' },
    { input: 'きのうえいがをみました', expect: 'CONTEXT_MISMATCH', note: 'continuou na forma educada' },
  ]),
  typed(L17, 'producao', 2, {
    prompt_pt: 'Passe para a forma curta: きょうはしごとしません。', answer: 'きょうはしごとしない。', reading: 'きょうはしごとしない。',
    variants: [alias('v-semponto', 'きょうはしごとしない')], forbidden: ['きょうはしごとしません。', 'きょうはしごとすない。', 'きょうはしごとしなかった。'], targets: PF,
    hints: ['しません → しない.'],
  }, [
    { input: 'きょうはしごとしない。', expect: 'EXACT_MATCH' },
    { input: 'きょうはしごとしません', expect: 'CONTEXT_MISMATCH' },
  ]),
  choice(L17, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia a conversa. A Maria viu o filme?', options: ['não, ela trabalhou', 'sim', 'viu duas vezes', 'não diz'],
    targets: [uid('text-m2-17-amigos')], skill: 'READING', text: 'text-m2-17-amigos', hints: ['見なかった = não vi.'],
  }),
];

// ---------- Topic 18: けど and から ----------

const L18 = 'lesson-m2-18';
const KK = [grammarId('kedo-kara')];
const L18_EX: AuthoredExercise[] = [
  choice(L18, 'guiado', 1, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Complete "Hoje está quente, mas vou ao parque": きょうはあつい（　）、こうえんに行きます。', options: ['けど', 'から', 'より', 'こと'],
    targets: KK, skill: 'GRAMMAR', hints: ['Contraste: "mas".'],
  }),
  choice(L18, 'guiado', 2, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Complete "Está quente, então bebo água": あつい（　）、みずをのみます。', options: ['から', 'けど', 'でも', 'より'],
    targets: KK, skill: 'GRAMMAR', hints: ['Causa → consequência.'],
  }),
  choice(L18, 'guiado', 3, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Pergunta: なぜすしがすきですか。 Qual é a resposta natural?', options: ['おいしいからです。', 'おいしいけどです。', 'おいしいです、から。', 'おいしかったです。'],
    targets: KK, skill: 'GRAMMAR', hints: ['Para responder "por quê": …からです.'],
  }),
  typed(L18, 'livre', 1, {
    prompt_pt: 'Escreva em japonês: "Hoje está frio, mas vou ao parque."', answer: 'きょうはさむいけど、こうえんに行きます。', reading: 'きょうはさむいけど、こうえんにいきます。',
    slots: [dest(['こうえん'])],
    variants: [V.kanaForKanji(['行']), alias('v-semvirg', 'きょうはさむいけどこうえんに行きます。'), alias('v-semvirg-k', 'きょうはさむいけどこうえんにいきます。')],
    forbidden: ['きょうはさむいから、こうえんに行きます。', 'きょうはさむいから、こうえんにいきます。', 'きょうはさむいですけど、こうえんにいきます。'], targets: KK,
    hints: ['さむい + けど.', 'Depois: こうえんに行きます.'],
  }, [
    { input: 'きょうはさむいけど、こうえんに行きます。', expect: 'EXACT_MATCH' },
    { input: 'きょうはさむいけど、こうえんにいきます', expect: 'VALID_VARIANT' },
    { input: 'きょうはさむいから、こうえんにいきます', expect: 'CONTEXT_MISMATCH', note: 'から é causa, não contraste' },
  ]),
  typed(L18, 'livre', 2, {
    prompt_pt: 'Escreva em japonês: "Hoje está frio, então vou comer lámen."', answer: 'きょうはさむいから、ラーメンを食べます。', reading: 'きょうはさむいから、ラーメンをたべます。',
    slots: [obj(['ラーメン', 'らーめん'])],
    variants: [V.kanaForKanji(['食']), V.hiraganaForKatakana(), alias('v-semvirg', 'きょうはさむいからラーメンを食べます。'), alias('v-semvirg-k', 'きょうはさむいからラーメンをたべます。')],
    forbidden: ['きょうはさむいけど、ラーメンを食べます。', 'きょうはさむいけど、ラーメンをたべます。'], targets: KK,
    hints: ['A causa vem antes: さむいから.'],
  }, [
    { input: 'きょうはさむいから、ラーメンを食べます。', expect: 'EXACT_MATCH' },
    { input: 'きょうはさむいから、ラーメンをたべます', expect: 'VALID_VARIANT' },
    { input: 'きょうはさむいけど、ラーメンをたべます', expect: 'CONTEXT_MISMATCH' },
  ]),
  typed(L18, 'producao', 1, {
    prompt_pt: 'Escreva em japonês: "Quero ir ao Japão, então estudo japonês."', answer: '日本に行きたいから、日本ごをべんきょうします。', reading: 'にほんにいきたいから、にほんごをべんきょうします。',
    slots: [obj(['日本ご', 'にほんご'])],
    variants: [V.kanaForKanji(['日', '本', '行']), alias('v-semvirg', '日本に行きたいから日本ごをべんきょうします。'), alias('v-semvirg-k', 'にほんにいきたいからにほんごをべんきょうします。')],
    forbidden: ['日本に行きたいけど、日本ごをべんきょうします。', 'にほんにいきたいけど、にほんごをべんきょうします。'], targets: KK,
    hints: ['Causa: 日本に行きたいから.', 'Consequência: 日本ごをべんきょうします.'],
  }, [
    { input: '日本に行きたいから、日本ごをべんきょうします。', expect: 'EXACT_MATCH' },
    { input: 'にほんにいきたいから、にほんごをべんきょうします', expect: 'VALID_VARIANT' },
  ]),
  typed(L18, 'producao', 2, {
    prompt_pt: 'Escreva em japonês: "Trabalhei muito, mas não estou cansado."', answer: 'たくさんしごとしたけど、つかれていません。', reading: 'たくさんしごとしたけど、つかれていません。',
    variants: [alias('v-semvirg', 'たくさんしごとしたけどつかれていません。')],
    forbidden: ['たくさんしごとしたから、つかれていません。', 'たくさんしごとしたけど、つかれています。'], targets: KK,
    hints: ['Passado curto: しごとした.', '+ けど, つかれていません.'],
  }, [
    { input: 'たくさんしごとしたけど、つかれていません。', expect: 'EXACT_MATCH' },
    { input: 'たくさんしごとしたけど、つかれています', expect: 'CONTEXT_MISMATCH' },
  ]),
  choice(L18, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o diálogo. Por que a Maria estuda japonês?', options: ['porque gosta de anime', 'por causa do trabalho', 'porque vai ao Japão', 'não diz'],
    targets: [uid('text-m2-18-motivo')], skill: 'READING', text: 'text-m2-18-motivo', hints: ['Procure からです.'],
  }),
];

// ---------- Topic 19: こと / の ----------

const L19 = 'lesson-m2-19';
const KN = [grammarId('koto-no')];
const L19_EX: AuthoredExercise[] = [
  choice(L19, 'guiado', 1, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Complete "Consigo escrever kanji": かんじをかく（　）ができます。', options: ['こと', 'から', 'けど', 'より'],
    targets: KN, skill: 'GRAMMAR', hints: ['A ação vira substantivo com こと.'],
  }),
  choice(L19, 'guiado', 2, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Qual está certa?', options: ['えいがを見ることがすきです。', 'えいがを見ますことがすきです。', 'えいがを見ることをすきです。', 'えいがを見るがすきです。'],
    targets: KN, skill: 'GRAMMAR', hints: ['Forma curta + こと + が + すき.'],
  }),
  typed(L19, 'livre', 1, {
    prompt_pt: 'Escreva em japonês: "Assistir a filmes é divertido."', answer: 'えいがを見ることはたのしいです。', reading: 'えいがをみることはたのしいです。',
    slots: [obj(['えいが'])],
    variants: [V.kanaForKanji(['見']), alias('v-no', 'えいがを見るのはたのしいです。', 'Com の também está certo.'), alias('v-no-k', 'えいがをみるのはたのしいです。', 'Com の também está certo.')],
    forbidden: ['えいがを見ますことはたのしいです。', 'えいがをみますことはたのしいです。', 'えいがを見ることはたのしかったです。', 'えいがをみることはたのしかったです。'], targets: KN,
    hints: ['見る + こと.', '…ことはたのしいです.'],
  }, [
    { input: 'えいがを見ることはたのしいです。', expect: 'EXACT_MATCH' },
    { input: 'えいがをみることはたのしいです', expect: 'VALID_VARIANT' },
    { input: 'えいがをみるのはたのしいです', expect: 'VALID_VARIANT' },
    { input: 'えいがをみますことはたのしいです', expect: 'CONTEXT_MISMATCH', note: 'forma ます antes de こと' },
  ]),
  typed(L19, 'livre', 2, {
    prompt_pt: 'Escreva em japonês: "Consigo escrever kanji."', answer: 'かんじをかくことができます。', reading: 'かんじをかくことができます。',
    slots: [obj(['かんじ'])], variants: [alias('v-kanji', '漢字をかくことができます。', 'Com o kanji 漢字 também está certo.')],
    forbidden: ['かんじをかくことをできます。', 'かんじをかきますことができます。', 'かんじをかくのができます。'], targets: [...KN, v('dekimasu')],
    hints: ['かく + こと + が + できます.'],
  }, [
    { input: 'かんじをかくことができます。', expect: 'EXACT_MATCH' },
    { input: 'かんじをかくことをできます', expect: 'CONTEXT_MISMATCH', note: 'を com できます' },
  ]),
  typed(L19, 'producao', 1, {
    prompt_pt: 'Escreva em japonês: "Gosto de encontrar os amigos."', answer: 'ともだちにあうことがすきです。', reading: 'ともだちにあうことがすきです。',
    variants: [alias('v-no', 'ともだちにあうのがすきです。', 'Com の também está certo.'), alias('v-w', 'わたしはともだちにあうことがすきです。')],
    forbidden: ['ともだちにあうことをすきです。', 'ともだちにあいますことがすきです。', 'ともだちをあうことがすきです。'], targets: [...KN, v('suki')],
    hints: ['Encontrar alguém: ともだちにあう.', '+ ことがすきです.'],
  }, [
    { input: 'ともだちにあうことがすきです。', expect: 'EXACT_MATCH' },
    { input: 'ともだちにあうのがすきです', expect: 'VALID_VARIANT' },
    { input: 'ともだちにあうことをすきです', expect: 'CONTEXT_MISMATCH' },
  ]),
  typed(L19, 'producao', 2, {
    prompt_pt: 'Escreva em japonês: "O meu sonho é ir ao Japão."', answer: 'わたしのゆめは日本に行くことです。', reading: 'わたしのゆめはにほんにいくことです。',
    slots: [dest(['日本', 'にほん'])], variants: [V.kanaForKanji(['日', '本', '行'])],
    forbidden: ['わたしのゆめは日本に行きますことです。', 'わたしのゆめは日本に行くです。', 'わたしのゆめはにほんにいくです。'], targets: [...KN, v('yume')],
    hints: ['Meu sonho = わたしのゆめ.', '日本に行く + ことです.'],
  }, [
    { input: 'わたしのゆめは日本に行くことです。', expect: 'EXACT_MATCH' },
    { input: 'わたしのゆめはにほんにいくことです', expect: 'VALID_VARIANT' },
    { input: 'わたしのゆめはにほんにいくです', expect: 'CONTEXT_MISMATCH', note: 'faltou こと' },
  ]),
  typed(L19, 'producao', 3, {
    prompt_pt: 'Escreva em japonês: "Limpar a casa é trabalhoso."', answer: 'いえをそうじすることはたいへんです。', reading: 'いえをそうじすることはたいへんです。',
    slots: [obj(['いえ'])], variants: [alias('v-no', 'いえをそうじするのはたいへんです。', 'Com の também está certo.')],
    forbidden: ['いえをそうじしますことはたいへんです。', 'いえをそうじするはたいへんです。'], targets: [...KN, v('souji'), v('taihen')],
    hints: ['Limpar = そうじする.', '…ことはたいへんです.'],
  }, [
    { input: 'いえをそうじすることはたいへんです。', expect: 'EXACT_MATCH' },
    { input: 'いえをそうじするのはたいへんです', expect: 'VALID_VARIANT' },
  ]),
  choice(L19, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o texto. Qual é o sonho da Maria?', options: ['ir ao Japão', 'escrever kanji', 'falar inglês', 'trabalhar'],
    targets: [uid('text-m2-19-sonho')], skill: 'READING', text: 'text-m2-19-sonho', hints: ['Procure ゆめ.'],
  }),
];

// ---------- Topic 20: comparison ----------

const L20 = 'lesson-m2-20';
const CMP = [grammarId('comparison')];
const L20_EX: AuthoredExercise[] = [
  choice(L20, 'guiado', 1, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Como se diz "O sushi é mais gostoso que o yakisoba"?', options: ['すしはやきそばよりおいしいです。', 'やきそばはすしよりおいしいです。', 'すしはやきそばからおいしいです。', 'すしのほうがやきそばがおいしいです。'],
    targets: CMP, skill: 'GRAMMAR', hints: ['より fica no item que é menos.'],
  }),
  choice(L20, 'guiado', 2, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'スーパーのほうがちかいです quer dizer…', options: ['O supermercado é mais perto.', 'O supermercado é mais longe.', 'O supermercado é perto da estação.', 'Vamos ao supermercado.'],
    targets: CMP, skill: 'GRAMMAR', hints: ['のほうが = o lado de…, o mais.'],
  }),
  typed(L20, 'livre', 1, {
    prompt_pt: 'Escreva em japonês: "O sushi é mais gostoso." (use のほうが)', answer: 'すしのほうがおいしいです。', reading: 'すしのほうがおいしいです。',
    forbidden: ['すしのほうがおいしい。', 'すしはほうがおいしいです。', 'すしよりおいしいです。'], targets: CMP,
    hints: ['すし + のほうが + おいしいです.'],
  }, [
    { input: 'すしのほうがおいしいです。', expect: 'EXACT_MATCH' },
    { input: 'すしよりおいしいです', expect: 'CONTEXT_MISMATCH', note: 'より inverte o sentido' },
  ]),
  typed(L20, 'livre', 2, {
    prompt_pt: 'Escreva em japonês: "O carro é mais rápido que a bicicleta."', answer: 'くるまはじてんしゃよりはやいです。', reading: 'くるまはじてんしゃよりはやいです。',
    variants: [alias('v-hou', 'くるまのほうがじてんしゃよりはやいです。', 'Com のほうが também está certo.'), alias('v-hou2', 'じてんしゃよりくるまのほうがはやいです。', 'Com のほうが, a ordem pode inverter.')],
    forbidden: ['じてんしゃはくるまよりはやいです。', 'くるまはじてんしゃからはやいです。'], targets: [...CMP, v('jitensha'), v('hayai')],
    hints: ['A は B より adjetivo.', 'くるまは + じてんしゃより + はやいです.'],
  }, [
    { input: 'くるまはじてんしゃよりはやいです。', expect: 'EXACT_MATCH' },
    { input: 'くるまのほうがじてんしゃよりはやいです', expect: 'VALID_VARIANT' },
    { input: 'じてんしゃよりくるまのほうがはやいです', expect: 'VALID_VARIANT' },
    { input: 'じてんしゃはくるまよりはやいです', expect: 'CONTEXT_MISMATCH', note: 'sentido invertido' },
  ]),
  typed(L20, 'producao', 1, {
    prompt_pt: 'Escreva em japonês: "Hoje está mais quente que ontem."', answer: 'きょうはきのうよりあついです。', reading: 'きょうはきのうよりあついです。',
    variants: [alias('v-hou', 'きょうのほうがきのうよりあついです。', 'Com のほうが também está certo.'), alias('v-hou2', 'きのうよりきょうのほうがあついです。', 'Com のほうが, a ordem pode inverter.')],
    forbidden: ['きのうはきょうよりあついです。', 'きょうはきのうよりあつかったです。'], targets: CMP,
    hints: ['きょうは + きのうより + あついです.'],
  }, [
    { input: 'きょうはきのうよりあついです。', expect: 'EXACT_MATCH' },
    { input: 'きのうよりきょうのほうがあついです', expect: 'VALID_VARIANT' },
    { input: 'きのうはきょうよりあついです', expect: 'CONTEXT_MISMATCH' },
  ]),
  typed(L20, 'producao', 2, {
    prompt_pt: 'Escreva em japonês: "A estação é mais perto que o supermercado."', answer: 'えきはスーパーよりちかいです。', reading: 'えきはスーパーよりちかいです。',
    variants: [V.hiraganaForKatakana(), alias('v-hou', 'えきのほうがスーパーよりちかいです。', 'Com のほうが também está certo.'), alias('v-hou2', 'スーパーよりえきのほうがちかいです。', 'Com のほうが, a ordem pode inverter.')],
    forbidden: ['スーパーはえきよりちかいです。'], targets: [...CMP, v('eki'), v('chikai')],
    hints: ['えきは + スーパーより + ちかいです.'],
  }, [
    { input: 'えきはスーパーよりちかいです。', expect: 'EXACT_MATCH' },
    { input: 'えきはすーぱーよりちかいです', expect: 'VALID_VARIANT' },
    { input: 'スーパーはえきよりちかいです', expect: 'CONTEXT_MISMATCH' },
  ]),
  choice(L20, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o diálogo. O que é mais perto?', options: ['o supermercado', 'a estação', 'os dois', 'não diz'],
    targets: [uid('text-m2-20-compras')], skill: 'READING', text: 'text-m2-20-compras', hints: ['Procure のほうが.'],
  }),
];

// ---------- Final exam (format of the book's Prova de Revisão 2) ----------

const P = 'exam-m2-final';
const tf = (n: number, statement: string, correct: boolean, targets: string[]) =>
  choice(P, 'prova', n, { type: 'GRAMMAR_SELECTION', prompt_pt: `Verdadeiro ou falso? ${statement}`, options: correct ? ['Verdadeiro', 'Falso'] : ['Falso', 'Verdadeiro'], targets, skill: 'GRAMMAR', hints: [] });
const mc = (n: number, prompt: string, options: [string, ...string[]], targets: string[]) =>
  choice(P, 'prova', n, { type: 'GRAMMAR_SELECTION', prompt_pt: prompt, options, targets, skill: 'GRAMMAR', hints: [] });
const fill = (n: number, sentence: string, pt: string, answer: string, wrong: string[], targets: string[], cases: Case[] = [], kanji?: string) =>
  word(P, 'prova', n, `Complete com a forma certa da palavra entre parênteses. (${pt})`, answer, wrong, targets, [], cases, sentence, kanji);

const EXAM = {
  mc: [
    mc(1, 'A partícula と em ともだちと行きました indica…', ['companhia', 'lugar da ação', 'tempo', 'motivo'], [grammarId('to-companion')]),
    mc(2, 'Qual frase diz "Trabalho na empresa"?', ['かいしゃでしごとします。', 'かいしゃにしごとします。', 'かいしゃとしごとします。', 'かいしゃがしごとします。'], [grammarId('de-place-means')]),
    mc(3, 'Como se diz "Estou estudando"?', ['べんきょうしています。', 'べんきょうしました。', 'べんきょうしましょう。', 'べんきょうしたいです。'], [grammarId('te-iru')]),
    mc(4, 'Como se diz "Hoje está frio, mas vou trabalhar"?', ['きょうはさむいけど、しごとに行きます。', 'きょうはさむいから、しごとに行きます。', 'きょうはさむいけど、しごとに行きません。', 'きょうはさむいより、しごとに行きます。'], [grammarId('kedo-kara')]),
    mc(5, 'Qual palavra transforma uma ação em substantivo?', ['こと', 'から', 'けど', 'より'], [grammarId('koto-no')]),
    mc(6, 'Como se diz "A bicicleta é mais barata que o carro"?', ['じてんしゃはくるまよりやすいです。', 'くるまはじてんしゃよりやすいです。', 'じてんしゃはくるまからやすいです。', 'じてんしゃのほうがくるまがやすいです。'], [grammarId('comparison')]),
  ],
  tf: [
    tf(7, 'で pode indicar o meio: バスで行きます.', true, [grammarId('de-place-means')]),
    tf(8, 'A forma て de おきる é おきた.', false, [grammarId('te-form')]),
    tf(9, 'ましょう expressa vontade de ter uma coisa.', false, [grammarId('mashou-tai-hoshii')]),
    tf(10, 'から pode indicar a causa: あついから、みずをのみます.', true, [grammarId('kedo-kara')]),
    tf(11, 'A forma ない de 行く é 行かない.', true, [grammarId('plain-form')]),
  ],
  fill: [
    fill(12, 'いまパンを（食べる）。', 'Estou comendo pão agora.', 'たべています', ['たべます', 'たべていました'], [grammarId('te-iru')], [{ input: '食べています', expect: 'VALID_VARIANT' }], '食べています'),
    fill(13, 'きのうともだちに（あう）。', 'Ontem encontrei um amigo.', 'あいました', ['あいます', 'あうました'], [grammarId('masu-past')], [{ input: 'あいます', expect: 'CONTEXT_MISMATCH' }]),
    fill(14, 'いっしょにうみに（行く）。', 'Vamos juntos à praia!', 'いきましょう', ['いきたいです', 'いきます'], [grammarId('mashou-tai-hoshii')], [{ input: '行きましょう', expect: 'VALID_VARIANT' }], '行きましょう'),
    fill(15, '日本ごを（べんきょうする）。', 'Quero estudar japonês.', 'べんきょうしたいです', ['べんきょうするたいです', 'べんきょうしましょう'], [grammarId('mashou-tai-hoshii')], [{ input: 'べんきょうするたいです', expect: 'CONTEXT_MISMATCH' }]),
    fill(16, 'こうえんで（はしる）。', 'Estou correndo no parque.', 'はしっています', ['はしています', 'はしります'], [grammarId('te-iru')], [{ input: 'はしています', expect: 'CONTEXT_MISMATCH', note: 'はしる é grupo 5' }]),
    fill(17, 'えいがを（見る）ことがすきです。', 'Gosto de assistir a filmes.', 'みる', ['みます', 'みて'], [grammarId('koto-no')], [{ input: '見る', expect: 'VALID_VARIANT' }, { input: 'みます', expect: 'CONTEXT_MISMATCH' }], '見る'),
  ],
  trad: [] as AuthoredExercise[],
};

EXAM.trad = [
  typed(P, 'prova', 18, {
    prompt_pt: 'Traduza: "Vamos viajar para o Japão."', answer: '日本にりょこうしましょう。', reading: 'にほんにりょこうしましょう。',
    variants: [V.kanaForKanji(['日', '本']), alias('v-wo', '日本をりょこうしましょう。', 'Com を (viajar pelo Japão) também está certo.'), alias('v-wo-k', 'にほんをりょこうしましょう。', 'Com を (viajar pelo Japão) também está certo.')],
    forbidden: ['日本にりょこうしたいです。', 'にほんにりょこうしたいです。'], targets: [grammarId('mashou-tai-hoshii')], hints: [],
  }, [{ input: 'にほんにりょこうしましょう', expect: 'VALID_VARIANT' }, { input: 'にほんにりょこうしたいです', expect: 'CONTEXT_MISMATCH' }]),
  typed(P, 'prova', 19, {
    prompt_pt: 'Traduza: "Consigo falar japonês."', answer: '日本ごをはなすことができます。', reading: 'にほんごをはなすことができます。',
    slots: [obj(['日本ご', 'にほんご'])], variants: [V.kanaForKanji(['日', '本']), alias('v-go', '日本語をはなすことができます。'), alias('v-de', '日本ごではなすことができます。', 'Com で (falar em japonês) também está certo.'), alias('v-de-k', 'にほんごではなすことができます。', 'Com で (falar em japonês) também está certo.')],
    forbidden: ['日本ごをはなすことをできます。', 'にほんごをはなすことをできます。'], targets: [grammarId('koto-no')], hints: [],
  }, [{ input: 'にほんごをはなすことができます', expect: 'VALID_VARIANT' }, { input: 'にほんごをはなすことをできます', expect: 'CONTEXT_MISMATCH' }]),
  typed(P, 'prova', 20, {
    prompt_pt: 'Traduza: "Prefiro sushi a yakisoba." (use のほうが e すき)', answer: 'すしのほうがやきそばよりすきです。', reading: 'すしのほうがやきそばよりすきです。',
    variants: [alias('v-ordem', 'やきそばよりすしのほうがすきです。', 'Com のほうが, a ordem pode inverter.')],
    forbidden: ['やきそばのほうがすしよりすきです。'], targets: [grammarId('comparison')], hints: [],
  }, [{ input: 'すしのほうがやきそばよりすきです', expect: 'EXACT_MATCH' }, { input: 'やきそばよりすしのほうがすきです', expect: 'VALID_VARIANT' }]),
  typed(P, 'prova', 21, {
    prompt_pt: 'Traduza: "Quero assistir anime com meus amigos."', answer: 'ともだちとアニメを見たいです。', reading: 'ともだちとアニメをみたいです。',
    slots: [particleSlot('comp', 'COMPANION_PARTICLE', ['と'], ['ともだち'], undefined, ['で', 'に']), obj(['アニメ', 'あにめ'])],
    variants: [V.kanaForKanji(['見']), V.hiraganaForKatakana()], forbidden: ['ともだちとアニメを見ましょう。', 'ともだちとアニメをみましょう。'], targets: [grammarId('mashou-tai-hoshii')], hints: [],
  }, [{ input: 'ともだちとアニメをみたいです', expect: 'VALID_VARIANT' }]),
  typed(P, 'prova', 22, {
    prompt_pt: 'Traduza: "Às 10 eu estava dormindo."', answer: '10じにねていました。', reading: 'じゅうじにねていました。',
    variants: [alias('v-kanji', '10時にねていました。'), alias('v-w', 'わたしは10じにねていました。')], forbidden: ['10じにねました。', '10じにねています。'], targets: [grammarId('te-iru')], hints: [],
  }, [{ input: '10じにねていました', expect: 'EXACT_MATCH' }, { input: '10じにねました', expect: 'CONTEXT_MISMATCH' }]),
  typed(P, 'prova', 23, {
    prompt_pt: 'Traduza: "Fui ao parque, encontrei amigos e conversamos bastante."', answer: 'こうえんに行って、ともだちにあって、たくさんはなしました。', reading: 'こうえんにいって、ともだちにあって、たくさんはなしました。',
    variants: [V.kanaForKanji(['行']), alias('v-semvirg', 'こうえんに行ってともだちにあってたくさんはなしました。'), alias('v-semvirg-k', 'こうえんにいってともだちにあってたくさんはなしました。')],
    forbidden: ['こうえんに行って、ともだちにあって、たくさんはなします。'], targets: [grammarId('te-sequence')], hints: [],
  }, [{ input: 'こうえんにいって、ともだちにあって、たくさんはなしました', expect: 'VALID_VARIANT' }]),
  typed(P, 'prova', 24, {
    prompt_pt: 'Traduza: "Como sushi porque é gostoso."', answer: 'おいしいから、すしを食べます。', reading: 'おいしいから、すしをたべます。',
    slots: [obj(['すし'])], variants: [V.kanaForKanji(['食']), alias('v-semvirg', 'おいしいからすしを食べます。'), alias('v-semvirg-k', 'おいしいからすしをたべます。')],
    forbidden: ['おいしいけど、すしを食べます。', 'おいしいけど、すしをたべます。'], targets: [grammarId('kedo-kara')], hints: [],
  }, [{ input: 'おいしいから、すしをたべます', expect: 'VALID_VARIANT' }, { input: 'おいしいけど、すしをたべます', expect: 'CONTEXT_MISMATCH' }]),
  typed(P, 'prova', 25, {
    prompt_pt: 'Traduza: "O metrô é mais rápido que o ônibus." (metrô = ちかてつ)', answer: 'ちかてつはバスよりはやいです。', reading: 'ちかてつはバスよりはやいです。',
    variants: [V.hiraganaForKatakana(), alias('v-hou', 'ちかてつのほうがバスよりはやいです。'), alias('v-hou2', 'バスよりちかてつのほうがはやいです。')],
    forbidden: ['バスはちかてつよりはやいです。'], targets: [grammarId('comparison')], hints: [],
  }, [{ input: 'ちかてつはバスよりはやいです', expect: 'EXACT_MATCH' }, { input: 'バスはちかてつよりはやいです', expect: 'CONTEXT_MISMATCH' }]),
  choice(P, 'prova', 26, { type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o texto. Como a Maria acha escrever kanji?', options: ['trabalhoso, mas divertido', 'fácil', 'chato', 'impossível'], targets: [uid('text-m2-19-sonho')], skill: 'READING', text: 'text-m2-19-sonho', hints: [] }),
];

// ---------- Assembly ----------

const lesson = (key: string, sequence: number, title: string, objectives: string[], items: string[], exs: AuthoredExercise[], prereq: string[]): LessonItem => ({
  ...base(key, title, SOURCES, { prerequisite_ids: prereq }), content_type: 'LESSON', module_code: 'M2', sequence, learning_objectives_pt: objectives,
  estimated_minutes: 30, content_item_ids: items, exercise_ids: exs.map((e) => e.def.id),
});

export function buildM2b() {
  const lessons = [
    lesson(L16, 16, 'ましょう e desejos', ['Convidar com ましょう.', 'Dizer o que quer fazer com たい.', 'Dizer o que quer ter com ほしい.'],
      [uid('text-m2-16-convite'), grammarId('mashou-tai-hoshii'), ...['hoshii', 'atarashii', 'resutoran', 'issho'].map(v)], L16_EX, [uid('exam-m2-1')]),
    lesson(L17, 17, 'Forma curta', ['Formar o presente, passado e negativo curtos de verbos e adjetivos.', 'Entender conversas informais.'],
      [uid('text-m2-17-amigos'), grammarId('plain-form')], L17_EX, [uid(L16)]),
    lesson(L18, 18, 'けど e から', ['Contrastar ideias com けど.', 'Dar motivos com から.', 'Responder "por quê" com からです.'],
      [uid('text-m2-18-motivo'), grammarId('kedo-kara'), ...['demo', 'dakara', 'naze', 'chiketto', 'intaanetto'].map(v)], L18_EX, [uid(L17)]),
    lesson(L19, 19, 'Substantivação (こと, の)', ['Transformar ações em substantivos com こと e の.', 'Dizer do que gosta (ことがすき) e o que consegue fazer (ことができる).'],
      [uid('text-m2-19-sonho'), grammarId('koto-no'), ...['suki', 'dekimasu', 'yume', 'souji', 'taihen', 'kanji'].map(v)], L19_EX, [uid(L18)]),
    lesson(L20, 20, 'Comparação', ['Dizer o que é mais com のほうが.', 'Comparar dois itens com より.'],
      [uid('text-m2-20-compras'), grammarId('comparison'), ...['eki', 'chikai', 'hayai', 'jitensha', 'suupaa'].map(v)], L20_EX, [uid(L19)]),
  ];
  const exam: ExamDefinition = {
    ...base(P, 'Prova final do módulo 2', SOURCES, { prerequisite_ids: [uid(L20)] }),
    content_type: 'EXAM', exam_kind: 'MODULE_TEST', module_code: 'M2', internal_pass_threshold: 0.7,
    sections: [
      { section_id: 'escolha', section_kind: 'GRAMMAR_READING', title_pt: 'Parte 1: múltipla escolha', time_limit_minutes: 6, exercise_ids: EXAM.mc.map((e) => e.def.id), reported_separately: false },
      { section_id: 'vf', section_kind: 'GRAMMAR_READING', title_pt: 'Parte 2: verdadeiro ou falso', time_limit_minutes: 4, exercise_ids: EXAM.tf.map((e) => e.def.id), reported_separately: false },
      { section_id: 'completar', section_kind: 'PRODUCTION', title_pt: 'Parte 3: complete com a forma certa', time_limit_minutes: 10, exercise_ids: EXAM.fill.map((e) => e.def.id), reported_separately: false },
      { section_id: 'traducao', section_kind: 'PRODUCTION', title_pt: 'Parte 4: tradução', time_limit_minutes: 25, exercise_ids: EXAM.trad.map((e) => e.def.id), reported_separately: false },
    ],
    official_score_disclaimer_pt: 'Prova interna do Michi, no formato da prova de revisão da apostila 2. O mínimo de 70% por parte é uma regra do curso, não uma nota do JLPT.',
  };
  const exercises = [...L16_EX, ...L17_EX, ...L18_EX, ...L19_EX, ...L20_EX, ...EXAM.mc, ...EXAM.tf, ...EXAM.fill, ...EXAM.trad];
  return { lessons, exercises, exam, texts: TEXTS_M2B };
}
