// Vocabulary and grammar of M5 lessons 18–22 (N4): passive, causative, causative-passive, respectful and humble keigo.
// Every sentence here is original.
import type { W, GrammarData } from './lexicon-m1b.ts';
import { ex } from './lib.ts';

export const WORDS_M5D: W[] = [
  // Lesson 18
  { key: 'shikaru', w: '叱る', r: 'しかる', pt: ['dar bronca', 'repreender'], pos: 'VERB', verb: 'GODAN', kanji: ['叱'], note: 'Costuma ser escrito em hiragana: しかる.' },
  { key: 'homeru', w: 'ほめる', r: 'ほめる', pt: ['elogiar'], pos: 'VERB', verb: 'ICHIDAN', note: 'Kanji: 褒める.' },
  { key: 'fumu', w: '踏む', r: 'ふむ', pt: ['pisar'], pos: 'VERB', verb: 'GODAN', kanji: ['踏'] },
  { key: 'nusumu', w: '盗む', r: 'ぬすむ', pt: ['roubar'], pos: 'VERB', verb: 'GODAN', kanji: ['盗'] },
  { key: 'ashi', w: '足', r: 'あし', pt: ['pé', 'perna'], pos: 'NOUN', kanji: ['足'] },
  { key: 'sekaijuu', w: '世界中', r: 'せかいじゅう', pt: ['o mundo todo'], pos: 'NOUN', kanji: ['世', '界', '中'] },
  { key: 'buchou', w: '部長', r: 'ぶちょう', pt: ['chefe de departamento'], pos: 'NOUN', kanji: ['部', '長'] },
  // Lesson 19
  { key: 'kodomo', w: '子ども', r: 'こども', pt: ['criança', 'filho(a)'], pos: 'NOUN', kanji: ['子'], note: 'Também se escreve 子供.' },
  { key: 'jisho', w: '辞書', r: 'じしょ', pt: ['dicionário'], pos: 'NOUN', kanji: ['辞', '書'] },
  { key: 'narau', w: '習う', r: 'ならう', pt: ['aprender (com alguém)', 'ter aulas de'], pos: 'VERB', verb: 'GODAN', kanji: ['習'] },
  { key: 'netsu-wo-dasu', w: '熱を出す', r: 'ねつをだす', pt: ['ficar com febre'], pos: 'EXPRESSION', kanji: ['熱', '出'] },
  // Lesson 20
  { key: 'senpai', w: '先輩', r: 'せんぱい', pt: ['veterano', 'colega mais antigo'], pos: 'NOUN', kanji: ['先', '輩'] },
  { key: 'sake', w: 'お酒', r: 'おさけ', pt: ['bebida alcoólica', 'saquê'], pos: 'NOUN', kanji: ['酒'] },
  { key: 'piano', w: 'ピアノ', r: 'ピアノ', pt: ['piano'], pos: 'NOUN' },
  { key: 'iya', w: 'いや', r: 'いや', pt: ['desagradável', 'detestável'], pos: 'NA_ADJECTIVE', note: 'Kanji: 嫌. いやでした = era um saco, eu detestava.' },
  // Lesson 21
  { key: 'irassharu', w: 'いらっしゃる', r: 'いらっしゃる', pt: ['ir, vir, estar (respeito)'], pos: 'VERB', verb: 'GODAN', note: 'Forma ます: いらっしゃいます (não いらっしゃります).' },
  { key: 'ossharu', w: 'おっしゃる', r: 'おっしゃる', pt: ['dizer (respeito)'], pos: 'VERB', verb: 'GODAN', note: 'Forma ます: おっしゃいます.' },
  { key: 'meshiagaru', w: '召し上がる', r: 'めしあがる', pt: ['comer, beber (respeito)'], pos: 'VERB', verb: 'GODAN', kanji: ['召', '上'] },
  { key: 'goran-ni-naru', w: 'ご覧になる', r: 'ごらんになる', pt: ['ver (respeito)'], pos: 'EXPRESSION', kanji: ['覧'] },
  { key: 'nasaru', w: 'なさる', r: 'なさる', pt: ['fazer (respeito)'], pos: 'VERB', verb: 'GODAN', note: 'Forma ます: なさいます.' },
  { key: 'shachou', w: '社長', r: 'しゃちょう', pt: ['presidente (da empresa)'], pos: 'NOUN', kanji: ['社', '長'] },
  { key: 'kaigishitsu', w: '会議室', r: 'かいぎしつ', pt: ['sala de reunião'], pos: 'NOUN', kanji: ['会', '議', '室'] },
  { key: 'shoushou', w: '少々', r: 'しょうしょう', pt: ['um pouco (formal)'], pos: 'ADVERB', kanji: ['少'], note: '少々お待ちください = aguarde um momento.' },
  // Lesson 22
  { key: 'mairu', w: '参る', r: 'まいる', pt: ['ir, vir (humilde)'], pos: 'VERB', verb: 'GODAN', kanji: ['参'] },
  { key: 'mousu', w: '申す', r: 'もうす', pt: ['dizer, chamar-se (humilde)'], pos: 'VERB', verb: 'GODAN', kanji: ['申'] },
  { key: 'itadaku', w: 'いただく', r: 'いただく', pt: ['receber; comer, beber (humilde)'], pos: 'VERB', verb: 'GODAN' },
  { key: 'haiken', w: '拝見する', r: 'はいけんする', pt: ['ver (humilde)'], pos: 'VERB', verb: 'IRREGULAR', kanji: ['拝', '見'] },
  { key: 'ukagau', w: '伺う', r: 'うかがう', pt: ['visitar, perguntar (humilde)'], pos: 'VERB', verb: 'GODAN', kanji: ['伺'] },
  { key: 'oru', w: 'おる', r: 'おる', pt: ['estar (humilde)'], pos: 'VERB', verb: 'GODAN', note: 'Usado para si mesmo: 会社におります.' },
  { key: 'itasu', w: 'いたす', r: 'いたす', pt: ['fazer (humilde)'], pos: 'VERB', verb: 'GODAN', note: 'よろしくお願いいたします.' },
  { key: 'nimotsu', w: '荷物', r: 'にもつ', pt: ['bagagem', 'volume'], pos: 'NOUN', kanji: ['荷', '物'] },
];

