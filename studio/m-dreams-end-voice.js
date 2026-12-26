// only the voices for Gary's last line in "Surfing in my dreams" (Daniel, 26 Dec, 12:34: "Garry looks into the camera. He should say something really dry. Suggest first, then implement"). Two takes each, he picks the line
const A = 'an older man, bone dry, completely flat, quiet, matter of fact, no smile, normal speed, clear', B = 'an older man telling a friend a simple fact, dry, calm, deadpan, a little slower, clear'
export default { nr: 134, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ['G', 'Best day of my life.', { act: A, speed: 1, feel: .2 }],
  ['G', 'Best day of my life.', { act: B, speed: 1, feel: .35 }],
  ['G', "I'd want to know.", { act: A, speed: 1, feel: .2 }],
  ['G', "I'd want to know.", { act: B, speed: 1, feel: .35 }],
  ['G', "Don't tell him.", { act: A, speed: 1, feel: .2 }],
  ['G', "Don't tell him.", { act: B, speed: 1, feel: .35 }],
] }] }
