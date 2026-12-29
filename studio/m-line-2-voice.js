// "Please wait your turn": Brody's "A wave." again (Daniel, 29 Dec, 22:45: "When Brody says a wave it sounds strange"). Very short lines come out sung; a little longer or lower is better
const L = (v, s, ...a) => a.map(([act, feel, speed = 1]) => [v, s, { act, speed, feel }])
export default { nr: 146, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...L('T', 'A wave.', ['very low, dead dry, bored, short, clear', .15], ['low, tired, matter of fact, clear', .2], ['deep voice, flat, quick, clear', .4]),
  ...L('T', 'Just a wave.', ['dead dry, flat, quiet, clear', .3], ['very low, dead dry, bored, short, clear', .2], ['low, tired, matter of fact, clear', .35]),
  ...L('T', 'Just the wave.', ['dead dry, flat, quiet, clear', .3], ['low, tired, matter of fact, clear', .35]),
  ...L('T', 'The next wave.', ['dead dry, flat, quiet, clear', .3], ['calm, a little superior, like an expert', .3]),
  ...L('T', "I'm having a wave.", ['dead dry, flat, quiet, clear', .3], ['low, tired, matter of fact, clear', .3]),
] }] }
