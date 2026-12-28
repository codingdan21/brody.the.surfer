// voices for "Talking to a surfer" (28 Dec 2026), the version with Dale. Broken sentences are recorded whole and cut in the mix. Takes stand next to each other; the chosen one goes into the episode with exactly the same act
const D1 = 'dead dry, completely flat, no emotion at all, quiet, matter of fact, clear', D2 = 'deadpan, bored, slow, monotone, like a tired critic, clear', DH = 'content, dry, quiet, natural, talking to a friend, clear', DQ = 'dry, short question, honestly interested, quiet, clear'
const S1 = 'warm, happy, very polite, sincere, talking to friends, natural, clear', S2 = 'warm, sincere, a little solemn, natural, clear, no pause inside the sentence', S3 = 'calm, kind, matter of fact, sincere, clear'
const KD1 = 'a small child, completely serious, short, clear', KD2 = 'a small child, quick, already leaving, clear'
const l = (v, s, act, feel) => [v, s, { act, speed: 1, feel }], many = (v, s, ...a) => a.map(([act, feel]) => l(v, s, act, feel))
export default { nr: 147, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...many('Z', "I'm getting married. Would you be my best man?", [S2, .35], [S1, .4], [S2, .45]),
  ...many('T', 'Hold on.', [D1, .2], [DH, .25], ['quick, distracted, dry, already leaving, clear', .25]),
  ...many('T', 'Be your what?', [DH, .25], [DQ, .2]),
  ...many('Z', 'It was a lovely wedding.', [S1, .4], [S3, .35], [S2, .35]),
  ...many('Z', "We're having a baby.", [S1, .4], [S2, .35], [S2, .45]),
  ...many('T', 'Hold on.', ['instantly, eyes somewhere else, flat, dry, clear', .2], [D2, .3]),
  ...many('T', 'Having a what?', [DH, .25], [DQ, .2]),
  ...many('Z', 'This is Tom.', [S1, .4], [S3, .35]),
  ...many('TM', 'Hold on.', [KD1, .3], [KD2, .35], [KD1, .45]),
  ...many('T', 'Good kid.', [D1, .2], [DH, .25]),
  ...many('T', 'Dale. Did you pull the handbrake?', [D1, .2], ['calm, slow, trying not to worry anybody, dry, clear', .25], [D2, .3]),
  ...many('Z', 'Hold on!', [S1, .45], ['excited, happy, proud, quick, clear', .5], [S1, .35]),
  ...many('Z', 'Did I pull what?', [S1, .4], ['happy, a little out of breath, friendly, clear', .4]),
  ...many('T', "Doesn't matter.", [D1, .2], [D2, .3]),
  ...many('T', 'What did you want to ask me? Back then.', [D1, .2], ['older, slower, calm, dry, thoughtful, clear, a small pause between the sentences', .25]),
  ...many('Z', 'Would you be my best man?', [S2, .35], ['older, slower, calm, warm, sincere, clear', .35], [S3, .4]),
  ...many('T', 'When?', [D1, .2], [DQ, .2], ['calm, practical, dry, clear, one single word, a question', .25]),
  ...many('Z', 'June.', [S3, .35], [S1, .4], ['calm, warm, final, clear, one single word', .35]),
  ...many('T', "I'd have to check the forecast.", [D1, .2], ['slow, honest, sorry, completely serious, dry, clear', .25], [D2, .3]),
] }] }
