// "Please wait your turn" (29 Dec 2026; Daniel, 21:50: "Now produce one exactly like 2miles of empty beach. Use the same rule, standard, and setting and prompts"). The directions for the voices are the ones of m-empty-beach
const Z = 'friendly, calm, polite, sincerely happy, completely serious, not a trace of irony, '
const L = (v, s, ...a) => a.map(([act, feel, speed = 1]) => [v, s, { act, speed, feel }])
export default { nr: 146, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...L('Z', 'Morning. Is this the line?', [Z + 'like a man in a bakery', .4], [Z + 'curious, clear', .35]),
  ...L('T', "There's nobody here.", ['quiet, controlled, trying to stay polite, dry', .35], ['dead dry, flat, quiet, clear', .3]),
  ...L('Z', "Good. Then I'm second.", [Z + 'as if this explained everything', .35], [Z + 'content, clear', .4]),
  ...L('Z', 'What are you having?', [Z + 'curious, quiet, like a neighbour in a bakery', .35], [Z + 'really interested', .4]),
  ...L('T', 'A wave.', ['calm, a little superior, like an expert', .3], ['dead dry, flat, quiet, clear', .25]),
  ...L('Z', 'Two, please.', [Z + 'ordering at a counter, clear', .4], [Z + 'calling to the waiter, clear', .5]),
  ...L('Z', "Excuse me. I think you're next.", [Z + 'helpful', .35], [Z + 'kind, a little excited for him, clear', .45]),
  ...L('T', 'What?', ['short, irritated, half asleep, clear', .35], ['annoyed, dry, short, clear', .45]),
  ...L('Z', 'You missed your turn.', [Z + 'sorry for him', .35], [Z + 'matter of fact, clear', .3]),
  ...L('Z', 'Back of the line.', [Z + 'polite but firm', .35], ['polite, controlled, dead serious, slow and clear, like a regular in his pub', .4]),
  ...L('G', "Who's last?", ['bone dry, flat, no emotion at all, matter of fact, clear', .15, .97], ['dry, calm, clear, every word easy to understand', .25]),
  ...L('T', 'Me.', ['very small, dry, defeated, one short word', .25, .95], ['dead dry, flat, quiet, clear', .3]),
  ...L('L', 'I only want one. Can I go first?', ['calm, matter of fact, friendly, in a hurry, clear', .35], ['friendly, relaxed, certain, conversational, clear', .4]),
  ...L('Z', 'Of course.', [Z + 'generous', .4], [Z + 'clear', .35]),
  ...L('I', "I'm with her.", ['dry, matter of fact, like an expert, clear', .3], ['quick, casual, not looking at anybody, clear', .35]),
  ...L('H', 'Hi. Is this the line?', ['friendly, polite, calm, clear', .4], ['friendly, polite, calm, a little shy, clear', .4]),
  ...L('T', 'Back of the line.', ['annoyed, dry, controlled, like explaining it to a child, clear', .45], ['dead dry, strict, flat, quiet, clear', .3]),
  ...L('Z', 'Next!', [Z + 'calling out loud over the water, clear', .55], ['loud, friendly, like a man behind a counter, clear', .6]),
  ...L('T', 'One wave, please.', ['polite, tired, hopeful, quiet, clear', .35], ['calm, dry, finally his turn, clear', .3]),
  ...L('Z', 'Sold out.', [Z + 'sorry, matter of fact, clear', .3], [Z + 'polite, final, clear', .35]),
  ...L('T', 'When do you open?', ['dead dry, flat, quiet, clear', .3], ['polite, controlled, very tired, clear', .4]),
  ...L('Z', 'Six a.m.', [Z + 'clear', .35], [Z + 'proud, clear', .4]),
] }] }
