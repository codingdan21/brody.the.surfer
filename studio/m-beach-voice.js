// only the voices for the new ending of "Two miles of empty beach" (two takes each, the clearer one is used)
const Z = 'friendly, calm, polite, sincerely happy, completely serious, not a trace of irony, '
export default { nr: 135, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ['G', 'Two people. Must be a good spot.', { act: 'bone dry, flat, no emotion at all, matter of fact, clear', speed: .97, feel: .15 }],
  ['G', 'Two people. Must be a good spot.', { act: 'dry, calm, satisfied with his own logic, clear, every word easy to understand', speed: 1, feel: .25 }],
  ['L', 'Three people. Must be a good spot.', { act: 'calm, matter of fact, content, talking to herself, clear', speed: 1, feel: .3 }],
  ['L', 'Three people. Must be a good spot.', { act: 'friendly, relaxed, certain, conversational, clear', speed: 1.03, feel: .4 }],
  ['I', 'Four people.', { act: 'dry, impressed, matter of fact, like an expert reading a sign, clear', speed: 1, feel: .3 }],
  ['I', 'Four people. Must be a good spot.', { act: 'dry, matter of fact, like an expert, clear', speed: 1.03, feel: .3 }],
  ['H', 'Morning. Is this seat taken?', { act: 'friendly, polite, calm, a little shy, clear', speed: 1, feel: .4 }],
  ['H', 'Hi. Is this seat taken?', { act: 'friendly, polite, calm, clear', speed: 1, feel: .4 }],
  ['Z', "There's two miles of beach.", { act: Z + 'polite but firm, a little surprised that anybody would ask', speed: 1, feel: .35 }],
  ['Z', "There's two miles of beach.", { act: 'polite, controlled, slightly offended, dead serious, slow and clear, like a regular in his pub', speed: .97, feel: .4 }],
] }] }
