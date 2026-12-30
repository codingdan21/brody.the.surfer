// Voices for m-rocks (Daniel, 30 Dec, 14:00: "Let dale enter the rocky beach (its like a rocky piere) with him pulling his board on the floor. And then he surfs. Everyone else slips, tangles theit leash on the rocks etc. very difficult to enter but dale just doesn't care")
const Z = 'friendly, calm, polite, sincerely happy, completely serious, not a trace of irony, ', DD = 'dead dry, flat, quiet, clear', GG = 'bone dry, flat, no emotion at all, matter of fact, clear', KK = 'low, dark, very serious, slow, clear'
const L = (v, s, ...a) => a.map(([act, feel, speed = 1]) => [v, s, { act, speed, feel }])
export default { nr: 152, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...L('T', 'You wait for the right moment.', ['like an old expert, dry, calm, clear', .3], [DD, .3]),
  ...L('K', 'Not now.', [KK, .35], ['low, dark, quiet, certain, clear', .3]), ...L('K', 'No. Not now.', [KK, .35]),
  ...L('G', "I'm fine.", [GG, .15, .97], ['dry, calm, clear', .25]),
  ...L('Z', 'Excuse me!', [Z + 'clear', .4], [Z + 'cheerful, passing by, clear', .5]),
  ...L('T', "He's going to die.", [DD, .3], ['dry, calm, like an expert, clear', .3]), ...L('G', 'Yes.', [GG, .15, .97], ['dry, short, clear', .2]),
  ...L('T', "That doesn't count.", [DD, .3], ['dry, offended, quiet, clear', .4]),
  ...L('Z', "The water's lovely!", [Z + 'clear', .5], [Z + 'out of breath, very happy, clear', .6]),
  ...L('T', 'Not now, Dale.', [DD, .3], ['dry, controlled, short, clear', .35]),
] }] }
