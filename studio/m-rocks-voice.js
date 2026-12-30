// "Dale borrows a board" (m-rocks, script 6b, Daniel 30 Dec 15:29: "The narrator is doing too much": one line)
const Z = 'friendly, calm, polite, sincerely happy, completely serious, not a trace of irony, ', DD = 'dead dry, flat, quiet, clear', GG = 'bone dry, flat, no emotion at all, matter of fact, clear', G2 = 'dry, calm, clear', EX = 'like an old expert, dry, very sure of himself, clear', TK = 'dry, matter of fact, talking to a friend, clear', AN = 'annoyed, dry, controlled, clear', LOW = 'very quiet, slow, controlled, clear'
const L = (v, s, ...a) => a.map(([act, feel, speed = 1]) => [v, s, { act, speed, feel }])
export default { nr: 152, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...L('N', "This is Dale. That's not his board.", ['bone dry storyteller, calm, completely serious, clear', .3], ['telling a true story about a neighbour, dry, relaxed, clear', .35], ['telling a true story about a neighbour, dry, relaxed, clear', .3, 1.05]),
  ...L('T', "I've seen shipwrecks with more style.", [DD, .3], [EX, .35], [TK, .35]), ...L('G', 'Brody. That board.', [GG, .15, .97], [G2, .3]), ...L('T', 'Not now, Gary.', [DD, .3], [AN, .35]),
  ...L('Z', "Morning! It's stuck. What should I do?", [Z + 'clear', .5], [Z + 'a little worried, clear', .45]), ...L('G', 'Brody, that board is...', [GG, .15, .97], [G2, .3]), ...L('T', "Not now. Somebody's asking me something.", [AN, .4], [EX, .35]),
  ...L('T', 'You have to pull harder.', [EX, .35], [TK, .35]), ...L('Z', 'Something fell off.', [Z + 'clear', .4], [Z + 'curious, clear', .45]), ...L('T', "That's just a fin. You've got two more.", [EX, .35], [TK, .35], [DD, .3]),
  ...L('Z', 'And now?', [Z + 'curious, clear', .45]), ...L('Z', 'They are all gone now.', [Z + 'clear', .4], [Z + 'helpful, clear', .4]), ...L('T', "Good. Now it's lighter.", [EX, .35], [TK, .35], [DD, .3]),
  ...L('T', 'Who even buys a board like that?', [DD, .3], [TK, .35]), ...L('G', "You'd be surprised.", [GG, .15, .97], [G2, .3]),
  ...L('Z', "It's stuck again.", [Z + 'clear', .4], [Z + 'a little sorry, clear', .4]), ...L('T', "Don't move. I'm coming over.", [EX, .35], [TK, .35]),
  ...L('Z', 'Is there a better way?', [Z + 'curious, clear', .45], [Z + 'clear', .4]), ...L('T', "No. There isn't.", ['in pain, controlled, dry, through his teeth, clear', .4], [DD, .3]), ...L('T', "You have to show it who's boss.", [EX, .35], ['exhausted, dry, stubborn, clear', .35]),
  ...L('Z', 'Oh. Now there are two.', [Z + 'surprised, clear', .4], [Z + 'pleased, clear', .45]), ...L('T', 'Where did you get this board?', [LOW, .3], [DD, .3]),
  ...L('Z', 'It was standing by a van. There was a note on it.', [Z + 'clear', .4], [Z + 'telling a nice story, clear', .45]), ...L('T', 'What did the note say?', [LOW, .3], [DD, .3]),
  ...L('Z', 'Do not touch.', [Z + 'reading it out, clear', .4], [Z + 'clear', .4]), ...L('Z', 'So I pulled it.', [Z + 'proud, clear', .45], [Z + 'clear', .4]), ...L('G', 'I did try to tell you.', [GG, .15, .97], [G2, .3]), ...L('G', 'I did try.', [G2, .3]),
] }] }
