// only for second takes of m-in-my-dreams (25 Dec 2026): tools/cbx_todo.py reads the lines here, the clearest one goes into the film
const say = (who, text, act, o) => [who, text, { act, ...o }]
export default { nr: 9002, kind: 'meme', title: 'voices', caption: '', shots: [{ cam: [[0, 1, 5], [0, 1, 0], 44], lines: [
  say('T', "That doesn't count.", 'calm and stubborn, dry, every word clearly pronounced, a strong clear TH at the start of the first word, stress on the last word', { speed: .95, feel: .3 }),
  say('T', "No. That doesn't count.", 'dry, flat, first a short no, then calmly and clearly, stress on count, a sore loser who stays polite', { speed: .97, feel: .3 }),
  say('T', "That does not count.", 'dry, flat, very clear, like a referee, calm, stress on not', { speed: .97, feel: .3 }),
  say('T', 'Living in the moment.', 'soft, dreamy, slow, deeply moved by himself, every word clear, a full voiced L at the start', { speed: .92, feel: .35 }),
  say('T', 'The perfect wave.', 'soft, dreamy, slow, deeply moved by himself, every word clear, the last word long and voiced', { speed: .9, feel: .35 }),
] }] }
