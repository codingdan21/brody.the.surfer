// only for the voices of m-nice-sponge (25 Dec 2026): tools/cbx_todo.py reads the lines here, the film itself has none, its sound is mixed by hand
const say = (who, text, act, o) => [who, text, { act, ...o }]
export default { nr: 9001, kind: 'meme', title: 'voices', caption: '', shots: [{ cam: [[0, 1, 5], [0, 1, 0], 44], lines: [
  say('T', 'Gary! Nice sponge!', 'shouting happily across a wave to his friend, mocking and laughing at him, hugely amused by himself, quick, every word clear, a long open O in the last word', { speed: 1.02, feal: .7, feel: .7, loud: 1.1 }),
  say('T', 'Hey Gary! Nice sponge, mate!', 'cocky surfer teasing his friend across the water, grinning, bursting with laughter, quick and clear', { speed: 1.02, feel: .75, loud: 1.1 }),
  say('G', 'Nice board.', 'bone dry, flat, completely unimpressed, with a tiny quiet satisfaction, slow and clear', { speed: .94, feel: .2, loud: .95 }),
  say('G', 'Nice board.', 'deadpan, low, taking all the time in the world, as if he were commenting on the weather, clear', { speed: .9, feel: .15, loud: .95 }),
] }] }
