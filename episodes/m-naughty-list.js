import { props, T, TIMES, mix, ease, clamp } from '../web/world.js'
import { kevin, dude } from '../web/travel.js'
// "The Naughty List" (studio/brief-m-naughty-list.md, owner's wish of 24 Dec 2026, 11:02: a Christmas special, posted today).
// The inspector falls for exactly what he was reading out. Gary takes over the pen, and the office.
const LINES = {
  evening: ['W', 'Evening. Naughty list.', { act: 'ticket inspector on a night train, flat, polite, has said it four hundred times today', vol: .95 }],
  wave: ['W', '"One more wave." 912 times.', { say: 'One more wave. Nine hundred and twelve times.', act: 'reading a form aloud, no opinion, tiny stop before the number', vol: .95 }],
  meant: ['T', 'And every time I meant it.', { act: 'honest, a little hurt, hand on his heart, really believes it', vol: .95 }],
  car: ['W', '"Back in ten minutes." She is still in the car.', { say: 'Back in ten minutes. She is still in the car.', act: 'reading the same form in the same flat voice, only the second sentence a little slower', vol: .95 }],
  january: ['W', 'That was January.', { act: 'dry, calm, turning over a page', vol: .9 }],
  board: ['W', 'Gary. One entry. Bodyboard.', { act: 'reading, then a small sad pause before the last word, like a doctor giving a diagnosis', vol: .9 }],
  again: ['G', "I'd do it again.", { act: 'bone dry, proud without showing it', vol: .85 }],
  ten: ['W', 'Ten minutes.', { act: 'quietly to his team, eyes on the wave, for the first time a man with a wish', vol: .85 }],
  dropped: ['T', 'He dropped in on me!', { act: 'outraged, spitting water, wants a witness', vol: 1.2 }],
  santa: ['G', 'Santa. One entry.', { act: 'flat like a ticket inspector, writing while he speaks', vol: .85 }],
}
const S = o => ({ lines: [], push: 0, punch: 0, time: 'polarnacht', init: () => {}, tick: () => {}, ...o })
export default {
  nr: 127, tight: true, end: false, angle: 'relatable', feel: 'caught -> sorry for her -> it never ends -> he does it himself',
  kind: 'meme', hook: '', title: 'The Naughty List', caption: 'Send this to someone you dropped in on this year. It counts as an apology. 🎅', comment: 'One entry. I stand by it. (Gary)', tags: ['#surfchristmas', '#surfhumor', '#bodyboard'], tag: '', markY: 140,
  shots: [S({ lines: [LINES.evening] }), S({ lines: [LINES.wave, LINES.meant] }), S({ lines: [LINES.car] }), S({ lines: [LINES.january] }), S({ lines: [LINES.board, LINES.again] }), S({ lines: [LINES.ten, LINES.dropped, LINES.santa] })],
}