export const GRAMMAR_M5D: GrammarData[] = [
  ['ukemi', 'Voz passiva (受け身)', {
    formation_rule: 'Grupo 5: u → a + れる (書く → 書かれる, 言う → 言われる). Grupo 1: る → られる (食べる → 食べられる). する → される; 来る → 来られる (こられる). Conjuga como verbo do grupo 1.',
    meaning_pt: 'O sujeito sofre a ação; quem faz leva に: 先生にほめられた (fui elogiado pelo professor). Muito usada para coisas desagradáveis que acontecem com a gente (足を踏まれた, 雨に降られた) e para fatos gerais (世界中で読まれている).',
    usage_conditions: 'Na "passiva de sofrimento", até verbos sem objeto viram passiva: 雨に降られた = peguei chuva (e foi ruim). A parte afetada fica com を: 足を踏まれた, 財布を盗まれた.',
    register: 'STANDARD_POLITE',
    contrast_points: ['食べられる pode ser passiva ou potencial; o contexto decide.', 'Passiva (された) × causativa (させた): quem age e quem sofre.'],
    common_errors: ['わたしの財布が盗まれました é possível, mas o natural é 財布を盗まれました (eu sou o afetado).', '書けられる: grupo 5 usa a + れる: 書かれる.'],
    examples: [
      ex('g-ukemi-1', 'わたしは先生にほめられました。', 'わたしはせんせいにほめられました。', 'Fui elogiado pelo professor.'),
      ex('g-ukemi-2', '電車の中で足を踏まれました。', 'でんしゃのなかであしをふまれました。', 'Pisaram no meu pé no trem.'),
      ex('g-ukemi-3', 'この本は世界中で読まれています。', 'このほんはせかいじゅうでよまれています。', 'Este livro é lido no mundo todo.'),
      ex('g-ukemi-4', '帰りに雨に降られました。', 'かえりにあめにふられました。', 'Peguei chuva na volta.'),
    ],
  }],
  ['shieki', 'Causativa (使役) e させてください', {
    formation_rule: 'Grupo 5: u → a + せる (書く → 書かせる, 待つ → 待たせる). Grupo 1: る → させる (食べる → 食べさせる). する → させる; 来る → 来させる (こさせる).',
    meaning_pt: 'Fazer alguém fazer algo ou deixar alguém fazer: 子どもに野菜を食べさせる (fazer a criança comer). 〜させてください / 〜させていただけませんか = "deixe-me fazer", pedido educado de permissão.',
    usage_conditions: 'Quem é levado a agir leva に (com verbo que tem objeto) ou を (sem objeto: 子どもを遊ばせる). Com てくれる/てあげる vira "deixar": 使わせてくれた = deixou eu usar. Não use com superiores como sujeito de quem você manda.',
    register: 'STANDARD_POLITE',
    contrast_points: ['帰らせてください (deixe-me ir) × 帰ってください (vá embora, por favor).', 'Causativa (させる, eu faço o outro agir) × passiva (される, eu sofro a ação).'],
    common_errors: ['食べらせる: grupo 1 usa させる: 食べさせる.', '来させる lido きさせる: é こさせる.'],
    examples: [
      ex('g-shieki-1', '母は子どもに野菜を食べさせました。', 'はははこどもにやさいをたべさせました。', 'A mãe fez a criança comer legumes.'),
      ex('g-shieki-2', 'すみません、少し考えさせてください。', 'すみません、すこしかんがえさせてください。', 'Desculpe, deixe-me pensar um pouco.'),
      ex('g-shieki-3', '先生は辞書を使わせてくれました。', 'せんせいはじしょをつかわせてくれました。', 'O professor nos deixou usar o dicionário.'),
    ],
  }],
  ['shieki-ukemi', 'Causativa-passiva: ser obrigado a fazer', {
    formation_rule: 'Grupo 5: u → a + される (飲む → 飲まされる, 待つ → 待たされる); verbos em す usam させられる (話す → 話させられる). Grupo 1: させられる (食べる → 食べさせられる). する → させられる; 来る → 来させられる (こさせられる).',
    meaning_pt: '"Ser obrigado a fazer" algo que você não queria. Quem obrigou leva に: 先輩にお酒を飲まされた (o veterano me fez beber).',
    usage_conditions: 'Mostra que a ação foi contra a vontade. A forma longa do grupo 5 (飲ませられる) também existe, mas a curta é mais comum na fala.',
    register: 'STANDARD_POLITE',
    contrast_points: ['待たせた (fiz o outro esperar) × 待たされた (me fizeram esperar).'],
    common_errors: ['話さされる: verbos em す usam 話させられる.', '食べさされる: grupo 1 usa させられる.'],
    examples: [
      ex('g-shiekiukemi-1', '一時間も待たされました。', 'いちじかんもまたされました。', 'Me fizeram esperar uma hora inteira.'),
      ex('g-shiekiukemi-2', 'パーティーで先輩にお酒を飲まされました。', 'パーティーでせんぱいにおさけをのまされました。', 'Na festa, o veterano me fez beber.'),
      ex('g-shiekiukemi-3', '子どものとき、毎日ピアノを練習させられました。', 'こどものとき、まいにちピアノをれんしゅうさせられました。', 'Na infância, me obrigavam a praticar piano todo dia.'),
    ],
  }],
  ['sonkeigo', 'Keigo 1: linguagem de respeito (尊敬語)', {
    formation_rule: 'Verbos especiais: いる/行く/来る → いらっしゃる; 言う → おっしゃる; 食べる/飲む → 召し上がる; 見る → ご覧になる; する → なさる; くれる → くださる. Regra geral: お + radical + になる (帰る → お帰りになる). Pedido: お + radical + ください (お待ちください).',
    meaning_pt: 'Eleva a pessoa de quem se fala (cliente, chefe, professor). Use só para ações dos outros, nunca para as suas.',
    usage_conditions: 'いらっしゃる, おっしゃる, なさる, くださる fazem a forma ます com い: いらっしゃいます, おっしゃいます. A passiva (言われる, 来られる) também serve como respeito leve.',
    register: 'CONTEXTUAL',
    contrast_points: ['召し上がる (o outro come, respeito) × いただく (eu como, humilde).', 'お待ちください (respeito, certo) × お待ちしてください (errado: お〜する é humilde).'],
    common_errors: ['いらっしゃります: a forma é いらっしゃいます.', 'わたしは社長室にいらっしゃいます: não use respeito para você mesmo.'],
    examples: [
      ex('g-sonkei-1', '何を召し上がりますか。', 'なにをめしあがりますか。', 'O que o(a) senhor(a) vai comer?'),
      ex('g-sonkei-2', '社長は会議室にいらっしゃいます。', 'しゃちょうはかいぎしつにいらっしゃいます。', 'O presidente está na sala de reunião.'),
      ex('g-sonkei-3', '少々お待ちください。', 'しょうしょうおまちください。', 'Aguarde um momento, por favor.'),
    ],
  }],
  ['kenjougo', 'Keigo 2: linguagem humilde (謙譲語)', {
    formation_rule: 'Verbos especiais: 行く/来る → 参る; 言う → 申す; 食べる/もらう → いただく; 見る → 拝見する; 訪ねる/聞く → 伺う; いる → おる; する → いたす; あげる → さしあげる. Regra geral: お + radical + する (持つ → お持ちします).',
    meaning_pt: 'Abaixa a si mesmo (ou o seu grupo) para mostrar respeito a quem ouve. Use para as suas próprias ações.',
    usage_conditions: 'Comum em apresentação (マリアと申します), entrevistas, telefone e atendimento. お〜する só para ações que afetam o outro (お持ちします, お送りします).',
    register: 'CONTEXTUAL',
    contrast_points: ['参ります (eu vou, humilde) × いらっしゃいます (o outro vai, respeito).', '申します (eu digo) × おっしゃいます (o outro diz).'],
    common_errors: ['社長が申しました: 申す é para você mesmo; o chefe おっしゃいました.', 'お持ちになります para "eu levo": é お持ちします.'],
    examples: [
      ex('g-kenjou-1', 'マリアと申します。ブラジルから参りました。', 'マリアともうします。ブラジルからまいりました。', 'Meu nome é Maria. Vim do Brasil.'),
      ex('g-kenjou-2', 'あしたの十時に伺います。', 'あしたのじゅうじにうかがいます。', 'Irei aí amanhã às dez.'),
      ex('g-kenjou-3', 'お荷物をお持ちします。', 'おにもつをおもちします。', 'Eu levo a sua bagagem.'),
    ],
  }],
];
