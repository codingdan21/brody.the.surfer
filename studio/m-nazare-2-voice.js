// more voices for "Brody visits: Nazaré" (Daniel, 27 Dec, 16:32: "Nazare video can be longer please.")
const D1 = 'dead dry, completely flat, no emotion at all, quiet, matter of fact, clear', D2 = 'deadpan, bored, slow, monotone, like a tired critic, clear'
const G1 = 'deadpan, bored, flat, quiet, dry, clear', Z1 = 'calm, polite, completely serious, friendly, natural, clear', Z2 = 'warm, polite, sincere, interested, natural, clear'
const L = [['T', 'Stairs. Too many.', D2, .3], ['T', 'Stairs. Too many.', D1, .2], ['Z', "It's quite calm.", Z1, .35], ['Z', "It's quite calm.", Z2, .4], ['Z', 'Hello!', 'happy, friendly, calling from far away, clear', .5], ['Z', 'Hello!', Z2, .4], ['G', 'Did you hear something?', G1, .25],
  ['T', 'Seagulls.', D2, .3], ['T', 'Seagulls.', D1, .2], ['G', 'Fish.', G1, .25], ['T', 'Fresh.', D2, .3], ['T', 'Fresh.', D1, .2], ['T', 'Four.', D2, .3], ['T', 'Four.', D1, .2]]
export default { nr: 141, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: L.map(([w, s, act, feel]) => [w, s, { act, speed: 1, feel }]) }] }
