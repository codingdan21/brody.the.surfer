// m-rocks, second script (Daniel, 30 Dec, 14:53: more plot twist, more story, more stupidity that is hard to watch, more insulting, rough, made-up words and cussing)
const Z = 'friendly, calm, polite, sincerely happy, completely serious, not a trace of irony, ', DD = 'dead dry, flat, quiet, clear', GG = 'bone dry, flat, no emotion at all, matter of fact, clear', AN = 'annoyed, rough, insulting, dry, clear', EX = 'like an old expert, dry, very sure of himself, clear', OU = 'loud, sudden pain, furious, rough, clear'
const L = (v, s, ...a) => a.map(([act, feel, speed = 1]) => [v, s, { act, speed, feel }])
export default { nr: 152, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...L('T', 'What is that noise?', [AN, .4], [DD, .3]), ...L('G', 'Somebody is murdering a surfboard.', [GG, .15, .97], ['dry, calm, clear', .3]),
  ...L('Z', 'Morning! Is this the entrance?', [Z + 'clear', .5]), ...L('T', 'Pick that board up, you walking circus tent!', [AN, .55], ['furious, rough, loud, clear', .65]), ...L('Z', 'He likes to walk.', [Z + 'clear', .4]),
  ...L('T', "This is the most dangerous entry on the whole coast. One wrong step and you're cat food.", [EX, .35], [DD, .3]), ...L('Z', 'And how do you do it?', [Z + 'curious, clear', .45]), ...L('T', 'Watch and learn, you soggy pretzel.', [EX, .4], [AN, .45]),
  ...L('T', 'Motherflounder!', [OU, .8], ['shouting in pain, rough, clear', .7], ['furious, rough, loud, clear', .65]), ...L('Z', 'Is that part of it?', [Z + 'curious, clear', .45]), ...L('T', "Of course it's part of it.", ['in pain, controlled, dry, through his teeth, clear', .4], [DD, .3]),
  ...L('Z', 'Step one. Motherflounder.', [Z + 'learning it by heart, clear', .4], [Z + 'clear', .4]),
  ...L('G', "There's an urchin in your foot.", [GG, .15, .97], ['dry, calm, clear', .3]), ...L('T', 'I know where my urchin is, you moustache on legs!', [AN, .55], ['furious, rough, loud, clear', .65]),
  ...L('Z', 'Do I bring my own, or do I get one here?', [Z + 'curious, clear', .45], [Z + 'clear', .4]), ...L('G', 'You get one here.', [GG, .15, .97], ['dry, calm, clear', .3]),
  ...L('T', 'Holy crabsack.', ['in pain, controlled, dry, through his teeth, clear', .4], [DD, .3], [OU, .6]), ...L('Z', 'Step three. Holy crabsack.', [Z + 'learning it by heart, clear', .4]),
  ...L('T', 'And now you wait for the right moment.', [EX, .35], ['exhausted, dry, stubborn, clear', .35]), ...L('G', 'Was that the moment?', [GG, .15, .97], ['dry, calm, clear', .3]), ...L('T', 'Shut your clam hole, Gary.', [AN, .5], ['exhausted, rough, dry, clear', .4]),
  ...L('Z', "Thank you. I think I've got it.", [Z + 'clear', .45]), ...L('Z', 'Motherflounder!', [Z + 'loud and clear, like a polite greeting', .5], [Z + 'proud, clear', .5]), ...L('Z', 'Thank you.', [Z + 'clear', .4]), ...L('Z', 'Holy crabsack!', [Z + 'loud and clear, like a polite greeting', .5]),
  ...L('G', 'He had it in the right order.', [GG, .15, .97], ['dry, calm, clear', .3]), ...L('T', 'I hate that kelp-licking cabbage.', [AN, .45], [DD, .35]),
  ...L('JO', "Morning, boys. What's wrong with the stairs?", ['kind, warm old lady, friendly, clear', .4], ['kind, cheerful, relaxed, clear', .5]),
  ...L('T', 'You knew there were stairs?', ['very quiet, slow, controlled, clear', .3], [DD, .3]), ...L('G', 'You said watch and learn.', [GG, .15, .97], ['dry, calm, clear', .3]), ...L('Z', "That's step one!", [Z + 'proud, calling from far away, clear', .55], [Z + 'excited, clear', .5]),
] }] }
