// m-rocks, script 4 (Daniel, 30 Dec, 15:10)
const Z = 'friendly, calm, polite, sincerely happy, completely serious, not a trace of irony, ', DD = 'dead dry, flat, quiet, clear', GG = 'bone dry, flat, no emotion at all, matter of fact, clear', AN = 'annoyed, dry, controlled, clear', EX = 'like an old expert, dry, very sure of himself, clear', KK = 'low, dark, very serious, clear', N1 = 'bone dry storyteller, calm, completely serious, clear', N2 = 'telling a true story about a neighbour, dry, relaxed, clear', G2 = 'dry, calm, clear'
const L = (v, s, ...a) => a.map(([act, feel, speed = 1]) => [v, s, { act, speed, feel }])
export default { nr: 152, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  // the narrator (Daniel, 30 Dec, 15:11: "Add a narrator voice like bau ronny.")
  ...L('N', "This is Dale. Dale can't surf. Nobody has told him yet.", [N1, .3], [N2, .35], [N2, .3, 1.05]), ...L('N', 'This is Brody. He knows everything about surfing. Mostly from the beach.', [N1, .3], [N2, .35]),
  ...L('N', "Gary is counting something. We'll get to that.", [N1, .3], [N2, .35]), ...L('N', 'This man has guarded these rocks for twenty years. Nobody has ever wanted them.', [N1, .3], [N2, .35]),
  ...L('N', 'Brody decides to sit down.', [N1, .3], [N2, .35]), ...L('N', 'On a sea urchin.', [N1, .3], [N2, .35]), ...L('N', "Dale doesn't know how hard this is. So it isn't.", [N1, .3], [N2, .35]),
  ...L('N', 'Brody decides to leave with dignity.', [N1, .3], [N2, .35]), ...L('N', 'He leaves without it.', [N1, .3], [N2, .35]),
  ...L('T', "Please tell me that's not a surfboard.", [DD, .3], ['quiet, in pain, dry, clear', .4], [AN, .4]), ...L('G', 'Not for long.', [GG, .15, .97], [G2, .3]),
  ...L('Z', 'Morning! He can walk.', [Z + 'clear', .5], [Z + 'cheerful, clear', .55]), ...L('K', 'Stop. Locals only.', [KK, .35], ['deep, slow, threatening, clear', .4]),
  ...L('Z', "I'm a local. Just not here.", [Z + 'clear', .4], [Z + 'proud, clear', .45]), ...L('T', 'Let him try. He looks like a deckchair.', [DD, .3], [EX, .35]), ...L('Z', 'Thank you. How do you get in?', [Z + 'clear', .4], [Z + 'curious, clear', .45]),
  ...L('T', 'It took me eleven years to learn this.', [EX, .35], [DD, .3]), ...L('G', 'Twelve. One was hospital.', [GG, .15, .97], [G2, .3]),
  ...L('T', 'You read the rock. You become the rock.', [EX, .35], ['slow, wise, very serious, clear', .4], [DD, .3]), ...L('G', "That's forty-one.", [GG, .15, .97], [G2, .3]),
  ...L('Z', 'What is he counting?', [Z + 'curious, clear', .45], [Z + 'clear', .4]), ...L('T', "He's counting waves.", ['in pain, controlled, dry, through his teeth, clear', .4], [DD, .3]), ...L('G', "No, I'm not. Pick a number.", [GG, .15, .97], [G2, .3]),
  ...L('Z', "Forty-four. That's my shoe size.", [Z + 'proud, clear', .45], [Z + 'clear', .4]), ...L('G', 'And forty-two.', [GG, .15, .97], [G2, .3]),
  ...L('Z', 'We have a field like this. The cows just walk across.', [Z + 'clear', .4], [Z + 'telling a nice story, clear', .45]), ...L('T', 'This is not for cows!', [AN, .5], ['offended, rough, loud, clear', .6]), ...L('Z', 'Two of them are blind.', [Z + 'clear', .4], [Z + 'proud, clear', .45]),
  ...L('G', "That's forty-three.", [GG, .15, .97], [G2, .3]), ...L('T', "He can't do that. Locals only!", [AN, .5], ['offended, rough, loud, clear', .55]), ...L('K', "He's a local.", [KK, .35], ['deep, slow, certain, clear', .35]),
  ...L('Z', 'That was lovely. I took the stairs back.', [Z + 'clear', .45], [Z + 'out of breath, very happy, clear', .5]), ...L('T', 'What stairs?', [DD, .3], ['very quiet, slow, controlled, clear', .3], [AN, .4]), ...L('K', 'Nobody ever asked.', [KK, .35], ['deep, slow, certain, clear', .35]),
  ...L('G', "And that's forty-four.", [GG, .15, .97], [G2, .3]), ...L('Z', "Oh. What's that for?", [Z + 'surprised, clear', .4], [Z + 'curious, clear', .45]), ...L('G', 'Shoe size.', [GG, .15, .97], [G2, .3]), ...L('G', 'For the shoe size.', [G2, .3]),
] }] }
