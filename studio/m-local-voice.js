// "The local" (29 Dec 2026; Daniel, 14:04: "Also produce one with a really random plot twist in the end. Almost brain rot" 14:05 about "Can you watch my board?" (the board lives a whole life): "Nah that's weird, not funny" 14:06: "Instagram works like this: something unexpected is funny. You think too much")
const l = (v, s, act, feel) => [v, s, { act, speed: 1, feel }]
const L = (v, s, ...a) => a.map(([x, f]) => l(v, s, x, f))
const R1 = 'dead dry, tired, polite, very slow, a very old man who has said this many times, clear', R2 = 'flat, matter of fact, bored, deep, clear', R3 = 'quiet, proud, serious, deep, slow, clear'
const C1 = 'dead dry, casual, hiding that he is embarrassed, clear', C2 = 'flat, short, as if he never wanted it, clear', C3 = 'offended, dignified, quiet, clear'
export default { nr: 142, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...L('A', "I've been surfing here for twenty years.", ['proud, slow, territorial, unfriendly, completely serious, clear', .4], ['dry, warning, self-important, leaning in, clear', .3], ['loud, proud, offended by strangers, clear', .5]),
  ...L('G', 'Thirty.', ['deadpan, bored, dry, clear', .25], ['flat, short, not even looking, clear', .3]),
  ...L('JO', 'Sixty.', ['cheerful, brisk, completely matter of fact, clear', .4], ['dry, calm, sweet and superior, clear', .35]),
  ...L('S', 'Sixty-six million.', [R1, .3], [R2, .25], [R3, .35]), ...L('V', 'Sixty-six million.', [R1, .3], [R2, .25], [R3, .35]),
  ...L('T', 'Your wave.', ['quiet, respectful, dead serious, dry, clear', .3], ['low, flat, immediate, clear', .3]),
  ...L('S', 'Closeout.', [C1, .3], [C2, .25], [C3, .35]), ...L('V', 'Closeout.', [C1, .3], [C2, .25], [C3, .35]),
  ...L('G', 'Yeah. Closeout.', ['deadpan, dry, loyal, clear', .25], ['flat, tired, clear', .3])] }] }
