const L = (v, s, ...a) => a.map(([act, feel, speed = 1]) => [v, s, { act, speed, feel }])
const A = 'bone dry storyteller, calm, completely serious, clear', B = 'telling a true story about a neighbour, dry, relaxed, clear'
export default { nr: 152, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...L('N', "Tuesday morning. Low tide. This is Dale. That's not his board.", [A, .3], [B, .35], [B, .25, 1.05], ['dry, warm, unhurried, a small pause after every sentence, clear', .3]),
] }] }
