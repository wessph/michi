// M4 topics 36–40 (ながら, そう/みたい, てしまう/ちゃう, volitional + とおもう, ことにする/ことになる) and the M4 final exam.
// Topics follow Nihongo Easy 4. Book 4 has no review exam, so the final is original, in the four-part format of the
// earlier review exams (45 min), covering the whole module.
import type { TextItem } from '@michi/contract';
import { form, examItem, lessonItem, pick, read, sent, tf } from './authoring.ts';
import { q, text } from './lessons.ts';
import { grammarId as g, vocabId as v } from './lexicon.ts';
import { uid, type AuthoredExercise } from './lib.ts';

export const TEXTS_M4B: TextItem[] = [
  text('text-m4-36-ao-mesmo-tempo', 'Leitura: duas coisas ao mesmo tempo', 'SHORT_80',
    'わたしはいつもおんがくをききながら、べんきょうします。あさはコーヒーをのみながら、ニュースを見ます。でも、スマホを見ながらあるくのはあぶないです。',
    'わたしはいつもおんがくをききながら、べんきょうします。あさはコーヒーをのみながら、ニュースをみます。でも、スマホをみながらあるくのはあぶないです。',
    'Eu sempre estudo ouvindo música. De manhã vejo o noticiário tomando café. Mas andar olhando o celular é perigoso.',
    [q('q1', 'O que a pessoa faz enquanto estuda?', ['ouve música', 'toma café', 'vê o noticiário'], 'おんがくをききながら、べんきょうします。'),
     q('q2', 'O que é perigoso?', ['andar olhando o celular', 'estudar com música', 'tomar café'], 'スマホを見ながらあるくのはあぶないです。')]),
  text('text-m4-37-parece', 'Situação: parece que…', 'DIALOGUE',
    'マリア：そらがくらいですね。あめがふりそうです。\nたなか：そうですね。あ、このケーキ、おいしそう！\nマリア：たなかさん、きょうはつかれているみたいですね。\nたなか：はい、きのうよるまでしごとしました。',
    'マリア：そらがくらいですね。あめがふりそうです。\nたなか：そうですね。あ、このケーキ、おいしそう！\nマリア：たなかさん、きょうはつかれているみたいですね。\nたなか：はい、きのうよるまでしごとしました。',
    'Maria: O céu está escuro. Parece que vai chover.\nTanaka: É mesmo. Ah, este bolo parece gostoso!\nMaria: Tanaka, hoje você parece cansado.\nTanaka: Sim, ontem trabalhei até a noite.',
    [q('q1', 'Por que a Maria acha que vai chover?', ['o céu está escuro', 'viu a previsão', 'está frio'], 'そらがくらいですね。'),
     q('q2', 'Por que o Tanaka está cansado?', ['trabalhou até a noite', 'correu no parque', 'não dormiu por causa do bolo'], 'きのうよるまでしごとしました。')]),
  text('text-m4-38-que-dia', 'Situação: que dia!', 'DIALOGUE',
    'たなか：どうしたの？\nマリア：さいふをわすれちゃった。それに、かぎもなくしちゃった。\nたなか：たいへんだね。\nマリア：うん。しかも、たなかさんのケーキも食べちゃった。ごめんね。',
    'たなか：どうしたの？\nマリア：さいふをわすれちゃった。それに、かぎもなくしちゃった。\nたなか：たいへんだね。\nマリア：うん。しかも、たなかさんのケーキもたべちゃった。ごめんね。',
    'Tanaka: O que aconteceu?\nMaria: Esqueci a carteira. E ainda perdi a chave.\nTanaka: Que coisa.\nMaria: Pois é. E ainda comi o seu bolo. Desculpa.',
    [q('q1', 'O que a Maria esqueceu?', ['a carteira', 'a chave', 'o celular'], 'さいふをわすれちゃった。'),
     q('q2', 'O que ela comeu?', ['o bolo do Tanaka', 'sushi', 'nada'], 'たなかさんのケーキも食べちゃった。')]),
  text('text-m4-39-planos', 'Leitura: planos', 'SHORT_80',
    'らいねん、日本に行こうとおもっています。日本で日本ごをべんきょうしようとおもいます。しゅうまつは、ともだちとえいがを見ようとおもいます。',
    'らいねん、にほんにいこうとおもっています。にほんでにほんごをべんきょうしようとおもいます。しゅうまつは、ともだちとえいがをみようとおもいます。',
    'No ano que vem, estou pensando em ir ao Japão. Penso em estudar japonês lá. No fim de semana, penso em ver um filme com amigos.',
    [q('q1', 'O que a pessoa pensa fazer no ano que vem?', ['ir ao Japão', 'ver um filme', 'trabalhar'], '日本に行こうとおもっています。'),
     q('q2', 'Com quem ela vai ver um filme?', ['com amigos', 'sozinha', 'com a família'], 'ともだちとえいがを見ようとおもいます。')]),
  text('text-m4-40-decisoes', 'Leitura: decisões', 'SHORT_80',
    'ことしから、まいにちかんじをべんきょうすることにしました。それから、かいしゃのしごとで、らいしゅうとうきょうに行くことになりました。',
    'ことしから、まいにちかんじをべんきょうすることにしました。それから、かいしゃのしごとで、らいしゅうとうきょうにいくことになりました。',
    'A partir deste ano, decidi estudar kanji todos os dias. Além disso, pelo trabalho da empresa, ficou decidido que vou a Tóquio na semana que vem.',
    [q('q1', 'O que a pessoa decidiu sozinha?', ['estudar kanji todos os dias', 'ir a Tóquio', 'mudar de empresa'], 'まいにちかんじをべんきょうすることにしました。'),
     q('q2', 'Quem decidiu a viagem a Tóquio?', ['a empresa (o trabalho)', 'a própria pessoa', 'os amigos'], 'かいしゃのしごとで…ことになりました。')]),
];

