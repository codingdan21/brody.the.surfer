// voices for "Never take the first wave" (28 Dec 2026, Daniel's idea: "you try to catch the first wave of a set, miss it and then end up getting destroyed because you are right in the middle of where the waves break"). Takes stand next to each other; the chosen one goes into the episode with exactly the same act
const D1 = 'dead dry, completely flat, no emotion at all, quiet, matter of fact, clear', D2 = 'deadpan, bored, slow, monotone, like a tired critic, clear', DC = 'relaxed, very sure of himself, dry, natural, clear', DX = 'out of breath, exhausted, dry, quiet, clear'
const G1 = 'bone dry, flat, no emotion at all, matter of fact, clear', G2 = 'dry, calm, completely serious, like a man reading out a timetable, every word easy to understand'
const S1 = 'warm, happy, very polite, sincere, talking to friends, natural, clear', S3 = 'calm, kind, sincere, honestly interested, clear', SX = 'delighted, warm, friendly, calling to a neighbour, clear'
const l = (v, s, act, feel) => [v, s, { act, speed: 1, feel }], many = (v, s, ...a) => a.map(([act, feel]) => l(v, s, act, feel))
export default { nr: 148, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...many('G', 'Here comes a set.', [G1, .15], [G2, .15], [G1, .25]),
  ...many('T', "First one's mine.", [DC, .25], [D1, .2], [DC, .35]),
  ...many('T', "Didn't want it.", [D1, .2], [D2, .3], [DC, .25]),
  ...many('G', "There's a second one.", [G1, .15], [G2, .15], [G1, .25]),
  ...many('T', 'Of course.', [D1, .2], [D2, .3]),
  ...many('Z', 'Where did he go?', [S3, .35], [S1, .4]),
  ...many('G', 'Down.', [G1, .15], [G2, .15], [G1, .25]),
  ...many('T', 'How many are there?', [DX, .3], [D1, .2], [DX, .4]),
  ...many('G', 'Seven.', [G1, .15], [G2, .15], [G1, .25]),
  ...many('T', 'Which one was that?', [DX, .3], [D1, .2]),
  ...many('G', 'Two.', [G1, .15], [G2, .15], [G1, .25]),
  ...many('Z', "What's he doing now?", [S3, .35], [S1, .4]),
  ...many('G', 'Breathing.', [G1, .15], [G2, .15], [G1, .25]),
  ...many('G', 'Not any more.', [G1, .15], [G2, .15], [G1, .25]),
  ...many('T', 'One second.', [DX, .3], ['polite, out of breath, asking somebody to wait a moment, dry, clear', .3]),
  ...many('Z', 'Good morning!', [SX, .45], [S1, .4], [SX, .35]),
  ...many('T', 'Is it over?', [DX, .3], [D1, .2], ['quiet, careful, dry, clear, a short question', .25]),
  ...many('G', 'For twenty minutes.', [G1, .15], [G2, .15], [G1, .25]),
  ...many('Z', 'After you.', [S1, .4], [S3, .35], [S1, .3]),
  ...many('T', 'Thanks.', [D1, .2], [D2, .3], [DX, .3]),
] }] }
