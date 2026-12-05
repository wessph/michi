// The whole trail as designed (prototype approved 2026-12-04): levels → modules → sections → units.
// A unit with `key` points to real content (canonical_key); without it, the topic is planned and shown as "Em preparação".
// Real content that is not listed here still appears, at the end of its module (see StudyService.trail).

export interface PlanLink {
  title: string;
  note: string;
  url: string;
  action: string;
}

export interface PlanUnit {
  title: string;
  key?: string;
  marker: string;
  exam?: boolean;
  videos?: PlanLink[];
}

export interface PlanSection {
  title: string;
  units: PlanUnit[];
}

export interface PlanModule {
  code: string;
  number: string;
  title: string;
  subtitle: string;
  level: string;
  color: string;
  sections: PlanSection[];
  links?: { heading: string; intro?: string; items: PlanLink[]; note?: string };
  parallel?: { title: string; text: string }[];
}

const yt = (title: string, note: string, url: string, action = 'Assistir no YouTube'): PlanLink => ({ title, note, url, action });
const LINKS_NOTE = 'Links encontrados por busca. O conteúdo dos vídeos ainda precisa ser conferido.';
const TEACHERS = {
  heading: 'Professores nativos',
  intro: 'O vídeo de cada tema fica dentro da lição. Para procurar outros:',
  items: [
    yt('Canal VideoAulas de Japonês', 'Descrito como professores japoneses que ensinam em português.', 'https://www.youtube.com/c/VideoAulasdeJapones', 'Abrir o canal'),
    yt('Canal do Tanaka Sensei (Tamo Junto)', 'Apresenta-se como professor japonês que fala português.', 'https://www.youtube.com/@tamojuntoaprendajaponescom6021', 'Abrir o canal'),
  ],
  note: LINKS_NOTE,
};

const topics = (from: number, titles: (string | PlanUnit)[]): PlanUnit[] =>
  titles.map((t, i) => (typeof t === 'string' ? { title: t, marker: String(from + i) } : { ...t, marker: String(from + i) }));
const exam = (title: string, marker = '試', key?: string): PlanUnit => ({ title, marker, exam: true, ...(key ? { key } : {}) });

export const LEVELS = [
  { code: 'N5', title: 'Nível N5', subtitle: 'Iniciante: kana, as suas 4 apostilas e o complemento, com simulado no fim', modules: ['M0', 'M1', 'M2', 'M3', 'M4', 'N5_COMPLEMENT'] },
  { code: 'N4', title: 'Nível N4', subtitle: 'Básico: a montar depois do N5, com material extra', modules: ['M5'] },
  { code: 'N3', title: 'Nível N3', subtitle: 'Intermediário', modules: ['M6'] },
  { code: 'N2', title: 'Nível N2', subtitle: 'Avançado, rumo à fluência', modules: ['M7'] },
];

