// Vocabulary and grammar of M1 topics 6–10 (verb groups, past ました, に of destination/time, する verbs, negatives).
// Topics follow Nihongo Easy 1; every sentence here is original. The book's rule "group 1 = verbs ending in る" is a
// simplification: some る verbs (かえる, はいる) are group 5, and the lesson says so.
import type { W, GrammarData } from './lexicon-m1b.ts';
import { ex } from './lib.ts';

export const WORDS_M1C: W[] = [
  // Topic 6: verb groups
  { key: 'okimasu', w: 'おきます', r: 'おきます', pt: ['acordar', 'levantar'], pos: 'VERB', verb: 'ICHIDAN', note: 'Grupo 1. Dicionário: おきる.' },
  { key: 'nemasu', w: 'ねます', r: 'ねます', pt: ['dormir', 'deitar'], pos: 'VERB', verb: 'ICHIDAN', note: 'Grupo 1. Dicionário: ねる.' },
  { key: 'nomimasu', w: 'のみます', r: 'のみます', pt: ['beber'], pos: 'VERB', verb: 'GODAN', note: 'Grupo 5. Dicionário: のむ.' },
  { key: 'kaimasu', w: 'かいます', r: 'かいます', pt: ['comprar'], pos: 'VERB', verb: 'GODAN', note: 'Grupo 5. Dicionário: かう.' },
  { key: 'kaerimasu', w: 'かえります', r: 'かえります', pt: ['voltar (para casa)'], pos: 'VERB', verb: 'GODAN', note: 'Termina em る, mas é do grupo 5: かえる → かえります.' },
  { key: 'mizu', w: 'みず', r: 'みず', pt: ['água'], pos: 'NOUN', note: 'O kanji é 水.' },
  { key: 'asa', w: 'あさ', r: 'あさ', pt: ['manhã'], pos: 'NOUN' },
  { key: 'yoru', w: 'よる', r: 'よる', pt: ['noite'], pos: 'NOUN' },
  // Topic 7: present/future and past
  { key: 'ikimasu', w: '行きます', r: 'いきます', pt: ['ir'], pos: 'VERB', verb: 'GODAN', kanji: ['行'], note: 'Grupo 5. Dicionário: 行く (いく).', ex: ['あした日本に行きます。', 'あしたにほんにいきます。', 'Amanhã vou para o Japão.'] },
  { key: 'ashita', w: 'あした', r: 'あした', pt: ['amanhã'], pos: 'NOUN', note: 'O kanji é 明日.' },
  // Topic 8: に
  { key: 'okaasan', w: 'おかあさん', r: 'おかあさん', pt: ['mãe'], pos: 'NOUN', note: 'Forma respeitosa; também para chamar a própria mãe.' },
  { key: 'otousan', w: 'おとうさん', r: 'おとうさん', pt: ['pai'], pos: 'NOUN', note: 'おとうさん se escreve com う (vogal longa "ō").' },
  { key: 'hana', w: '花', r: 'はな', pt: ['flor'], pos: 'NOUN', kanji: ['花'] },
  { key: 'daigaku', w: '大学', r: 'だいがく', pt: ['faculdade', 'universidade'], pos: 'NOUN', kanji: ['大', '学'] },
  { key: 'ji', w: '〜じ', r: 'じ', pt: ['… horas'], pos: 'COUNTER', note: 'Horas: 8じ (はちじ). O kanji é 時. Atenção: 4じ = よじ, 7じ = しちじ, 9じ = くじ.' },
  // Topic 9: する
  { key: 'shimasu', w: 'します', r: 'します', pt: ['fazer'], pos: 'VERB', verb: 'IRREGULAR', note: 'Irregular. Dicionário: する.' },
  { key: 'undou', w: 'うんどう', r: 'うんどう', pt: ['exercício físico'], pos: 'NOUN' },
  { key: 'shukudai', w: 'しゅくだい', r: 'しゅくだい', pt: ['lição de casa'], pos: 'NOUN' },
  { key: 'benkyou', w: 'べんきょう', r: 'べんきょう', pt: ['estudo'], pos: 'NOUN', note: 'べんきょうします = estudar.' },
  { key: 'shigoto', w: 'しごと', r: 'しごと', pt: ['trabalho'], pos: 'NOUN', note: 'しごとします = trabalhar.' },
  { key: 'ryokou', w: 'りょこう', r: 'りょこう', pt: ['viagem'], pos: 'NOUN', note: 'りょこうします = viajar.' },
  { key: 'nihongo', w: '日本ご', r: 'にほんご', pt: ['língua japonesa'], pos: 'NOUN', kanji: ['日', '本'], note: 'O kanji completo é 日本語; por enquanto, 日本ご.' },
  // Topic 10: negatives
  { key: 'eigo', w: 'えいご', r: 'えいご', pt: ['inglês (língua)'], pos: 'NOUN' },
  { key: 'kouen', w: 'こうえん', r: 'こうえん', pt: ['parque'], pos: 'NOUN' },
  { key: 'wasabi', w: 'わさび', r: 'わさび', pt: ['wasabi'], pos: 'NOUN' },
];