// ---------- Topic 36 ----------
const L36 = 'lesson-m4-36';
const T36 = [g('nagara')];
const L36_EX: AuthoredExercise[] = [
  pick(L36, 'guiado', 1, 'Como se diz "Estudo ouvindo música"?', ['おんがくをききながら、べんきょうします。', 'おんがくをきくながら、べんきょうします。', 'べんきょうしながら、おんがくをききます。', 'おんがくをきいて、べんきょうします。'], T36, ['A ação principal fica no fim.']),
  form(L36, 'guiado', 2, 'Escreva a forma ながら de のみます.', 'のみながら', ['のむながら', 'のんながら', 'のみますながら'], T36, ['Radical + ながら.']),
  sent(L36, 'livre', 1, 'Escreva em japonês: "Como vendo TV."', 'テレビを見ながら、ごはんを食べます。', 'テレビをみながら、ごはんをたべます。', {
    kanji: ['見', '食'], wrong: ['テレビを見るながら、ごはんを食べます。', 'テレビをみるながら、ごはんをたべます。'], targets: T36, hints: ['見 + ながら.', 'Principal: ごはんを食べます.'],
  }),
  sent(L36, 'livre', 2, 'Escreva em japonês: "Conversamos enquanto comíamos."', 'ごはんを食べながら、はなしました。', 'ごはんをたべながら、はなしました。', {
    kanji: ['食'], alts: ['ごはんを食べながら、話しました。'], wrong: ['ごはんを食べるながら、はなしました。', 'ごはんをたべるながら、はなしました。'], targets: T36, hints: ['食べ + ながら.'],
  }),
  sent(L36, 'producao', 1, 'Escreva em japonês: "Trabalho tomando café."', 'コーヒーをのみながら、しごとします。', 'コーヒーをのみながら、しごとします。', {
    alts: ['コーヒーをのみながら、しごとをします。'], wrong: ['しごとしながら、コーヒーをのみます。'], targets: T36, hints: ['A ação principal é trabalhar.'],
  }),
  sent(L36, 'producao', 2, 'Escreva em japonês: "Canto enquanto tomo banho."', 'シャワーをあびながら、うたいます。', 'シャワーをあびながら、うたいます。', {
    wrong: ['シャワーをあびるながら、うたいます。'], targets: [...T36, v('utaimasu')], hints: ['あび + ながら.'],
  }),
  sent(L36, 'producao', 3, 'Escreva em japonês: "Ando ouvindo música."', 'おんがくをききながら、あるきます。', 'おんがくをききながら、あるきます。', {
    wrong: ['おんがくをきくながら、あるきます。'], targets: [...T36, v('aruki')], hints: ['きき + ながら.'],
  }),
  read(L36, 'avaliacao', 1, 'text-m4-36-ao-mesmo-tempo', 'Leia o texto. O que é perigoso?', ['andar olhando o celular', 'estudar com música', 'tomar café', 'ver o noticiário'], ['Procure あぶない.']),
];

