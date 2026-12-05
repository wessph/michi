// Vocabulary and grammar of M6 lessons 1–5 (N3): わけだ / わけではない / わけがない, はずだ / べきだ, ことにしている /
// ことになっている, おかげで × せいで and によって, うちに / あいだに / たびに / とおりに. Every sentence here is original.
import type { W, GrammarData } from './lexicon-m1b.ts';
import { ex } from './lib.ts';

export const WORDS_M6A: W[] = [
  // Lesson 1
  { key: 'sumu', w: '住む', r: 'すむ', pt: ['morar'], pos: 'VERB', verb: 'GODAN', kanji: ['住'], note: 'O lugar leva に: 東京に住んでいます.' },
  { key: 'riyuu', w: '理由', r: 'りゆう', pt: ['motivo', 'razão'], pos: 'NOUN', kanji: ['理', '由'] },
  { key: 'nedan', w: '値段', r: 'ねだん', pt: ['preço'], pos: 'NOUN', kanji: ['値', '段'] },
  { key: 'goukaku', w: '合格', r: 'ごうかく', pt: ['aprovação (em exame)'], pos: 'NOUN', kanji: ['合', '格'], note: '試験に合格する = passar na prova.' },
  { key: 'kyuuryou', w: '給料', r: 'きゅうりょう', pt: ['salário'], pos: 'NOUN', kanji: ['給', '料'] },
  { key: 'bukka', w: '物価', r: 'ぶっか', pt: ['custo de vida', 'preços (em geral)'], pos: 'NOUN', kanji: ['物', '価'] },
  // Lesson 2
  { key: 'todoku', w: '届く', r: 'とどく', pt: ['chegar (entrega)', 'alcançar'], pos: 'VERB', verb: 'GODAN', kanji: ['届'] },
  { key: 'yakusoku', w: '約束', r: 'やくそく', pt: ['promessa', 'compromisso'], pos: 'NOUN', kanji: ['約', '束'], note: '約束を守る = cumprir a promessa.' },
  { key: 'mamoru', w: '守る', r: 'まもる', pt: ['proteger', 'cumprir (regra, promessa)'], pos: 'VERB', verb: 'GODAN', kanji: ['守'] },
  { key: 'ayamaru', w: '謝る', r: 'あやまる', pt: ['pedir desculpas'], pos: 'VERB', verb: 'GODAN', kanji: ['謝'] },
  { key: 'kagi-wo-kakeru', w: '鍵をかける', r: 'かぎをかける', pt: ['trancar (com chave)'], pos: 'EXPRESSION', kanji: ['鍵'] },
  // Lesson 3
  { key: 'seifuku', w: '制服', r: 'せいふく', pt: ['uniforme'], pos: 'NOUN', kanji: ['制', '服'] },
  { key: 'kisoku', w: '規則', r: 'きそく', pt: ['regra', 'regulamento'], pos: 'NOUN', kanji: ['規', '則'] },
  { key: 'nikki', w: '日記', r: 'にっき', pt: ['diário'], pos: 'NOUN', kanji: ['日', '記'] },
  { key: 'amaimono', w: '甘い物', r: 'あまいもの', pt: ['doces'], pos: 'NOUN', kanji: ['甘', '物'] },
  { key: 'shuushoku', w: '就職', r: 'しゅうしょく', pt: ['conseguir emprego', 'começar a trabalhar'], pos: 'NOUN', kanji: ['就', '職'], note: '就職する.' },
  // Lesson 4
  { key: 'chuushi', w: '中止', r: 'ちゅうし', pt: ['cancelamento'], pos: 'NOUN', kanji: ['中', '止'], note: '中止になる = ser cancelado.' },
  { key: 'shiai', w: '試合', r: 'しあい', pt: ['partida', 'jogo'], pos: 'NOUN', kanji: ['試', '合'] },
  { key: 'shuukan-habit', w: '習慣', r: 'しゅうかん', pt: ['costume', 'hábito'], pos: 'NOUN', kanji: ['習', '慣'] },
  { key: 'nebou', w: '寝坊', r: 'ねぼう', pt: ['perder a hora (dormindo)'], pos: 'NOUN', kanji: ['寝', '坊'], note: '寝坊する.' },
  { key: 'juutai', w: '渋滞', r: 'じゅうたい', pt: ['congestionamento'], pos: 'NOUN', kanji: ['渋', '滞'] },
  { key: 'kangaekata', w: '考え方', r: 'かんがえかた', pt: ['modo de pensar'], pos: 'NOUN', kanji: ['考', '方'] },
  // Lesson 5
  { key: 'wakai', w: '若い', r: 'わかい', pt: ['jovem'], pos: 'I_ADJECTIVE', kanji: ['若'] },
  { key: 'sameru', w: '冷める', r: 'さめる', pt: ['esfriar (comida, bebida)'], pos: 'VERB', verb: 'ICHIDAN', kanji: ['冷'] },
  { key: 'menkyo', w: '免許', r: 'めんきょ', pt: ['licença', 'carteira (de motorista)'], pos: 'NOUN', kanji: ['免', '許'], note: '運転免許 = carteira de motorista.' },
  { key: 'omoidasu', w: '思い出す', r: 'おもいだす', pt: ['lembrar-se', 'recordar'], pos: 'VERB', verb: 'GODAN', kanji: ['思', '出'] },
  { key: 'setsumeisho', w: '説明書', r: 'せつめいしょ', pt: ['manual de instruções'], pos: 'NOUN', kanji: ['説', '明', '書'] },
  { key: 'kumitateru', w: '組み立てる', r: 'くみたてる', pt: ['montar (móvel, peça)'], pos: 'VERB', verb: 'ICHIDAN', kanji: ['組', '立'] },
];

