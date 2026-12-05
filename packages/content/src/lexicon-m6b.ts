// Vocabulary and grammar of M6 lessons 6–11 (N3): わりに / にしては / 反面 / 一方, がち / 気味 / っぽい, に違いない /
// おそれがある, について / に関して / に対して / として, だけでなく / ばかりでなく / に限らず, さえ〜ば / しかない.
// Every sentence here is original.
import type { W, GrammarData } from './lexicon-m1b.ts';
import { ex } from './lib.ts';

export const WORDS_M6B: W[] = [
  // Lesson 6
  { key: 'hajimete', w: '初めて', r: 'はじめて', pt: ['pela primeira vez'], pos: 'ADVERB', kanji: ['初'] },
  { key: 'keiken', w: '経験', r: 'けいけん', pt: ['experiência'], pos: 'NOUN', kanji: ['経', '験'] },
  { key: 'tokai', w: '都会', r: 'とかい', pt: ['cidade grande'], pos: 'NOUN', kanji: ['都', '会'] },
  { key: 'inaka', w: '田舎', r: 'いなか', pt: ['interior', 'campo'], pos: 'NOUN', kanji: ['田', '舎'] },
  { key: 'shizen', w: '自然', r: 'しぜん', pt: ['natureza'], pos: 'NOUN', kanji: ['自', '然'] },
  // Lesson 7
  { key: 'kumori', w: '曇り', r: 'くもり', pt: ['tempo nublado'], pos: 'NOUN', kanji: ['曇'] },
  { key: 'okoru', w: '怒る', r: 'おこる', pt: ['ficar bravo', 'brigar com'], pos: 'VERB', verb: 'GODAN', kanji: ['怒'] },
  { key: 'undoubusoku', w: '運動不足', r: 'うんどうぶそく', pt: ['falta de exercício'], pos: 'NOUN', kanji: ['運', '動', '不', '足'] },
  { key: 'wasureppoi', w: '忘れっぽい', r: 'わすれっぽい', pt: ['esquecido (que esquece fácil)'], pos: 'I_ADJECTIVE', kanji: ['忘'] },
  { key: 'kodomoppoi', w: '子どもっぽい', r: 'こどもっぽい', pt: ['infantil'], pos: 'I_ADJECTIVE', kanji: ['子'] },
  // Lesson 8
  { key: 'jishin', w: '地震', r: 'じしん', pt: ['terremoto'], pos: 'NOUN', kanji: ['地', '震'] },
  { key: 'higai', w: '被害', r: 'ひがい', pt: ['dano', 'prejuízo'], pos: 'NOUN', kanji: ['被', '害'] },
  { key: 'jouriku', w: '上陸', r: 'じょうりく', pt: ['chegada à terra (tufão)', 'desembarque'], pos: 'NOUN', kanji: ['上', '陸'] },
  { key: 'hannin', w: '犯人', r: 'はんにん', pt: ['criminoso', 'culpado'], pos: 'NOUN', kanji: ['犯', '人'] },
  { key: 'rusu', w: '留守', r: 'るす', pt: ['ausência (fora de casa)'], pos: 'NOUN', kanji: ['留', '守'] },
  // Lesson 9
  { key: 'kankyou', w: '環境', r: 'かんきょう', pt: ['meio ambiente', 'ambiente'], pos: 'NOUN', kanji: ['環', '境'] },
  { key: 'iken', w: '意見', r: 'いけん', pt: ['opinião'], pos: 'NOUN', kanji: ['意', '見'] },
  { key: 'rekishi', w: '歴史', r: 'れきし', pt: ['história'], pos: 'NOUN', kanji: ['歴', '史'] },
  { key: 'daihyou', w: '代表', r: 'だいひょう', pt: ['representante'], pos: 'NOUN', kanji: ['代', '表'] },
  { key: 'ryuugakusei', w: '留学生', r: 'りゅうがくせい', pt: ['estudante de intercâmbio'], pos: 'NOUN', kanji: ['留', '学', '生'] },
  { key: 'shitsumon', w: '質問', r: 'しつもん', pt: ['pergunta'], pos: 'NOUN', kanji: ['質', '問'] },
  // Lesson 10
  { key: 'otona', w: '大人', r: 'おとな', pt: ['adulto'], pos: 'NOUN', kanji: ['大', '人'] },
  { key: 'tanoshimu', w: '楽しむ', r: 'たのしむ', pt: ['aproveitar', 'curtir'], pos: 'VERB', verb: 'GODAN', kanji: ['楽'] },
  { key: 'gaikokujin', w: '外国人', r: 'がいこくじん', pt: ['estrangeiro'], pos: 'NOUN', kanji: ['外', '国', '人'] },
  { key: 'wakamono', w: '若者', r: 'わかもの', pt: ['os jovens'], pos: 'NOUN', kanji: ['若', '者'] },
  // Lesson 11
  { key: 'gaman', w: '我慢', r: 'がまん', pt: ['aguentar', 'paciência'], pos: 'NOUN', kanji: ['我', '慢'], note: '我慢する = aguentar, segurar.' },
  { key: 'shuuden', w: '終電', r: 'しゅうでん', pt: ['último trem'], pos: 'NOUN', kanji: ['終', '電'] },
  { key: 'akirameru', w: '諦める', r: 'あきらめる', pt: ['desistir'], pos: 'VERB', verb: 'ICHIDAN', kanji: ['諦'] },
  { key: 'houhou', w: '方法', r: 'ほうほう', pt: ['método', 'jeito'], pos: 'NOUN', kanji: ['方', '法'] },
  { key: 'takushii', w: 'タクシー', r: 'タクシー', pt: ['táxi'], pos: 'NOUN' },
];