// ---------- Topic 37 ----------
const L37 = 'lesson-m4-37';
const T37 = [g('sou-mitai')];
const L37_EX: AuthoredExercise[] = [
  pick(L37, 'guiado', 1, 'O céu está escuro. Como se diz "Parece que vai chover"?', ['あめがふりそうです。', 'あめがふるそうです。', 'あめがふったそうです。', 'あめみたいです。'], T37, ['Aparência: radical + そう.']),
  pick(L37, 'guiado', 2, 'Como se diz "Este bolo parece gostoso"?', ['このケーキはおいしそうです。', 'このケーキはおいしいそうです。', 'このケーキはおいしくそうです。', 'このケーキはおいしみたいです。'], T37, ['Tire o い: おいし + そう.']),
  pick(L37, 'guiado', 3, 'Ele está dando aula. Como se diz "Parece professor"?', ['先生みたいです。', '先生そうです。', '先生なそうです。', '先生のそうです。'], T37, ['Substantivo + みたい.']),
  sent(L37, 'livre', 1, 'Escreva em japonês: "O Tanaka parece bem (de saúde)."', 'たなかさんはげんきそうです。', 'たなかさんはげんきそうです。', {
    wrong: ['たなかさんはげんきなそうです。'], targets: T37, hints: ['Adjetivo な + そう, sem な.'],
  }),
  sent(L37, 'livre', 2, 'O chão está molhado. Escreva em japonês: "Parece que choveu."', 'あめがふったみたいです。', 'あめがふったみたいです。', {
    wrong: ['あめがふりそうです。'], targets: T37, hints: ['Dedução: forma curta + みたい.'],
  }),
  sent(L37, 'producao', 1, 'Escreva em japonês: "Parece que o meu amigo está cansado."', 'ともだちはつかれているみたいです。', 'ともだちはつかれているみたいです。', {
    alts: ['わたしのともだちはつかれているみたいです。'], wrong: ['ともだちはつかれていますみたいです。'], targets: [...T37, v('tsukareru')], hints: ['つかれている + みたい.'],
  }),
  sent(L37, 'producao', 2, 'Escreva em japonês: "Aquela pessoa parece japonesa."', 'あの人は日本人みたいです。', 'あのひとはにほんじんみたいです。', {
    kanji: ['人', '日', '本'], wrong: ['あの人は日本人そうです。', 'あのひとはにほんじんそうです。'], targets: T37, hints: ['Substantivo + みたい.'],
  }),
  sent(L37, 'producao', 3, 'Está frio e nublado. Escreva em japonês: "Parece que vai nevar."', 'ゆきがふりそうです。', 'ゆきがふりそうです。', {
    wrong: ['ゆきがふるそうです。'], targets: [...T37, v('yuki')], hints: ['ふり + そう.'],
  }),
  read(L37, 'avaliacao', 1, 'text-m4-37-parece', 'Leia o diálogo. Por que a Maria acha que vai chover?', ['o céu está escuro', 'viu a previsão', 'está frio', 'o chão está molhado'], ['Procure そら.']),
];

