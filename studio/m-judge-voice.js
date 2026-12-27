// only the voices for "Everyone's a judge" (Daniel, 27 Dec, 13:28: "Yes build that clip"). Brody gives points like a contest judge
const D1 = 'dead dry, completely flat, no emotion at all, quiet, matter of fact, clear', D2 = 'deadpan, bored, slow, monotone, like a tired critic, clear'
const G1 = 'deadpan, bored, flat, quiet, dry, clear', Z1 = 'calm, polite, completely serious, friendly, natural, clear', Z2 = 'warm, polite, sincere, interested, natural, clear'
const L = [['T', 'Two point five.', D2, .3], ['T', 'Two point five.', D1, .2], ['G', 'He smiled.', G1, .25], ['G', 'He smiled.', G1, .4], ['T', 'Two.', D2, .3], ['T', 'Two.', D1, .2],
  ['G', "That's a headstand.", G1, .25], ['G', "That's a headstand.", G1, .4], ['T', "Three. He's enjoying it.", D2, .3], ['T', "Three. He's enjoying it.", D1, .2],
  ['T', 'Nice air.', D2, .3], ['T', 'Nice air.', D1, .2], ['T', 'One.', D2, .3], ['T', 'One.', D1, .2],
  ['Z', 'Do you surf too?', Z2, .4], ['Z', 'Do you surf too?', Z1, .35], ['T', 'Not today.', D2, .3], ['T', 'Not today.', D1, .2], ['G', 'Not since June.', G1, .25], ['G', 'Not since June.', G1, .4],
  ['T', 'Hold these.', D2, .3], ['T', 'Hold these.', D1, .2], ['Z', "There's no ten in here.", Z1, .35], ['Z', "There's no ten in here.", Z2, .4], ['T', "You'll need one.", 'dead dry, cool, very sure of himself, quiet, clear', .3], ['T', "You'll need one.", D2, .3],
  ['Z', 'Ten.', 'proud, sincere, friendly, clear', .4], ['Z', 'Ten.', Z1, .35], ['T', 'Thank you.', 'pleased, a little touched, proud, tired, natural, clear', .4], ['T', 'Thank you.', 'happy, flattered, quiet, natural, clear', .45]]
export default { nr: 138, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: L.map(([w, s, act, feel]) => [w, s, { act, speed: 1, feel }]) }] }
