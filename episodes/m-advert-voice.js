// only for the voices of m-as-advertised (25 Dec 2026): tools/cbx_todo.py reads the lines here. The film uses the takes that measure best
const say = (who, text, act, o) => [who, text, { act, ...o }]
const AD = 'whispering, extremely slow and deep, deadly serious, as if every word cost a thousand euros, perfume commercial'
const DRY = 'bone dry, flat, no emotion at all, matter of fact, clear'
export default { nr: 9002, kind: 'meme', title: 'voices', caption: '', shots: [{ cam: [[0, 1, 5], [0, 1, 0], 44], lines: [
  say('V', 'Surfing. Pure freedom.', AD, { speed: .92, feel: .35 }),
  say('V', 'Just you. And the ocean.', AD, { speed: .92, feel: .35 }),
  say('V', 'Live in the moment.', AD, { speed: .92, feel: .35 }),
  say('V', 'Endless waves.', AD, { speed: .9, feel: .35 }),
  say('V', 'And one day, the perfect wave.', AD, { speed: .9, feel: .35 }),
  say('V', 'Boogie boarding.', 'the same deep perfume commercial voice, slow, deadly serious, one tiny hesitation before the first word', { speed: .92, feel: .3 }),
  say('V', 'Nineteen ninety-nine.', 'the same deep perfume commercial voice, slow, deadly serious, naming the price as if it were a secret', { speed: .95, feel: .3 }),
  say('T', 'Is there a space?', 'tired, early in the morning, quiet, hopeful but flat, talking out of a car window', { speed: 1, feel: .3 }),
  say('T', "Who's next?", 'polite, a little careful, asking a big silent group', { speed: 1, feel: .35 }),
  say('T', 'Six foot on Thursday.', 'absent-minded, flat, reading it from his phone, not looking up, quietly satisfied', { speed: .98, feel: .3 }),
  say('T', 'They said six foot.', 'flat, disappointed, staring at the horizon, dry, quiet', { speed: .98, feel: .25 }),
  say('T', "That doesn't count.", 'flat, stubborn, a sore loser who stays calm, dry, final', { speed: 1, feel: .3 }),
  say('G', 'There was. In nineteen ninety-eight.', DRY + ', a pause after the first sentence', { speed: .95, feel: .15 }),
  say('G', "Four. I'm standing.", DRY + ', a pause after the first word', { speed: .95, feel: .15 }),
  say('G', "Nobody's counting.", DRY + ', calm, content, the last word on the matter', { speed: .95, feel: .15 }),
  say('Y', 'I love you.', 'tender, sincere, a little nervous, quiet, across a table', { speed: .98, feel: .45 }),
] }] }