// ---------- Topic 38 ----------
const L38 = 'lesson-m4-38';
const T38 = [g('te-shimau')];
const L38_EX: AuthoredExercise[] = [
  pick(L38, 'guiado', 1, 'Como se diz, de modo educado, "Acabei perdendo a chave"?', ['かぎをなくしてしまいました。', 'かぎをなくしてしまうました。', 'かぎをなくしちゃいました。', 'かぎをなくすしまいました。'], T38, ['て + しまいました.']),
  pick(L38, 'guiado', 2, 'Qual é a forma casual de のんでしまった?', ['のんじゃった', 'のんちゃった', 'のみちゃった', 'のむじゃった'], T38, ['で + しまう → じゃう.']),
  form(L38, 'guiado', 3, 'Escreva a forma casual de 食べてしまった.', 'たべちゃった', ['たべじゃった', 'たべてちゃった'], T38, ['て + しまう → ちゃう.'], { kanji: '食べちゃった' }),
  sent(L38, 'livre', 1, 'Escreva em japonês, educado: "Acabei comendo o pão."', 'パンを食べてしまいました。', 'パンをたべてしまいました。', {
    kanji: ['食'], wrong: ['パンを食べてしまうました。', 'パンをたべてしまうました。'], targets: T38, hints: ['食べて + しまいました.'],
  }),
  sent(L38, 'livre', 2, 'Escreva em japonês, educado: "Acabei esquecendo o celular."', 'スマホをわすれてしまいました。', 'スマホをわすれてしまいました。', {
    wrong: ['スマホをわすれってしまいました。'], targets: [...T38, v('wasuremasu')], hints: ['わすれる (grupo 1) → わすれて.'],
  }),
  sent(L38, 'producao', 1, 'Escreva em japonês, casual: "Esqueci a carteira!"', 'さいふをわすれちゃった。', 'さいふをわすれちゃった。', {
    wrong: ['さいふをわすれじゃった。'], targets: [...T38, v('saifu')], hints: ['わすれて + しまった → わすれちゃった.'],
  }),
  sent(L38, 'producao', 2, 'Escreva em japonês, educado: "Acabei quebrando o computador."', 'パソコンをこわしてしまいました。', 'パソコンをこわしてしまいました。', {
    wrong: ['パソコンをこわしてしまうました。'], targets: [...T38, v('kowashimasu')], hints: ['こわす → こわして.'],
  }),
  sent(L38, 'producao', 3, 'Escreva em japonês, educado: "Acabei jogando videogame até a noite."', 'よるまでゲームをしてしまいました。', 'よるまでゲームをしてしまいました。', {
    wrong: ['よるまでゲームをしてしまうました。'], targets: T38, hints: ['して + しまいました.'],
  }),
  read(L38, 'avaliacao', 1, 'text-m4-38-que-dia', 'Leia o diálogo. O que a Maria esqueceu?', ['a carteira', 'a chave', 'o celular', 'o bolo'], ['Procure わすれ.']),
];

