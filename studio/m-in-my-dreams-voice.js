// only the voices for the second version of "Surfing in my dreams" (Daniel, 26 Dec, 10:00: ending not clear, Gary talks weird)
const G1 = 'an older man talking to a friend, relaxed, natural rhythm, dry but warm, normal speed, clear', G2 = 'casual and conversational, a little amused, natural like in a real conversation, clear', T = 'natural, like talking to a friend, clear'
export default { nr: 134, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ['T', 'Morning. Any space left?', { act: 'tired, early in the morning, friendly, hopeful, ' + T, speed: 1, feel: .45 }],
  ['G', "You're late.", { act: G1, speed: 1.05, feel: .35 }],
  ['G', "You're late.", { act: G2, speed: 1.05, feel: .45 }],
  ['T', "It's five forty in the morning.", { act: 'surprised, a little annoyed, ' + T, speed: 1, feel: .5 }],
  ['G', 'They came yesterday.', { act: G1, speed: 1.05, feel: .35 }],
  ['G', 'They came yesterday.', { act: G2, speed: 1.05, feel: .45 }],
  ['G', "It's about six foot deep.", { act: G1 + ', helpful', speed: 1.05, feel: .35 }],
  ['G', "It's about six foot deep.", { act: G2, speed: 1.05, feel: .45 }],
  ['T', "I'm going home.", { act: 'disappointed, giving up, quiet, ' + T, speed: 1, feel: .45 }],
  ['T', 'Did I miss something?', { act: 'casual, a little suspicious, ' + T, speed: 1, feel: .45 }],
  ['G', 'No.', { act: 'kind, a bit too quick, hiding something, natural, clear', speed: 1, feel: .4 }],
  ['G', 'Nope.', { act: 'friendly, casual, hiding something, natural, clear', speed: 1, feel: .45 }],
  ['T', 'Thought so.', { act: 'content, relieved, sure of himself, ' + T, speed: 1, feel: .45 }],
] }] }
