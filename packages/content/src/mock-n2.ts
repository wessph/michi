// JLPT N2 mock: the 2 timed sections of the official test (language knowledge — vocabulary and grammar — with reading,
// 105 min; listening, 50 min; JEES test guide 2026-2), fewer questions than the real test. The contract has no combined
// section kind, so section 1 uses GRAMMAR_READING with an explicit title.
// All sentences and questions are original; the 70% pass mark is an internal rule, not a JLPT score.
import type { TextItem } from '@michi/contract';
import { examItem, pick, read } from './authoring.ts';
import { choice, q, text } from './lessons.ts';
import { grammarId as g, kanjiId, vocabId as v } from './lexicon.ts';
import { uid, type AuthoredExercise } from './lib.ts';

export const TEXTS_N2_MOCK: TextItem[] = [
  text('text-n2-simulado-aviso', 'Aviso: mudança no horário da biblioteca', 'NOTICE_250',
    '【利用者の皆様へ】\n市立図書館は、利用者の意見に基づいて、来月から開館時間を変更いたします。平日は午後九時まで延長いたします。ただし、日曜日は午後五時で閉館となります。なお、変更に際してご不明な点がございましたら、カウンターまでお問い合わせください。',
    '【りようしゃのみなさまへ】\nしりつとしょかんは、りようしゃのいけんにもとづいて、らいげつからかいかんじかんをへんこういたします。へいじつはごごくじまでえんちょういたします。ただし、にちようびはごごごじでへいかんとなります。なお、へんこうにさいしてごふめいなてんがございましたら、カウンターまでおといあわせください。',
    '[Aos usuários]\nCom base na opinião dos usuários, a biblioteca municipal muda o horário a partir do mês que vem. Nos dias úteis, o horário se estende até as nove da noite. Porém, aos domingos, fecha às cinco da tarde. Em caso de dúvida sobre a mudança, informe-se no balcão.',
    [q('q1', 'Por que o horário mudou?', ['com base na opinião dos usuários', 'por falta de funcionários', 'por obras'], '利用者の意見に基づいて'),
     q('q2', 'Até que horas abre no domingo?', ['até as cinco da tarde', 'até as nove da noite', 'não abre'], '日曜日は午後五時で閉館となります。')]),
  text('text-n2-simulado-ensaio', 'Leitura: o valor de errar', 'NOTICE_250',
    '失敗を恐れて、何も挑戦しない人が増えていると言われる。確かに、失敗すれば恥ずかしい思いをするかもしれない。しかし、失敗は成功のための経験にすぎないのではないだろうか。何度も間違えるにつれて、人は少しずつ上手になっていく。失敗しない人が、成功する人だとは限らないのである。',
    'しっぱいをおそれて、なにもちょうせんしないひとがふえているといわれる。たしかに、しっぱいすればはずかしいおもいをするかもしれない。しかし、しっぱいはせいこうのためのけいけんにすぎないのではないだろうか。なんどもまちがえるにつれて、ひとはすこしずつじょうずになっていく。しっぱいしないひとが、せいこうするひとだとはかぎらないのである。',
    'Diz-se que aumentam as pessoas que, com medo de errar, não tentam nada. É verdade que, errando, talvez a gente passe vergonha. Mas o erro não seria apenas uma experiência a caminho do sucesso? À medida que erramos várias vezes, vamos melhorando aos poucos. Quem não erra não é necessariamente quem tem sucesso.',
    [q('q1', 'Qual é a opinião do autor sobre o erro?', ['é só uma experiência a caminho do sucesso', 'deve ser evitado', 'é sempre vergonhoso'], '失敗は成功のための経験にすぎないのではないだろうか。'),
     q('q2', 'O que o autor diz de quem não erra?', ['não necessariamente tem sucesso', 'sempre tem sucesso', 'é mais feliz'], '成功する人だとは限らないのである。')]),
];

const PS = 'exam-n2-simulado';
const listen = (n: number, audio: string, prompt: string, options: [string, ...string[]]) =>
  choice(PS, 'prova', n, { type: 'LISTENING_CHOICE', prompt_pt: `Ouça. ${prompt}`, options, targets: [uid(audio)], skill: 'LISTENING', audio, hints: [] });
const vocab = (n: number, prompt: string, options: [string, ...string[]], target: string) =>
  choice(PS, 'prova', n, { type: 'VOCABULARY_CONTEXT', prompt_pt: prompt, options, targets: [target], skill: 'MEANING', hints: [] });