export const GRAMMAR_M1C: GrammarData[] = [
  ['verb-groups', 'Grupos de verbos e a forma ます', {
    formation_rule: 'Grupo 1 (一段): tire o る e ponha ます: たべる → たべます. Grupo 5 (五段): troque o "u" final pelo "i" e ponha ます: のむ → のみます, かう → かいます, いく → いきます.',
    meaning_pt: 'O verbo aparece no dicionário numa forma (たべる, のむ) e nas frases educadas com ます (たべます, のみます). O jeito de chegar ao ます depende do grupo.',
    usage_conditions: 'A apostila chama de grupo 1 os verbos em る depois de som "i" ou "e" (おきる, ねる, たべる, みる). Atenção: alguns verbos em る são do grupo 5 (かえる → かえります). Na dúvida, o dicionário diz o grupo.',
    register: 'STANDARD_POLITE',
    contrast_points: ['たべる (grupo 1) → たべます; のむ (grupo 5) → のみます.', 'かえる parece grupo 1, mas é grupo 5: かえります (não かえます).', 'する e くる são irregulares: します, きます.'],
    common_errors: ['Tratar todo verbo em る como grupo 1: かえます no lugar de かえります.', 'Esquecer de trocar o "u": のむます → のみます.'],
    examples: [
      ex('g-grp-1', 'あさ6じにおきます。', 'あさ6じにおきます。', 'Acordo às 6 da manhã.'),
      ex('g-grp-2', 'みずをのみます。', 'みずをのみます。', 'Bebo água.'),
      ex('g-grp-3', '本をかいます。', 'ほんをかいます。', 'Compro um livro.'),
      ex('g-grp-4', 'よるねます。', 'よるねます。', 'Durmo à noite.'),
    ],
  }],
  ['masu-past', 'Presente, futuro e passado: ます / ました', {
    formation_rule: 'Presente e futuro: 〜ます. Passado: troque ます por ました: たべます → たべました.',
    meaning_pt: 'A mesma forma 〜ます serve para hábito ("como sushi") e futuro ("vou comer sushi"). O passado é 〜ました.',
    usage_conditions: 'Palavras de tempo ajudam a entender: あした (amanhã) com ます é futuro; きのう (ontem) pede ました.',
    register: 'STANDARD_POLITE',
    contrast_points: ['あしたラーメンを食べます (vou comer) × きのうラーメンを食べました (comi).', 'Kanji novos: 食べる (たべる), 見る (みる), 行く (いく).'],
    common_errors: ['Usar ます com きのう: きのう…たべます.', 'Escrever 食ます: o kanji fica só com た; べ continua em kana (食べます).'],
    examples: [
      ex('g-past2-1', 'すしを食べました。', 'すしをたべました。', 'Comi sushi.'),
      ex('g-past2-2', 'きのうえいがを見ました。', 'きのうえいがをみました。', 'Ontem assisti a um filme.'),
      ex('g-past2-3', 'あしたくるまをかいます。', 'あしたくるまをかいます。', 'Amanhã vou comprar um carro.'),
    ],
  }],
  ['ni-dest-time', 'Partícula に: destino e horário', {
    formation_rule: '[lugar] に 行きます (ir para) · [horário] に [verbo] (às X horas) · [pessoa] に [coisa] を かいます (para alguém).',
    meaning_pt: 'に aponta para onde se vai, a hora exata em que algo acontece e para quem é algo.',
    usage_conditions: 'Horas levam に (8じに). きのう, きょう, あした, あさ e よる não levam に. Ordem mais natural: tempo, lugar ou pessoa com に, objeto com を, verbo.',
    register: 'STANDARD_POLITE',
    contrast_points: ['8じにおきます (com に) × あしたおきます (sem に).', 'うみに行きます: に = para.'],
    common_errors: ['Pôr に depois de あした: あしたに行きます.', 'Usar を para o destino: うみを行きます.'],
    examples: [
      ex('g-ni-1', 'あしたうみに行きます。', 'あしたうみにいきます。', 'Amanhã vou para a praia.'),
      ex('g-ni-2', '7じにおきます。', '7じにおきます。', 'Acordo às 7 horas.'),
      ex('g-ni-3', 'おかあさんに花をかいました。', 'おかあさんにはなをかいました。', 'Comprei flores para a minha mãe.'),
      ex('g-ni-4', '9じに大学に行きます。', '9じにだいがくにいきます。', 'Vou para a faculdade às 9 horas.'),
    ],
  }],
  ['suru', 'Verbo する (fazer) e substantivo + します', {
    formation_rule: '[substantivo] を します · [substantivo]します: べんきょうします, しごとします, りょこうします.',
    meaning_pt: 'する é "fazer". Junto com substantivos de ação, forma verbos novos: estudo + fazer = estudar.',
    usage_conditions: 'Passado: しました. O que se estuda leva を: 日本ごをべんきょうします. O destino da viagem leva に: 日本にりょこうします.',
    register: 'STANDARD_POLITE',
    contrast_points: ['うんどうをします (faço exercício) e べんきょうします (estudo) são as duas formas comuns.', 'する é irregular: します, しました.'],
    common_errors: ['Esquecer o を antes do que se estuda: 日本ごべんきょうします (na fala aparece, mas na lição use を).', 'Usar を para o destino da viagem.'],
    examples: [
      ex('g-suru-1', 'しゅくだいをしました。', 'しゅくだいをしました。', 'Fiz a lição de casa.'),
      ex('g-suru-2', '日本ごをべんきょうします。', 'にほんごをべんきょうします。', 'Estudo japonês.'),
      ex('g-suru-3', 'あした日本にりょこうします。', 'あしたにほんにりょこうします。', 'Amanhã vou viajar para o Japão.'),
    ],
  }],
  ['negatives', 'Negativos: 〜くないです e 〜ません', {
    formation_rule: 'Adjetivo い: tire o い → くないです (não é) / くなかったです (não era). Verbo: ます → ません (não faço) / ませんでした (não fiz).',
    meaning_pt: 'Para negar, a terminação muda: たかい → たかくないです; たべます → たべません.',
    usage_conditions: 'いい é irregular: よくないです, よくなかったです. Na resposta curta: いいえ、たべません。',
    register: 'STANDARD_POLITE',
    contrast_points: ['たかくないです (não é caro) × たかくなかったです (não era caro).', 'いきません (não vou) × いきませんでした (não fui).'],
    common_errors: ['たかいくないです: o い sai antes do くない.', 'たべませんです: ません já é educado, não leva です.', 'いくないです no lugar de よくないです.'],
    examples: [
      ex('g-neg-1', 'きょうはあつくないです。', 'きょうはあつくないです。', 'Hoje não está quente.'),
      ex('g-neg-2', 'すしはやすくなかったです。', 'すしはやすくなかったです。', 'O sushi não estava barato.'),
      ex('g-neg-3', 'わさびを食べません。', 'わさびをたべません。', 'Não como wasabi.'),
      ex('g-neg-4', 'きのうはしごとしませんでした。', 'きのうはしごとしませんでした。', 'Ontem não trabalhei.'),
    ],
  }],
];
