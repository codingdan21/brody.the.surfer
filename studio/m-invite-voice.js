// "Invited to surf 40-foot waves" (m-invite, draft 3, 31 Dec 2026): all 29 lines, two takes each. The short ones three, one of them a word longer (studio/production.md: lines of one or two words come out sung)
const Z = 'friendly, calm, polite, sincerely happy, completely serious, not a trace of irony, ', DD = 'dead dry, flat, quiet, clear', GG = 'bone dry, flat, no emotion at all, matter of fact, clear', G2 = 'dry, calm, clear', EX = 'like an old expert, dry, very sure of himself, clear', TK = 'dry, matter of fact, talking to a friend, clear', AN = 'annoyed, dry, controlled, clear', LOW = 'very quiet, slow, controlled, clear'
const L = (v, s, ...a) => a.map(([act, feel, speed = 1]) => [v, s, { act, speed, feel }])
export default { nr: 153, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...L('G', 'Hawaii invited you. Forty-foot waves.', [GG, .15, .97], ['dry, reading out a letter like an electricity bill, clear', .25]), ...L('T', "What if it's thirty-nine?", ['quick, casual, a little too casual, dry, clear', .35], [TK, .35]),
  ...L('G', 'Then they cancel it.', [GG, .15, .97], [G2, .3]), ...L('T', "So there's hope.", ['relieved, quiet, dry, talking to himself, clear', .35], [DD, .3]),
  ...L('G', 'Why did they pick you?', [GG, .15, .97], ['dry, honestly curious, calm, clear', .3]), ...L('T', 'I sent them a photo.', ['a little proud, dry, clear', .35], [EX, .35]),
  ...L('G', 'A photo of you?', [GG, .15, .97], [G2, .3]), ...L('T', 'Of a wave.', [DD, .3], ['a little smaller, dry, honest, clear', .3]), ...L('T', 'It was of a wave.', [DD, .3]),
  ...L('G', "So you're going.", [GG, .15, .97], [G2, .3]), ...L('T', 'Have you seen that wave?', ['low, serious, dry, clear', .35], [AN, .35]),
  ...L('G', 'On your photo.', [GG, .15, .97], [G2, .3]), ...L('G', 'Only on your photo.', [GG, .15, .97]),
  ...L('Z', "It's rude not to answer. Are you Brody?", [Z + 'like a neighbour with a parcel, clear', .4], [Z + 'clear', .45]), ...L('T', 'Yes. Why?', [AN, .35], ['short, busy, not interested, dry, clear', .3]), ...L('T', 'Yes, I am. Why?', [AN, .35]),
  ...L('Z', 'Fish or chicken?', [Z + 'like a waiter, clear', .4], [Z + 'curious, clear', .45]), ...L('T', 'Chicken.', [DD, .3], ['casual, thinking of lunch, dry, clear', .3]), ...L('T', 'Chicken, please.', ['casual, thinking of lunch, dry, clear', .3]),
  ...L('G', "Tell Hawaii it's your knee.", [GG, .15, .97], ['dry, helpful, calm, clear', .3]), ...L('T', 'You mean like this?', [TK, .35], ['serious, concentrating, dry, clear', .35]),
  ...L('G', "That's both knees.", [GG, .15, .97], ['dry, like a doctor, calm, clear', .25]), ...L('Z', 'Are you fit and healthy?', [Z + 'filling in a form, clear', .4], [Z + 'clear', .45]),
  ...L('T', 'Like a horse.', ['proud, instantly, very sure of himself, dry, clear', .4], [EX, .35]), ...L('Z', 'Are you bringing anybody?', [Z + 'curious, clear', .45], [Z + 'filling in a form, clear', .4]),
  ...L('T', 'If I go, Gary goes.', [DD, .3], ['dry, a small revenge, very sure of himself, clear', .35]), ...L('G', "I've got a thing that day.", ['dry, a little too quick, calm, clear', .3], [GG, .15, .97]),
  ...L('T', 'Nobody knows which day.', [DD, .3], [TK, .35]), ...L('G', "It's a long thing.", [GG, .15, .97], [G2, .3]),
  ...L('T', 'What was that?', [LOW, .3], [DD, .3]), ...L('Z', 'Your answer.', [Z + 'proud, clear', .45], [Z + 'clear', .4]), ...L('Z', 'That was your answer.', [Z + 'proud, clear', .45]),
  ...L('T', 'What did I say?', [LOW, .3], ['very quiet, afraid of the answer, dry, clear', .35]), ...L('Z', 'Yes. With Gary. And chicken.', [Z + 'reading out good news, clear', .45], [Z + 'proud, clear', .5]),
] }] }
