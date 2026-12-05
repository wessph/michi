// MVP lessons: M1 topic 1 (は/です), M1 topic 2 (か, なん/だれ), N5 complement 6 (あります/います), and the mini exam.
// Exercises target the learner's real error patterns (context/fontes-lidas.md §2.1).
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { countVisibleCharacters, type AudioAsset, type ExamDefinition, type LessonItem, type TargetSlot, type TextItem } from '@michi/contract';
import { GRAMMAR, grammarId, kanjiId, vocabId } from './lexicon.ts';
import { SRC, V, base, clozeSlot, exercise, mc, particleSlot, policy, uid, type AcceptedVariantT, type AuthoredExercise, type Case, type Stage } from './lib.ts';
import { AUDIO_N5 } from './audio-n5.ts';
import { AUDIO_N2 } from './audio-n2.ts';
import { AUDIO_N3 } from './audio-n3.ts';
import { AUDIO_N4 } from './audio-n4.ts';

const SOURCES = [SRC.michi, SRC.nihongoEasy];

// ---------- Texts ----------

export function text(key: string, title: string, band: TextItem['difficulty_band'], ja: string, kana: string, pt: string, questions: TextItem['questions'], audioKey?: string): TextItem {
  return {
    ...base(key, title, SOURCES), content_type: 'TEXT', text_ja: ja, reading_kana: kana, translation_pt: pt,
    character_count: countVisibleCharacters(ja), difficulty_band: band, ...(audioKey ? { audio_asset_id: uid(audioKey) } : {}), questions,
  };
}

export const q = (id: string, question_pt: string, options: string[], explanation_pt: string) => ({
  id, question_pt, options: options.map((t, i) => ({ id: `${id}-o${i + 1}`, text: t })), correct_option_id: `${id}-o1`, explanation_pt,
});

export const TEXTS: TextItem[] = [
  text('text-m1-01-apresentacao', 'Situação: apresentação', 'DIALOGUE',
    'たなか：はじめまして。たなかです。\nマリア：はじめまして。マリアです。ブラジル人です。\nたなか：わたしは学生です。\nマリア：わたしは先生です。',
    'たなか：はじめまして。たなかです。\nマリア：はじめまして。マリアです。ブラジルじんです。\nたなか：わたしはがくせいです。\nマリア：わたしはせんせいです。',
    'Tanaka: Muito prazer. Sou o Tanaka.\nMaria: Muito prazer. Sou a Maria. Sou brasileira.\nTanaka: Eu sou estudante.\nMaria: Eu sou professora.',
    [q('q1', 'Qual é a nacionalidade da Maria?', ['brasileira', 'japonesa', 'americana'], 'Ela diz ブラジル人です。'),
     q('q2', 'Quem é estudante?', ['o Tanaka', 'a Maria', 'os dois'], 'たなか：わたしは学生です。')]),
  text('text-m1-02-o-que-e', 'Situação: o que é isto?', 'DIALOGUE',
    'マリア：これはなんですか。\nたなか：それはおちゃです。\nマリア：あの人はだれですか。\nたなか：やまださんです。先生です。',
    'マリア：これはなんですか。\nたなか：それはおちゃです。\nマリア：あのひとはだれですか。\nたなか：やまださんです。せんせいです。',
    'Maria: O que é isto?\nTanaka: Isso é chá.\nMaria: Quem é aquela pessoa?\nTanaka: É o(a) Yamada. É professor(a).',
    [q('q1', 'O que a Maria está segurando?', ['chá', 'café', 'um livro'], 'それはおちゃです。'),
     q('q2', 'Quem é やまださん?', ['professor(a)', 'estudante', 'a Maria'], 'やまださんです。先生です。')]),
  text('text-n5c-06-quarto', 'Leitura: o meu quarto', 'SHORT_80',
    'わたしのへやです。へやにつくえがあります。つくえの上に本があります。いすの下にねこがいます。',
    'わたしのへやです。へやにつくえがあります。つくえのうえにほんがあります。いすのしたにねこがいます。',
    'É o meu quarto. No quarto tem uma mesa. Em cima da mesa tem um livro. Embaixo da cadeira tem um gato.',
    [q('q1', 'O que há embaixo da cadeira?', ['um gato', 'um livro', 'uma televisão'], 'いすの下にねこがいます。'),
     q('q2', 'Onde está o livro?', ['em cima da mesa', 'embaixo da cadeira', 'dentro da bolsa'], 'つくえの上に本があります。')],
    'audio-n5c-06-quarto'),
];
const textId = (k: string) => uid(k);

// ---------- Audio (Gemini TTS, provisional voice) ----------
// The N5 clips are declared in audio-n5.ts and imported at the top of this file.

export interface AudioSpec { key: string; title: string; ja: string; kana: string; pt: string; slow?: boolean }
export const AUDIO_SPECS: AudioSpec[] = [
  { key: 'audio-n5c-06-neko', title: 'Áudio: onde está o gato', ja: 'ねこはつくえの上にいます。', kana: 'ねこはつくえのうえにいます。', pt: 'O gato está em cima da mesa.' },
  { key: 'audio-n5c-06-terebi', title: 'Áudio: o que tem no quarto', ja: 'へやにテレビがあります。', kana: 'へやにテレビがあります。', pt: 'Tem uma televisão no quarto.' },
  { key: 'audio-n5c-06-quarto', title: 'Áudio: o meu quarto', ja: TEXTS[2]!.text_ja, kana: TEXTS[2]!.reading_kana, pt: TEXTS[2]!.translation_pt, slow: true },
  ...AUDIO_N5,
  ...AUDIO_N4,
  ...AUDIO_N3,
  ...AUDIO_N2,
];
const AUDIO_MANIFEST = join(dirname(fileURLToPath(import.meta.url)), '..', 'data', 'audio.json');

