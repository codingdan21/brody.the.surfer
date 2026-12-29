// "The longest barrel in the world" (29 Dec 2026; Daniel, 14:16: "Also one Video where the viewer gets completely hooked and then super random stuff ends")
const l = (v, s, act, feel) => [v, s, { act, speed: 1, feel }]
const L = (v, s, ...a) => a.map(([x, f]) => l(v, s, x, f))
export default { nr: 143, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...L('Z', "He's still in there.", ['hushed, amazed, completely sincere, almost whispering, clear', .45], ['breathless, tense, quiet, clear', .55]),
  ...L('A', 'Nobody comes out of there.', ['low, dark, very serious, slow, clear', .4], ['quiet, scared, full of respect, clear', .45]),
  ...L('K', 'Nobody comes out of there.', ['low, dark, very serious, slow, clear', .35], ['quiet, scared, full of respect, clear', .4]),
  // for m-local: the Australian came out too high for a man who guards his wave
  ...L('K', "I've been surfing here for twenty years.", ['low, slow, territorial, unfriendly, completely serious, clear', .35], ['dry, quiet warning, very close, clear', .25], ['proud, raspy, offended by strangers, clear', .4]),
  ...L('JO', 'Come on, dear.', ['tense whisper, praying, clear', .5], ['quiet, brisk, worried, clear', .45]),
  ...L('Z', 'I can see him!', ['bursting with excitement, loud, clear', .7], ['shouting with joy, clear', .8]),
  ...L('G', 'Did you see my sock?', ['deadpan, bored, dry, not surprised at all, clear', .25], ['flat, calm, everyday question, clear', .2], ['slow, dry, mildly interested, clear', .3]),
  ...L('G', 'There were two.', ['deadpan, dry, patient, waiting, clear', .25], ['flat, slow, slightly disappointed, clear', .3], ['bored, matter of fact, clear', .2])] }] }
