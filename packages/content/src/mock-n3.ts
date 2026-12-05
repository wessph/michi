// JLPT N3 mock: 3 timed sections in the official order and times (vocabulary 30 min, grammar and reading 70 min,
// listening 40 min), fewer questions than the real test. JLPT-style formats live only in exams, as decided for N5.
// All sentences and questions are original; the 70% pass mark is an internal rule, not a JLPT score.
import type { TextItem } from '@michi/contract';
import { examItem, pick, read } from './authoring.ts';
import { choice, q, text } from './lessons.ts';
import { grammarId as g, kanjiId, vocabId as v } from './lexicon.ts';
import { uid, type AuthoredExercise } from './lib.ts';

export const TEXTS_N3_MOCK: TextItem[] = [
  text('text-n3-simulado-aviso', 'Aviso: coleta de lixo', 'NOTICE_250',
    '【ごみの出し方が変わります】\n来月から、プラスチックのごみは毎週水曜日に出してください。今までは金曜日でしたが、ご注意ください。ただし、祝日の場合は次の日に出してください。なお、決められた日以外にごみを出すと、回収されないおそれがあります。',
    '【ごみのだしかたがかわります】\nらいげつから、プラスチックのごみはまいしゅうすいようびにだしてください。いままではきんようびでしたが、ごちゅういください。ただし、しゅくじつのばあいはつぎのひにだしてください。なお、きめられたひいがいにごみをだすと、かいしゅうされないおそれがあります。',
    '[A coleta de lixo vai mudar]\nA partir do mês que vem, coloquem o lixo plástico para fora toda quarta-feira. Até agora era na sexta; atenção. Porém, se for feriado, coloquem no dia seguinte. Além disso, se o lixo for colocado fora dos dias definidos, pode não ser recolhido.',
    [q('q1', 'Quando passa a ser a coleta de plástico?', ['toda quarta-feira', 'toda sexta-feira', 'todo feriado'], 'プラスチックのごみは毎週水曜日に出してください。'),
     q('q2', 'O que fazer se a quarta for feriado?', ['colocar no dia seguinte', 'colocar na sexta', 'não colocar naquela semana'], '祝日の場合は次の日に出してください。')]),
  text('text-n3-simulado-opiniao', 'Leitura: trabalhar de casa', 'NOTICE_250',
    '最近、家で仕事をする人が増えている。通勤の時間がなくなるので、自分の時間が増えるのはうれしい。その反面、一日中だれとも話さない日もあり、寂しく感じることがある。つまり、在宅勤務は便利だが、人と話す機会を自分で作ることが大切なのだ。',
    'さいきん、いえでしごとをするひとがふえている。つうきんのじかんがなくなるので、じぶんのじかんがふえるのはうれしい。そのはんめん、いちにちじゅうだれともはなさないひもあり、さびしくかんじることがある。つまり、ざいたくきんむはべんりだが、ひととはなすきかいをじぶんでつくることがたいせつなのだ。',
    'Ultimamente aumentou o número de pessoas que trabalham em casa. Como não há mais tempo de deslocamento, é bom ter mais tempo para si. Por outro lado, há dias em que não se fala com ninguém o dia inteiro, e às vezes bate a solidão. Ou seja, trabalhar de casa é prático, mas é importante criar por conta própria oportunidades de conversar com as pessoas.',
    [q('q1', 'Qual é o lado ruim de trabalhar em casa, segundo o texto?', ['sentir solidão', 'gastar mais dinheiro', 'trabalhar mais horas'], '寂しく感じることがある。'),
     q('q2', 'Qual é a conclusão do autor?', ['é importante criar oportunidades de conversar', 'trabalhar em casa é ruim', 'todos devem voltar ao escritório'], '人と話す機会を自分で作ることが大切なのだ。')]),
];

const PS = 'exam-n3-simulado';
const listen = (n: number, audio: string, prompt: string, options: [string, ...string[]]) =>
  choice(PS, 'prova', n, { type: 'LISTENING_CHOICE', prompt_pt: `Ouça. ${prompt}`, options, targets: [uid(audio)], skill: 'LISTENING', audio, hints: [] });
const vocab = (n: number, prompt: string, options: [string, ...string[]], target: string) =>
  choice(PS, 'prova', n, { type: 'VOCABULARY_CONTEXT', prompt_pt: prompt, options, targets: [target], skill: 'MEANING', hints: [] });

