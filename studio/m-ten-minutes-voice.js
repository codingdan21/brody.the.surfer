// only the voices for "Let's give it ten minutes" (Daniel, 26 Dec, 09:55: "Great, but make dale a different person" -> JO, 74, goes in every morning)
const J = 'cheerful, brisk, polite, completely matter of fact, clear', T = 'relaxed, sure of himself, dry, quiet, like an expert, clear', G = 'bone dry, flat, no emotion at all, matter of fact, clear'
export default { nr: 136, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ['JO', 'Morning, boys. Going in?', { act: J, speed: 1, feel: .45 }],
  ['T', "Let's give it ten minutes.", { act: T, speed: 1, feel: .4 }],
  ['JO', "What's wrong with that one?", { act: 'honestly curious, polite, clear', speed: 1, feel: .4 }],
  ['G', 'Wind.', { act: G, speed: 1, feel: .2 }],
  ['JO', 'There is no wind.', { act: 'polite, matter of fact, a little puzzled, clear', speed: 1, feel: .4 }],
  ['G', 'Not yet.', { act: G, speed: 1, feel: .2 }],
  ['JO', 'How long have you been here?', { act: 'friendly, interested, polite, clear', speed: 1, feel: .4 }],
  ['T', 'Ten minutes.', { act: 'casual, honest, believes it completely, dry, clear', speed: 1, feel: .4 }],
  ['JO', "Well, I'll pop in.", { act: J + ', already on her way', speed: 1, feel: .45 }],
  ['T', 'Nobody out.', { act: 'suspicious, quiet, thoughtful, clear', speed: 1, feel: .4 }],
  ['G', 'Must be a reason.', { act: 'dry, grave, like a detective, clear', speed: 1, feel: .25 }],
  ['T', "Tide's too high.", { act: T, speed: 1, feel: .4 }],
  ['G', "It's dropping.", { act: G, speed: 1, feel: .2 }],
  ['T', "Then it's too low.", { act: 'instantly, sure of himself, dry, clear', speed: 1, feel: .4 }],
  ['T', 'Okay. Now.', { act: 'determined, calm, like before a big moment, clear', speed: 1, feel: .45 }],
  ['G', 'Good thing we waited.', { act: 'dry, satisfied, completely serious, clear', speed: 1, feel: .2 }],
  ['T', 'How was it?', { act: 'casual, pretending not to care, clear', speed: 1, feel: .4 }],
  ['JO', 'Lovely. I had it all to myself.', { act: 'happy, a little out of breath, matter of fact, clear', speed: 1, feel: .5 }],
  ['T', 'You should come tomorrow. It\'s going to be really good.', { act: 'friendly, giving expert advice, completely sure of himself, dry, clear', speed: 1, feel: .4 }],
] }] }
