// New beginnings for m-warm, m-barrel, m-local (29 Dec 2026; Daniel, 20:14: "need a frame (why am I watching this?) ... Do more story telling in the beginning")
const l = (v, s, act, feel) => [v, s, { act, speed: 1, feel }]
const L = (v, s, ...a) => a.map(([x, f]) => l(v, s, x, f))
export default { nr: 144, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...L('T', 'One rule.', ['dead serious, quiet, strict, dry, clear', .3], ['low, slow, like a general before the battle, clear', .3]),
  ...L('T', 'Nobody pees in the wetsuit.', ['dead serious, strict, dry, every word clear', .3], ['low, slow, warning, very dry, clear', .25], ['quick, flat, tired of saying it, clear', .3]),
  ...L('Z', 'Never!', ['shocked, deeply offended, sincere, clear', .7], ['proud, solemn promise, loud, clear', .55]),
  ...L('G', 'Never.', ['deadpan, dry, a little too slow, clear', .25], ['flat, bored, looking away, clear', .25]),
  ...L('K', 'World record is thirty seconds.', ['low, dark, full of respect, clear', .35], ['dry, quick, warning, clear', .3], ['raspy, proud, challenging, clear', .4]),
  ...L('T', 'Time me.', ['dead dry, casual, very cool, clear', .25], ['flat, short, bored, clear', .2]),
  ...L('K', 'Locals first!', ['shouting over the water, angry, out of breath, clear', .7], ['barking, territorial, loud, clear', .6]),
  ...L('K', "I've been surfing here for twenty years!", ['shouting while he paddles, out of breath, proud, fast, clear', .65], ['angry, fast, loud over the waves, clear', .7]),
  ...L('JO', 'Sixty, dear.', ['cheerful, brisk, not out of breath at all, clear', .45], ['sweet, superior, quick, clear', .4]),
  // m-foil, "Morning!" (Daniel, 20:17: "Also produce a video why everyone hates foil borders. Take every wave from far away")
  ...L('A', 'Morning!', ['unbearably cheerful, relaxed, passing by, clear', .6], ['friendly, smug, very relaxed, clear', .45], ['bright, singing it a little, clear', .6]),
  ...L('T', 'Finally.', ['dead dry, relieved, quiet, clear', .3], ['tired, slow, hopeful, clear', .35]),
  ...L('Z', 'Where did he take off?', ['amazed, confused, completely sincere, clear', .5], ['puzzled, looking at the horizon, clear', .45]),
  ...L('G', 'Canada.', ['deadpan, dry, flat, clear', .25], ['bored, matter of fact, clear', .2]),
  ...L('T', 'Here. Nobody.', ['dead dry, satisfied, quiet, clear', .3], ['low, slow, sure that he has won, clear', .3])] }] }