// ---------- Topic 39 ----------
const L39 = 'lesson-m4-39';
const T39 = [g('you-to-omou')];
const L39_EX: AuthoredExercise[] = [
  pick(L39, 'guiado', 1, 'Como se diz "Estou pensando em ir ao Japão"?', ['日本に行こうとおもいます。', '日本に行くとおもいます。', '日本に行きましょうとおもいます。', '日本に行こうおもいます。'], T39, ['Volitiva + とおもいます.']),
  pick(L39, 'guiado', 2, 'Qual a diferença entre 行くとおもいます e 行こうとおもいます?', ['行く: acho que vou; 行こう: estou pensando em ir (intenção)', 'São iguais', '行く: intenção; 行こう: palpite', '行こう é passado'], T39, []),
  sent(L39, 'livre', 1, 'Escreva em japonês: "Penso em estudar japonês."', '日本ごをべんきょうしようとおもいます。', 'にほんごをべんきょうしようとおもいます。', {
    kanji: ['日', '本'], alts: ['日本語をべんきょうしようとおもいます。', '日本ごをべんきょうしようと思います。'], wrong: ['日本ごをべんきょうするようとおもいます。', 'にほんごをべんきょうするようとおもいます。'], targets: T39, hints: ['する → しよう.'],
  }),
  sent(L39, 'livre', 2, 'Escreva em japonês: "Penso em voltar para casa."', 'いえにかえろうとおもいます。', 'いえにかえろうとおもいます。', {
    alts: ['うちにかえろうとおもいます。', 'いえに帰ろうとおもいます。'], wrong: ['いえにかえようとおもいます。'], targets: T39, hints: ['かえる é do grupo 5: かえろう.'],
  }),
  sent(L39, 'producao', 1, 'Escreva em japonês: "Hoje penso em dormir cedo."', 'きょうははやくねようとおもいます。', 'きょうははやくねようとおもいます。', {
    wrong: ['きょうははやくねろうとおもいます。'], targets: T39, hints: ['ねる → ねよう.'],
  }),
  sent(L39, 'producao', 2, 'Escreva em japonês: "No fim de semana, estou pensando em ver um filme." (use とおもっています)', 'しゅうまつはえいがを見ようとおもっています。', 'しゅうまつはえいがをみようとおもっています。', {
    kanji: ['見'], wrong: ['しゅうまつはえいがを見るようとおもっています。', 'しゅうまつはえいがをみるようとおもっています。'], targets: [...T39, v('shuumatsu')], hints: ['見る → 見よう.'],
  }),
  sent(L39, 'producao', 3, 'Escreva em japonês: "Penso em fazer exercício na academia."', 'ジムでうんどうしようとおもいます。', 'ジムでうんどうしようとおもいます。', {
    wrong: ['ジムにうんどうしようとおもいます。'], targets: T39, hints: ['Lugar da ação: で.'],
  }),
  read(L39, 'avaliacao', 1, 'text-m4-39-planos', 'Leia o texto. O que a pessoa pensa fazer no ano que vem?', ['ir ao Japão', 'ver um filme', 'trabalhar', 'mudar de casa'], ['Procure らいねん.']),
];

// ---------- Topic 40 ----------
const L40 = 'lesson-m4-40';
const T40 = [g('koto-ni-suru')];
const L40_EX: AuthoredExercise[] = [
  pick(L40, 'guiado', 1, 'Você mesmo decidiu. Como se diz "Decidi estudar todos os dias"?', ['まいにちべんきょうすることにしました。', 'まいにちべんきょうすることになりました。', 'まいにちべんきょうしますことにしました。', 'まいにちべんきょうすることがあります。'], T40, ['Decisão sua: ことにする.']),
  pick(L40, 'guiado', 2, 'A empresa decidiu. Qual estrutura usar?', ['ことになりました', 'ことにしました', 'ことがあります', 'つもりです'], T40, ['Decisão de outros: ことになる.']),
  sent(L40, 'livre', 1, 'Escreva em japonês: "Decidi dormir cedo a partir de hoje."', 'きょうからはやくねることにしました。', 'きょうからはやくねることにしました。', {
    wrong: ['きょうからはやくねることになりました。'], targets: T40, hints: ['ねる + ことにしました.'],
  }),
  sent(L40, 'livre', 2, 'Escreva em japonês: "Ficou decidido que vou ao Japão na semana que vem."', 'らいしゅう日本に行くことになりました。', 'らいしゅうにほんにいくことになりました。', {
    kanji: ['日', '本', '行'], alts: ['らいしゅうは日本に行くことになりました。'], wrong: ['らいしゅう日本に行くことにしました。', 'らいしゅうにほんにいくことにしました。'], targets: [...T40, v('raishuu')], hints: ['Decisão de outros: ことになりました.'],
  }),
  sent(L40, 'producao', 1, 'Escreva em japonês: "Decidi tomar café todas as manhãs." (todas as manhãs = まいあさ)', 'まいあさコーヒーをのむことにしました。', 'まいあさコーヒーをのむことにしました。', {
    wrong: ['まいあさコーヒーをのみますことにしました。'], targets: T40, hints: ['のむ + ことにしました.'],
  }),
  sent(L40, 'producao', 2, 'Escreva em japonês: "Ficou decidido que vou morar em Tóquio." (Tóquio = とうきょう)', 'とうきょうにすむことになりました。', 'とうきょうにすむことになりました。', {
    wrong: ['とうきょうですむことになりました。'], targets: [...T40, v('sumimasu')], hints: ['Morar em: に + すむ.'],
  }),
  sent(L40, 'producao', 3, 'Escreva em japonês: "Decidi estudar kanji todos os dias."', 'まいにちかんじをべんきょうすることにしました。', 'まいにちかんじをべんきょうすることにしました。', {
    wrong: ['まいにちかんじをべんきょうすることになりました。'], targets: [...T40, v('mainichi')], hints: ['Decisão sua: ことにしました.'],
  }),
  read(L40, 'avaliacao', 1, 'text-m4-40-decisoes', 'Leia o texto. Quem decidiu a viagem a Tóquio?', ['a empresa (o trabalho)', 'a própria pessoa', 'os amigos', 'a família'], ['ことになりました = decidido por outros.']),
];

