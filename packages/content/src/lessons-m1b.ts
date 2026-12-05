// M1 topics 3–5 (の, adjective い past, verb + を) and Prova 1.1 (topics 1–5).
// Topics follow Nihongo Easy 1; all sentences, dialogues and exercises are original.
import type { ExamDefinition, LessonItem, TextItem } from '@michi/contract';
import { choice, q, text, typed } from './lessons.ts';
import { grammarId, kanjiId, vocabId as v } from './lexicon.ts';
import { SRC, V, base, clozeSlot, exercise, particleSlot, uid, type AuthoredExercise } from './lib.ts';

const SOURCES = [SRC.michi, SRC.nihongoEasy];
const TOPIC = 'TOPIC_PARTICLE' as const;
const POSS = 'POSSESSIVE_PARTICLE' as const;
const OBJ = 'OBJECT_PARTICLE' as const;

// ---------- Texts ----------

export const TEXTS_M1B: TextItem[] = [
  text('text-m1-03-fotos', 'Situação: de quem é?', 'DIALOGUE',
    'マリア：これはたなかさんの本ですか。\nたなか：はい、わたしの本です。日本の山の本です。\nマリア：おおきいですね。これはだれのかばんですか。\nたなか：やまだ先生のかばんです。',
    'マリア：これはたなかさんのほんですか。\nたなか：はい、わたしのほんです。にほんのやまのほんです。\nマリア：おおきいですね。これはだれのかばんですか。\nたなか：やまだせんせいのかばんです。',
    'Maria: Este é o livro do Tanaka?\nTanaka: Sim, é o meu livro. É um livro sobre as montanhas do Japão.\nMaria: Que grande! De quem é esta bolsa?\nTanaka: É a bolsa do professor Yamada.',
    [q('q1', 'De quem é o livro?', ['do Tanaka', 'da Maria', 'do professor Yamada'], 'たなか：はい、わたしの本です。'),
     q('q2', 'De quem é a bolsa?', ['do professor Yamada', 'do Tanaka', 'da Maria'], 'やまだ先生のかばんです。')]),
  text('text-m1-04-fimdesemana', 'Situação: como foi ontem', 'DIALOGUE',
    'たなか：きのうのえいがはたのしかったですか。\nマリア：はい、たのしかったです。\nたなか：ばんごはんはおいしかったですか。\nマリア：はい、おいしかったです。でも、きのうはさむかったです。',
    'たなか：きのうのえいがはたのしかったですか。\nマリア：はい、たのしかったです。\nたなか：ばんごはんはおいしかったですか。\nマリア：はい、おいしかったです。でも、きのうはさむかったです。',
    'Tanaka: O filme de ontem foi divertido?\nMaria: Sim, foi divertido.\nTanaka: O jantar estava gostoso?\nMaria: Sim, estava gostoso. Mas ontem estava frio.',
    [q('q1', 'Como foi o filme?', ['divertido', 'chato', 'caro'], 'はい、たのしかったです。'),
     q('q2', 'Como estava o tempo ontem?', ['frio', 'quente', 'bom'], 'きのうはさむかったです。（でも = mas）')]),
  text('text-m1-05-domingo', 'Situação: o que você faz no domingo', 'DIALOGUE',
    'マリア：たなかさんはアニメをみますか。\nたなか：はい、みます。マリアさんは。\nマリア：わたしはドラマをみます。\nたなか：ひるごはんはなにをたべますか。\nマリア：やきそばをたべます。',
    'マリア：たなかさんはアニメをみますか。\nたなか：はい、みます。マリアさんは。\nマリア：わたしはドラマをみます。\nたなか：ひるごはんはなにをたべますか。\nマリア：やきそばをたべます。',
    'Maria: Você (Tanaka) assiste anime?\nTanaka: Sim, assisto. E você, Maria?\nMaria: Eu assisto doramas.\nTanaka: O que você come no almoço?\nMaria: Como yakisoba.',
    [q('q1', 'O que a Maria assiste?', ['doramas', 'anime', 'filmes'], 'わたしはドラマをみます。'),
     q('q2', 'O que a Maria come no almoço?', ['yakisoba', 'lámen', 'sushi'], 'やきそばをたべます。')]),
];

// ---------- Topic 3: の ----------

