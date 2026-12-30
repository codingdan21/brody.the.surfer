// Voices for five films (Daniel, 30 Dec, 13:29): m-photo, m-dignity, m-two-feet, m-current, m-list
const Z = 'friendly, calm, polite, sincerely happy, completely serious, not a trace of irony, ', DD = 'dead dry, flat, quiet, clear', CT = 'annoyed, dry, controlled, short, clear', GG = 'bone dry, flat, no emotion at all, matter of fact, clear', JJ = 'kind, warm old lady, friendly, clear'
const L = (v, s, ...a) => a.map(([act, feel, speed = 1]) => [v, s, { act, speed, feel }])
export default { nr: 147, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  // just one photo
  ...L('Z', 'Could you take a photo of us?', [Z + 'clear', .4], [Z + 'a little excited, clear', .5]),
  ...L('L', 'Just one!', ['friendly, cheerful, clear', .5], ['sweet, quick, friendly, clear', .4]),
  ...L('T', 'One.', ['very low, dead dry, short, clear', .2], [CT, .4]),
  ...L('L', 'My eyes were closed.', ['friendly, a little sorry, clear', .4], ['matter of fact, friendly, clear', .35]),
  ...L('Z', 'Now jumping!', [Z + 'excited, clear', .5], [Z + 'clear', .4]),
  ...L('L', 'Again!', ['cheerful, clear', .55], ['friendly, strict, clear', .4]),
  ...L('Z', 'Now we film you!', [Z + 'generous, clear', .5], [Z + 'excited, clear', .55]),
  ...L('T', 'Did you get it?', ['out of breath, hopeful, happy, clear', .5], ['dry, hopeful, clear', .4]),
  ...L('Z', 'All of it!', [Z + 'proud, clear', .5], [Z + 'clear', .4]),
  // leaving the water with dignity
  ...L('Z', 'Morning.', [Z + 'clear', .4]), ...L('T', 'Morning.', ['calm, dignified, dry, clear', .3], [DD, .3]),
  ...L('G', "He's nearly out.", [GG, .15, .97], ['dry, calm, clear', .25]),
  ...L('T', 'Lovely day.', ['calm, dignified, dry, clear', .3], [DD, .25]),
  ...L('Z', 'Hello again.', [Z + 'clear', .4], [Z + 'pleased to see him, clear', .5]),
  ...L('Z', 'Mind the leash.', [Z + 'helpful, clear', .4], [Z + 'clear', .35]),
  ...L('T', 'What leash?', [DD, .3], ['calm, dignified, dry, clear', .3], [CT, .35]),
  // it looks small from the beach
  ...L('T', 'Two feet.', [DD, .25], ['bored, dry, like an expert, clear', .3]), ...L('G', 'Boring.', [GG, .15, .97], ['dry, bored, clear', .25]),
  ...L('T', 'Three.', [DD, .25], ['dry, a little less sure, clear', .35]), ...L('T', 'Five.', [DD, .25], ['small, worried, dry, clear', .4]),
  ...L('Z', "It's getting dark.", [Z + 'surprised, clear', .4], [Z + 'clear', .35]),
  ...L('T', 'From the beach it was two feet.', ['small, dry, worried, clear', .4], [DD, .3]),
  ...L('G', 'Whose feet?', [GG, .15, .97], ['dry, calm, clear', .3]),
  ...L('H', 'Two feet.', ['relaxed, bored, clear', .3], ['calm, like an expert, clear', .35]), ...L('L', 'Boring.', ['bored, dry, clear', .3], ['relaxed, bored, clear', .35]),
  // that annoying current
  ...L('G', 'Are we moving?', [GG, .15, .97], ['dry, calm, clear', .3]), ...L('T', 'No.', [DD, .2], ['short, dry, certain, clear', .3], ['very low, dead dry, bored, short, clear', .2]),
  ...L('G', "Where's Dale?", [GG, .15, .97], ['dry, calm, clear', .3]), ...L('T', 'He moved.', [DD, .25], ['dry, certain, clear', .3]),
  ...L('G', 'And the beach?', [GG, .15, .97], ['dry, calm, clear', .3]), ...L('T', 'Also moved.', [DD, .25], ['dry, certain, clear', .3]),
  ...L('G', 'Is that Spain?', [GG, .15, .97], ['dry, calm, clear', .3]), ...L('T', 'Paddle.', ['low, dry, short, urgent, clear', .4], [CT, .45]),
  ...L('JO', 'Morning, dears.', [JJ, .4], ['kind, cheerful, relaxed, clear', .5]),
  ...L('Z', 'Where were you?', [Z + 'curious, clear', .4], [Z + 'clear', .35]), ...L('T', 'Right here.', [DD, .25], ['exhausted, dry, stubborn, clear', .35]),
  // the invite
  ...L('T', "I'm on the list.", ['proud, dry, casual, clear', .35], [DD, .3]), ...L('G', 'Which number?', [GG, .15, .97], ['dry, calm, clear', .3]),
  ...L('T', 'Fifty-seven.', ['proud, dry, casual, clear', .35], [DD, .3]), ...L('T', 'What a shame.', ['dry, relieved, clear', .3], [DD, .25]),
  ...L('I', "You're number forty.", ['official, dry, matter of fact, clear', .3], ['calm, like on the phone, clear', .35]), ...L('I', 'Number twelve.', ['official, dry, matter of fact, clear', .3], ['calm, like on the phone, clear', .35]),
  ...L('I', 'Number three.', ['official, dry, matter of fact, clear', .3], ['calm, like on the phone, clear', .35]), ...L('I', "You're in. Forty feet.", ['official, dry, matter of fact, clear', .3], ['calm, friendly, like on the phone, clear', .4]),
  ...L('T', 'And number two?', ['small, worried, dry, clear', .4], [DD, .3]), ...L('I', 'He has a cold.', ['official, dry, matter of fact, clear', .3], ['calm, like on the phone, clear', .35]),
  ...L('Z', 'Congratulations!', [Z + 'proud of him, clear', .5], [Z + 'clear', .4]),
  ...L('I', 'Number fifty-seven?', ['official, loud, clear', .4], ['official, dry, matter of fact, clear', .3]),
  ...L('JO', 'I could go, dear.', [JJ, .4], ['kind, helpful, modest, clear', .45]), ...L('T', 'Please.', ['small, relieved, quick, clear', .4], [DD, .3]),
] }] }