// ---------- Final exam (original; four-part format of the earlier review exams) ----------
const P = 'exam-m4-final';
const P_MC = [
  pick(P, 'prova', 1, 'Qual é a forma volitiva de 来る?', ['こよう', 'くよう', 'きよう', 'くろう'], [g('volitional')]),
  pick(P, 'prova', 2, 'Qual é a forma potencial de 行く?', ['行ける', '行かれる', '行きられる', '行こる'], [g('potential')]),
  pick(P, 'prova', 3, 'Como se diz "Se eu for estudante, fica barato"?', ['学生だったら、やすくなります。', '学生かったら、やすくなります。', '学生たら、やすくなります。', '学生なら、やすいかったです。'], [g('tara')]),
  pick(P, 'prova', 4, 'Como se diz "Fui sem comer"?', ['食べないで行きました。', '食べながら行きました。', '食べてしまって行きました。', '食べたら行きました。'], [g('naide')]),
  pick(P, 'prova', 5, 'Qual frase diz "Leio vendo TV" (ler é o principal)?', ['テレビを見ながら、本をよみます。', '本をよみながら、テレビを見ます。', 'テレビを見るながら、本をよみます。', 'テレビを見て、本をよみます。'], [g('nagara')]),
  pick(P, 'prova', 6, 'Olhando o bolo, como se diz "Parece gostoso"?', ['おいしそうです。', 'おいしいそうです。', 'おいしみたいです。', 'おいしくそうです。'], [g('sou-mitai')]),
  pick(P, 'prova', 7, 'Qual é a forma casual de わすれてしまった?', ['わすれちゃった', 'わすれじゃった', 'わすれしまった', 'わすれてちゃった'], [g('te-shimau')]),
  pick(P, 'prova', 8, 'A escola decidiu que a prova é amanhã. Como se diz?', ['あしたテストをすることになりました。', 'あしたテストをすることにしました。', 'あしたテストをしようとおもいます。', 'あしたテストをするつもりです。'], [g('koto-ni-suru')]),
];
const P_TF = [
  tf(P, 9, 'A forma potencial de 食べる no padrão da prova é 食べられる.', true, [g('potential')]),
  tf(P, 10, 'Em 〜ながら, a ação principal é a que vem com ながら.', false, [g('nagara')]),
  tf(P, 11, 'みたい pode vir depois de substantivo: 先生みたいです.', true, [g('sou-mitai')]),
  tf(P, 12, 'ちゃう é a forma educada de てしまう.', false, [g('te-shimau')]),
  tf(P, 13, '行こうとおもいます mostra a intenção de quem fala.', true, [g('you-to-omou')]),
  tf(P, 14, 'ことにしました indica uma decisão tomada por outra pessoa.', false, [g('koto-ni-suru')]),
  tf(P, 15, 'Duas pessoas se diz ふたり.', true, [g('counters')]),
];
const fill = (n: number, ja: string, pt: string, answer: string, wrong: string[], t: string, kanji?: string) =>
  form(P, 'prova', n, `Complete com a forma certa da palavra entre parênteses. (${pt})`, answer, wrong, [g(t)], [], { prompt_ja: ja, ...(kanji ? { kanji } : {}) });