export function buildAudio(): { assets: AudioAsset[]; problems: string[] } {
  let manifest: Record<string, { file: string; duration_ms: number }> = {};
  try {
    manifest = JSON.parse(readFileSync(AUDIO_MANIFEST, 'utf8'));
  } catch {
    /* no audio yet */
  }
  const problems: string[] = [];
  const assets = AUDIO_SPECS.map((a) => {
    const m = manifest[a.key];
    if (!m) problems.push(`${a.key}: áudio ainda não gerado (rode pnpm --filter @michi/content tts)`);
    return {
      ...base(a.key, a.title, [SRC.michi, SRC.tts]), content_type: 'AUDIO', storage_uri: m?.file ?? `audio/${a.key}.wav`, duration_ms: m?.duration_ms ?? 1,
      language: 'ja-JP', speaker_description: 'Voz sintética (Gemini TTS, voz Kore); provisória', recording_type: 'TTS',
      speed_label: a.slow ? 'SLOW' : 'NATURAL', script_ja: a.ja, script_kana: a.kana, translation_pt: a.pt,
    } as AudioAsset;
  });
  return { assets, problems };
}

// ---------- Exercise helpers ----------

interface Typed {
  prompt_pt: string;
  context_pt?: string;
  answer: string;
  reading: string;
  slots?: TargetSlot[];
  variants?: AcceptedVariantT[];
  forbidden?: string[];
  hints: string[];
  targets: string[];
  skill?: 'PRODUCTION' | 'GRAMMAR' | 'READING';
  type?: 'JP_PRODUCTION' | 'PARTICLE_CLOZE' | 'KANJI_READING';
  prompt_ja?: string;
}

export function typed(lessonKey: string, stage: Stage, n: number, t: Typed, cases: Case[]): AuthoredExercise {
  const type = t.type ?? 'JP_PRODUCTION';
  return exercise(lessonKey, stage, n, {
    exercise_type: type,
    prompt_direction: type === 'KANJI_READING' ? 'KANJI_TO_READING' : t.context_pt ? 'CONTEXT_TO_JP' : 'MEANING_TO_JP',
    prompt_pt: t.prompt_pt, ...(t.prompt_ja ? { prompt_ja: t.prompt_ja } : {}), ...(t.context_pt ? { context_pt: t.context_pt } : {}),
    target_skill: t.skill ?? (type === 'KANJI_READING' ? 'READING' : type === 'PARTICLE_CLOZE' ? 'GRAMMAR' : 'PRODUCTION'),
    target_content_ids: t.targets, input_modes: ['IME_JAPANESE'], canonical_answer: t.answer, canonical_reading_kana: t.reading,
    answer_policy: policy({
      target_feature_ids: (t.slots ?? []).map((s) => s.slot_id), required_feature_ids: (t.slots ?? []).map((s) => s.slot_id),
      target_slots: t.slots ?? [], accepted_variants: t.variants ?? [], forbidden_variants: t.forbidden ?? [],
      ...(type === 'KANJI_READING' ? { orthography_mode: 'READING_ONLY' as const, allowed_scripts: ['HIRAGANA', 'KATAKANA', 'KANJI'] as ('HIRAGANA' | 'KATAKANA' | 'KANJI')[] } : {}),
    }),
    hints_pt: t.hints,
  }, cases, SOURCES);
}

export function choice(lessonKey: string, stage: Stage, n: number, e: {
  type: 'VOCABULARY_CONTEXT' | 'GRAMMAR_SELECTION' | 'TEXT_INFORMATION_RETRIEVAL' | 'LISTENING_CHOICE';
  prompt_pt: string; prompt_ja?: string; options: [string, ...string[]]; targets: string[]; hints: string[];
  skill: 'MEANING' | 'GRAMMAR' | 'READING' | 'LISTENING'; text?: string; audio?: string;
}): AuthoredExercise {
  return exercise(lessonKey, stage, n, {
    exercise_type: e.type,
    prompt_direction: e.type === 'LISTENING_CHOICE' ? 'AUDIO_TO_MEANING' : e.type === 'TEXT_INFORMATION_RETRIEVAL' ? 'JP_TO_PT' : 'MEANING_TO_JP',
    prompt_pt: e.prompt_pt, ...(e.prompt_ja ? { prompt_ja: e.prompt_ja } : {}), target_skill: e.skill, target_content_ids: e.targets,
    input_modes: ['MULTIPLE_CHOICE'], canonical_answer: e.options[0], options: mc(e.options), hints_pt: e.hints,
    ...(e.text ? { text_id: textId(e.text) } : {}), ...(e.audio ? { audio_asset_id: uid(e.audio), max_audio_replays: 3 } : {}),
  }, [], SOURCES);
}

const v = vocabId;
const TOPIC = 'TOPIC_PARTICLE' as const;
const SUBJ = 'SUBJECT_PARTICLE' as const;
// The contract has no "existence location" role yet (gap noted for 1.3): に of existence uses LOCATION_ACTION_PARTICLE with で forbidden.
const PLACE = 'LOCATION_ACTION_PARTICLE' as const;
const verbSlot = (expected: string, wrong: string): TargetSlot => ({
  slot_id: 'verb', role: 'CUSTOM_GRAMMAR_SLOT', expected: [expected], forbidden: [wrong], required: true, validation_mode: 'EXACT_TOKEN', ambiguity_policy: 'FAIL_TARGET',
});

// ---------- Lesson 1: は / です ----------

