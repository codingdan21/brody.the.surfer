// "Please don't press the follow button" (2 Jan 2027, Daniel, 10:37: "[B]e more explicit about it. Follow me could also mean literally following or walking behind. It's not really a call to action")
const DD = 'dead dry, flat, quiet, clear', TI = 'tired, slow, serious, talking straight to one person, dry, clear', LOW = 'very quiet, slow, controlled, embarrassed, clear'
const L = (v, s, ...a) => a.map(([act, feel, speed = 1]) => [v, s, { act, speed, feel }])
export default { nr: 155, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...L('T', "Please don't press the follow button.", [TI, .35], [DD, .3], [LOW, .35]), ...L('T', "Please don't follow this channel.", [TI, .35], [DD, .3]),
  ...L('T', "Good. Tomorrow's video is worse.", [TI, .35], [DD, .3], ['relieved, dry, slow, clear', .35]), ...L('T', "Good. Tomorrow's video is even worse.", [TI, .35], [DD, .3]),
] }] }
