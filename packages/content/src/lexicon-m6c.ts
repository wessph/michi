// Vocabulary and grammar of M6 lessons 12–16 (N3): compound verbs (きる, なおす, だす, かける), たまらない / しょうがない /
// てならない, polite requests and refusals, casual contractions, reading connectors. Every sentence here is original.
import type { W, GrammarData } from './lexicon-m1b.ts';
import { ex } from './lib.ts';

export const WORDS_M6C: W[] = [
  // Lesson 12
  { key: 'yomikiru', w: '読み切る', r: 'よみきる', pt: ['ler até o fim'], pos: 'VERB', verb: 'GODAN', kanji: ['読', '切'] },
  { key: 'tsukaikiru', w: '使い切る', r: 'つかいきる', pt: ['usar tudo, gastar até acabar'], pos: 'VERB', verb: 'GODAN', kanji: ['使', '切'] },
  { key: 'kakinaosu', w: '書き直す', r: 'かきなおす', pt: ['reescrever'], pos: 'VERB', verb: 'GODAN', kanji: ['書', '直'] },
  { key: 'yarinaosu', w: 'やり直す', r: 'やりなおす', pt: ['refazer, começar de novo'], pos: 'VERB', verb: 'GODAN', kanji: ['直'] },
  { key: 'furidasu', w: '降り出す', r: 'ふりだす', pt: ['começar a chover'], pos: 'VERB', verb: 'GODAN', kanji: ['降', '出'] },
  { key: 'nakidasu', w: '泣き出す', r: 'なきだす', pt: ['desatar a chorar'], pos: 'VERB', verb: 'GODAN', kanji: ['泣', '出'] },
  // Lesson 13
  { key: 'shinpai', w: '心配', r: 'しんぱい', pt: ['preocupação'], pos: 'NOUN', kanji: ['心', '配'], note: '心配する = preocupar-se.' },
  { key: 'nemui', w: '眠い', r: 'ねむい', pt: ['com sono'], pos: 'I_ADJECTIVE', kanji: ['眠'] },
  { key: 'sabishii', w: '寂しい', r: 'さびしい', pt: ['sozinho, com saudade', 'solitário'], pos: 'I_ADJECTIVE', kanji: ['寂'] },
  { key: 'fushigi', w: '不思議', r: 'ふしぎ', pt: ['estranho, misterioso'], pos: 'NA_ADJECTIVE', kanji: ['不', '思', '議'] },
  // Lesson 14
  { key: 'tsugou', w: '都合', r: 'つごう', pt: ['conveniência, disponibilidade'], pos: 'NOUN', kanji: ['都', '合'], note: '都合が悪い = não poder (por compromisso).' },
  { key: 'enryo', w: '遠慮', r: 'えんりょ', pt: ['reserva, cerimônia', 'abster-se'], pos: 'NOUN', kanji: ['遠', '慮'] },
  { key: 'moushiwakenai', w: '申し訳ない', r: 'もうしわけない', pt: ['sinto muito (formal)'], pos: 'I_ADJECTIVE', kanji: ['申', '訳'] },
  { key: 'kyuuka', w: '休暇', r: 'きゅうか', pt: ['folga, férias (do trabalho)'], pos: 'NOUN', kanji: ['休', '暇'] },
  { key: 'kaigi', w: '会議', r: 'かいぎ', pt: ['reunião'], pos: 'NOUN', kanji: ['会', '議'] },
  { key: 'shiryou', w: '資料', r: 'しりょう', pt: ['material, documento'], pos: 'NOUN', kanji: ['資', '料'] },
  // Lesson 15
  { key: 'okashii', w: 'おかしい', r: 'おかしい', pt: ['estranho', 'engraçado'], pos: 'I_ADJECTIVE' },
  { key: 'shimekiri', w: '締め切り', r: 'しめきり', pt: ['prazo final'], pos: 'NOUN', kanji: ['締', '切'] },
  // Lesson 16
  { key: 'kekka', w: '結果', r: 'けっか', pt: ['resultado'], pos: 'NOUN', kanji: ['結', '果'] },
  { key: 'chousa', w: '調査', r: 'ちょうさ', pt: ['pesquisa, levantamento'], pos: 'NOUN', kanji: ['調', '査'] },
  { key: 'sanka', w: '参加', r: 'さんか', pt: ['participação'], pos: 'NOUN', kanji: ['参', '加'], note: '参加する = participar.' },
  { key: 'muryou', w: '無料', r: 'むりょう', pt: ['grátis'], pos: 'NOUN', kanji: ['無', '料'] },
  { key: 'heru', w: '減る', r: 'へる', pt: ['diminuir'], pos: 'VERB', verb: 'GODAN', kanji: ['減'] },
  { key: 'hotondo', w: 'ほとんど', r: 'ほとんど', pt: ['quase todo', 'quase (não)'], pos: 'ADVERB' },
];