const L1 = 'lesson-m1-01';
const L1_EX: AuthoredExercise[] = [
  typed(L1, 'guiado', 1, {
    type: 'KANJI_READING', prompt_pt: 'Como se lê?', prompt_ja: '学生', answer: 'がくせい', reading: 'がくせい', targets: [kanjiId('学'), kanjiId('生'), v('gakusei')],
    hints: ['É uma palavra da lição: "estudante".', '学 = がく, 生 = せい.'],
  }, [{ input: 'がくせい', expect: 'EXACT_MATCH' }, { input: 'がくせ', expect: 'READING_ERROR', note: 'vogal longa' }, { input: '学生', expect: 'READING_ERROR', note: 'respondeu com o kanji' }]),
  choice(L1, 'guiado', 2, {
    type: 'VOCABULARY_CONTEXT', prompt_pt: 'Complete a frase "Isto é um livro.": これは（　）です。', options: ['本', 'くるま', 'ねこ', 'すし'], targets: [v('hon')], skill: 'MEANING',
    hints: ['Procure a palavra "livro".'],
  }),
  typed(L1, 'guiado', 3, {
    type: 'PARTICLE_CLOZE', prompt_pt: 'Complete com a partícula de tópico.', prompt_ja: 'わたし（　）学生です。', answer: 'は', reading: 'は',
    slots: [clozeSlot('topic', TOPIC, ['は'], ['が', 'を'])], targets: [grammarId('wa-desu')],
    hints: ['É a partícula que marca o assunto da frase.', 'Ela se lê "wa", mas se escreve com outra letra.', 'É は.'],
  }, [{ input: 'は', expect: 'EXACT_MATCH' }, { input: 'わ', expect: 'PARTICLE_ERROR', note: 'escreveu como se lê' }, { input: 'が', expect: 'PARTICLE_ERROR' }]),
  typed(L1, 'livre', 1, {
    prompt_pt: 'Escreva em japonês: "Eu sou estudante."', answer: 'わたしは学生です。', reading: 'わたしはがくせいです。',
    slots: [particleSlot('topic', TOPIC, ['は'], ['わたし'], ['学生', 'がくせい'], ['が', 'を'], true)],
    variants: [V.omitTopic('学生です。'), V.alias('v-omit-topic-kana', 'がくせいです。', 'Quando já se sabe de quem se fala, o tópico pode ser omitido.'), V.kanaForKanji(['学', '生'])],
    forbidden: ['わたしは学生。', 'わたしはがくせい。', 'わたしは先生です。', 'わたしはせんせいです。'], targets: [grammarId('wa-desu'), v('gakusei')],
    hints: ['Comece pelo assunto: わたし.', 'Assunto + は + o que você é + です.', 'わたしは…です。'],
  }, [
    { input: 'わたしは学生です。', expect: 'EXACT_MATCH' },
    { input: 'わたしはがくせいです', expect: 'VALID_VARIANT', note: 'tudo em kana' },
    { input: '学生です', expect: 'VALID_VARIANT', note: 'tópico omitido' },
    { input: 'がくせいです。', expect: 'VALID_VARIANT', note: 'tópico omitido, em kana' },
    { input: 'わたしが学生です。', expect: 'PARTICLE_ERROR' },
    { input: 'わたし学生です。', expect: 'PARTICLE_OMITTED' },
    { input: 'わたしはがくせい', expect: 'CONTEXT_MISMATCH', note: 'faltou です (padrão do aluno)' },
    { input: 'わたしはせんせいです。', expect: 'CONTEXT_MISMATCH', note: 'palavra trocada, cadastrada como proibida' },
    { input: 'わたしはにほんじんです。', expect: 'NEEDS_REVIEW', note: 'outra frase válida: o corretor não julga significado' },
  ]),
  typed(L1, 'livre', 2, {
    prompt_pt: 'Escreva em japonês: "O carro é grande."', answer: 'くるまはおおきいです。', reading: 'くるまはおおきいです。',
    slots: [particleSlot('topic', TOPIC, ['は'], ['くるま'], ['おおきい'], ['を'], true)],
    forbidden: ['くるまはおおきい。', 'くるまはちいさいです。'], targets: [grammarId('i-adj-desu'), v('kuruma'), v('ookii')],
    hints: ['Assunto: くるま.', 'Adjetivo い + です no fim.', 'くるまは…です。'],
  }, [
    { input: 'くるまはおおきいです。', expect: 'EXACT_MATCH' },
    { input: 'くるま は おおきい です', expect: 'EXACT_MATCH', note: 'espaços são ignorados' },
    { input: 'くるまはおおきい', expect: 'CONTEXT_MISMATCH', note: 'faltou です' },
    { input: 'くるまおおきいです', expect: 'PARTICLE_OMITTED' },
    { input: 'くるまはちいさいです', expect: 'CONTEXT_MISMATCH', note: 'antônimo' },
    { input: 'くるまはおきいです', expect: 'NEEDS_REVIEW', note: 'erro de digitação depois da âncora: revisão humana (limitação)' },
  ]),
  typed(L1, 'producao', 1, {
    prompt_pt: 'Escreva em japonês: "Isto é café."', answer: 'これはコーヒーです。', reading: 'これはコーヒーです。',
    slots: [particleSlot('topic', TOPIC, ['は'], ['これ'], ['コーヒー', 'こーひー'], ['を'], true)],
    variants: [V.hiraganaForKatakana()], forbidden: ['これはコーヒー。'], targets: [grammarId('wa-desu'), v('koohii'), v('kore')],
    hints: ['"Isto" = これ.', 'Café é palavra estrangeira: katakana, com duas vogais longas (ー).', 'これは…です。'],
  }, [
    { input: 'これはコーヒーです。', expect: 'EXACT_MATCH' },
    { input: 'これはこーひーです', expect: 'VALID_VARIANT', note: 'katakana em hiragana (padrão do aluno)' },
    { input: 'これはコヒです', expect: 'NEEDS_REVIEW', note: 'vogais longas faltando depois da âncora: revisão humana (limitação)' },
    { input: 'これはコーヒです', expect: 'NEEDS_REVIEW', note: 'idem' },
    { input: 'これをコーヒーです', expect: 'PARTICLE_ERROR' },
    { input: 'これはコーヒー', expect: 'CONTEXT_MISMATCH', note: 'faltou です' },
  ]),
  typed(L1, 'producao', 2, {
    prompt_pt: 'Escreva em japonês: "O sushi é gostoso."', answer: 'すしはおいしいです。', reading: 'すしはおいしいです。',
    slots: [particleSlot('topic', TOPIC, ['は'], ['すし'], ['おいしい'], ['を'], true)],
    forbidden: ['すしはおいしい。'], targets: [grammarId('i-adj-desu'), v('sushi'), v('oishii')],
    hints: ['Assunto: すし.', 'おいしい + です.', 'すしは…です。'],
  }, [
    { input: 'すしはおいしいです。', expect: 'EXACT_MATCH' },
    { input: 'すしをおいしいです', expect: 'PARTICLE_ERROR' },
    { input: 'すしはおいしい', expect: 'CONTEXT_MISMATCH', note: 'faltou です' },
  ]),
  typed(L1, 'producao', 3, {
    prompt_pt: 'Escreva em japonês: "O professor é japonês."', answer: '先生は日本人です。', reading: 'せんせいはにほんじんです。',
    slots: [particleSlot('topic', TOPIC, ['は'], ['先生', 'せんせい'], ['日本人', 'にほんじん'], ['を'], true)],
    variants: [V.kanaForKanji(['先', '生', '日', '本', '人'])], forbidden: ['先生は日本人。', 'せんせいはにほんじん。'],
    targets: [grammarId('wa-desu'), v('sensei'), v('nihonjin')],
    hints: ['Professor = 先生 (せんせい).', 'Japonês (pessoa) = 日本人 (にほんじん).', '先生は…です。'],
  }, [
    { input: '先生は日本人です。', expect: 'EXACT_MATCH' },
    { input: 'せんせいはにほんじんです', expect: 'VALID_VARIANT', note: 'tudo em kana' },
    { input: '先生はにほんじんです。', expect: 'VALID_VARIANT', note: 'kanji e kana misturados' },
    { input: 'せんせいがにほんじんです', expect: 'PARTICLE_ERROR' },
    { input: 'せんせいはにほんじん', expect: 'CONTEXT_MISMATCH', note: 'faltou です' },
  ]),
  choice(L1, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o diálogo. Qual é a nacionalidade da Maria?', options: ['brasileira', 'japonesa', 'americana'],
    targets: [textId('text-m1-01-apresentacao')], skill: 'READING', text: 'text-m1-01-apresentacao', hints: ['Procure 人 (じん) depois do nome de um país.'],
  }),
];

