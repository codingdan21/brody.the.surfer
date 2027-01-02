// "Please don't follow me" (2 Jan 2027, Daniel, 10:23: "break the 4th wall and ask to follow (embedded in a joke) ... Just try it for today's and tomorrow's video"). New last shots for m-foil and m-warm. Short lines: three takes, one of them a word longer
const DD = 'dead dry, flat, quiet, clear', TI = 'tired, slow, serious, talking straight to one person, dry, clear', LOW = 'very quiet, slow, controlled, embarrassed, clear', GG = 'bone dry, flat, no emotion at all, matter of fact, clear', G2 = 'dry, calm, clear'
const L = (v, s, ...a) => a.map(([act, feel, speed = 1]) => [v, s, { act, speed, feel }])
export default { nr: 155, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...L('T', "Please don't follow me.", [TI, .35], [DD, .3], [LOW, .35]),
  ...L('G', 'Nobody does.', [GG, .15, .97], [G2, .3]), ...L('G', 'Nobody follows you, Brody.', [GG, .15, .97], [G2, .3]), ...L('G', 'Nobody does, Brody.', [GG, .15, .97]),
  ...L('T', 'Good. Tomorrow is worse.', [TI, .35], [DD, .3], ['relieved, dry, slow, clear', .35]), ...L('T', 'Good. Tomorrow will be worse.', [DD, .3]),
  ...L('T', "You didn't see that.", [LOW, .35], [TI, .35], [DD, .3]),
  ...L('G', 'He does this every day.', [GG, .15, .97], [G2, .3], ['bone dry, a little bored, calm, clear', .2]),
] }] }
