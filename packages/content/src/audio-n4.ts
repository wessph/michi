// Listening clips of the JLPT N4 mock (Gemini TTS, provisional voice). Only these Japanese sentences are sent.
import type { AudioSpec } from './lessons.ts';

export const AUDIO_N4: AudioSpec[] = [
  { key: 'audio-n4-s-1', title: 'Áudio: o horário da reunião', ja: 'すみません、あしたの会議は何時からですか。十時からの予定でしたが、十一時に変わったそうですよ。', kana: 'すみません、あしたのかいぎはなんじからですか。じゅうじからのよていでしたが、じゅういちじにかわったそうですよ。', pt: 'Com licença, a reunião de amanhã é a partir de que horas? Era para ser às dez, mas dizem que mudou para as onze.' },
  { key: 'audio-n4-s-2', title: 'Áudio: a bolsa nova', ja: 'このかばん、とても軽くて持ちやすいですね。ええ、でも少し高すぎると思います。', kana: 'このかばん、とてもかるくてもちやすいですね。ええ、でもすこしたかすぎるとおもいます。', pt: 'Esta bolsa é bem leve e fácil de carregar, né. É, mas acho que é um pouco cara demais.' },
  { key: 'audio-n4-s-3', title: 'Áudio: o caminho para a estação', ja: '駅までどうやって行けばいいですか。この道をまっすぐ行って、二つ目の角を右に曲がると、駅が見えますよ。', kana: 'えきまでどうやっていけばいいですか。このみちをまっすぐいって、ふたつめのかどをみぎにまがると、えきがみえますよ。', pt: 'Como faço para ir até a estação? Siga reto por esta rua e, virando à direita na segunda esquina, você vê a estação.' },
  { key: 'audio-n4-s-4', title: 'Áudio: a longa espera', ja: 'きのうは駅で一時間も待たされたんです。それは大変でしたね。電車が止まっていたんですか。いいえ、友だちが寝坊したんです。', kana: 'きのうはえきでいちじかんもまたされたんです。それはたいへんでしたね。でんしゃがとまっていたんですか。いいえ、ともだちがねぼうしたんです。', pt: 'Ontem me fizeram esperar uma hora na estação. Que chato. O trem estava parado? Não, minha amiga perdeu a hora.' },
  { key: 'audio-n4-s-5', title: 'Áudio: o pedido no café', ja: 'いらっしゃいませ。お飲み物は何になさいますか。コーヒーをお願いします。それから、このケーキもお願いします。', kana: 'いらっしゃいませ。おのみものはなにになさいますか。コーヒーをおねがいします。それから、このケーキもおねがいします。', pt: 'Bem-vindo. O que deseja beber? Um café, por favor. E este bolo também, por favor.' },
];