const P_FILL = [
  fill(16, 'いっしょにうみに（行く）！', 'Vamos juntos à praia!', 'いこう', ['いきよう', 'いくよう'], 'volitional', '行こう'),
  fill(17, 'わたしはかんじが（よむ）ます。', 'Consigo ler kanji.', 'よめ', ['よまれ', 'よみられ'], 'potential'),
  fill(18, 'しごとが（おわる）、でんわします。', 'Quando o trabalho terminar, eu ligo.', 'おわったら', ['おわるたら', 'おわりたら'], 'tara'),
  fill(19, 'おんがくを（きく）、はしります。', 'Corro ouvindo música.', 'ききながら', ['きくながら', 'きいながら'], 'nagara'),
  fill(20, 'あめが（ふる）です。', 'Parece que vai chover. (o céu está escuro)', 'ふりそう', ['ふるそう', 'ふったそう'], 'sou-mitai'),
  fill(21, 'かぎを（なくす）ました。', 'Acabei perdendo a chave. (educado)', 'なくしてしまい', ['なくしてしまう', 'なくすてしまい'], 'te-shimau'),
  fill(22, 'まいにちうんどう（する）。', 'Decidi fazer exercício todos os dias.', 'することにしました', ['することになりました', 'しますことにしました'], 'koto-ni-suru'),
];
const P_TRAD = [
  sent(P, 'prova', 23, 'Traduza: "Consigo tocar violão."', 'ギターがひけます。', 'ギターがひけます。', { alts: ['ギターをひけます。'], wrong: ['ギターがひかれます。'], targets: [g('potential')] }),
  sent(P, 'prova', 24, 'Traduza: "Se estiver frio, vou ficar em casa."', 'さむかったら、いえにいます。', 'さむかったら、いえにいます。', {
    alts: ['さむかったら、うちにいます。'], wrong: ['さむいだったら、いえにいます。'], targets: [g('tara')],
  }),
  sent(P, 'prova', 25, 'Traduza: "Comprei três camisas." (escreva o número em hiragana)', 'シャツをさんまいかいました。', 'シャツをさんまいかいました。', {
    alts: ['シャツを三まいかいました。', 'シャツを3まいかいました。'], wrong: ['シャツをみっつかいました。'], targets: [g('counters')],
  }),
  sent(P, 'prova', 26, 'Traduza: "Dormi sem apagar a luz." (apagar a luz = でんきをけす)', 'でんきをけさないでねました。', 'でんきをけさないでねました。', {
    wrong: ['でんきをけしないでねました。'], targets: [g('naide')],
  }),
  sent(P, 'prova', 27, 'Traduza: "Conversei com o amigo andando."', 'あるきながら、ともだちとはなしました。', 'あるきながら、ともだちとはなしました。', {
    alts: ['ともだちとあるきながら、はなしました。', 'あるきながら、ともだちと話しました。'], wrong: ['あるくながら、ともだちとはなしました。'], targets: [g('nagara')],
  }),
  sent(P, 'prova', 28, 'Traduza: "Parece que o Tanaka está cansado."', 'たなかさんはつかれているみたいです。', 'たなかさんはつかれているみたいです。', {
    wrong: ['たなかさんはつかれていますみたいです。'], targets: [g('sou-mitai')],
  }),
  sent(P, 'prova', 29, 'Traduza, educado: "Acabei esquecendo a chave."', 'かぎをわすれてしまいました。', 'かぎをわすれてしまいました。', {
    wrong: ['かぎをわすれてしまうました。'], targets: [g('te-shimau')],
  }),
  sent(P, 'prova', 30, 'Traduza: "Estou pensando em comprar um carro novo." (use とおもっています)', 'あたらしいくるまをかおうとおもっています。', 'あたらしいくるまをかおうとおもっています。', {
    alts: ['あたらしいくるまを買おうとおもっています。'], wrong: ['あたらしいくるまをかうようとおもっています。'], targets: [g('you-to-omou')],
  }),
  sent(P, 'prova', 31, 'Traduza: "Ficou decidido que vou trabalhar numa empresa nova."', 'あたらしいかいしゃではたらくことになりました。', 'あたらしいかいしゃではたらくことになりました。', {
    alts: ['あたらしいかいしゃでしごとすることになりました。', 'あたらしいかいしゃでしごとをすることになりました。'], wrong: ['あたらしいかいしゃではたらくことにしました。'], targets: [g('koto-ni-suru')],
  }),
  read(P, 'prova', 32, 'text-m4-40-decisoes', 'Leia o texto. O que a pessoa decidiu sozinha?', ['estudar kanji todos os dias', 'ir a Tóquio', 'mudar de empresa', 'usar o celular']),
];