export const GRAMMAR_M6C: GrammarData[] = [
  ['fukugou-doushi', 'Verbos compostos: きる, なおす, だす, かける', {
    formation_rule: 'Radical do verbo (forma ます sem ます) + きる / なおす / だす / かける. 読みます → 読み切る; 書きます → 書き直す; 降ります → 降り出す; 言います → 言いかける.',
    meaning_pt: '〜きる: fazer até o fim, por completo. 〜なおす: fazer de novo para corrigir. 〜だす: começar de repente. 〜かける: começar e parar no meio (言いかける = começar a dizer e não terminar); também 〜かけの (食べかけのパン = pão comido pela metade).',
    usage_conditions: 'O verbo composto conjuga como o segundo verbo: 切る, 直す e 出す são grupo 5; かける é grupo 1. 〜だす é para começos súbitos ou fora do controle (雨が降り出した, 子どもが泣き出した); para começo planejado, 〜はじめる.',
    register: 'STANDARD_POLITE',
    contrast_points: ['雨が降り出した (de repente) × 雨が降りはじめた (neutro).', '読み切った (li até a última página) × 読んだ (li, sem dizer se terminei).'],
    common_errors: ['読むきる: use o radical: 読み切る.', 'やり直します com sentido de "fazer pela primeira vez": なおす é sempre de novo.'],
    examples: [
      ex('g-kiru-1', 'この本は長いけど、一日で読み切りました。', 'このほんはながいけど、いちにちでよみきりました。', 'Este livro é longo, mas li até o fim em um dia.'),
      ex('g-naosu-1', '間違いが多かったので、作文を書き直しました。', 'まちがいがおおかったので、さくぶんをかきなおしました。', 'Como havia muitos erros, reescrevi a redação.'),
      ex('g-dasu-1', '急に雨が降り出しました。', 'きゅうにあめがふりだしました。', 'De repente começou a chover.'),
      ex('g-kakeru-1', '彼は何か言いかけて、やめた。', 'かれはなにかいいかけて、やめた。', 'Ele começou a dizer alguma coisa e parou.'),
    ],
  }],
  ['tamaranai', 'Sentimentos fortes: てたまらない, てしょうがない, てならない', {
    formation_rule: 'Adjetivo い sem い + くて (暑くて), adjetivo な + で (心配で), verbo na forma て (会いたくて) + たまらない / しょうがない / ならない.',
    meaning_pt: '"Não aguento de tanto…", "estou morrendo de…". Mostram um sentimento ou sensação física forte de quem fala: 眠くてたまらない (morrendo de sono).',
    usage_conditions: 'Usados para o próprio falante (para outra pessoa, acrescente らしい ou ようだ). しょうがない é o mais coloquial (しかたがない na fala formal). てならない é mais escrito e combina com sentimentos que surgem sozinhos: 気がしてならない, 心配でならない.',
    register: 'STANDARD_POLITE',
    contrast_points: ['眠くてたまらない (sensação física forte) × 心配でならない (sentimento que não sai da cabeça, mais escrito).'],
    common_errors: ['暑いてたまらない: adjetivo い vira くて: 暑くてたまらない.', '心配くてしょうがない: adjetivo な / substantivo leva で: 心配でしょうがない.'],
    examples: [
      ex('g-tamaranai-1', 'きのうあまり寝なかったので、眠くてたまらない。', 'きのうあまりねなかったので、ねむくてたまらない。', 'Dormi pouco ontem; estou morrendo de sono.'),
      ex('g-shouganai-1', '家族に会いたくてしょうがないです。', 'かぞくにあいたくてしょうがないです。', 'Estou louco de saudade da família.'),
      ex('g-naranai-1', '子どもが一人で旅行しているので、心配でならない。', 'こどもがひとりでりょこうしているので、しんぱいでならない。', 'Meu filho está viajando sozinho; não consigo parar de me preocupar.'),
    ],
  }],
  ['teinei-irai', 'Pedidos educados e recusas', {
    formation_rule: 'Causativa + ていただけませんか: 早く帰らせていただけませんか (pedir permissão para si). Forma て + もよろしいでしょうか: 窓を開けてもよろしいでしょうか. Recusa: 申し訳ありませんが / あいにく + motivo + ちょっと….',
    meaning_pt: 'させていただけませんか = "o senhor me permitiria…?" — pedido muito educado para fazer algo você mesmo. てもよろしいでしょうか = "posso…?" em tom formal. Para recusar, desculpe-se, diga o motivo e deixe a frase sem terminar.',
    usage_conditions: 'No trabalho, com clientes e superiores. Recusar com "não" direto (いいえ、できません) soa ríspido; o padrão é 申し訳ありませんが、その日はちょっと都合が悪くて….',
    register: 'CONTEXTUAL',
    contrast_points: ['帰らせていただけませんか (eu volto, com permissão) × 帰っていただけませんか (o senhor poderia voltar?).', 'てもいいですか (educado comum) × てもよろしいでしょうか (mais formal).'],
    common_errors: ['帰っていただけませんか para pedir para si: muda quem faz a ação. Use a causativa: 帰らせて.', 'Recusar com いやです: soa grosseiro em qualquer contexto formal.'],
    examples: [
      ex('g-irai-1', '体の調子が悪いので、きょうは早く帰らせていただけませんか。', 'からだのちょうしがわるいので、きょうははやくかえらせていただけませんか。', 'Não estou me sentindo bem; o senhor me permitiria sair mais cedo hoje?'),
      ex('g-irai-2', 'この資料をコピーしてもよろしいでしょうか。', 'このしりょうをコピーしてもよろしいでしょうか。', 'Posso tirar cópia deste material?'),
      ex('g-kotowari-1', '申し訳ありませんが、その日はちょっと都合が悪くて…。', 'もうしわけありませんが、そのひはちょっとつごうがわるくて…。', 'Sinto muito, mas nesse dia eu não posso…'),
    ],
  }],
  ['shukuyaku', 'Fala casual contraída: とく, なきゃ, ちゃう, って', {
    formation_rule: 'ておく → とく (やっておく → やっとく; でおく → どく: 読んでおく → 読んどく). なければ(ならない) → なきゃ / なくちゃ. てしまう → ちゃう (でしまう → じゃう). と / という / は → って.',
    meaning_pt: 'São as mesmas formas que você já conhece, encurtadas na conversa entre amigos e família. 行かなきゃ = 行かなければならない (tenho que ir). 忘れちゃった = 忘れてしまった. 田中さんって = 田中さんという / 田中さんは.',
    usage_conditions: 'Só na fala casual e em mensagens com amigos. Em provas, trabalhos e com superiores, use a forma completa. Reconhecer essas formas é essencial para entender anime, séries e conversas reais.',
    register: 'CASUAL',
    contrast_points: ['あした休むって (disse que vai faltar amanhã: って = と言っていた) × 山田さんって、だれ? (って = は, introduz o tópico).'],
    common_errors: ['読んでとく: com で a contração é どく: 読んどく.', 'Usar なきゃ numa redação formal: escreva なければならない.'],
    examples: [
      ex('g-toku-1', 'あした会議だから、資料を読んどくね。', 'あしたかいぎだから、しりょうをよんどくね。', 'Amanhã tem reunião; vou deixar o material lido.'),
      ex('g-nakya-1', 'もう十二時だ。早く寝なきゃ。', 'もうじゅうにじだ。はやくねなきゃ。', 'Já é meia-noite. Tenho que dormir logo.'),
      ex('g-chau-1', 'あ、傘を電車に忘れちゃった。', 'あ、かさをでんしゃにわすれちゃった。', 'Ah, esqueci o guarda-chuva no trem.'),
      ex('g-tte-1', '田中さん、きょうは来られないって。', 'たなかさん、きょうはこられないって。', 'O Tanaka disse que hoje não pode vir.'),
    ],
  }],
  ['setsuzokushi', 'Conectores de leitura: つまり, したがって, ただし, それに対して', {
    formation_rule: 'No início da frase: つまり、… / したがって、… / ただし、… / それに対して、…',
    meaning_pt: 'つまり: "ou seja" (resume ou reformula). したがって: "portanto" (consequência lógica, escrito). ただし: "porém, mas atenção" (acrescenta uma exceção ou condição a uma regra). それに対して: "em contrapartida" (contraste entre dois dados).',
    usage_conditions: 'São marcas de textos escritos, avisos e notícias. Na fala, つまり é comum; したがって é raro (diga だから). ただし aparece muito em avisos: 入場無料。ただし、予約が必要です.',
    register: 'STANDARD_POLITE',
    contrast_points: ['ただし (exceção a uma regra que vem antes) × しかし (contraste geral).', 'したがって (escrito, conclusão lógica) × だから (fala).'],
    common_errors: ['Usar ただし sem uma regra antes: ela sempre restringe o que acabou de ser dito.'],
    examples: [
      ex('g-tsumari-1', '母の姉の子ども、つまりわたしのいとこが日本に住んでいます。', 'ははのあねのこども、つまりわたしのいとこがにほんにすんでいます。', 'O filho da irmã da minha mãe, ou seja, meu primo, mora no Japão.'),
      ex('g-shitagatte-1', '参加者が減っている。したがって、来年はイベントを小さくする。', 'さんかしゃがへっている。したがって、らいねんはイベントをちいさくする。', 'O número de participantes está diminuindo. Portanto, no ano que vem o evento será menor.'),
      ex('g-tadashi-1', '入場は無料です。ただし、予約が必要です。', 'にゅうじょうはむりょうです。ただし、よやくがひつようです。', 'A entrada é grátis. Porém, é preciso reservar.'),
      ex('g-taishite-2', '東京は人が増えている。それに対して、地方は減っている。', 'とうきょうはひとがふえている。それにたいして、ちほうはへっている。', 'Em Tóquio a população cresce. Em contrapartida, no interior diminui.'),
    ],
  }],
];