const S_LANG_READ: AuthoredExercise[] = [
  vocab(1, 'Como se lê a palavra destacada? 【契約】の内容をよく確認してください。', ['けいやく', 'けいよく', 'きやく', 'けやく'], kanjiId('契')),
  vocab(2, 'Como se lê a palavra destacada? この映画は【事実】に基づいている。', ['じじつ', 'じしつ', 'ことじつ', 'じじっ'], kanjiId('実')),
  vocab(3, 'Como se escreve a palavra destacada? 資料を【てんぷ】しました。', ['添付', '点付', '天付', '添布'], kanjiId('添')),
  vocab(4, 'Como se escreve a palavra destacada? それは単なる【ごかい】です。', ['誤解', '語解', '誤会', '五解'], kanjiId('誤')),
  vocab(5, 'Complete: 彼の意見の（　）は何ですか。', ['根拠', '原因', '迷惑', '希望'], v('konkyo')),
  vocab(6, 'Qual frase tem o mesmo sentido? 「部長はただいま席を外しております。」', ['部長は今、自分の席にいません。', '部長は今、会議室を予約しています。', '部長は今、会社を辞めました。', '部長は今、席を探しています。'], g('business')),
  pick(PS, 'prova', 7, 'Complete: 引っ越し（　）、古い家具を全部捨てた。', ['をきっかけに', 'に限って', 'にすぎず', 'くせに'], [g('kikkake-ni')]),
  pick(PS, 'prova', 8, 'Complete: この仕事は、経験（　）応募できます。', ['を問わず', 'に際して', 'に限って', 'につれて'], [g('wo-towazu')]),
  pick(PS, 'prova', 9, 'Complete: 会社の決定だから、従わ（　）。', ['ざるを得ない', 'ずにはいられない', 'っこない', 'かねる'], [g('zaru-wo-enai')]),
  pick(PS, 'prova', 10, 'Complete: 一生懸命練習した（　）、試合に負けてしまった。', ['にもかかわらず', 'をきっかけに', 'に応じて', 'に基づいて'], [g('nimo-kakawarazu')]),
  pick(PS, 'prova', 11, 'Ordene: ★ é a terceira palavra. やって ___ ___ ★ ___ 。 (わからない / 見ない / 結果は / ことには)', ['結果は', '見ない', 'ことには', 'わからない'], [g('mono-nara')]),
  pick(PS, 'prova', 12, 'Complete: 彼は自分ではやらない（　）、人のやり方に文句ばかり言う。', ['くせに', 'にせよ', 'ものの', 'につれて'], [g('kuse-ni')]),
  pick(PS, 'prova', 13, 'Complete (e-mail a um cliente): 資料をお送りしますので、ご確認の（　）よろしくお願いいたします。', ['ほど', 'ため', 'こと', 'もの'], [g('business')]),
  read(PS, 'prova', 14, 'text-n2-simulado-aviso', 'Leia o aviso. O que muda nos dias úteis?', ['a biblioteca abre até as nove da noite', 'a biblioteca fecha às cinco', 'a biblioteca fecha', 'nada muda']),
  read(PS, 'prova', 15, 'text-n2-simulado-ensaio', 'Leia o texto. Qual é a ideia principal do autor?', ['errar faz parte do caminho para o sucesso', 'é melhor não tentar nada', 'quem erra nunca tem sucesso', 'os jovens erram mais que os adultos']),
  read(PS, 'prova', 16, 'text-n2-simulado-ensaio', 'Leia o texto. Que frase traz a opinião do autor em forma de pergunta?', ['失敗は成功のための経験にすぎないのではないだろうか', '何も挑戦しない人が増えていると言われる', '恥ずかしい思いをするかもしれない', '人は少しずつ上手になっていく']),
];
const S_LISTEN: AuthoredExercise[] = [
  listen(17, 'audio-n2-s-1', 'A que horas a Suzuki deve voltar?', ['às três', 'às duas', 'amanhã', 'não vai voltar hoje']),
  listen(18, 'audio-n2-s-2', 'O que a pessoa propõe?', ['baixar o preço para uns 2.500 ienes', 'subir o preço', 'melhorar a qualidade', 'vender só para jovens']),
  listen(19, 'audio-n2-s-3', 'O que vai acontecer com os ônibus?', ['algumas linhas terão menos ônibus', 'as passagens vão subir', 'vão contratar mais motoristas', 'todas as linhas vão fechar']),
  listen(20, 'audio-n2-s-4', 'O que a pessoa achou do filme?', ['não foi tão bom quanto esperava, mas a música era ótima', 'foi o melhor filme do ano', 'não viu o filme', 'a música era ruim']),
  listen(21, 'audio-n2-s-5', 'O que não tem desconto?', ['os produtos em promoção', 'os produtos para idosos', 'nada', 'as compras acima de dez mil ienes']),
];

export function buildN2Mock() {
  const exam = examItem(PS, 'Simulado JLPT N2', 'M7', [uid('exam-m7-3')], [
    ['gengo-dokkai', 'GRAMMAR_READING', 'Conhecimento da língua (vocabulário e gramática) e leitura (105 min)', 105, S_LANG_READ],
    ['choukai', 'LISTENING', 'Escuta (50 min)', 50, S_LISTEN],
  ], 'Simulado interno do Michi, com as 2 seções e os tempos do JLPT N2, mas com menos questões. A nota não equivale à nota oficial do JLPT; o mínimo de 70% por seção é uma regra do curso.', 'N2_MOCK');
  for (const s of exam.sections) if (s.section_kind === 'LISTENING') s.reported_separately = true;
  return { lessons: [], exercises: [...S_LANG_READ, ...S_LISTEN], exam, texts: TEXTS_N2_MOCK };
}