export function buildM4b() {
  const lessons = [
    lessonItem('M4', L36, 36, 'Enquanto (ながら)', ['Dizer que faz duas coisas ao mesmo tempo com ながら.', 'Pôr a ação principal no fim.'],
      [uid('text-m4-36-ao-mesmo-tempo'), g('nagara'), ...['aruki', 'utaimasu', 'itsumo', 'abunai', 'nyuusu'].map(v)], L36_EX, [uid('exam-m4-1')]),
    lessonItem('M4', L37, 37, 'Parece que (そう, みたい)', ['Descrever a aparência com そう.', 'Fazer deduções com みたい.'],
      [uid('text-m4-37-parece'), g('sou-mitai'), ...['tsukareru', 'byouki', 'sora', 'yuki', 'kurai'].map(v)], L37_EX, [uid(L36)]),
    lessonItem('M4', L38, 38, 'てしまう e ちゃう', ['Dizer que acabou fazendo algo com てしまう.', 'Reconhecer e usar ちゃう na conversa.'],
      [uid('text-m4-38-que-dia'), g('te-shimau'), ...['kagi', 'nakushimasu', 'wasuremasu', 'saifu', 'kowashimasu', 'gomen'].map(v)], L38_EX, [uid(L37)]),
    lessonItem('M4', L39, 39, 'Volitiva + と思う', ['Contar planos com a volitiva + とおもいます.', 'Diferenciar 行くとおもいます de 行こうとおもいます.'],
      [uid('text-m4-39-planos'), g('you-to-omou'), v('shuumatsu')], L39_EX, [uid(L38)]),
    lessonItem('M4', L40, 40, 'ことにする, ことになる', ['Dizer o que decidiu com ことにしました.', 'Dizer o que ficou decidido com ことになりました.'],
      [uid('text-m4-40-decisoes'), g('koto-ni-suru'), ...['mainichi', 'raishuu', 'sumimasu', 'kotoshi', 'hatarakimasu'].map(v)], L40_EX, [uid(L39)]),
  ];
  const exam = examItem(P, 'Prova final do módulo 4', 'M4', [uid(L40)], [
    ['escolha', 'GRAMMAR_READING', 'Parte 1: múltipla escolha', 6, P_MC],
    ['vf', 'GRAMMAR_READING', 'Parte 2: verdadeiro ou falso', 4, P_TF],
    ['completar', 'PRODUCTION', 'Parte 3: complete com a forma certa', 10, P_FILL],
    ['traducao', 'PRODUCTION', 'Parte 4: tradução', 25, P_TRAD],
  ], 'Prova interna do Michi. A apostila 4 não tem prova de revisão; esta segue o formato das provas de revisão das apostilas 1 a 3. O mínimo de 70% por parte é uma regra do curso, não uma nota do JLPT.');
  const exercises = [...L36_EX, ...L37_EX, ...L38_EX, ...L39_EX, ...L40_EX, ...P_MC, ...P_TF, ...P_FILL, ...P_TRAD];
  return { lessons, exercises, exam, texts: TEXTS_M4B };
}
