// Vocabulary and grammar of M7 lessons 6–11 (N2): を問わず / 抜きで / に限って, ものなら / ないことには / としたら /
// にせよ, にすぎない / にほかならない, ものだ × ことだ, につれて / に伴って / つつある, くせに / げ / まい.
// Every sentence here is original.
import type { W, GrammarData } from './lexicon-m1b.ts';
import { ex } from './lib.ts';

export const WORDS_M7B: W[] = [
  // Lesson 6
  { key: 'nenrei', w: '年齢', r: 'ねんれい', pt: ['idade'], pos: 'NOUN', kanji: ['年', '齢'] },
  { key: 'seibetsu', w: '性別', r: 'せいべつ', pt: ['sexo, gênero'], pos: 'NOUN', kanji: ['性', '別'] },
  { key: 'boshuu', w: '募集', r: 'ぼしゅう', pt: ['recrutamento, inscrições abertas'], pos: 'NOUN', kanji: ['募', '集'] },
  { key: 'joudan', w: '冗談', r: 'じょうだん', pt: ['brincadeira, piada'], pos: 'NOUN', kanji: ['冗', '談'] },
  // Lesson 7
  { key: 'kakugo', w: '覚悟', r: 'かくご', pt: ['estar preparado (para o pior)'], pos: 'NOUN', kanji: ['覚', '悟'] },
  { key: 'jikkou', w: '実行', r: 'じっこう', pt: ['execução, pôr em prática'], pos: 'NOUN', kanji: ['実', '行'] },
  { key: 'kekkyoku', w: '結局', r: 'けっきょく', pt: ['no fim das contas'], pos: 'ADVERB', kanji: ['結', '局'] },
  // Lesson 8
  { key: 'gen-in', w: '原因', r: 'げんいん', pt: ['causa'], pos: 'NOUN', kanji: ['原', '因'] },
  { key: 'gokai', w: '誤解', r: 'ごかい', pt: ['mal-entendido'], pos: 'NOUN', kanji: ['誤', '解'] },
  { key: 'seikou', w: '成功', r: 'せいこう', pt: ['sucesso'], pos: 'NOUN', kanji: ['成', '功'] },
  // Lesson 9
  { key: 'mukashi', w: '昔', r: 'むかし', pt: ['antigamente'], pos: 'NOUN', kanji: ['昔'] },
  // Lesson 10
  { key: 'koureika', w: '高齢化', r: 'こうれいか', pt: ['envelhecimento (da população)'], pos: 'NOUN', kanji: ['高', '齢', '化'] },
  { key: 'jinkou', w: '人口', r: 'じんこう', pt: ['população'], pos: 'NOUN', kanji: ['人', '口'] },
  { key: 'hattatsu', w: '発達', r: 'はったつ', pt: ['desenvolvimento'], pos: 'NOUN', kanji: ['発', '達'] },
  { key: 'henka', w: '変化', r: 'へんか', pt: ['mudança'], pos: 'NOUN', kanji: ['変', '化'] },
  // Lesson 11
  { key: 'jiman', w: '自慢', r: 'じまん', pt: ['gabar-se, orgulho'], pos: 'NOUN', kanji: ['自', '慢'] },
  { key: 'nidoto', w: '二度と', r: 'にどと', pt: ['nunca mais (com negativa)'], pos: 'ADVERB', kanji: ['二', '度'] },
];