const S_VOCAB: AuthoredExercise[] = [
  vocab(1, 'Como se lê a palavra destacada? 【環境】の問題について話し合った。', ['かんきょう', 'かんけい', 'がんきょう', 'かんきょ'], kanjiId('環')),
  vocab(2, 'Como se lê a palavra destacada? レポートの【締め切り】はあしたです。', ['しめきり', 'しめぎり', 'ていきり', 'しまきり'], kanjiId('締')),
  vocab(3, 'Como se escreve a palavra destacada? 会議の【しりょう】をコピーしてください。', ['資料', '試料', '資量', '使料'], kanjiId('資')),
  vocab(4, 'Como se escreve a palavra destacada? 参加者が去年より【へった】。', ['減った', '経った', '滅った', '飼った'], kanjiId('減')),
  vocab(5, 'Complete: その日は（　）が悪いので、別の日にしてもらえませんか。', ['都合', '場所', '予約', '様子'], v('tsugou')),
  vocab(6, 'Qual frase tem o mesmo sentido? 「どうぞ、遠慮しないで食べてください。」', ['どうぞ、たくさん食べてください。', 'どうぞ、少しだけ食べてください。', 'どうぞ、ゆっくり食べてください。', 'どうぞ、あとで食べてください。'], v('enryo')),
  vocab(7, 'Em qual frase 「やり直す」 está bem usado?', ['間違えたので、最初からやり直します。', '初めて日本に行くので、やり直します。', '雨がやり直して、晴れました。', 'このケーキはやり直しておいしいです。'], v('yarinaosu')),
];
const S_GRAMMAR: AuthoredExercise[] = [
  pick(PS, 'prova', 8, 'Complete: 電車が遅れた（　）、会議に間に合わなかった。', ['せいで', 'おかげで', 'わりに', 'うちに'], [g('okage-sei')]),
  pick(PS, 'prova', 9, 'Complete: あんなにまじめな人が、うそをつく（　）。', ['はずがない', 'に違いない', 'わけだ', 'おそれがある'], [g('hazu-beki')]),
  pick(PS, 'prova', 10, 'Complete: 彼は日本語（　）、韓国語も話せる。', ['だけでなく', 'に対して', 'について', 'として'], [g('dake-de-naku')]),
  pick(PS, 'prova', 11, 'Ordene: ★ é a terceira palavra. 体の ___ ___ ★ ___ 。 (調子が / 帰らせて / 悪いので / いただけませんか)', ['帰らせて', '調子が', '悪いので', 'いただけませんか'], [g('teinei-irai')]),
  pick(PS, 'prova', 12, 'Complete: 日本にいる（　）、富士山に登りたい。', ['うちに', 'たびに', 'とおりに', 'せいで'], [g('uchi-ni-aida-ni')]),
  pick(PS, 'prova', 13, 'Complete: 鍵さえ（　）、部屋に入れたのに。', ['あれば', 'あるので', 'あっても', 'あるのに'], [g('sae-ba')]),
  read(PS, 'prova', 14, 'text-n3-simulado-aviso', 'Leia o aviso. O que pode acontecer se o lixo for colocado em outro dia?', ['pode não ser recolhido', 'vai haver multa', 'será recolhido no dia seguinte', 'nada']),
  read(PS, 'prova', 15, 'text-n3-simulado-opiniao', 'Leia o texto. Qual é a opinião do autor sobre trabalhar de casa?', ['é prático, mas é preciso criar chances de conversar', 'é melhor do que ir ao escritório em tudo', 'deveria ser proibido', 'só serve para quem mora longe']),
  read(PS, 'prova', 16, 'text-n3-simulado-opiniao', 'Leia o texto. Que palavra introduz o lado negativo?', ['その反面', 'つまり', '最近', 'ので']),
];
const S_LISTEN: AuthoredExercise[] = [
  listen(17, 'audio-n3-s-1', 'Quando vai ser a reunião?', ['quinta à tarde', 'amanhã', 'quarta à tarde', 'foi cancelada']),
  listen(18, 'audio-n3-s-2', 'O que a pessoa achou do restaurante?', ['bom pelo preço, mas teve que esperar muito', 'caro e ruim', 'vazio e barato', 'pouca comida']),
  listen(19, 'audio-n3-s-3', 'O que o aviso diz?', ['os trens podem parar depois das três', 'os trens já pararam', 'o tufão já passou', 'as aulas foram canceladas']),
  listen(20, 'audio-n3-s-4', 'Até quando o aluno tem que apresentar?', ['até a segunda da semana depois da próxima', 'até a semana que vem', 'até amanhã', 'não precisa mais apresentar']),
  listen(21, 'audio-n3-s-5', 'Por que o Ken não vem à festa?', ['está meio resfriado', 'tem trabalho', 'esqueceu', 'não gosta de festa']),
];

export function buildN3Mock() {
  const exam = examItem(PS, 'Simulado JLPT N3', 'M6', [uid('exam-m6-3')], [
    ['moji-goi', 'VOCABULARY', 'Conhecimento da língua: vocabulário (30 min)', 30, S_VOCAB],
    ['bunpou-dokkai', 'GRAMMAR_READING', 'Conhecimento da língua: gramática e leitura (70 min)', 70, S_GRAMMAR],
    ['choukai', 'LISTENING', 'Escuta (40 min)', 40, S_LISTEN],
  ], 'Simulado interno do Michi, com as 3 seções e os tempos do JLPT N3, mas com menos questões. A nota não equivale à nota oficial do JLPT; o mínimo de 70% por seção é uma regra do curso.', 'N3_MOCK');
  for (const s of exam.sections) if (s.section_kind === 'LISTENING') s.reported_separately = true;
  return { lessons: [], exercises: [...S_VOCAB, ...S_GRAMMAR, ...S_LISTEN], exam, texts: TEXTS_N3_MOCK };
}
