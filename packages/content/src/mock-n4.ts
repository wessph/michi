// JLPT N4 mock: 3 timed sections in the official order and times (vocabulary 25 min, grammar and reading 55 min,
// listening 35 min), fewer questions than the real test. JLPT-style formats live only in exams, as decided for N5.
// All sentences and questions are original; the 70% pass mark is an internal rule, not a JLPT score.
import type { TextItem } from '@michi/contract';
import { examItem, pick, read } from './authoring.ts';
import { choice, q, text } from './lessons.ts';
import { grammarId as g, kanjiId, vocabId as v } from './lexicon.ts';
import { uid, type AuthoredExercise } from './lib.ts';

export const TEXTS_N4_MOCK: TextItem[] = [
  text('text-n4-simulado-aviso', 'Aviso: a biblioteca em obras', 'NOTICE_250',
    '【図書館からのお知らせ】\n来週の月曜日から水曜日まで、図書館は工事のため休みます。本を返したい人は、入り口の前の箱に入れてください。木曜日からは、いつもどおり開いています。',
    '【としょかんからのおしらせ】\nらいしゅうのげつようびからすいようびまで、としょかんはこうじのためやすみます。ほんをかえしたいひとは、いりぐちのまえのはこにいれてください。もくようびからは、いつもどおりあいています。',
    '[Aviso da biblioteca]\nDe segunda a quarta da semana que vem, a biblioteca fecha por causa de obras. Quem quiser devolver livros, coloque-os na caixa em frente à entrada. A partir de quinta-feira, abre normalmente.',
    [q('q1', 'Por que a biblioteca vai fechar?', ['por causa de obras', 'por ser feriado', 'por falta de funcionários'], '工事のため休みます。'),
     q('q2', 'Como devolver livros nesses dias?', ['colocando na caixa em frente à entrada', 'esperando até sexta', 'levando a outra biblioteca'], '入り口の前の箱に入れてください。')]),
];

const PS = 'exam-n4-simulado';
const listen = (n: number, audio: string, prompt: string, options: [string, ...string[]]) =>
  choice(PS, 'prova', n, { type: 'LISTENING_CHOICE', prompt_pt: `Ouça. ${prompt}`, options, targets: [uid(audio)], skill: 'LISTENING', audio, hints: [] });
const vocab = (n: number, prompt: string, options: [string, ...string[]], target: string) =>
  choice(PS, 'prova', n, { type: 'VOCABULARY_CONTEXT', prompt_pt: prompt, options, targets: [target], skill: 'MEANING', hints: [] });