export const GRAMMAR_M6A: GrammarData[] = [
  ['wake', 'わけだ, わけではない, わけがない', {
    formation_rule: 'Forma curta + わけ: 上手なわけだ (adjetivo な + な), 休みなわけだ ou 休みというわけだ (substantivo). わけではない / わけじゃない; わけがない / わけない.',
    meaning_pt: 'わけだ: "então é por isso / é natural que" — conclusão lógica a partir de um fato. わけではない: "não é que…" — nega em parte. わけがない: "não tem como…", negação forte.',
    usage_conditions: 'わけだ costuma vir depois de você ligar dois fatos: 十年も住んでいたんですか。上手なわけですね. わけではない suaviza: 嫌いなわけではないが、あまり食べない. わけがない é opinião forte, quase "impossível".',
    register: 'STANDARD_POLITE',
    contrast_points: ['わけではない (não é bem que…) × わけがない (de jeito nenhum).', 'わけがない (lógica, opinião) × はずがない (expectativa com base em informação): sentidos próximos.'],
    common_errors: ['上手わけだ: adjetivo な leva な: 上手なわけだ.', 'わけではない não é negação total: 嫌いなわけではない = não é que eu odeie.'],
    examples: [
      ex('g-wake-1', '十年も日本に住んでいたんですか。日本語が上手なわけですね。', 'じゅうねんもにほんにすんでいたんですか。にほんごがじょうずなわけですね。', 'Você morou dez anos no Japão? Então é por isso que fala tão bem.'),
      ex('g-wake-2', '肉が嫌いなわけではありませんが、あまり食べません。', 'にくがきらいなわけではありませんが、あまりたべません。', 'Não é que eu odeie carne, mas como pouco.'),
      ex('g-wake-3', 'あんなに勉強したんだから、落ちるわけがない。', 'あんなにべんきょうしたんだから、おちるわけがない。', 'Estudou tanto, não tem como reprovar.'),
    ],
  }],
  ['hazu-beki', 'はずだ, はずがない e べきだ', {
    formation_rule: 'Forma curta + はずだ (adjetivo な + な, substantivo + の): 届くはずだ, 静かなはずだ, 休みのはずだ. はずがない. Forma de dicionário + べきだ (する → するべき ou すべき); べきではない.',
    meaning_pt: 'はずだ: "deve (ser/acontecer)" — expectativa com base em algo que você sabe. はずがない: "não pode ser". べきだ: "deveria" — o certo a fazer, conselho forte ou dever moral.',
    usage_conditions: 'はずだ não dá conselho; fala do que se espera: 荷物はあした届くはずです. べきだ não fala de previsões: 約束は守るべきだ. Para conselho leve, prefira たほうがいい; べきだ pode soar duro com superiores.',
    register: 'STANDARD_POLITE',
    contrast_points: ['来るはずだ (eu espero que venha, ele avisou) × 来るべきだ (ele tem o dever de vir).', 'はずだった = era para ser (mas não foi).'],
    common_errors: ['休みはずだ: substantivo leva の: 休みのはずだ.', 'べき com forma ない: 言わないべき → 言うべきではない.'],
    examples: [
      ex('g-hazu-1', '荷物はあした届くはずです。', 'にもつはあしたとどくはずです。', 'A encomenda deve chegar amanhã.'),
      ex('g-hazu-2', 'かぎをかけたから、ドアが開いているはずがない。', 'かぎをかけたから、ドアがあいているはずがない。', 'Eu tranquei, então a porta não pode estar aberta.'),
      ex('g-beki-1', '約束は守るべきです。', 'やくそくはまもるべきです。', 'Promessas devem ser cumpridas.'),
      ex('g-beki-2', '悪いことをしたら、すぐ謝るべきだ。', 'わるいことをしたら、すぐあやまるべきだ。', 'Se fez algo errado, deve pedir desculpas logo.'),
    ],
  }],
  ['koto-ni-shite-iru', 'ことにしている e ことになっている', {
    formation_rule: 'Forma de dicionário ou ない + ことにしている / ことになっている.',
    meaning_pt: 'ことにしている: regra pessoal, hábito que você mesmo decidiu manter (毎朝走ることにしている). ことになっている: regra ou combinado feito por outros, ou algo já marcado (会社では制服を着ることになっている).',
    usage_conditions: 'Lembre de M4: ことにする (eu decido) e ことになる (fica decidido). A forma ている mostra que a decisão continua valendo.',
    register: 'STANDARD_POLITE',
    contrast_points: ['ことにしている (eu decidi, hábito) × ことになっている (regra, agenda, decisão de fora).'],
    common_errors: ['毎晩日記を書くことになっている para um hábito seu: use ことにしている.'],
    examples: [
      ex('g-kotonishite-1', '健康のために、毎朝三十分歩くことにしています。', 'けんこうのために、まいあささんじゅっぷんあるくことにしています。', 'Pela saúde, tenho o hábito de caminhar trinta minutos toda manhã.'),
      ex('g-kotoninatte-1', 'この学校では、制服を着ることになっています。', 'このがっこうでは、せいふくをきることになっています。', 'Nesta escola, a regra é usar uniforme.'),
      ex('g-kotoninatte-2', '来月から大阪の会社で働くことになっています。', 'らいげつからおおさかのかいしゃではたらくことになっています。', 'Está combinado que vou trabalhar numa empresa em Osaka a partir do mês que vem.'),
    ],
  }],
  ['okage-sei', 'おかげで × せいで; によって', {
    formation_rule: 'Substantivo + のおかげで / のせいで; forma curta + おかげで / せいで (adjetivo な + な). Substantivo + によって / により / による + substantivo.',
    meaning_pt: 'おかげで: "graças a" (resultado bom). せいで: "por culpa de" (resultado ruim). によって: "dependendo de" (人によって違う), "por meio de / por causa de" (formal) e o agente na passiva formal.',
    usage_conditions: 'おかげで também aparece com ironia, mas no básico use para coisas boas. せいで culpa algo ou alguém. によって é comum em notícias e textos.',
    register: 'STANDARD_POLITE',
    contrast_points: ['先生のおかげで合格した (agradecimento) × 雨のせいで中止になった (culpa).', '人によって (varia de pessoa para pessoa) × 人に (para a pessoa).'],
    common_errors: ['寝坊のおかげで遅れた: resultado ruim pede せいで.', '先生おかげで: substantivo leva の: 先生のおかげで.'],
    examples: [
      ex('g-okage-1', '先生のおかげで、試験に合格しました。', 'せんせいのおかげで、しけんにごうかくしました。', 'Graças ao professor, passei na prova.'),
      ex('g-sei-1', '雨のせいで、試合が中止になりました。', 'あめのせいで、しあいがちゅうしになりました。', 'Por causa da chuva, o jogo foi cancelado.'),
      ex('g-niyotte-1', '国によって、習慣が違います。', 'くにによって、しゅうかんがちがいます。', 'Os costumes variam de país para país.'),
    ],
  }],
  ['uchi-ni-aida-ni', 'うちに, あいだに, たびに e とおりに', {
    formation_rule: 'うちに: forma de dicionário / ない / adjetivo / substantivo + の + うちに. あいだ(に): forma de dicionário / ている / substantivo + の + あいだ(に). たびに: forma de dicionário / substantivo + の + たびに. とおりに: forma de dicionário ou た / substantivo + の + とおりに (ou substantivo + どおりに).',
    meaning_pt: 'うちに: "enquanto ainda (antes que mude)" — 熱いうちに食べて. あいだに: algo acontece dentro de um período; あいだ (sem に): durante todo o período. たびに: "toda vez que". とおりに: "do jeito que / conforme".',
    usage_conditions: 'うちに pede ação antes que a situação mude (若いうちに, 雨が降らないうちに). あいだ + ação contínua (ずっと); あいだに + ação pontual.',
    register: 'STANDARD_POLITE',
    contrast_points: ['夏休みのあいだ、ずっと働いた (o tempo todo) × 夏休みのあいだに免許を取った (num momento dentro).', 'うちに (antes que mude) × あいだに (dentro de um período definido).'],
    common_errors: ['熱いのうちに: adjetivo い sem の: 熱いうちに.', '説明書どおりに / 説明書のとおりに: as duas formas valem; ×説明書とおりに.'],
    examples: [
      ex('g-uchini-1', '冷めないうちに、どうぞ召し上がってください。', 'さめないうちに、どうぞめしあがってください。', 'Coma, por favor, antes que esfrie.'),
      ex('g-aidani-1', '夏休みのあいだに、運転免許を取りました。', 'なつやすみのあいだに、うんてんめんきょをとりました。', 'Nas férias de verão, tirei a carteira de motorista.'),
      ex('g-tabini-1', 'この歌を聞くたびに、国の家族を思い出します。', 'このうたをきくたびに、くにのかぞくをおもいだします。', 'Toda vez que ouço esta música, lembro da minha família no meu país.'),
      ex('g-toorini-1', '説明書のとおりに組み立てました。', 'せつめいしょのとおりにくみたてました。', 'Montei do jeito que está no manual.'),
    ],
  }],
];
