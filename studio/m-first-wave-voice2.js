// second list for "Never take the first wave"
const S1 = 'warm, happy, very polite, sincere, talking to friends, natural, clear', S3 = 'calm, kind, sincere, honestly interested, clear'
const G1 = 'bone dry, flat, no emotion at all, matter of fact, clear', G2 = 'dry, calm, completely serious, like a man reading out a timetable, every word easy to understand'
const l = (v, s, act, feel) => [v, s, { act, speed: 1, feel }], many = (v, s, ...a) => a.map(([act, feel]) => l(v, s, act, feel))
export default { nr: 148, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...many('Z', 'Sandwich?', [S1, .4], [S3, .35], [S1, .3]),
  ...many('G', 'Thank you.', [G1, .15], [G2, .15], [G1, .25]),
  ...many('G', 'What is it?', [G1, .15]), ...many('Z', 'Cheese.', [S1, .4], [S3, .35]),
] }] }