export const GRAMMAR_M7B: GrammarData[] = [
  ['wo-towazu', 'を問わず, 抜きで, に限って', {
    formation_rule: 'Substantivo + を問わず. Substantivo + 抜きで / 抜きに / 抜きの (antes de substantivo). Substantivo + に限って.',
    meaning_pt: 'を問わず: "independentemente de, sem importar" (年齢を問わず = qualquer idade). 抜きで: "sem" — tirando algo que normalmente estaria (朝ご飯抜きで). に限って: "justo (quando/com)…" — reclamação de que o azar acontece exatamente na pior hora; ou "logo ele/ela (que…)".',
    usage_conditions: 'を問わず vem com pares ou categorias (男女, 年齢, 経験, 昼夜). に限って tem tom de queixa: 急いでいるときに限って、電車が遅れる.',
    register: 'STANDARD_POLITE',
    contrast_points: ['に限って (justo quando, azar) × に限らず (não só, lição 10 do M6).', '抜きで (sem algo que costuma ter) × なしで (sem, neutro).'],
    common_errors: ['年齢に問わず: a partícula é を: 年齢を問わず.', 'Confundir に限って com に限らず: sentidos quase opostos.'],
    examples: [
      ex('g-towazu-1', 'このクラブは年齢を問わず、だれでも参加できます。', 'このクラブはねんれいをとわず、だれでもさんかできます。', 'Este clube aceita qualquer pessoa, independentemente da idade.'),
      ex('g-nuki-1', '冗談抜きで、この店のラーメンは日本一だと思う。', 'じょうだんぬきで、このみせのラーメンはにほんいちだとおもう。', 'Sem brincadeira, acho que o lámen desta loja é o melhor do Japão.'),
      ex('g-kagitte-1', '急いでいるときに限って、電車が遅れる。', 'いそいでいるときにかぎって、でんしゃがおくれる。', 'Justo quando estou com pressa, o trem atrasa.'),
    ],
  }],
  ['mono-nara', 'ものなら, ないことには, としたら, にせよ', {
    formation_rule: 'Forma potencial + ものなら (行けるものなら); forma volitiva + ものなら (遅刻しようものなら). Forma ない + ことには. Forma curta + としたら / とすれば. Forma curta (substantivo direto ou である) + にせよ / にしろ.',
    meaning_pt: 'できるものなら: "se fosse possível…" (desejo difícil). 〜ようものなら: "se alguém ousar…, (algo terrível)". ないことには: "se não…, não dá" (condição indispensável). としたら: "supondo que…". にせよ: "seja como for, mesmo que".',
    usage_conditions: 'ないことには pede uma segunda parte negativa: 食べてみないことには、わからない. にせよ aparece também em pares: 行くにせよ行かないにせよ、連絡して.',
    register: 'STANDARD_POLITE',
    contrast_points: ['行けるものなら行きたい (desejo quase impossível) × 行けたら行きたい (desejo comum).', 'ないことには (condição indispensável) × なければ (condição neutra).'],
    common_errors: ['ないことには + frase positiva: ×会わないことには、わかる. A segunda parte é negativa.', 'ものなら com forma de dicionário comum: use potencial ou volitiva.'],
    examples: [
      ex('g-mononara-1', 'できるものなら、もう一度学生に戻りたい。', 'できるものなら、もういちどがくせいにもどりたい。', 'Se fosse possível, queria voltar a ser estudante.'),
      ex('g-youmononara-1', 'あの先生の授業に遅刻しようものなら、大変なことになる。', 'あのせんせいのじゅぎょうにちこくしようものなら、たいへんなことになる。', 'Se você ousar chegar atrasado na aula daquele professor, vai ser um problemão.'),
      ex('g-naikotoniwa-1', '実際に会ってみないことには、どんな人かわからない。', 'じっさいにあってみないことには、どんなひとかわからない。', 'Sem conhecer pessoalmente, não dá para saber como a pessoa é.'),
      ex('g-toshitara-1', '宝くじが当たったとしたら、何をしますか。', 'たからくじがあたったとしたら、なにをしますか。', 'Supondo que você ganhasse na loteria, o que faria?'),
      ex('g-niseyo-1', '行くにせよ行かないにせよ、あしたまでに連絡してください。', 'いくにせよいかないにせよ、あしたまでにれんらくしてください。', 'Indo ou não, avise até amanhã.'),
    ],
  }],
  ['ni-suginai', 'にすぎない, にほかならない', {
    formation_rule: 'Substantivo ou forma curta + にすぎない. Substantivo + にほかならない; também 〜から + にほかならない.',
    meaning_pt: 'にすぎない: "não passa de, é apenas" (diminui a importância). にほかならない: "não é outra coisa senão, é exatamente" (afirma com força). 成功したのは努力したからにほかならない = o sucesso veio justamente do esforço.',
    usage_conditions: 'Ambos são de texto escrito e discursos. にすぎない costuma vir com números pequenos ou papéis modestos: わたしは一社員にすぎない.',
    register: 'STANDARD_POLITE',
    contrast_points: ['にすぎない (é só isso, pouco) × にほかならない (é exatamente isso, muito).'],
    common_errors: ['Usar にほかならない para diminuir algo: o sentido é de ênfase, não de pouco caso.'],
    examples: [
      ex('g-suginai-1', 'それは噂にすぎない。本当かどうかわからない。', 'それはうわさにすぎない。ほんとうかどうかわからない。', 'Isso não passa de boato. Não se sabe se é verdade.'),
      ex('g-suginai-2', '参加者は十人にすぎなかった。', 'さんかしゃはじゅうにんにすぎなかった。', 'Os participantes eram apenas dez.'),
      ex('g-hokanaranai-1', '彼が成功したのは、毎日努力したからにほかならない。', 'かれがせいこうしたのは、まいにちどりょくしたからにほかならない。', 'Ele teve sucesso justamente porque se esforçou todos os dias.'),
    ],
  }],
  ['mono-da-koto-da', 'ものだ × ことだ', {
    formation_rule: 'ものだ: forma de dicionário (regra geral) ou forma た (lembrança: よく〜たものだ). ことだ: forma de dicionário ou ない + ことだ (conselho).',
    meaning_pt: 'ものだ: (1) "é natural que, é assim que as coisas são" — 時間を守るものだ; (2) com た, saudade de um hábito do passado — 昔はよく川で遊んだものだ; (3) admiração — 時間がたつのは早いものだ. ことだ: conselho direto a alguém — 上手になりたければ、毎日練習することだ.',
    usage_conditions: 'ことだ é conselho de quem tem autoridade (professor, pais); com superiores soa arrogante. ものではない: "não se deve" (regra social): 人の悪口を言うものではない.',
    register: 'STANDARD_POLITE',
    contrast_points: ['約束は守るものだ (é a regra geral, todos devem) × 早く寝ることだ (meu conselho para você).'],
    common_errors: ['Dar conselho ao chefe com ことだ: soa como ordem.', 'Esquecer que よく〜たものだ fala de hábito passado: ×きのうよく遊んだものだ.'],
    examples: [
      ex('g-monoda-1', '約束は守るものだ。', 'やくそくはまもるものだ。', 'Promessa é para ser cumprida.'),
      ex('g-monoda-2', '子どものころは、よく川で遊んだものだ。', 'こどものころは、よくかわであそんだものだ。', 'Quando criança, eu brincava muito no rio.'),
      ex('g-kotoda-1', '日本語が上手になりたければ、毎日少しでも話すことだ。', 'にほんごがじょうずになりたければ、まいにちすこしでもはなすことだ。', 'Se quer melhorar no japonês, o melhor é falar todo dia, nem que seja um pouco.'),
      ex('g-monodewanai-1', '人の悪口を言うものではない。', 'ひとのわるぐちをいうものではない。', 'Não se fala mal dos outros.'),
    ],
  }],
  ['ni-tsurete', 'につれて, に伴って, つつある', {
    formation_rule: 'Forma de dicionário ou substantivo + につれて / に伴って (antes de substantivo: に伴う). Radical + つつある.',
    meaning_pt: 'につれて: "à medida que" — uma mudança acompanha a outra. に伴って: "acompanhando, junto com" — mais formal, comum em notícias. つつある: "está em processo de" — mudança gradual em andamento (escrito).',
    usage_conditions: 'Os dois lados de につれて mudam aos poucos (年をとるにつれて、体力が落ちる). つつある não vale para ações momentâneas: ×電気がつきつつある.',
    register: 'STANDARD_POLITE',
    contrast_points: ['につれて (mudança proporcional, fala e escrita) × に伴って (formal, notícias).', 'つつある (processo gradual, escrito) × ている (estado ou ação em curso, geral).'],
    common_errors: ['Usar につれて com algo que não muda: ×日本に来るにつれて (uma vez só). Use たびに ou とき.'],
    examples: [
      ex('g-tsurete-1', '日本語が上手になるにつれて、日本の生活が楽しくなった。', 'にほんごがじょうずになるにつれて、にほんのせいかつがたのしくなった。', 'À medida que meu japonês melhorou, a vida no Japão ficou mais divertida.'),
      ex('g-tomonatte-1', '高齢化に伴って、医療の問題が増えている。', 'こうれいかにともなって、いりょうのもんだいがふえている。', 'Com o envelhecimento da população, os problemas na saúde aumentam.'),
      ex('g-tsutsuaru-1', 'この町の人口は少しずつ減りつつある。', 'このまちのじんこうはすこしずつへりつつある。', 'A população desta cidade está diminuindo pouco a pouco.'),
    ],
  }],
  ['kuse-ni', 'くせに, げ, まい', {
    formation_rule: 'Forma curta (substantivo + の, adjetivo な + な) + くせに. Adjetivo sem い / な + げ (さびしげ, 不安げ); たい → たげ. Forma de dicionário + まい (grupo 1 e する/くる também: しまい / すまい, こまい / くるまい).',
    meaning_pt: 'くせに: "apesar de… (e isso me irrita)" — crítica a alguém. げ: "com ar de" (楽しげ = com ar alegre), escrito. まい: (1) "não vou mais… (decisão firme)" — 二度と行くまい; (2) "provavelmente não" — 雨は降るまい.',
    usage_conditions: 'くせに é sempre crítica, muitas vezes casual e irritada; não use com superiores. まい é escrito ou solene; na fala, もう〜ない / 〜ないだろう.',
    register: 'CONTEXTUAL',
    contrast_points: ['知っているくせに教えてくれない (crítica) × 知っているのに教えてくれない (queixa mais leve).', '二度と行くまい (decisão) × 行かないだろう (suposição comum).'],
    common_errors: ['子どもくせに: substantivo + の: 子どものくせに.', 'くせに sobre si mesmo: soa estranho; é para criticar outra pessoa.'],
    examples: [
      ex('g-kuseni-1', '彼は知っているくせに、何も教えてくれない。', 'かれはしっているくせに、なにもおしえてくれない。', 'Ele sabe, mas (que coisa) não me conta nada.'),
      ex('g-ge-1', '彼女は楽しげに昔の話をしていた。', 'かのじょはたのしげにむかしのはなしをしていた。', 'Ela falava do passado com um ar alegre.'),
      ex('g-mai-1', 'あんなひどい店には、二度と行くまい。', 'あんなひどいみせには、にどといくまい。', 'Naquela loja horrível, nunca mais vou.'),
    ],
  }],
];