// ---------- Lesson 2: か, なん / だれ ----------

const L2 = 'lesson-m1-02';
const L2_EX: AuthoredExercise[] = [
  choice(L2, 'guiado', 1, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Complete "Quem é aquela pessoa?"', prompt_ja: 'あの人は（　）ですか。', options: ['だれ', 'なん', 'これ', 'はい'],
    targets: [grammarId('nan-dare'), v('dare')], skill: 'GRAMMAR', hints: ['Para pessoas, a palavra de pergunta é outra.'],
  }),
  exercise(L2, 'guiado', 2, {
    exercise_type: 'SENTENCE_ORDERING', prompt_direction: 'MEANING_TO_JP', prompt_pt: 'Monte a frase "O que é isto?"', target_skill: 'GRAMMAR',
    target_content_ids: [grammarId('nan-dare'), grammarId('ka-question')], input_modes: ['TOKEN_ORDER'], canonical_answer: 'これはなんですか。',
    order_tokens: ['これ', 'は', 'なん', 'です', 'か'], hints_pt: ['Comece pelo assunto.', 'か vai no fim.'],
  }, [], SOURCES),
  choice(L2, 'guiado', 3, {
    type: 'VOCABULARY_CONTEXT', prompt_pt: 'Perguntaram se é café, mas não é. Como responder de forma educada?', options: ['いいえ、ちがいます。', 'はい、そうです。', 'わたしです。', 'これです。'],
    targets: [v('chigaimasu'), v('iie')], skill: 'MEANING', hints: ['Começa com "não".'],
  }),
  typed(L2, 'livre', 1, {
    prompt_pt: 'Escreva em japonês: "O que é isto?"', answer: 'これはなんですか。', reading: 'これはなんですか。',
    slots: [particleSlot('topic', TOPIC, ['は'], ['これ'], ['なん'], ['が', 'を'], true)],
    forbidden: ['これはなにですか。', 'これはなんです。'], targets: [grammarId('nan-dare'), grammarId('ka-question'), v('nan')],
    hints: ['"Isto" = これ.', 'Antes de です, "o quê" é なん.', 'これは…ですか。'],
  }, [
    { input: 'これはなんですか。', expect: 'EXACT_MATCH' },
    { input: 'これはなんですか？', expect: 'EXACT_MATCH', note: '？ aceito' },
    { input: 'これはなにですか', expect: 'CONTEXT_MISMATCH', note: 'なに antes de です' },
    { input: 'これはなんです', expect: 'CONTEXT_MISMATCH', note: 'faltou か' },
    { input: 'これをなんですか', expect: 'PARTICLE_ERROR' },
  ]),
  typed(L2, 'livre', 2, {
    prompt_pt: 'Escreva em japonês: "Quem é aquela pessoa?"', answer: 'あの人はだれですか。', reading: 'あのひとはだれですか。',
    slots: [particleSlot('topic', TOPIC, ['は'], ['あの人', 'あのひと'], ['だれ'], ['が', 'を'], true)],
    variants: [V.kanaForKanji(['人'])], forbidden: ['あの人はなんですか。', 'あのひとはなんですか。'], targets: [grammarId('nan-dare'), v('anohito'), v('dare')],
    hints: ['"Aquela pessoa" = あの人.', 'Para pessoas: だれ.', 'あの人は…ですか。'],
  }, [
    { input: 'あの人はだれですか。', expect: 'EXACT_MATCH' },
    { input: 'あのひとはだれですか', expect: 'VALID_VARIANT', note: 'tudo em kana' },
    { input: 'あのひとはなんですか', expect: 'CONTEXT_MISMATCH', note: 'なん para pessoa' },
    { input: 'あのひとをだれですか', expect: 'PARTICLE_ERROR' },
  ]),
  typed(L2, 'producao', 1, {
    prompt_pt: 'Escreva em japonês: "A Maria é estudante?"', answer: 'マリアさんは学生ですか。', reading: 'マリアさんはがくせいですか。',
    slots: [particleSlot('topic', TOPIC, ['は'], ['マリアさん', 'まりあさん'], ['学生', 'がくせい'], ['が', 'を'], true)],
    variants: [V.kanaForKanji(['学', '生']), V.hiraganaForKatakana()],
    forbidden: ['マリアさんは学生です。', 'マリアさんはがくせいです。'], targets: [grammarId('ka-question'), v('gakusei')],
    hints: ['Nome + さん.', 'Frase com です + か.', 'マリアさんは…ですか。'],
  }, [
    { input: 'マリアさんは学生ですか。', expect: 'EXACT_MATCH' },
    { input: 'マリアさんはがくせいですか', expect: 'VALID_VARIANT', note: 'kana no lugar do kanji' },
    { input: 'まりあさんはがくせいですか', expect: 'VALID_VARIANT', note: 'nome em hiragana (padrão do aluno)' },
    { input: 'マリアさんはがくせいです', expect: 'CONTEXT_MISMATCH', note: 'faltou か' },
    { input: 'マリアさんががくせいですか', expect: 'PARTICLE_ERROR' },
  ]),
  typed(L2, 'producao', 2, {
    prompt_pt: 'Responda que sim, de forma educada.', context_pt: 'Perguntaram: これは本ですか。 (Isto é um livro?) — e é mesmo.',
    answer: 'はい、そうです。', reading: 'はい、そうです。',
    variants: [V.alias('v-sem-virgula', 'はいそうです。', 'Sem a vírgula também está certo.'), V.alias('v-hon', 'はい、本です。', 'Também está certo repetir a palavra.'), V.alias('v-hon-kana', 'はい、ほんです。', 'Também está certo repetir a palavra.')],
    forbidden: ['いいえ、ちがいます。'], targets: [grammarId('ka-question'), v('hai'), v('soudesu')],
    hints: ['"Sim" = はい.', '"É isso" = そうです.'],
  }, [
    { input: 'はい、そうです。', expect: 'EXACT_MATCH' },
    { input: 'はいそうです', expect: 'VALID_VARIANT' },
    { input: 'はい、ほんです。', expect: 'VALID_VARIANT' },
    { input: 'いいえ、ちがいます。', expect: 'CONTEXT_MISMATCH' },
  ]),
  typed(L2, 'producao', 3, {
    prompt_pt: 'Responda que não: é chá.', context_pt: 'Perguntaram: これはコーヒーですか。 (Isto é café?) — mas é chá.',
    answer: 'いいえ、おちゃです。', reading: 'いいえ、おちゃです。',
    variants: [
      V.alias('v-chigaimasu', 'いいえ、ちがいます。おちゃです。', 'Também está certo, e é bem educado.'),
      V.alias('v-sem-virgula', 'いいえおちゃです。', 'Sem a vírgula também está certo.'),
      V.alias('v-sore', 'いいえ、それはおちゃです。', 'Também está certo, com o assunto.'),
    ],
    forbidden: ['はい、おちゃです。'], targets: [grammarId('ka-question'), v('iie'), v('ocha')],
    hints: ['"Não" = いいえ.', 'Chá = おちゃ (ちゃ com ゃ pequeno).'],
  }, [
    { input: 'いいえ、おちゃです。', expect: 'EXACT_MATCH' },
    { input: 'いいえ、ちがいます。おちゃです。', expect: 'VALID_VARIANT' },
    { input: 'いいえ、おちやです', expect: 'ORTHOGRAPHY_ERROR', note: 'や grande (padrão do aluno)' },
    { input: 'はい、おちゃです', expect: 'CONTEXT_MISMATCH' },
  ]),
  choice(L2, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o diálogo. Quem é やまださん?', options: ['professor(a)', 'estudante', 'a Maria', 'o Tanaka'],
    targets: [textId('text-m1-02-o-que-e')], skill: 'READING', text: 'text-m1-02-o-que-e', hints: ['Veja a última fala do Tanaka.'],
  }),
];