const S_VOCAB: AuthoredExercise[] = [
  vocab(1, 'Como se lê a palavra destacada? 【近所】のスーパーで買い物をします。', ['きんじょ', 'ちかじょ', 'きんしょ', 'こんじょ'], kanjiId('近')),
  vocab(2, 'Como se lê a palavra destacada? 使い方を【説明】してください。', ['せつめい', 'せいめい', 'せつみょう', 'ぜつめい'], kanjiId('説')),
  vocab(3, 'Como se escreve a palavra destacada? 外国で働いた【けいけん】があります。', ['経験', '経検', '径験', '軽験'], kanjiId('験')),
  vocab(4, 'Como se escreve a palavra destacada? 電車が止まって、会社に【おくれ】ました。', ['遅れ', '送れ', '贈れ', '達れ'], kanjiId('遅')),
  vocab(5, 'Complete: 電車が（　）いて、座れませんでした。', ['こんで', 'すいて', 'あいて', 'しまって'], v('komu')),
  vocab(6, 'Qual frase tem o mesmo sentido? 「この料理は辛すぎて、食べられません。」', ['この料理はとても辛いので、食べられません。', 'この料理は少し辛いですが、食べられます。', 'この料理は辛くないので、食べられます。', 'この料理は甘くて、食べられません。'], g('sugiru-yasui-nikui')),
  vocab(7, 'Em qual frase 「片付ける」 está bem usado?', ['使ったお皿を片付けてください。', '雨が片付けて、よかったです。', '友だちに手紙を片付けました。', 'あしたは天気が片付けるそうです。'], v('katazukeru')),
];
const S_GRAMMAR: AuthoredExercise[] = [
  pick(PS, 'prova', 8, 'Complete: 先生に作文を（　）。', ['直していただきました', '直してくださいました', '直してさしあげました', '直されていただきました'], [g('kenjougo'), g('te-ageru-kureru-morau')]),
  pick(PS, 'prova', 9, 'Complete: 空が暗いですね。雨が降り（　）ですね。', ['そう', 'そうだ', 'らしい', 'よう'], [g('sou-mitai')]),
  pick(PS, 'prova', 10, 'Complete: 日本に行く（　）、この本を読んでおいたほうがいいですよ。', ['なら', 'と', 'のに', 'ので'], [g('to-nara')]),
  pick(PS, 'prova', 11, 'Ordene: ★ é a terceira palavra. わたしは ___ ___ ★ ___ 。 (先生に / ほめられ / 作文を / ました)', ['ほめられ', '先生に', '作文を', 'ました'], [g('ukemi')]),
  pick(PS, 'prova', 12, 'Complete: このボタンを押す（　）、切符が出ます。', ['と', 'なら', 'ために', 'ように'], [g('to-nara')]),
  pick(PS, 'prova', 13, 'Complete: たなかさんが来る（　）、まだわかりません。', ['かどうか', 'のを', 'ことに', 'ように'], [g('embedded-question')]),
  read(PS, 'prova', 14, 'text-n4-simulado-aviso', 'Leia o aviso. Quando a biblioteca volta a abrir?', ['quinta-feira', 'segunda-feira', 'quarta-feira', 'no mês que vem']),
  read(PS, 'prova', 15, 'text-n4-simulado-aviso', 'Leia o aviso. O que fazer para devolver um livro na segunda-feira?', ['colocar na caixa em frente à entrada', 'entregar no balcão', 'esperar até quarta', 'mandar pelo correio']),
];
const S_LISTEN: AuthoredExercise[] = [
  listen(16, 'audio-n4-s-1', 'A que horas é a reunião de amanhã?', ['às 11', 'às 10', 'às 12', 'foi cancelada']),
  listen(17, 'audio-n4-s-2', 'O que o homem acha da bolsa?', ['cara demais', 'pesada demais', 'pequena demais', 'difícil de carregar']),
  listen(18, 'audio-n4-s-3', 'Onde é preciso virar?', ['na segunda esquina, à direita', 'na primeira esquina, à direita', 'na segunda esquina, à esquerda', 'não precisa virar']),
  listen(19, 'audio-n4-s-4', 'Por que a mulher esperou uma hora?', ['a amiga perdeu a hora', 'o trem parou', 'choveu muito', 'ela errou o horário']),
  listen(20, 'audio-n4-s-5', 'O que o cliente pede?', ['café e bolo', 'só café', 'chá e bolo', 'só bolo']),
];

export function buildN4Mock() {
  const exam = examItem(PS, 'Simulado JLPT N4', 'M5', [uid('exam-m5-4')], [
    ['moji-goi', 'VOCABULARY', 'Conhecimento da língua: vocabulário (25 min)', 25, S_VOCAB],
    ['bunpou-dokkai', 'GRAMMAR_READING', 'Conhecimento da língua: gramática e leitura (55 min)', 55, S_GRAMMAR],
    ['choukai', 'LISTENING', 'Escuta (35 min)', 35, S_LISTEN],
  ], 'Simulado interno do Michi, com as 3 seções e os tempos do JLPT N4, mas com menos questões. A nota não equivale à nota oficial do JLPT; o mínimo de 70% por seção é uma regra do curso.', 'N4_MOCK');
  for (const s of exam.sections) if (s.section_kind === 'LISTENING') s.reported_separately = true;
  return { lessons: [], exercises: [...S_VOCAB, ...S_GRAMMAR, ...S_LISTEN], exam, texts: TEXTS_N4_MOCK };
}