const L3 = 'lesson-m1-03';
const L3_EX: AuthoredExercise[] = [
  typed(L3, 'guiado', 1, {
    type: 'KANJI_READING', prompt_pt: 'Como se lê?', prompt_ja: '山', answer: 'やま', reading: 'やま', targets: [kanjiId('山'), v('yama')],
    hints: ['Significa "montanha".', 'Leitura japonesa (kun), sozinho.'],
  }, [{ input: 'やま', expect: 'EXACT_MATCH' }, { input: 'さん', expect: 'READING_ERROR', note: 'leitura chinesa, usada em nomes como ふじさん' }]),
  typed(L3, 'guiado', 2, {
    type: 'PARTICLE_CLOZE', prompt_pt: 'Complete: "Este é o livro do Tanaka."', prompt_ja: 'これはたなかさん（　）本です。', answer: 'の', reading: 'の',
    slots: [clozeSlot('poss', POSS, ['の'], ['は', 'が', 'を'])], targets: [grammarId('no-possessive')],
    hints: ['É a partícula que liga o dono à coisa.', 'Funciona como "de": livro DO Tanaka.', 'É の.'],
  }, [{ input: 'の', expect: 'EXACT_MATCH' }, { input: 'は', expect: 'PARTICLE_ERROR' }]),
  choice(L3, 'guiado', 3, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Qual destas quer dizer "o meu livro"?', options: ['わたしの本', '本のわたし', 'わたし本', 'わたしは本'],
    targets: [grammarId('no-possessive')], skill: 'GRAMMAR', hints: ['O dono vem primeiro, depois の, depois a coisa.'],
  }),
  typed(L3, 'livre', 1, {
    prompt_pt: 'Escreva em japonês: "A montanha do Japão é grande."', answer: '日本の山はおおきいです。', reading: 'にほんのやまはおおきいです。',
    slots: [
      particleSlot('poss', POSS, ['の'], ['日本', 'にほん'], undefined, ['は', 'が']),
      particleSlot('topic', TOPIC, ['は'], ['山', 'やま'], ['おおきい'], ['が', 'を'], true),
    ],
    variants: [V.kanaForKanji(['日', '本', '山']), V.alias('v-misto', '日本のやまはおおきいです。', 'Em kana também está certo enquanto você aprende o kanji 山.')], forbidden: ['日本の山はおおきい。', 'にほんのやまはおおきい。', '山の日本はおおきいです。', 'やまのにほんはおおきいです。'],
    targets: [grammarId('no-possessive'), v('yama'), v('nihon')],
    hints: ['"Do Japão" vem antes: 日本の.', '日本の山 + は + adjetivo + です.', '日本の山は…です。'],
  }, [
    { input: '日本の山はおおきいです。', expect: 'EXACT_MATCH' },
    { input: 'にほんのやまはおおきいです', expect: 'VALID_VARIANT', note: 'tudo em kana' },
    { input: '日本のやまはおおきいです。', expect: 'VALID_VARIANT', note: 'kanji e kana misturados' },
    { input: 'やまのにほんはおおきいです', expect: 'CONTEXT_MISMATCH', note: 'ordem invertida (cadastrada)' },
    { input: 'にほんのやまはおおきい', expect: 'CONTEXT_MISMATCH', note: 'faltou です' },
    { input: '日本の山がおおきいです', expect: 'PARTICLE_ERROR' },
  ]),
  typed(L3, 'livre', 2, {
    prompt_pt: 'Escreva em japonês: "O carro do Tanaka é caro."', answer: 'たなかさんのくるまはたかいです。', reading: 'たなかさんのくるまはたかいです。',
    slots: [
      particleSlot('poss', POSS, ['の'], ['たなかさん'], undefined, ['は', 'が']),
      particleSlot('topic', TOPIC, ['は'], ['くるま'], ['たかい'], ['が', 'を'], true),
    ],
    forbidden: ['たなかさんのくるまはたかい。', 'くるまのたなかさんはたかいです。', 'たなかさんのくるまはやすいです。'],
    targets: [grammarId('no-possessive'), v('kuruma'), v('takai')],
    hints: ['"Do Tanaka" = たなかさんの.', 'たなかさんのくるま + は + たかい + です.'],
  }, [
    { input: 'たなかさんのくるまはたかいです。', expect: 'EXACT_MATCH' },
    { input: 'たなかさんのくるまはたかいです', expect: 'EXACT_MATCH', note: 'sem 。' },
    { input: 'たなかさんくるまはたかいです', expect: 'NEEDS_REVIEW', note: 'faltou の: sem âncora seguinte vai para revisão humana (limitação)' },
    { input: 'たなかさんのくるまはやすいです', expect: 'CONTEXT_MISMATCH', note: 'antônimo' },
    { input: 'たなかさんのくるまはたかい', expect: 'CONTEXT_MISMATCH', note: 'faltou です' },
  ]),
  typed(L3, 'producao', 1, {
    prompt_pt: 'Escreva em japonês: "O meu livro é grande."', answer: 'わたしの本はおおきいです。', reading: 'わたしのほんはおおきいです。',
    slots: [
      particleSlot('poss', POSS, ['の'], ['わたし'], undefined, ['は', 'が']),
      particleSlot('topic', TOPIC, ['は'], ['本', 'ほん'], ['おおきい'], ['が', 'を'], true),
    ],
    variants: [V.kanaForKanji(['本'])], forbidden: ['わたしの本はおおきい。', 'わたしのほんはおおきい。', 'わたしは本はおおきいです。'],
    targets: [grammarId('no-possessive'), v('hon'), v('ookii')],
    hints: ['"Meu" = "de mim": わたしの.', 'わたしの本 + は + おおきい + です.'],
  }, [
    { input: 'わたしの本はおおきいです。', expect: 'EXACT_MATCH' },
    { input: 'わたしのほんはおおきいです', expect: 'VALID_VARIANT', note: 'kana no lugar do kanji' },
    { input: 'わたしのほんはおおきい', expect: 'CONTEXT_MISMATCH', note: 'faltou です' },
    { input: 'わたしのほんがおおきいです', expect: 'PARTICLE_ERROR' },
  ]),
  typed(L3, 'producao', 2, {
    prompt_pt: 'Escreva em japonês: "O sushi de hoje está gostoso."', answer: 'きょうのすしはおいしいです。', reading: 'きょうのすしはおいしいです。',
    slots: [
      particleSlot('poss', POSS, ['の'], ['きょう'], undefined, ['は', 'が']),
      particleSlot('topic', TOPIC, ['は'], ['すし'], ['おいしい'], ['が', 'を'], true),
    ],
    forbidden: ['きょうのすしはおいしい。', 'すしのきょうはおいしいです。'], targets: [grammarId('no-possessive'), v('kyou'), v('sushi')],
    hints: ['"De hoje" = きょうの, e vem antes de すし.', 'きょうのすし + は + おいしい + です.'],
  }, [
    { input: 'きょうのすしはおいしいです。', expect: 'EXACT_MATCH' },
    { input: 'すしのきょうはおいしいです', expect: 'CONTEXT_MISMATCH', note: 'ordem invertida' },
    { input: 'きょうのすしはおいしい', expect: 'CONTEXT_MISMATCH', note: 'faltou です' },
    { input: 'きょうのすしをおいしいです', expect: 'PARTICLE_ERROR' },
  ]),
  typed(L3, 'producao', 3, {
    prompt_pt: 'Escreva em japonês: "Esta é a bolsa da Maria."', answer: 'これはマリアさんのかばんです。', reading: 'これはマリアさんのかばんです。',
    slots: [
      particleSlot('topic', TOPIC, ['は'], ['これ'], ['マリアさん', 'まりあさん'], ['が', 'を'], true),
      particleSlot('poss', POSS, ['の'], ['マリアさん', 'まりあさん'], undefined, ['は', 'が']),
    ],
    variants: [V.hiraganaForKatakana()], forbidden: ['これはマリアさんのかばん。', 'これはかばんのマリアさんです。'],
    targets: [grammarId('no-possessive'), grammarId('wa-desu'), v('kaban')],
    hints: ['"Esta" = これ.', 'Bolsa da Maria = マリアさんのかばん.', 'これは…です。'],
  }, [
    { input: 'これはマリアさんのかばんです。', expect: 'EXACT_MATCH' },
    { input: 'これはまりあさんのかばんです', expect: 'VALID_VARIANT', note: 'nome em hiragana' },
    { input: 'これはマリアさんかばんです', expect: 'PARTICLE_ERROR', note: 'faltou の (o analisador lê か como partícula)' },
    { input: 'これはマリアさんのかばん', expect: 'CONTEXT_MISMATCH', note: 'faltou です' },
  ]),
  choice(L3, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o diálogo. De quem é a bolsa?', options: ['do professor Yamada', 'do Tanaka', 'da Maria', 'de ninguém'],
    targets: [uid('text-m1-03-fotos')], skill: 'READING', text: 'text-m1-03-fotos', hints: ['Veja a última fala do Tanaka.'],
  }),
];

