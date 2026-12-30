// Daniel, 30 Dec, 14:29: "Two feet, garrys and brodys voices are weird in the beginning..." New takes, longer sentences
const DD = 'dead dry, flat, quiet, clear', GG = 'bone dry, flat, no emotion at all, matter of fact, clear'
const L = (v, s, ...a) => a.map(([act, feel, speed = 1]) => [v, s, { act, speed, feel }])
export default { nr: 149, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...L('T', "It's only two feet.", [DD, .3], ['calm, dignified, dry, clear', .3], ['dry, matter of fact, talking to a friend, clear', .35]), ...L('T', "That's two feet.", [DD, .3], ['dry, matter of fact, talking to a friend, clear', .35]), ...L('T', 'Two feet. Maybe.', [DD, .3]),
  ...L('G', "That's boring.", [GG, .15, .97], ['dry, calm, clear', .3], ['dry, a little bored, talking to a friend, clear', .35]), ...L('G', 'Boring.', ['dry, calm, clear', .35, 1.05], ['dry, a little bored, talking to a friend, clear', .35, 1.05]), ...L('G', 'Too small.', ['dry, calm, clear', .3]),
  ...L('H', "It's only two feet.", ['relaxed, bored, clear', .3], ['calm, like an expert, clear', .35]), ...L('L', "That's boring.", ['bored, dry, clear', .3], ['relaxed, bored, clear', .35]),
] }] }