export const PLAN: PlanModule[] = [
  {
    code: 'M0', number: '0', title: 'Kana', subtitle: 'Base do N5: ler e escrever hiragana e katakana', level: 'N5', color: 'var(--acc)',
    sections: [
      {
        title: 'Hiragana',
        units: [
          { title: 'Hiragana: あ, か e さ', key: 'lesson-m0-hiragana-1', marker: 'あ' },
          { title: 'Hiragana: た, な e は', key: 'lesson-m0-hiragana-2', marker: 'た' },
          { title: 'Hiragana: ま, や, ら, わ e ん', key: 'lesson-m0-hiragana-3', marker: 'ま' },
          { title: 'Hiragana: dakuten e handakuten', key: 'lesson-m0-hiragana-4', marker: 'が' },
          { title: 'Hiragana: sons combinados, っ e vogais longas', key: 'lesson-m0-hiragana-5', marker: 'きゃ' },
          exam('Prova de hiragana', '試', 'exam-m0-hiragana'),
        ],
      },
      {
        title: 'Katakana',
        units: [
          { title: 'Katakana: ア, カ e サ', key: 'lesson-m0-katakana-1', marker: 'ア' },
          { title: 'Katakana: タ, ナ e ハ', key: 'lesson-m0-katakana-2', marker: 'タ' },
          { title: 'Katakana: マ, ヤ, ラ, ワ e ン', key: 'lesson-m0-katakana-3', marker: 'マ' },
          { title: 'Katakana: dakuten e handakuten', key: 'lesson-m0-katakana-4', marker: 'ガ' },
          { title: 'Katakana: sons combinados, ッ e ー', key: 'lesson-m0-katakana-5', marker: 'キャ' },
          { title: 'Katakana estendido', key: 'lesson-m0-katakana-6', marker: 'ファ' },
          exam('Prova de katakana e sons', '試', 'exam-m0-katakana'),
        ],
      },
    ],
    links: {
      heading: 'Aulas de katakana',
      items: [
        yt('Escreva seu nome em katakana', 'Em português. O título diz que é ensinada por uma japonesa.', 'https://www.youtube.com/watch?v=cSCRZwNGfkM'),
        yt('Ler e escrever o katakana', 'Em português. Origem de quem ensina não confirmada.', 'https://www.youtube.com/watch?v=KI-WPQMh_3I'),
      ],
      note: LINKS_NOTE,
    },
  },
  {
    code: 'M1', number: '1', title: 'Fundamentos', subtitle: 'Base do N5, tópicos 1 a 10', level: 'N5', color: 'var(--m1)',
    sections: [
      {
        title: 'Tópicos 1 a 5',
        units: [
          ...topics(1, [
            {
              title: 'Frases afirmativas (は e です)', key: 'lesson-m1-01', marker: '',
              videos: [
                yt('Tópico 1: X は Y です', 'Japanese Ammo with Misa, professora japonesa. Explicação em inglês.', 'https://www.youtube.com/watch?v=GUymRdqBglo'),
                yt('Tópico 1: partícula は com です', 'Em português. Origem de quem ensina não confirmada.', 'https://www.youtube.com/watch?v=-oPdiADqToQ'),
              ],
            },
            { title: 'Pergunta e resposta (か)', key: 'lesson-m1-02', marker: '' },
            { title: 'Partícula の', key: 'lesson-m1-03', marker: '', videos: [yt('Partícula の', 'Explicação em inglês.', 'https://www.youtube.com/watch?v=Qyc_i3Q72Fw', 'Ver vídeo (inglês)')] },
            { title: 'Adjetivos い no passado', key: 'lesson-m1-04', marker: '' },
            { title: 'Estrutura verbal e を', key: 'lesson-m1-05', marker: '' },
          ]),
          exam('Prova 1.1', '試', 'exam-m1-1'),
        ],
      },
      {
        title: 'Tópicos 6 a 10',
        units: [...topics(6, [
          { title: 'Grupos verbais', key: 'lesson-m1-06', marker: '' },
          { title: 'Presente, futuro e passado', key: 'lesson-m1-07', marker: '' },
          { title: 'Partícula に', key: 'lesson-m1-08', marker: '' },
          { title: 'Verbo する', key: 'lesson-m1-09', marker: '' },
          { title: 'Negativos', key: 'lesson-m1-10', marker: '' },
        ]), exam('Prova final do módulo 1', '試', 'exam-m1-final')],
      },
    ],
    links: TEACHERS,
  },
  {
    code: 'M2', number: '2', title: 'Conectando ideias', subtitle: 'Base do N5, tópicos 11 a 20', level: 'N5', color: 'var(--m2)',
    sections: [
      { title: 'Tópicos 11 a 15', units: [...topics(11, [
        { title: 'Partícula と', key: 'lesson-m2-11', marker: '' },
        { title: 'Partícula で', key: 'lesson-m2-12', marker: '' },
        { title: 'Forma て', key: 'lesson-m2-13', marker: '' },
        { title: 'Soma de orações', key: 'lesson-m2-14', marker: '' },
        { title: 'Gerúndio (ています)', key: 'lesson-m2-15', marker: '' },
      ]), exam('Prova 2.1', '試', 'exam-m2-1')] },
      { title: 'Tópicos 16 a 20', units: [...topics(16, [
        { title: 'ましょう e desejos', key: 'lesson-m2-16', marker: '' },
        { title: 'Forma curta', key: 'lesson-m2-17', marker: '' },
        { title: 'けど e から', key: 'lesson-m2-18', marker: '' },
        { title: 'Substantivação (こと, の)', key: 'lesson-m2-19', marker: '' },
        { title: 'Comparação', key: 'lesson-m2-20', marker: '' },
      ]), exam('Prova final do módulo 2', '試', 'exam-m2-final')] },
    ],
    links: TEACHERS,
  },
  {
    code: 'M3', number: '3', title: 'Expressando-se', subtitle: 'Base do N5, tópicos 21 a 30', level: 'N5', color: 'var(--m3)',
    sections: [
      { title: 'Tópicos 21 a 25', units: [...topics(21, [
        { title: 'Já fiz (たことがある)', key: 'lesson-m3-21', marker: '' },
        { title: 'É melhor (たほうがいい)', key: 'lesson-m3-22', marker: '' },
        { title: 'なる: mudança', key: 'lesson-m3-23', marker: '' },
        { title: 'Ir fazer algo (に行く)', key: 'lesson-m3-24', marker: '' },
        { title: 'Opinião (と思う)', key: 'lesson-m3-25', marker: '' },
      ]), exam('Prova 3.1', '試', 'exam-m3-1')] },
      { title: 'Tópicos 26 a 30', units: [...topics(26, [
        { title: 'Intenção (つもり)', key: 'lesson-m3-26', marker: '' },
        { title: 'Listagem (たり)', key: 'lesson-m3-27', marker: '' },
        { title: 'Quando (とき)', key: 'lesson-m3-28', marker: '' },
        { title: 'Precisar (ひつよう)', key: 'lesson-m3-29', marker: '' },
        { title: 'Oração adjetiva', key: 'lesson-m3-30', marker: '' },
      ]), exam('Prova 3.2 e final', '試', 'exam-m3-final')] },
    ],
    links: TEACHERS,
  },
  {
    code: 'M4', number: '4', title: 'Nuances', subtitle: 'Base do N5, tópicos 31 a 40', level: 'N5', color: 'var(--m4)',
    sections: [
      { title: 'Tópicos 31 a 35', units: [...topics(31, [
        { title: 'Forma volitiva', key: 'lesson-m4-31', marker: '' },
        { title: 'Forma potencial', key: 'lesson-m4-32', marker: '' },
        { title: 'Condicional たら', key: 'lesson-m4-33', marker: '' },
        { title: 'Contadores', key: 'lesson-m4-34', marker: '' },
        { title: 'Sem fazer (ないで)', key: 'lesson-m4-35', marker: '' },
      ]), exam('Prova 4.1', '試', 'exam-m4-1')] },
      { title: 'Tópicos 36 a 40', units: [...topics(36, [
        { title: 'Enquanto (ながら)', key: 'lesson-m4-36', marker: '' },
        { title: 'Parece que (そう, みたい)', key: 'lesson-m4-37', marker: '' },
        { title: 'てしまう e ちゃう', key: 'lesson-m4-38', marker: '' },
        { title: 'Volitiva + と思う', key: 'lesson-m4-39', marker: '' },
        { title: 'ことにする, ことになる', key: 'lesson-m4-40', marker: '' },
      ]), exam('Prova final do módulo 4', '試', 'exam-m4-final')] },
    ],
    links: TEACHERS,
  },
  {
    code: 'N5_COMPLEMENT', number: '＋', title: 'Completar o N5',
    subtitle: 'O que falta nas apostilas, as provas A, B e C e o simulado N5', level: 'N5', color: 'var(--m4)',
    sections: [
      {
        title: 'Lições 1 a 6',
        units: [
          ...topics(1, [
            { title: 'Isto, isso, aqui e ali', key: 'lesson-n5c-01', marker: '' },
            { title: 'Perguntas: o quê, quem, onde, como, por quê', key: 'lesson-n5c-02', marker: '' },
            { title: 'Substantivos no passado e negativo', key: 'lesson-n5c-03', marker: '' },
            { title: 'Adjetivos な', key: 'lesson-n5c-04', marker: '' },
            { title: 'Números, preços, horas e datas', key: 'lesson-n5c-05', marker: '' },
            { title: 'あります e います', key: 'lesson-n5c-06', marker: '' },
          ]),
          exam('Miniprova: lições 1, 2 e あります/います', '試', 'exam-mvp-mini'),
          exam('Revisão do bloco 1', '試', 'exam-n5c-bloco-1'),
        ],
      },
      {
        title: 'Lições 7 a 12',
        units: [
          ...topics(7, [
            { title: 'が, も, へ e や', key: 'lesson-n5c-07', marker: '' },
            { title: 'から〜まで, ね e よ', key: 'lesson-n5c-08', marker: '' },
            { title: 'てください e ないでください', key: 'lesson-n5c-09', marker: '' },
            { title: 'てもいいです e てはいけません', key: 'lesson-n5c-10', marker: '' },
            { title: 'なくてはいけません e なくてもいいです', key: 'lesson-n5c-11', marker: '' },
            { title: 'ませんか, ましょう e ましょうか', key: 'lesson-n5c-12', marker: '' },
          ]),
          exam('Revisão do bloco 2', '試', 'exam-n5c-bloco-2'),
        ],
      },
      {
        title: 'Lições 13 a 16',
        units: [
          ...topics(13, [
            { title: 'まえに, あとで e てから', key: 'lesson-n5c-13', marker: '' },
            { title: 'もう e まだ', key: 'lesson-n5c-14', marker: '' },
            { title: 'でしょう', key: 'lesson-n5c-15', marker: '' },
            { title: 'より, いちばん, どちら e じょうず', key: 'lesson-n5c-16', marker: '' },
          ]),
          exam('Revisão do bloco 3', '試', 'exam-n5c-bloco-3'),
          exam('Prova A: vocabulário, kanji e escrita', '験', 'exam-n5-prova-a'),
          exam('Prova B: gramática e composição', '験', 'exam-n5-prova-b'),
          exam('Prova C: leitura e escuta, com notas separadas', '験', 'exam-n5-prova-c'),
          exam('Simulado JLPT N5: 3 seções cronometradas', '試', 'exam-n5-simulado'),
        ],
      },
    ],
    parallel: [
      { title: 'Kanji', text: 'Meta interna de cerca de 100 kanji, sempre dentro de palavras. Não existe lista oficial do JLPT.' },
      { title: 'Vocabulário', text: 'Meta interna de cerca de 800 palavras, com fonte registrada, em cartões por habilidade' },
      { title: 'Escuta e leitura', text: 'Textos de 80 a 250 caracteres, avisos e os 4 tipos de escuta do N5' },
      { title: 'Treino JLPT', text: 'Questões no formato da prova: escolha, lacuna, ordenar, avisos e áudio' },
    ],
  },
  {
    code: 'M5', number: '5', title: 'Rumo ao N4', subtitle: 'N4 completo: 22 lições, 4 provas e o simulado', level: 'N4', color: 'var(--pri)',
    sections: [
      { title: 'Lições 1 a 5', units: [...topics(1, [
        { title: 'Transitivos e intransitivos; てある × ている', key: 'lesson-m5-01', marker: '' },
        { title: 'ておく: fazer antes, deixar pronto', key: 'lesson-m5-02', marker: '' },
        { title: 'てみる: experimentar fazer', key: 'lesson-m5-03', marker: '' },
        { title: 'てくる e ていく', key: 'lesson-m5-04', marker: '' },
        { title: 'んです: explicar e pedir explicação', key: 'lesson-m5-05', marker: '' },
      ]), exam('Prova 5.1', '試', 'exam-m5-1')] },
      { title: 'Lições 6 a 11', units: [...topics(6, [
        { title: 'すぎる, やすい e にくい', key: 'lesson-m5-06', marker: '' },
        { title: 'し e ので', key: 'lesson-m5-07', marker: '' },
        { title: 'Dar e receber coisas: あげる, くれる, もらう', key: 'lesson-m5-08', marker: '' },
        { title: 'Dar e receber ações: てあげる, てくれる, てもらう', key: 'lesson-m5-09', marker: '' },
        { title: 'Imperativo e proibição', key: 'lesson-m5-10', marker: '' },
        { title: 'Condicional ば', key: 'lesson-m5-11', marker: '' },
      ]), exam('Prova 5.2', '試', 'exam-m5-2')] },
      { title: 'Lições 12 a 17', units: [...topics(12, [
        { title: 'と e なら (× たら)', key: 'lesson-m5-12', marker: '' },
        { title: 'ために × ように; ようにする, ようになる', key: 'lesson-m5-13', marker: '' },
        { title: 'そうだ (ouvi dizer) × そう (parece)', key: 'lesson-m5-14', marker: '' },
        { title: 'かもしれない, らしい e ようだ', key: 'lesson-m5-15', marker: '' },
        { title: 'Perguntas dentro da frase: か e かどうか', key: 'lesson-m5-16', marker: '' },
        { title: 'ところだ e たばかり', key: 'lesson-m5-17', marker: '' },
      ]), exam('Prova 5.3', '試', 'exam-m5-3')] },
      { title: 'Lições 18 a 22', units: [...topics(18, [
        { title: 'Voz passiva', key: 'lesson-m5-18', marker: '' },
        { title: 'Causativa e させてください', key: 'lesson-m5-19', marker: '' },
        { title: 'Causativa-passiva', key: 'lesson-m5-20', marker: '' },
        { title: 'Keigo 1: linguagem de respeito', key: 'lesson-m5-21', marker: '' },
        { title: 'Keigo 2: linguagem humilde', key: 'lesson-m5-22', marker: '' },
      ]), exam('Prova 5.4', '試', 'exam-m5-4'), exam('Simulado JLPT N4', '試', 'exam-n4-simulado')] },
    ],
  },
  {
    code: 'M6', number: '6', title: 'N3', subtitle: 'N3 completo: 16 lições, 3 provas e o simulado', level: 'N3', color: 'var(--pri)',
    sections: [
      { title: 'Lições 1 a 5', units: [...topics(1, [
        { title: 'わけだ, わけではない, わけがない', key: 'lesson-m6-01', marker: '' },
        { title: 'はずだ, はずがない, べきだ', key: 'lesson-m6-02', marker: '' },
        { title: 'ことにしている, ことになっている', key: 'lesson-m6-03', marker: '' },
        { title: 'おかげで × せいで; によって', key: 'lesson-m6-04', marker: '' },
        { title: 'うちに, あいだに, たびに, とおりに', key: 'lesson-m6-05', marker: '' },
      ]), exam('Prova 6.1', '試', 'exam-m6-1')] },
      { title: 'Lições 6 a 11', units: [...topics(6, [
        { title: 'わりに, にしては, 反面, 一方', key: 'lesson-m6-06', marker: '' },
        { title: 'がち, 気味, っぽい', key: 'lesson-m6-07', marker: '' },
        { title: 'に違いない, おそれがある', key: 'lesson-m6-08', marker: '' },
        { title: 'について, に関して, に対して, として', key: 'lesson-m6-09', marker: '' },
        { title: 'だけでなく, ばかりでなく, に限らず', key: 'lesson-m6-10', marker: '' },
        { title: 'さえ〜ば, しかない', key: 'lesson-m6-11', marker: '' },
      ]), exam('Prova 6.2', '試', 'exam-m6-2')] },
      { title: 'Lições 12 a 16', units: [...topics(12, [
        { title: 'Verbos compostos: きる, なおす, だす, かける', key: 'lesson-m6-12', marker: '' },
        { title: 'たまらない, しょうがない, てならない', key: 'lesson-m6-13', marker: '' },
        { title: 'Pedidos educados e recusas', key: 'lesson-m6-14', marker: '' },
        { title: 'Fala casual contraída: とく, なきゃ, って', key: 'lesson-m6-15', marker: '' },
        { title: 'Conectores de leitura: つまり, したがって, ただし', key: 'lesson-m6-16', marker: '' },
      ]), exam('Prova 6.3', '試', 'exam-m6-3'), exam('Simulado JLPT N3', '試', 'exam-n3-simulado')] },
    ],
  },
  {
    code: 'M7', number: '7', title: 'N2 e fluência', subtitle: 'Do estudante ao falante: 15 lições, 3 provas e o simulado', level: 'N2', color: 'var(--pri)',
    sections: [
      { title: 'Lições 1 a 5', units: [...topics(1, [
        { title: 'をきっかけに, に基づいて, に際して', key: 'lesson-m7-01', marker: '' },
        { title: 'をめぐって, にかけては, に応じて', key: 'lesson-m7-02', marker: '' },
        { title: 'っこない, どころではない, どころか', key: 'lesson-m7-03', marker: '' },
        { title: 'ざるを得ない, ずにはいられない, かねない', key: 'lesson-m7-04', marker: '' },
        { title: 'にもかかわらず, ものの', key: 'lesson-m7-05', marker: '' },
      ]), exam('Prova 7.1', '試', 'exam-m7-1')] },
      { title: 'Lições 6 a 11', units: [...topics(6, [
        { title: 'を問わず, 抜きで, に限って', key: 'lesson-m7-06', marker: '' },
        { title: 'ものなら, ないことには, としたら, にせよ', key: 'lesson-m7-07', marker: '' },
        { title: 'にすぎない, にほかならない', key: 'lesson-m7-08', marker: '' },
        { title: 'ものだ × ことだ', key: 'lesson-m7-09', marker: '' },
        { title: 'につれて, に伴って, つつある', key: 'lesson-m7-10', marker: '' },
        { title: 'くせに, げ, まい', key: 'lesson-m7-11', marker: '' },
      ]), exam('Prova 7.2', '試', 'exam-m7-2')] },
      { title: 'Lições 12 a 15', units: [...topics(12, [
        { title: 'Japonês de trabalho: telefone, e-mail, desculpas', key: 'lesson-m7-12', marker: '' },
        { title: 'Suavizar opiniões e palavras de amortecimento', key: 'lesson-m7-13', marker: '' },
        { title: 'あいづち, preenchimentos e interrupções educadas', key: 'lesson-m7-14', marker: '' },
        { title: 'Leitura de editoriais e textos de opinião', key: 'lesson-m7-15', marker: '' },
      ]), exam('Prova 7.3', '試', 'exam-m7-3'), exam('Simulado JLPT N2', '試', 'exam-n2-simulado')] },
    ],
  },
];

/** Where a piece of real content sits in the plan (module, marker, videos). */
export function placeOf(key: string) {
  for (const m of PLAN) {
    for (const s of m.sections) {
      const u = s.units.find((x) => x.key === key);
      if (u) return { module: m, section: s, unit: u };
    }
  }
  return null;
}
