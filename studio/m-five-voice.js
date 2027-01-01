// "That friend who's five minutes away" (m-five-away, 1 Jan 2027). Two takes each, the short ones three, one of them a word longer
const Z = 'friendly, calm, polite, sincerely happy, completely serious, not a trace of irony, ', DD = 'dead dry, flat, quiet, clear', GG = 'bone dry, flat, no emotion at all, matter of fact, clear', G2 = 'dry, calm, clear', GS = 'bone dry, flat, a little sleepy, lying in bed, no emotion at all, clear', EX = 'like an old expert, dry, very sure of himself, clear', TK = 'dry, matter of fact, talking on the phone to a friend, clear', AN = 'annoyed, dry, controlled, clear', LOW = 'very quiet, slow, controlled, clear', N1 = 'telling a true story about a neighbour, dry, relaxed, clear'
const L = (v, s, ...a) => a.map(([act, feel, speed = 1]) => [v, s, { act, speed, feel }])
export default { nr: 154, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...L('N', "Saturday morning. Perfect waves. They're waiting for Gary.", [N1, .35], ['bone dry storyteller, calm, completely serious, clear', .3]),
  ...L('T', "Gary, where are you? It's perfect.", [TK, .4], ['dry, impatient, controlled, talking on the phone, clear', .45]), ...L('G', "I'm five minutes away.", [GS, .15, .97], [G2, .3], [GG, .15, .97]),
  ...L('T', 'You said that an hour ago.', [AN, .4], [TK, .35]), ...L('G', "And it's still true.", [GS, .15, .97], [G2, .3]),
  ...L('Z', "Can't we start without him?", [Z + 'curious, clear', .45], [Z + 'clear', .4]), ...L('T', "He's got our boards.", [DD, .3], [TK, .35]),
  ...L('T', "Why can't I hear the engine?", [AN, .4], ['suspicious, dry, clear', .4]), ...L('G', "I'm not going very fast.", [GS, .15, .97], [G2, .3], [GG, .15, .97]),
  ...L('Z', 'Tell him to watch out for cows.', [Z + 'caring, clear', .45], [Z + 'clear', .4]), ...L('T', 'Watch out for cows.', [DD, .3], [EX, .35]), ...L('G', "I can't see any cows.", [GS, .15, .97], [G2, .3]),
  ...L('T', 'What can you see?', [TK, .35], [AN, .35]), ...L('G', 'I can see the sea.', [GS, .15, .97], [G2, .3]),
  ...L('T', "Good. Then you're close.", [EX, .35], ['relieved, dry, clear', .35]), ...L('G', 'Closer than you think.', [GS, .15, .97], [G2, .3]),
  ...L('T', 'That man has had eleven waves, Gary.', [AN, .4], ['dry, suffering, controlled, clear', .4]), ...L('G', 'That was twelve.', [GS, .15, .97], [G2, .3]), ...L('G', 'No. That was twelve.', [GS, .15, .97]),
  ...L('Z', 'How does he know that?', [Z + 'curious, clear', .45], [Z + 'impressed, clear', .4]), ...L('T', "That's experience.", [EX, .35], [DD, .3]), ...L('T', "That's just experience.", [EX, .35]),
  ...L('T', "What's that noise?", [AN, .35], [TK, .35]), ...L('G', "That's my alarm clock.", [GS, .15, .97], [G2, .3]),
  ...L('T', 'Why is your alarm clock in the van?', [AN, .4], ['suspicious, slow, dry, clear', .4]), ...L('G', "So that I'm not late.", [GS, .15, .97], [G2, .3], [GG, .15, .97]),
  ...L('T', 'Gary. Be honest. Are you still in bed?', [LOW, .35], ['slow, serious, dry, controlled, clear', .4]), ...L('G', 'Yes.', [GS, .15, .97], [G2, .3]), ...L('G', 'Yes, I am.', [GS, .15, .97], [G2, .3]),
  ...L('T', 'I knew it. And where is the bed?', [AN, .4], [EX, .35]), ...L('G', "It's in the van.", [GS, .15, .97], [G2, .3]),
  ...L('T', 'And where is the van?', [LOW, .35], [AN, .4]), ...L('G', 'Turn round.', [GG, .15, .97]), ...L('G', 'Turn round, Brody.', [GS, .15, .97], [G2, .3]),
  ...L('Z', "Oh, good. He's early.", [Z + 'delighted, clear', .5], [Z + 'clear', .45]), ...L('T', "Gary. That's ten feet.", [LOW, .35], [DD, .3]), ...L('G', "I told you. I'm not going very fast.", [GG, .15, .97], [G2, .3]),
] }] }