// ---------- N5 complement 6: あります / います ----------

const C6 = 'lesson-n5c-06';
const C6_EX: AuthoredExercise[] = [
  typed(C6, 'guiado', 1, {
    type: 'KANJI_READING', prompt_pt: 'Como se lê, sozinho?', prompt_ja: '上', answer: 'うえ', reading: 'うえ', targets: [kanjiId('上'), v('ue')],
    hints: ['Significa "em cima".', 'Leitura japonesa (kun).'],
  }, [{ input: 'うえ', expect: 'EXACT_MATCH' }, { input: 'じょう', expect: 'READING_ERROR', note: 'leitura chinesa, não usada sozinha' }]),
  typed(C6, 'guiado', 2, {
    type: 'KANJI_READING', prompt_pt: 'Como se lê, sozinho?', prompt_ja: '中', answer: 'なか', reading: 'なか', targets: [kanjiId('中'), v('naka')],
    hints: ['Significa "dentro".'],
  }, [{ input: 'なか', expect: 'EXACT_MATCH' }, { input: 'ちゅう', expect: 'READING_ERROR' }]),
  choice(C6, 'guiado', 3, {
    type: 'GRAMMAR_SELECTION', prompt_pt: 'Complete: "Tem um gato embaixo da cadeira."', prompt_ja: 'いすの下にねこが（　）。', options: ['います', 'あります'],
    targets: [grammarId('arimasu-imasu'), v('imasu')], skill: 'GRAMMAR', hints: ['Gato é um ser vivo.'],
  }),
  typed(C6, 'guiado', 4, {
    type: 'PARTICLE_CLOZE', prompt_pt: 'Complete com a partícula que apresenta o que existe.', prompt_ja: 'つくえの上に本（　）あります。', answer: 'が', reading: 'が',
    slots: [clozeSlot('subject', SUBJ, ['が'], ['を', 'で'])], targets: [grammarId('arimasu-imasu')],
    hints: ['No padrão "tem X", X vem com uma partícula específica.', '[lugar]に[coisa]___あります.', 'É が.'],
  }, [{ input: 'が', expect: 'EXACT_MATCH' }, { input: 'を', expect: 'PARTICLE_ERROR' }, { input: 'か', expect: 'PARTICLE_ERROR', note: 'sem o dakuten' }]),
  typed(C6, 'livre', 1, {
    prompt_pt: 'Escreva em japonês: "Tem um livro em cima da mesa."', answer: 'つくえの上に本があります。', reading: 'つくえのうえにほんがあります。',
    slots: [
      particleSlot('place', PLACE, ['に'], ['上', 'うえ'], ['本', 'ほん'], ['で', 'を']),
      particleSlot('subject', SUBJ, ['が'], ['本', 'ほん'], ['あります', 'あります'], ['を']),
      verbSlot('あります', 'います'),
    ],
    variants: [V.kanaForKanji(['上', '本']), V.alias('v-localizacao', '本はつくえの上にあります。', 'Também está certo, mas essa frase diz onde o livro está.'), V.alias('v-localizacao-kana', 'ほんはつくえのうえにあります。', 'Também está certo, mas essa frase diz onde o livro está.')],
    targets: [grammarId('arimasu-imasu'), grammarId('position'), v('ue'), v('hon')],
    hints: ['Comece pelo lugar: つくえの上に.', 'Coisa + が + あります.', 'つくえの上に…があります。'],
  }, [
    { input: 'つくえの上に本があります。', expect: 'EXACT_MATCH' },
    { input: 'つくえのうえにほんがあります', expect: 'VALID_VARIANT', note: 'tudo em kana (うえにほん pode ser lido como にほん)' },
    { input: '本はつくえの上にあります。', expect: 'VALID_VARIANT', note: 'localização' },
    { input: 'つくえの上で本があります。', expect: 'PARTICLE_ERROR', note: 'で no lugar de に' },
    { input: 'つくえの上に本をあります。', expect: 'PARTICLE_ERROR', note: 'を' },
    { input: 'つくえの上に本がいます。', expect: 'CONTEXT_MISMATCH', note: 'います para coisa' },
    { input: 'つくえのうえにほんがいます', expect: 'CONTEXT_MISMATCH', note: 'só kana: o analisador separa うえ/に/ほん certo' },
  ]),
  typed(C6, 'livre', 2, {
    prompt_pt: 'Escreva em japonês: "O gato está embaixo da cadeira."', answer: 'ねこはいすの下にいます。', reading: 'ねこはいすのしたにいます。',
    slots: [
      particleSlot('topic', TOPIC, ['は'], ['ねこ'], ['いす'], ['を'], true),
      particleSlot('place', PLACE, ['に'], ['下', 'した'], ['います', 'います'], ['で', 'を']),
      verbSlot('います', 'あります'),
    ],
    variants: [V.kanaForKanji(['下']), V.alias('v-existencia', 'いすの下にねこがいます。', 'Também está certo: essa frase diz que tem um gato ali.'), V.alias('v-existencia-kana', 'いすのしたにねこがいます。', 'Também está certo: essa frase diz que tem um gato ali.')],
    targets: [grammarId('arimasu-imasu'), grammarId('position'), v('shita'), v('neko')],
    hints: ['Assunto: ねこは.', '[lugar]に + います (gato é vivo).', 'ねこは…にいます。'],
  }, [
    { input: 'ねこはいすの下にいます。', expect: 'EXACT_MATCH' },
    { input: 'ねこはいすのしたにいます', expect: 'VALID_VARIANT', note: 'tudo em kana' },
    { input: 'いすの下にねこがいます', expect: 'VALID_VARIANT', note: 'existência' },
    { input: 'ねこはいすの下にあります。', expect: 'CONTEXT_MISMATCH', note: 'あります para animal' },
    { input: 'ねこはいすの下でいます。', expect: 'PARTICLE_ERROR', note: 'で' },
  ]),
  typed(C6, 'producao', 1, {
    prompt_pt: 'Escreva em japonês: "Tem uma televisão no quarto."', answer: 'へやにテレビがあります。', reading: 'へやにテレビがあります。',
    slots: [
      particleSlot('place', PLACE, ['に'], ['へや'], ['テレビ', 'てれび'], ['で', 'を']),
      particleSlot('subject', SUBJ, ['が'], ['テレビ', 'てれび'], ['あります', 'あります'], ['を']),
      verbSlot('あります', 'います'),
    ],
    variants: [V.hiraganaForKatakana()], targets: [grammarId('arimasu-imasu'), v('heya'), v('terebi')],
    hints: ['Lugar primeiro: へやに.', 'Televisão é palavra estrangeira: テレビ.', 'へやに…があります。'],
  }, [
    { input: 'へやにテレビがあります。', expect: 'EXACT_MATCH' },
    { input: 'へやにてれびがあります', expect: 'VALID_VARIANT', note: 'katakana em hiragana' },
    { input: 'へやでテレビがあります', expect: 'PARTICLE_ERROR', note: 'で' },
    { input: 'へやにテレビがいます', expect: 'CONTEXT_MISMATCH', note: 'います para coisa' },
  ]),
  typed(C6, 'producao', 2, {
    prompt_pt: 'Escreva em japonês: "O cachorro está ao lado da mesa."', answer: 'いぬはつくえのとなりにいます。', reading: 'いぬはつくえのとなりにいます。',
    slots: [
      particleSlot('topic', TOPIC, ['は'], ['いぬ'], ['つくえ'], ['を'], true),
      particleSlot('place', PLACE, ['に'], ['となり'], ['います', 'います'], ['で', 'を']),
      verbSlot('います', 'あります'),
    ],
    variants: [V.alias('v-existencia', 'つくえのとなりにいぬがいます。', 'Também está certo: essa frase diz que tem um cachorro ali.')],
    targets: [grammarId('arimasu-imasu'), grammarId('position'), v('inu'), v('tonari')],
    hints: ['Assunto: いぬは.', '"Ao lado da mesa" = つくえのとなり.', 'いぬは…にいます。'],
  }, [
    { input: 'いぬはつくえのとなりにいます。', expect: 'EXACT_MATCH' },
    { input: 'つくえのとなりにいぬがいます', expect: 'VALID_VARIANT' },
    { input: 'いぬはつくえのとなりにあります', expect: 'CONTEXT_MISMATCH', note: 'あります para animal' },
    { input: 'いぬはつくえとなりにいます', expect: 'NEEDS_REVIEW', note: 'faltou の: estrutura não reconhecida' },
  ]),
  choice(C6, 'avaliacao', 1, {
    type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o texto. O que há embaixo da cadeira?', options: ['um gato', 'um livro', 'uma televisão', 'um cachorro'],
    targets: [textId('text-n5c-06-quarto')], skill: 'READING', text: 'text-n5c-06-quarto', hints: ['Procure いすの下.'],
  }),
  choice(C6, 'avaliacao', 2, {
    type: 'LISTENING_CHOICE', prompt_pt: 'Ouça. Onde está o gato?', options: ['em cima da mesa', 'embaixo da mesa', 'dentro da bolsa', 'ao lado da cadeira'],
    targets: [uid('audio-n5c-06-neko')], skill: 'LISTENING', audio: 'audio-n5c-06-neko', hints: ['Preste atenção na palavra antes de に.'],
  }),
  choice(C6, 'avaliacao', 3, {
    type: 'LISTENING_CHOICE', prompt_pt: 'Ouça. O que tem no quarto?', options: ['uma televisão', 'um cachorro', 'uma cadeira', 'um livro'],
    targets: [uid('audio-n5c-06-terebi')], skill: 'LISTENING', audio: 'audio-n5c-06-terebi', hints: ['É uma palavra em katakana.'],
  }),
];

