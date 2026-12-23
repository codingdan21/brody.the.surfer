import { T } from '../web/world.js'
// "Dude" (studio/brief-m-shark-scroll.md, owner's idea and sentence, 24 Dec 2026, 00:20 / 00:22).
// Everything looks like a hunt, but a very polite gentleman only wanted to have a word. With you.
// STEP A: the five lines with their acting directions. The pictures come in step B.
const say = (who, text, act, o) => [who, text, { act, ...o }]
export const LINES = {
  move: say('T', 'Nobody move.', 'very quiet and tense, hushed through clenched teeth, almost whispering, a man who has seen a documentary about this; serious, not panicking', { speed: 1.0, feel: .5, loud: .85 }),
  not: say('G', "I'm not.", 'bone dry, flat, slightly offended, he really believes it', { speed: .9, feel: .15, loud: .85 }),
  dude: say('S', 'Dude, what are you doing?', 'a butler who finds the young master asleep in the soup; says the word Dude carefully, like the word Sir, as if he had looked it up, then a small breath; honestly worried, never angry', { speed: .9, feel: .4, loud: .9 }),
  wave: say('S', 'Stop scrolling and go catch a wave.', 'the same butler, warm and discreet, as if he announced that dinner is served; calm to the last word, the voice goes straight down at the end; no cheering', { speed: .92, feel: .35, loud: .9 }),
  still: say('G', 'Still scrolling.', 'flat and dry, a quiet report to somebody next to him about a third person who cannot hear it; a statement, not a question', { speed: .88, feel: .15, loud: .85 }),
}
const S = o => ({ music: 'none', time: 'gold', cam: [[0, 1.6, 6], [0, 1.3, 0], 40], pre: .2, post: .3, lines: [], ...o })
export default {
  nr: 125, tight: true, end: false, angle: 'absurd', feel: 'a hunt -> faster -> faster -> total silence -> oh, he means me -> caught',
  hook: '', title: 'Dude', caption: "Four surfers, five boards. Send this to the one who's missing.", comment: 'The board is free. The barnacles are staying. (Gary)', tags: ['#shark', '#surflife'], tag: '',
  shots: [
    S({ lines: [LINES.move, LINES.not] }),
    S({ lines: [LINES.dude, [...LINES.wave.slice(0, 2), { ...LINES.wave[2], beat: .5 }]] }),
    S({ lines: [LINES.still] }),
  ],
}