export const GRAMMAR_M6B: GrammarData[] = [
  ['wari-ni', 'Contraste: わりに, にしては, 反面, 一方', {
    formation_rule: 'わりに: forma curta (adjetivo な + な, substantivo + の) + わりに. にしては: substantivo ou verbo na forma curta + にしては. 反面: forma curta (adjetivo な + な / である, substantivo + である) + 反面. 一方(で): forma curta + 一方(で).',
    meaning_pt: 'わりに: "para (o quanto se esperaria)" — 値段のわりに、おいしい (é gostoso, considerando o preço). にしては: "para alguém/algo que é X" — 初めてにしては上手だ (para uma primeira vez, está bom). 反面: a mesma coisa tem um lado bom e um ruim. 一方: contrasta duas coisas diferentes ("enquanto…").',
    usage_conditions: 'にしては parte de um fato concreto (é a primeira vez; é criança) e mostra surpresa. わりに é mais geral e comum na fala. 反面 = mesmo assunto, dois lados; 一方 = dois assuntos lado a lado.',
    register: 'STANDARD_POLITE',
    contrast_points: ['この仕事は給料が高い反面、休みが少ない (o mesmo emprego) × 兄はスポーツが好きな一方、弟は本が好きだ (duas pessoas).', 'わりに (comparado ao esperado, em grau) × にしては (dado esse fato, surpreende).'],
    common_errors: ['値段わりに: substantivo leva の: 値段のわりに.', 'にしては com adjetivo な: ×静かにしては. Use わりに: 静かなわりに.'],
    examples: [
      ex('g-wari-1', 'この店は値段のわりに、料理がおいしい。', 'このみせはねだんのわりに、りょうりがおいしい。', 'Nesta loja, a comida é gostosa para o preço que tem.'),
      ex('g-nishitewa-1', '初めてにしては、とても上手ですね。', 'はじめてにしては、とてもじょうずですね。', 'Para uma primeira vez, está muito bom.'),
      ex('g-hanmen-1', '都会の生活は便利な反面、お金がかかる。', 'とかいのせいかつはべんりなはんめん、おかねがかかる。', 'A vida na cidade grande é prática, mas, por outro lado, custa caro.'),
      ex('g-ippou-1', '兄はスポーツが好きな一方、弟は本を読むのが好きだ。', 'あにはスポーツがすきないっぽう、おとうとはほんをよむのがすきだ。', 'Enquanto meu irmão mais velho gosta de esporte, o mais novo gosta de ler.'),
    ],
  }],
  ['gachi-gimi-ppoi', 'Tendência e aparência: がち, 気味, っぽい', {
    formation_rule: 'がち: radical do verbo ou substantivo + がち (忘れがち, 病気がち). 気味: radical do verbo ou substantivo + 気味 (疲れ気味, かぜ気味). っぽい: substantivo, radical do verbo ou adjetivo sem い + っぽい (子どもっぽい, 忘れっぽい, 白っぽい).',
    meaning_pt: 'がち: "costuma (acontecer algo ruim)". 気味: "um pouco, meio" — sinal leve de algo (かぜ気味 = meio resfriado). っぽい: "com jeito de, -ish" (子どもっぽい = infantil) ou "que faz muito" (忘れっぽい = esquecido).',
    usage_conditions: 'がち e 気味 quase sempre falam de coisas negativas. っぽい é bem coloquial. がち = frequência; 気味 = intensidade leve agora.',
    register: 'STANDARD_POLITE',
    contrast_points: ['冬はかぜをひきがちだ (costuma pegar) × 今日はかぜ気味だ (estou meio resfriado hoje).', '子どもっぽい (adulto com jeito de criança) × 子どもらしい (criança com jeito típico de criança).'],
    common_errors: ['忘れるがち: use o radical: 忘れがち.', 'かぜの気味: sem の: かぜ気味.'],
    examples: [
      ex('g-gachi-1', '冬はかぜをひきがちです。', 'ふゆはかぜをひきがちです。', 'No inverno, costumo pegar resfriado.'),
      ex('g-gimi-1', '最近、ちょっと疲れ気味です。', 'さいきん、ちょっとつかれぎみです。', 'Ultimamente ando meio cansado.'),
      ex('g-ppoi-1', '父は年のわりに子どもっぽいところがある。', 'ちちはとしのわりにこどもっぽいところがある。', 'Meu pai tem um lado infantil para a idade dele.'),
      ex('g-ppoi-2', '年を取って、忘れっぽくなりました。', 'としをとって、わすれっぽくなりました。', 'Com a idade, fiquei esquecido.'),
    ],
  }],
  ['nichigainai', 'Certeza e risco: に違いない, おそれがある', {
    formation_rule: 'Forma curta + に違いない (substantivo e adjetivo な sem だ: 犯人に違いない, 静かに違いない). Forma de dicionário + おそれがある; substantivo + の + おそれがある.',
    meaning_pt: 'に違いない: "com certeza é / só pode ser" — forte convicção de quem fala. おそれがある: "há risco de (algo ruim)" — linguagem de notícia e avisos.',
    usage_conditions: 'に違いない é mais escrito; na fala, きっと〜と思う ou 〜はずだ. おそれがある só para coisas ruins e em tom formal: 台風が上陸するおそれがあります.',
    register: 'STANDARD_POLITE',
    contrast_points: ['に違いない (certeza íntima) × はずだ (expectativa lógica) × かもしれない (possibilidade).'],
    common_errors: ['犯人だに違いない: tire o だ: 犯人に違いない.', 'おそれがある para coisas boas: ×合格するおそれがある.'],
    examples: [
      ex('g-chigainai-1', '電気が消えているから、留守に違いない。', 'でんきがきえているから、るすにちがいない。', 'A luz está apagada; com certeza não tem ninguém em casa.'),
      ex('g-chigainai-2', 'あんなに練習したんだから、合格するに違いない。', 'あんなにれんしゅうしたんだから、ごうかくするにちがいない。', 'Treinou tanto que com certeza vai passar.'),
      ex('g-osore-1', 'あした、台風が上陸するおそれがあります。', 'あした、たいふうがじょうりくするおそれがあります。', 'Há risco de o tufão chegar à terra amanhã.'),
    ],
  }],
  ['ni-tsuite', 'について, に関して, に対して, として', {
    formation_rule: 'Substantivo + について / に関して / に対して / として. Antes de substantivo: についての / に関する / に対する / としての.',
    meaning_pt: 'について: "sobre" (assunto). に関して: "a respeito de" (mais formal). に対して: "para com, em relação a" (atitude ou reação dirigida a alguém) e "em contraste com". として: "como, na qualidade de".',
    usage_conditions: 'について e に関して quase se trocam; に関して é mais formal. に対して mostra direção da atitude: 先生に対して失礼だ. として dá o papel: 代表として話す.',
    register: 'STANDARD_POLITE',
    contrast_points: ['環境について話す (assunto) × 環境に対して関心がある (atitude dirigida ao meio ambiente).'],
    common_errors: ['日本の歴史についての本 (certo) × 日本の歴史についた本 (errado).', 'として sem substantivo antes: ×留学するとして. Use 留学生として.'],
    examples: [
      ex('g-tsuite-1', '日本の歴史について調べています。', 'にほんのれきしについてしらべています。', 'Estou pesquisando sobre a história do Japão.'),
      ex('g-kanshite-1', 'この問題に関して、質問はありますか。', 'このもんだいにかんして、しつもんはありますか。', 'Há perguntas a respeito deste problema?'),
      ex('g-taishite-1', '目上の人に対して、その言い方は失礼です。', 'めうえのひとにたいして、そのいいかたはしつれいです。', 'Com pessoas mais velhas ou superiores, esse jeito de falar é falta de educação.'),
      ex('g-toshite-1', 'クラスの代表として、スピーチをしました。', 'クラスのだいひょうとして、スピーチをしました。', 'Fiz um discurso como representante da turma.'),
    ],
  }],
  ['dake-de-naku', 'Não só: だけでなく, ばかりでなく, に限らず', {
    formation_rule: 'Forma curta (adjetivo な + な, substantivo direto) + だけでなく / ばかりでなく 〜も. Substantivo + に限らず.',
    meaning_pt: '"Não só X, mas também Y". ばかりでなく é mais escrito. に限らず = "não apenas X (vale para todos)": 子どもに限らず、大人も楽しめる.',
    usage_conditions: 'A segunda parte costuma ter も ou まで. Na fala casual: 〜だけじゃなくて.',
    register: 'STANDARD_POLITE',
    contrast_points: ['だけでなく (acrescenta Y a X) × に限らず (X é só um exemplo de um grupo maior).'],
    common_errors: ['便利だけでなく: adjetivo な + な: 便利なだけでなく.'],
    examples: [
      ex('g-dake-1', 'この映画は子どもだけでなく、大人も楽しめます。', 'このえいがはこどもだけでなく、おとなもたのしめます。', 'Este filme pode ser aproveitado não só por crianças, mas também por adultos.'),
      ex('g-bakari-1', '彼は英語ばかりでなく、中国語も話せる。', 'かれはえいごばかりでなく、ちゅうごくごもはなせる。', 'Ele fala não só inglês, mas também chinês.'),
      ex('g-kagirazu-1', 'アニメは若者に限らず、いろいろな世代に人気がある。', 'アニメはわかものにかぎらず、いろいろなせだいににんきがある。', 'O anime é popular não só entre os jovens, mas entre várias gerações.'),
    ],
  }],
  ['sae-ba', 'Basta e não tem jeito: さえ〜ば, しかない', {
    formation_rule: 'Substantivo + さえ + forma ば (お金さえあれば). Radical do verbo + さえ + すれば (練習さえすれば); forma て + さえ + いれば. Forma de dicionário + しかない (歩くしかない).',
    meaning_pt: 'さえ〜ば: "basta…, desde que…" — se essa única condição se cumprir, o resto se resolve. しかない: "não há outro jeito senão…".',
    usage_conditions: 'さえ realça que é a única coisa necessária. しかない mostra resignação: 終電がないから、タクシーで帰るしかない.',
    register: 'STANDARD_POLITE',
    contrast_points: ['お金さえあれば (só preciso de dinheiro) × お金があれば (se tiver dinheiro, condição neutra).', '待つしかない (não há alternativa) × 待つだけだ (é só esperar, sem drama).'],
    common_errors: ['練習するさえすれば: use o radical: 練習さえすれば (verbos com する) ou 読みさえすれば.', '帰るのしかない: sem の: 帰るしかない.'],
    examples: [
      ex('g-sae-1', '時間さえあれば、もっと旅行したい。', 'じかんさえあれば、もっとりょこうしたい。', 'Se ao menos eu tivesse tempo, queria viajar mais.'),
      ex('g-sae-2', '毎日練習さえすれば、だれでも上手になります。', 'まいにちれんしゅうさえすれば、だれでもじょうずになります。', 'Basta praticar todo dia e qualquer um fica bom.'),
      ex('g-shikanai-1', '終電がないから、タクシーで帰るしかない。', 'しゅうでんがないから、タクシーでかえるしかない。', 'Não tem mais trem; o jeito é voltar de táxi.'),
    ],
  }],
];