// ---------- Topic 4: adjective い past ----------

const L4 = 'lesson-m1-04';
const L4_EX: AuthoredExercise[] = [
  choice(L4, 'guiado', 1, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Qual é o passado educado de おいしいです?', options: ['おいしかったです', 'おいしいでした', 'おいしくたです', 'おいしだったです'],
    targets: [grammarId('i-adj-past')], skill: 'GRAMMAR', hints: ['Tire o い final e ponha かった.'],
  }),
  choice(L4, 'guiado', 2, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Qual é o passado de いいです (é bom)?', options: ['よかったです', 'いかったです', 'いいでした', 'よいでした'],
    targets: [grammarId('i-adj-past'), v('ii')], skill: 'GRAMMAR', hints: ['いい é irregular: o passado vem de よい.'],
  }),
  typed(L4, 'guiado', 3, {
    prompt_pt: 'Passe para o passado: たのしいです (é divertido).', answer: 'たのしかったです。', reading: 'たのしかったです。',
    forbidden: ['たのしいでした。', 'たのしかった。', 'たのしいです。'], targets: [grammarId('i-adj-past'), v('tanoshii')],
    hints: ['Tire o い: たのし.', 'Ponha かった e depois です.', 'たのし + かったです.'],
  }, [
    { input: 'たのしかったです。', expect: 'EXACT_MATCH' },
    { input: 'たのしいでした', expect: 'CONTEXT_MISMATCH', note: 'passado no です (erro comum)' },
    { input: 'たのしいです', expect: 'CONTEXT_MISMATCH', note: 'continuou no presente' },
  ]),
  typed(L4, 'livre', 1, {
    prompt_pt: 'Escreva em japonês: "O almoço estava gostoso."', answer: 'ひるごはんはおいしかったです。', reading: 'ひるごはんはおいしかったです。',
    slots: [particleSlot('topic', TOPIC, ['は'], ['ひるごはん'], undefined, ['が', 'を'])],
    forbidden: ['ひるごはんはおいしいです。', 'ひるごはんはおいしいでした。', 'ひるごはんはおいしかった。'],
    targets: [grammarId('i-adj-past'), v('hirugohan'), v('oishii')],
    hints: ['Almoço = ひるごはん.', 'おいしい no passado: おいしかった.', 'ひるごはんは…です。'],
  }, [
    { input: 'ひるごはんはおいしかったです。', expect: 'EXACT_MATCH' },
    { input: 'ひるごはんはおいしいでした', expect: 'CONTEXT_MISMATCH', note: 'passado no です' },
    { input: 'ひるごはんはおいしいです', expect: 'CONTEXT_MISMATCH', note: 'presente' },
    { input: 'ひるごはんがおいしかったです', expect: 'PARTICLE_ERROR' },
  ]),
  typed(L4, 'livre', 2, {
    prompt_pt: 'Escreva em japonês: "Ontem estava frio."', answer: 'きのうはさむかったです。', reading: 'きのうはさむかったです。',
    slots: [particleSlot('topic', TOPIC, ['は'], ['きのう'], undefined, ['が', 'を'])],
    variants: [V.alias('v-sem-topico', 'きのうさむかったです。', 'Com palavras de tempo, は pode ficar de fora na conversa.')],
    forbidden: ['きのうはさむいです。', 'きのうはさむいでした。', 'きのうはあつかったです。'],
    targets: [grammarId('i-adj-past'), v('kinou'), v('samui')],
    hints: ['Ontem = きのう.', 'さむい no passado: さむかった.'],
  }, [
    { input: 'きのうはさむかったです。', expect: 'EXACT_MATCH' },
    { input: 'きのうさむかったです', expect: 'VALID_VARIANT', note: 'sem は' },
    { input: 'きのうはさむいでした', expect: 'CONTEXT_MISMATCH' },
    { input: 'きのうはあつかったです', expect: 'CONTEXT_MISMATCH', note: 'quente, não frio' },
  ]),
  typed(L4, 'producao', 1, {
    prompt_pt: 'Escreva em japonês: "O filme de ontem foi divertido."', answer: 'きのうのえいがはたのしかったです。', reading: 'きのうのえいがはたのしかったです。',
    slots: [
      particleSlot('poss', POSS, ['の'], ['きのう'], undefined, ['は', 'が']),
      particleSlot('topic', TOPIC, ['は'], ['えいが'], undefined, ['が', 'を']),
    ],
    forbidden: ['きのうのえいがはたのしいでした。', 'きのうのえいがはたのしいです。', 'きのうのえいがはたのしかった。'],
    targets: [grammarId('i-adj-past'), grammarId('no-possessive'), v('eiga'), v('tanoshii')],
    hints: ['"De ontem" vem antes: きのうの.', 'たのしい → たのしかった.', 'きのうのえいがは…です。'],
  }, [
    { input: 'きのうのえいがはたのしかったです。', expect: 'EXACT_MATCH' },
    { input: 'きのうのえいがはたのしいでした', expect: 'CONTEXT_MISMATCH' },
    { input: 'きのうえいがはたのしかったです', expect: 'NEEDS_REVIEW', note: 'faltou の: revisão humana (limitação)' },
  ]),
  typed(L4, 'producao', 2, {
    prompt_pt: 'Escreva em japonês: "O carro do Tanaka estava barato."', answer: 'たなかさんのくるまはやすかったです。', reading: 'たなかさんのくるまはやすかったです。',
    slots: [
      particleSlot('poss', POSS, ['の'], ['たなかさん'], undefined, ['は', 'が']),
      particleSlot('topic', TOPIC, ['は'], ['くるま'], undefined, ['が', 'を']),
    ],
    forbidden: ['たなかさんのくるまはやすいでした。', 'たなかさんのくるまはやすいです。', 'たなかさんのくるまはたかかったです。'],
    targets: [grammarId('i-adj-past'), v('yasui'), v('kuruma')],
    hints: ['Barato = やすい.', 'やすい → やすかった.'],
  }, [
    { input: 'たなかさんのくるまはやすかったです。', expect: 'EXACT_MATCH' },
    { input: 'たなかさんのくるまはやすいでした', expect: 'CONTEXT_MISMATCH' },
    { input: 'たなかさんのくるまはたかかったです', expect: 'CONTEXT_MISMATCH', note: 'caro, não barato' },
  ]),
  typed(L4, 'producao', 3, {
    prompt_pt: 'Escreva em japonês: "O jantar de hoje estava gostoso."', answer: 'きょうのばんごはんはおいしかったです。', reading: 'きょうのばんごはんはおいしかったです。',
    slots: [
      particleSlot('poss', POSS, ['の'], ['きょう'], undefined, ['は', 'が']),
      particleSlot('topic', TOPIC, ['は'], ['ばんごはん', 'ばんごはん'], undefined, ['が', 'を']),
    ],
    variants: [V.alias('v-yorugohan', 'きょうのよるごはんはおいしかったです。', 'よるごはん também quer dizer jantar.')],
    forbidden: ['きょうのばんごはんはおいしいでした。', 'きょうのばんごはんはおいしいです。'],
    targets: [grammarId('i-adj-past'), v('bangohan'), v('kyou')],
    hints: ['Jantar = ばんごはん.', 'きょうのばんごはん + は + おいしかった + です.'],
  }, [
    { input: 'きょうのばんごはんはおいしかったです。', expect: 'EXACT_MATCH' },
    { input: 'きょうのよるごはんはおいしかったです', expect: 'VALID_VARIANT', note: 'よるごはん' },
    { input: 'きょうのばんごはんはおいしいでした', expect: 'CONTEXT_MISMATCH' },
  ]),
  choice(L4, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o diálogo. Como estava o tempo ontem?', options: ['frio', 'quente', 'bom', 'não diz'],
    targets: [uid('text-m1-04-fimdesemana')], skill: 'READING', text: 'text-m1-04-fimdesemana', hints: ['Procure さむい ou あつい.'],
  }),
];

