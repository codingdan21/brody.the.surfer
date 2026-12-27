// only the voices for "What does the forecast say?" (Daniel, 27 Dec, 13:30: "Forecast next")
const D1 = 'dead dry, completely flat, no emotion at all, quiet, matter of fact, clear', D2 = 'deadpan, bored, slow, monotone, like a tired critic, clear'
const G1 = 'deadpan, bored, flat, quiet, dry, clear', Z1 = 'calm, polite, completely serious, friendly, natural, clear', Z2 = 'warm, polite, sincere, interested, natural, clear'
const L = [['Z', 'What does the forecast say?', Z2, .4], ['Z', 'What does the forecast say?', Z1, .35], ['T', 'Which one?', D2, .3], ['T', 'Which one?', D1, .2],
  ['T', 'Six feet. Flat. Two feet. Rain.', D2, .3], ['T', 'Six feet. Flat. Two feet. Rain.', D1, .2], ['T', 'This one says Tuesday.', D2, .3], ['T', 'This one says Tuesday.', D1, .2],
  ['Z', 'Mine says waves.', Z1, .35], ['Z', 'Mine says waves.', Z2, .4], ['T', "That's a window.", D2, .3], ['T', "That's a window.", D1, .2], ['Z', "It's live.", 'proud, sincere, friendly, clear', .4], ['Z', "It's live.", Z1, .35],
  ['T', 'Four stars. Two hours north.', D2, .3], ['T', 'Four stars. Two hours north.', D1, .2], ['Z', 'Mine only has one star.', Z1, .35], ['Z', 'Mine only has one star.', Z2, .4], ['T', "That's the sun.", D2, .3], ['T', "That's the sun.", D1, .2],
  ['G', 'Four stars.', G1, .25], ['G', 'Four stars.', G1, .4], ['T', "It's still loading.", D2, .3], ['T', "It's still loading.", D1, .2],
  ['Z', "Mine hasn't changed.", Z1, .35], ['Z', "Mine hasn't changed.", Z2, .4], ['G', 'Mine says waves now.', G1, .25], ['G', 'Mine says waves now.', G1, .4], ['T', 'Finally.', D2, .3], ['T', 'Finally.', D1, .2]]
export default { nr: 139, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: L.map(([w, s, act, feel]) => [w, s, { act, speed: 1, feel }]) }] }
