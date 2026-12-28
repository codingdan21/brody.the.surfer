// third list for "Never take the first wave" (28 Dec 2026, 12:45: "You could make it longer if you want"): the sandwich becomes the story
const D1 = 'dead dry, completely flat, no emotion at all, quiet, matter of fact, clear', D2 = 'deadpan, bored, slow, monotone, like a tired critic, clear', DX = 'out of breath, exhausted, dry, quiet, clear'
const G1 = 'bone dry, flat, no emotion at all, matter of fact, clear', G2 = 'dry, calm, completely serious, like a man reading out a timetable, every word easy to understand'
const S1 = 'warm, happy, very polite, sincere, talking to friends, natural, clear', S3 = 'calm, kind, sincere, honestly a little worried about him, clear', SX = 'delighted, warm, friendly, calling to a neighbour, clear'
const l = (v, s, act, feel) => [v, s, { act, speed: 1, feel }], many = (v, s, ...a) => a.map(([act, feel]) => l(v, s, act, feel))
export default { nr: 148, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...many('T', 'Made it.', [DX, .3], [D1, .2], ['exhausted, relieved, dry, quiet, clear', .3]),
  ...many('Z', 'He forgot his sandwich.', [S3, .35], [S1, .4], [S3, .45]),
  ...many('T', 'That was seven.', [DX, .3], [D1, .2], [D2, .3]),
  ...many('G', 'Sometimes eight.', [G1, .15], [G2, .15], [G1, .25]),
  ...many('Z', 'Your sandwich!', [SX, .45], [S1, .4], [SX, .35]),
] }] }