// ---------- Topic 5: verb + を ----------

const L5 = 'lesson-m1-05';
const L5_EX: AuthoredExercise[] = [
  typed(L5, 'guiado', 1, {
    type: 'PARTICLE_CLOZE', prompt_pt: 'Complete com a partícula do objeto.', prompt_ja: 'わたしはすし（　）たべます。', answer: 'を', reading: 'を',
    slots: [clozeSlot('obj', OBJ, ['を'], ['は', 'が', 'お'])], targets: [grammarId('wo-verb')],
    hints: ['Aquilo que se come é o objeto.', 'Lê-se "o", mas é outra letra.', 'É を.'],
  }, [{ input: 'を', expect: 'EXACT_MATCH' }, { input: 'は', expect: 'PARTICLE_ERROR' }]),
  exercise(L5, 'guiado', 2, {
    exercise_type: 'SENTENCE_ORDERING', prompt_direction: 'MEANING_TO_JP', prompt_pt: 'Monte a frase "Eu como lámen."', target_skill: 'GRAMMAR',
    target_content_ids: [grammarId('wo-verb')], input_modes: ['TOKEN_ORDER'], canonical_answer: 'わたしはラーメンをたべます。',
    order_tokens: ['わたし', 'は', 'ラーメン', 'を', 'たべます'], hints_pt: ['Assunto primeiro.', 'O verbo vai no fim.'],
  }, [], SOURCES),
  choice(L5, 'guiado', 3, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Onde fica o verbo na frase japonesa?', options: ['no fim', 'no começo', 'depois do assunto', 'em qualquer lugar'],
    targets: [grammarId('wo-verb')], skill: 'GRAMMAR', hints: ['わたしはすしを…'],
  }),
  typed(L5, 'livre', 1, {
    prompt_pt: 'Escreva em japonês: "Eu como lámen."', answer: 'わたしはラーメンをたべます。', reading: 'わたしはラーメンをたべます。',
    slots: [
      particleSlot('topic', TOPIC, ['は'], ['わたし'], ['ラーメン', 'らーめん'], ['が', 'を'], true),
      particleSlot('obj', OBJ, ['を'], ['ラーメン', 'らーめん'], undefined, ['は', 'が']),
    ],
    variants: [V.omitTopic('ラーメンをたべます。'), V.hiraganaForKatakana()],
    forbidden: ['わたしはラーメンをたべる。', 'わたしはラーメンをみます。'], targets: [grammarId('wo-verb'), v('raamen'), v('tabemasu')],
    hints: ['Assunto: わたしは.', 'Objeto + を: ラーメンを.', 'O verbo たべます no fim.'],
  }, [
    { input: 'わたしはラーメンをたべます。', expect: 'EXACT_MATCH' },
    { input: 'ラーメンをたべます', expect: 'VALID_VARIANT', note: 'tópico omitido' },
    { input: 'わたしはらーめんをたべます', expect: 'VALID_VARIANT', note: 'katakana em hiragana' },
    { input: 'わたしはラーメンがたべます', expect: 'PARTICLE_ERROR' },
    { input: 'わたしはラーメンをみます', expect: 'CONTEXT_MISMATCH', note: 'verbo trocado' },
  ]),
  typed(L5, 'livre', 2, {
    prompt_pt: 'Escreva em japonês: "Eu assisto anime."', answer: 'わたしはアニメをみます。', reading: 'わたしはアニメをみます。',
    slots: [
      particleSlot('topic', TOPIC, ['は'], ['わたし'], ['アニメ', 'あにめ'], ['が', 'を'], true),
      particleSlot('obj', OBJ, ['を'], ['アニメ', 'あにめ'], undefined, ['は', 'が']),
    ],
    variants: [V.omitTopic('アニメをみます。'), V.hiraganaForKatakana()],
    forbidden: ['わたしはアニメをみる。', 'わたしはアニメをたべます。'], targets: [grammarId('wo-verb'), v('anime'), v('mimasu')],
    hints: ['Anime = アニメ (katakana).', 'Assistir = みます.', 'わたしは…をみます。'],
  }, [
    { input: 'わたしはアニメをみます。', expect: 'EXACT_MATCH' },
    { input: 'わたしはあにめをみます', expect: 'VALID_VARIANT', note: 'katakana em hiragana (padrão do aluno)' },
    { input: 'アニメをみます', expect: 'VALID_VARIANT' },
    { input: 'わたしはアニメはみます', expect: 'PARTICLE_ERROR' },
  ]),
  typed(L5, 'producao', 1, {
    prompt_pt: 'Escreva em japonês: "O Tanaka come yakisoba."', answer: 'たなかさんはやきそばをたべます。', reading: 'たなかさんはやきそばをたべます。',
    slots: [
      particleSlot('topic', TOPIC, ['は'], ['たなかさん'], ['やきそば'], ['が', 'を'], true),
      particleSlot('obj', OBJ, ['を'], ['やきそば'], undefined, ['は', 'が']),
    ],
    forbidden: ['たなかさんはやきそばをたべる。'], targets: [grammarId('wo-verb'), v('yakisoba'), v('tabemasu')],
    hints: ['たなかさんは no começo.', 'やきそばを + たべます.'],
  }, [
    { input: 'たなかさんはやきそばをたべます。', expect: 'EXACT_MATCH' },
    { input: 'たなかさんはやきそばたべます', expect: 'NEEDS_REVIEW', note: 'faltou を: revisão humana (limitação)' },
    { input: 'たなかさんはやきそばをたべる', expect: 'CONTEXT_MISMATCH', note: 'forma de dicionário numa frase educada' },
  ]),
  typed(L5, 'producao', 2, {
    prompt_pt: 'Escreva em japonês: "A Maria assiste dorama."', answer: 'マリアさんはドラマをみます。', reading: 'マリアさんはドラマをみます。',
    slots: [
      particleSlot('topic', TOPIC, ['は'], ['マリアさん', 'まりあさん'], ['ドラマ', 'どらま'], ['が', 'を'], true),
      particleSlot('obj', OBJ, ['を'], ['ドラマ', 'どらま'], undefined, ['は', 'が']),
    ],
    variants: [V.hiraganaForKatakana()], forbidden: ['マリアさんはドラマをみる。'], targets: [grammarId('wo-verb'), v('dorama'), v('mimasu')],
    hints: ['Dorama = ドラマ (katakana).', 'マリアさんは…をみます。'],
  }, [
    { input: 'マリアさんはドラマをみます。', expect: 'EXACT_MATCH' },
    { input: 'まりあさんはどらまをみます', expect: 'VALID_VARIANT', note: 'katakana em hiragana' },
    { input: 'マリアさんはドラマがみます', expect: 'PARTICLE_ERROR' },
  ]),
  typed(L5, 'producao', 3, {
    prompt_pt: 'Responda à pergunta: ひるごはんはなにをたべますか。 Diga que come sushi.', answer: 'すしをたべます。', reading: 'すしをたべます。',
    slots: [particleSlot('obj', OBJ, ['を'], ['すし'], undefined, ['は', 'が'])],
    variants: [V.alias('v-watashi', 'わたしはすしをたべます。', 'Também está certo com o assunto.'), V.alias('v-osushi', 'おすしをたべます。', 'おすし é a forma mais delicada.')],
    forbidden: ['すしをたべる。', 'すしをみます。'], targets: [grammarId('wo-verb'), v('sushi'), v('tabemasu')],
    hints: ['Na resposta, o assunto pode ficar de fora.', 'すしを + たべます.'],
  }, [
    { input: 'すしをたべます。', expect: 'EXACT_MATCH' },
    { input: 'わたしはすしをたべます', expect: 'VALID_VARIANT' },
    { input: 'すしたべます', expect: 'NEEDS_REVIEW', note: 'faltou を: revisão humana (limitação)' },
    { input: 'すしをみます', expect: 'CONTEXT_MISMATCH' },
  ]),
  choice(L5, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o diálogo. O que a Maria assiste?', options: ['doramas', 'anime', 'filmes', 'nada'],
    targets: [uid('text-m1-05-domingo')], skill: 'READING', text: 'text-m1-05-domingo', hints: ['Veja a frase com みます da Maria.'],
  }),
];