// ---------- Mini exam ----------

const EXAM_EX = {
  vocab: [
    typed(L1, 'prova', 1, { type: 'KANJI_READING', prompt_pt: 'Como se lê?', prompt_ja: '先生', answer: 'せんせい', reading: 'せんせい', targets: [v('sensei')], hints: [] },
      [{ input: 'せんせい', expect: 'EXACT_MATCH' }, { input: 'せんせ', expect: 'READING_ERROR' }]),
    typed(L1, 'prova', 2, { type: 'KANJI_READING', prompt_pt: 'Como se lê?', prompt_ja: '日本人', answer: 'にほんじん', reading: 'にほんじん', targets: [v('nihonjin')], hints: [] },
      [{ input: 'にほんじん', expect: 'EXACT_MATCH' }, { input: 'にっぽんじん', expect: 'READING_ERROR', note: 'leitura possível, mas não a ensinada (revisar)' }]),
    choice(L1, 'prova', 3, { type: 'VOCABULARY_CONTEXT', prompt_pt: 'Qual é o oposto de やすい (barato)?', options: ['たかい', 'おおきい', 'ちいさい', 'おいしい'], targets: [v('takai')], skill: 'MEANING', hints: [] }),
    typed(C6, 'prova', 1, { type: 'KANJI_READING', prompt_pt: 'Como se lê, sozinho?', prompt_ja: '下', answer: 'した', reading: 'した', targets: [v('shita')], hints: [] },
      [{ input: 'した', expect: 'EXACT_MATCH' }, { input: 'しだ', expect: 'READING_ERROR' }]),
  ],
  grammar: [
    typed(L1, 'prova', 4, {
      type: 'PARTICLE_CLOZE', prompt_pt: 'Complete com a partícula.', prompt_ja: 'これ（　）ペンです。', answer: 'は', reading: 'は',
      slots: [clozeSlot('topic', TOPIC, ['は'], ['が', 'を'])], targets: [grammarId('wa-desu')], hints: [],
    }, [{ input: 'は', expect: 'EXACT_MATCH' }, { input: 'わ', expect: 'PARTICLE_ERROR' }]),
    choice(C6, 'prova', 2, { type: 'GRAMMAR_SELECTION', prompt_pt: 'Complete.', prompt_ja: 'へやにいぬが（　）。', options: ['います', 'あります'], targets: [grammarId('arimasu-imasu')], skill: 'GRAMMAR', hints: [] }),
    typed(L2, 'prova', 1, {
      prompt_pt: 'Escreva em japonês: "Aquela pessoa é professora."', answer: 'あの人は先生です。', reading: 'あのひとはせんせいです。',
      slots: [particleSlot('topic', TOPIC, ['は'], ['あの人', 'あのひと'], ['先生', 'せんせい'], ['を'], true)],
      variants: [V.kanaForKanji(['人', '先', '生'])], forbidden: ['あの人は先生。', 'あのひとはせんせい。'], targets: [grammarId('wa-desu'), v('sensei')], hints: [],
    }, [{ input: 'あの人は先生です。', expect: 'EXACT_MATCH' }, { input: 'あのひとはせんせいです', expect: 'VALID_VARIANT' }, { input: 'あのひとがせんせいです', expect: 'PARTICLE_ERROR' }]),
    typed(C6, 'prova', 3, {
      prompt_pt: 'Escreva em japonês: "Tem uma bolsa embaixo da mesa."', answer: 'つくえの下にかばんがあります。', reading: 'つくえのしたにかばんがあります。',
      slots: [
        particleSlot('place', PLACE, ['に'], ['下', 'した'], ['かばん'], ['で', 'を']),
        particleSlot('subject', SUBJ, ['が'], ['かばん'], ['あります', 'あります'], ['を']),
        verbSlot('あります', 'います'),
      ],
      variants: [V.kanaForKanji(['下'])], targets: [grammarId('arimasu-imasu'), v('kaban')], hints: [],
    }, [
      { input: 'つくえの下にかばんがあります。', expect: 'EXACT_MATCH' },
      { input: 'つくえのしたにかばんがあります', expect: 'VALID_VARIANT' },
      { input: 'つくえの下にかばんがいます', expect: 'CONTEXT_MISMATCH' },
      { input: 'つくえの下でかばんがあります', expect: 'PARTICLE_ERROR' },
    ]),
    choice(C6, 'prova', 4, { type: 'TEXT_INFORMATION_RETRIEVAL', prompt_pt: 'Leia o texto. Onde está o livro?', options: ['em cima da mesa', 'embaixo da cadeira', 'dentro da bolsa'], targets: [textId('text-n5c-06-quarto')], skill: 'READING', text: 'text-n5c-06-quarto', hints: [] }),
  ],
  listening: [
    choice(C6, 'prova', 5, { type: 'LISTENING_CHOICE', prompt_pt: 'Ouça. O gato está…', options: ['em cima da mesa', 'embaixo da mesa', 'no quarto ao lado', 'dentro da bolsa'], targets: [uid('audio-n5c-06-neko')], skill: 'LISTENING', audio: 'audio-n5c-06-neko', hints: [] }),
    choice(C6, 'prova', 6, { type: 'LISTENING_CHOICE', prompt_pt: 'Ouça. É uma frase de…', options: ['existência: tem uma televisão', 'localização de uma pessoa', 'pergunta', 'apresentação'], targets: [uid('audio-n5c-06-terebi')], skill: 'LISTENING', audio: 'audio-n5c-06-terebi', hints: [] }),
    choice(C6, 'prova', 7, { type: 'LISTENING_CHOICE', prompt_pt: 'Ouça. Quem está embaixo da cadeira?', options: ['um gato', 'um cachorro', 'uma pessoa', 'ninguém'], targets: [uid('audio-n5c-06-quarto')], skill: 'LISTENING', audio: 'audio-n5c-06-quarto', hints: [] }),
  ],
};

