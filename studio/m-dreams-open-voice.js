// only the voices for the new opening of "Surfing in my dreams" (Daniel, 26 Dec, 11:06: the concept has to be clear before anything else)
const D = 'dreamy, blissful, slow, half asleep, deeply happy, every word clear', R = 'flat, tired, disappointed, dry, very matter of fact, every word clear'
export default { nr: 134, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ['T', 'Surfing in my dreams.', { act: D, speed: .97, feel: .4 }],
  ['T', 'Surfing in my dreams.', { act: 'like a man in a commercial, warm, slow, in love with the sea, clear', speed: 1, feel: .5 }],
  ['T', 'Surfing in real life.', { act: R, speed: 1, feel: .3 }],
  ['T', 'Surfing in real life.', { act: 'dry, exhausted, early in the morning, clear', speed: 1, feel: .4 }],
] }] }