// ---------- Prova 1.1 (topics 1–5) ----------

const P = 'exam-m1-1';
const EXAM_EX = {
  vocab: [
    typed(P, 'prova', 1, { type: 'KANJI_READING', prompt_pt: 'Como se lê?', prompt_ja: '山', answer: 'やま', reading: 'やま', targets: [v('yama')], hints: [] },
      [{ input: 'やま', expect: 'EXACT_MATCH' }, { input: 'さん', expect: 'READING_ERROR' }]),
    typed(P, 'prova', 2, { type: 'KANJI_READING', prompt_pt: 'Como se lê?', prompt_ja: '学生', answer: 'がくせい', reading: 'がくせい', targets: [v('gakusei')], hints: [] },
      [{ input: 'がくせい', expect: 'EXACT_MATCH' }, { input: 'がくせ', expect: 'READING_ERROR' }]),
    choice(P, 'prova', 3, { type: 'VOCABULARY_CONTEXT', prompt_pt: 'Qual palavra quer dizer "ontem"?', options: ['きのう', 'きょう', 'あさ', 'ばん'], targets: [v('kinou')], skill: 'MEANING', hints: [] }),
    choice(P, 'prova', 4, { type: 'VOCABULARY_CONTEXT', prompt_pt: 'Complete: えいがを（　）。', options: ['みます', 'たべます', 'あります', 'です'], targets: [v('mimasu')], skill: 'MEANING', hints: [] }),
  ],
  grammar: [
    typed(P, 'prova', 5, {
      type: 'PARTICLE_CLOZE', prompt_pt: 'Complete com a partícula.', prompt_ja: 'これはわたし（　）ペンです。', answer: 'の', reading: 'の',
      slots: [clozeSlot('poss', POSS, ['の'], ['は', 'が', 'を'])], targets: [grammarId('no-possessive')], hints: [],
    }, [{ input: 'の', expect: 'EXACT_MATCH' }, { input: 'は', expect: 'PARTICLE_ERROR' }]),
    typed(P, 'prova', 6, {
      type: 'PARTICLE_CLOZE', prompt_pt: 'Complete com a partícula.', prompt_ja: 'マリアさんはアニメ（　）みます。', answer: 'を', reading: 'を',
      slots: [clozeSlot('obj', OBJ, ['を'], ['は', 'が', 'お'])], targets: [grammarId('wo-verb')], hints: [],
    }, [{ input: 'を', expect: 'EXACT_MATCH' }, { input: 'が', expect: 'PARTICLE_ERROR' }]),
    typed(P, 'prova', 7, {
      prompt_pt: 'Escreva em japonês: "Isto é chá?"', answer: 'これはおちゃですか。', reading: 'これはおちゃですか。',
      slots: [particleSlot('topic', TOPIC, ['は'], ['これ'], ['おちゃ'], ['が', 'を'], true)],
      forbidden: ['これはおちゃです。'], targets: [grammarId('ka-question'), v('ocha')], hints: [],
    }, [{ input: 'これはおちゃですか。', expect: 'EXACT_MATCH' }, { input: 'これはおちゃです', expect: 'CONTEXT_MISMATCH' }, { input: 'これはおちやですか', expect: 'NEEDS_REVIEW', note: 'erro depois da âncora: revisão humana' }]),
    typed(P, 'prova', 8, {
      prompt_pt: 'Escreva em japonês: "O café da manhã estava gostoso."', answer: 'あさごはんはおいしかったです。', reading: 'あさごはんはおいしかったです。',
      slots: [particleSlot('topic', TOPIC, ['は'], ['あさごはん'], undefined, ['が', 'を'])],
      forbidden: ['あさごはんはおいしいでした。', 'あさごはんはおいしいです。'], targets: [grammarId('i-adj-past'), v('asagohan')], hints: [],
    }, [{ input: 'あさごはんはおいしかったです。', expect: 'EXACT_MATCH' }, { input: 'あさごはんはおいしいでした', expect: 'CONTEXT_MISMATCH' }]),
    typed(P, 'prova', 9, {
      prompt_pt: 'Escreva em japonês: "O professor come sushi."', answer: '先生はすしをたべます。', reading: 'せんせいはすしをたべます。',
      slots: [
        particleSlot('topic', TOPIC, ['は'], ['先生', 'せんせい'], ['すし'], ['が', 'を'], true),
        particleSlot('obj', OBJ, ['を'], ['すし'], undefined, ['は', 'が']),
      ],
      variants: [V.kanaForKanji(['先', '生'])], forbidden: ['先生はすしをたべる。', 'せんせいはすしをたべる。'], targets: [grammarId('wo-verb'), v('sensei')], hints: [],
    }, [{ input: '先生はすしをたべます。', expect: 'EXACT_MATCH' }, { input: 'せんせいはすしをたべます', expect: 'VALID_VARIANT' }, { input: 'せんせいはすしがたべます', expect: 'PARTICLE_ERROR' }]),
    choice(P, 'prova', 10, { type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o diálogo. Como foi o filme?', options: ['divertido', 'chato', 'caro', 'frio'], targets: [uid('text-m1-04-fimdesemana')], skill: 'READING', text: 'text-m1-04-fimdesemana', hints: [] }),
    choice(P, 'prova', 11, { type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o diálogo. De quem é o livro?', options: ['do Tanaka', 'da Maria', 'do professor Yamada', 'de ninguém'], targets: [uid('text-m1-03-fotos')], skill: 'READING', text: 'text-m1-03-fotos', hints: [] }),
  ],
};

// ---------- Assembly ----------

const lesson = (key: string, sequence: number, title: string, objectives: string[], items: string[], exs: AuthoredExercise[], prereq: string[]): LessonItem => ({
  ...base(key, title, SOURCES, { prerequisite_ids: prereq }), content_type: 'LESSON', module_code: 'M1', sequence, learning_objectives_pt: objectives,
  estimated_minutes: 30, content_item_ids: items, exercise_ids: exs.map((e) => e.def.id),
});

export function buildM1b() {
  const lessons = [
    lesson(L3, 3, 'Partícula の', ['Dizer de quem é uma coisa: わたしの本.', 'Ligar dois substantivos: 日本の山, きょうのすし.', 'Ler o kanji 山.'],
      [uid('text-m1-03-fotos'), grammarId('no-possessive'), ...['yama', 'umi', 'anata', 'kyou', 'tanoshii', 'anime'].map(v), kanjiId('山')], L3_EX, [uid('lesson-m1-02')]),
    lesson(L4, 4, 'Adjetivos い no passado', ['Dizer como algo estava: おいしかったです.', 'Usar o irregular いい → よかったです.', 'Falar das refeições e de ontem.'],
      [uid('text-m1-04-fimdesemana'), grammarId('i-adj-past'), ...['kinou', 'asagohan', 'hirugohan', 'bangohan', 'eiga', 'atsui', 'samui', 'ii'].map(v)], L4_EX, [uid(L3)]),
    lesson(L5, 5, 'Estrutura verbal e を', ['Montar frases com o verbo no fim.', 'Marcar o objeto com を.', 'Usar たべます e みます.'],
      [uid('text-m1-05-domingo'), grammarId('wo-verb'), ...['tabemasu', 'mimasu', 'raamen', 'yakisoba', 'dorama'].map(v)], L5_EX, [uid(L4)]),
  ];
  const exam: ExamDefinition = {
    ...base(P, 'Prova 1.1: tópicos 1 a 5', SOURCES, { prerequisite_ids: [uid(L5)] }),
    content_type: 'EXAM', exam_kind: 'MODULE_TEST', module_code: 'M1', internal_pass_threshold: 0.7,
    sections: [
      { section_id: 'vocab', section_kind: 'VOCABULARY', title_pt: 'Vocabulário e kanji', time_limit_minutes: 5, exercise_ids: EXAM_EX.vocab.map((e) => e.def.id), reported_separately: false },
      { section_id: 'grammar', section_kind: 'GRAMMAR_READING', title_pt: 'Gramática e leitura', time_limit_minutes: 15, exercise_ids: EXAM_EX.grammar.map((e) => e.def.id), reported_separately: false },
    ],
    official_score_disclaimer_pt: 'Prova interna do Michi. O mínimo de 70% por seção é uma regra do curso, não uma nota do JLPT.',
  };
  const exercises = [...L3_EX, ...L4_EX, ...L5_EX, ...EXAM_EX.vocab, ...EXAM_EX.grammar];
  return { lessons, exercises, exam, texts: TEXTS_M1B };
}