// ---------- Assembly ----------

const lesson = (key: string, module_code: string, sequence: number, title: string, objectives: string[], items: string[], exs: AuthoredExercise[], prereq: string[]): LessonItem => ({
  ...base(key, title, SOURCES, { prerequisite_ids: prereq }), content_type: 'LESSON', module_code, sequence, learning_objectives_pt: objectives,
  estimated_minutes: 30, content_item_ids: items, exercise_ids: exs.map((e) => e.def.id),
});

export function buildLessons(kanaExamId: string) {
  const L1_ITEMS = [textId('text-m1-01-apresentacao'), grammarId('wa-desu'), grammarId('i-adj-desu'),
    ...['watashi', 'gakusei', 'sensei', 'nihon', 'nihonjin', 'burajirujin', 'hon', 'kuruma', 'neko', 'koohii', 'sushi', 'ookii', 'chiisai', 'takai', 'yasui', 'oishii', 'kore', 'sore'].map(v),
    ...['日', '本', '人', '学', '生', '先'].map(kanjiId)];
  const L2_ITEMS = [textId('text-m1-02-o-que-e'), grammarId('ka-question'), grammarId('nan-dare'),
    ...['nan', 'dare', 'anohito', 'hai', 'iie', 'soudesu', 'chigaimasu', 'ocha', 'pen', 'kaban'].map(v)];
  const C6_ITEMS = [textId('text-n5c-06-quarto'), grammarId('arimasu-imasu'), grammarId('position'),
    ...['tsukue', 'isu', 'heya', 'terebi', 'inu', 'ue', 'shita', 'naka', 'tonari', 'mae', 'ushiro', 'arimasu', 'imasu'].map(v),
    ...['上', '下', '中'].map(kanjiId)];

  const lessons = [
    lesson(L1, 'M1', 1, 'Eu sou estudante: は e です', ['Dizer o que algo ou alguém é com は e です.', 'Descrever com adjetivos い + です.', 'Ler 日本人, 学生 e 先生.'], L1_ITEMS, L1_EX, [kanaExamId]),
    lesson(L2, 'M1', 2, 'O que é isto? Perguntas com か', ['Fazer perguntas com か.', 'Perguntar "o quê" (なん) e "quem" (だれ).', 'Responder はい、そうです e いいえ、ちがいます.'], L2_ITEMS, L2_EX, [uid(L1)]),
    lesson(C6, 'N5_COMPLEMENT', 6, 'Tem um gato embaixo da cadeira: あります e います', ['Dizer que algo existe num lugar (あります/います).', 'Dizer onde algo está (上, 下, 中, となり, まえ, うしろ).', 'Escolher あります para coisas e います para seres vivos.'], C6_ITEMS, C6_EX, [uid(L2)]),
  ];
  const disclaimer = 'Miniprova interna do Michi. O mínimo de 70% por seção é uma regra do curso, não uma nota do JLPT.';
  const exam: ExamDefinition = {
    ...base('exam-mvp-mini', 'Miniprova: lições 1, 2 e あります/います', SOURCES, { prerequisite_ids: [uid(C6)] }),
    content_type: 'EXAM', exam_kind: 'MODULE_TEST', module_code: 'M1', internal_pass_threshold: 0.7,
    sections: [
      { section_id: 'vocab', section_kind: 'VOCABULARY', title_pt: 'Vocabulário e kanji', time_limit_minutes: 5, exercise_ids: EXAM_EX.vocab.map((e) => e.def.id), reported_separately: false },
      { section_id: 'grammar', section_kind: 'GRAMMAR_READING', title_pt: 'Gramática e leitura', time_limit_minutes: 10, exercise_ids: EXAM_EX.grammar.map((e) => e.def.id), reported_separately: false },
      { section_id: 'listening', section_kind: 'LISTENING', title_pt: 'Escuta', time_limit_minutes: 5, exercise_ids: EXAM_EX.listening.map((e) => e.def.id), reported_separately: true },
    ],
    official_score_disclaimer_pt: disclaimer,
  };
  const exercises = [...L1_EX, ...L2_EX, ...C6_EX, ...EXAM_EX.vocab, ...EXAM_EX.grammar, ...EXAM_EX.listening];
  return { lessons, exercises, exam, texts: TEXTS, grammar: GRAMMAR };
}
