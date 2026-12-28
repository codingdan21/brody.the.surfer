// voices for "Can you make it longer?" (28 Dec 2026, Daniel, 12:47: "produce one video that is really close to the cutting, story telling, puns, stereotypes, dialogue to bau ronny"). Own story, own jokes. Takes stand next to each other; the chosen one goes into the episode with exactly the same act
const D1 = 'dead dry, completely flat, no emotion at all, quiet, matter of fact, clear', D2 = 'deadpan, tired craftsman who has seen everything, slow, monotone, clear', DQ = 'dry, short question, like a police interview, quiet, clear', D3 = 'dry, tired, slightly annoyed, natural, talking to a customer, clear'
const G1 = 'bone dry, flat, no emotion at all, matter of fact, clear', G2 = 'dry, calm, completely serious, like a man reading out a timetable, every word easy to understand'
const S1 = 'warm, happy, very polite, sincere, talking to a craftsman, natural, clear', S2 = 'proud, friendly, sincere, natural, clear', S3 = 'calm, kind, matter of fact, sincere, explaining something simple, clear'
const l = (v, s, act, feel) => [v, s, { act, speed: 1, feel }], T = (s, ...a) => (a.length ? a : [[D1, .2], [D2, .3], [D3, .3]]).map(([x, f]) => l('T', s, x, f)), G = (s, ...a) => (a.length ? a : [[G1, .15], [G2, .15], [G1, .25]]).map(([x, f]) => l('G', s, x, f)), Z = (s, ...a) => (a.length ? a : [[S1, .4], [S3, .35], [S2, .4]]).map(([x, f]) => l('Z', s, x, f)), Q = [[DQ, .2], [D3, .3], [D1, .2]]
export default { nr: 149, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...G('The customer brought his own board.'), ...T('Where?', ...Q), ...G('Under his arm.'), ...T("That's a bookmark."),
  ...Z('Can you make it longer?'), ...T('Longer.', ...Q), ...Z("It's five foot six. I'm six foot two."), ...Z("There's eight inches missing."), ...G('He did the math.'),
  ...T('How many liters?', ...Q), ...Z('It came empty.'), ...T("That's for the liters."), ...Z('Is he all right?'), ...G('Sensitive skin.'),
  ...T('What do you weigh?', ...Q), ...Z('Before or after breakfast?'), ...T('After.', ...Q), ...Z('Two twenty.'), ...T('It carries one thirty.'), ...Z("Then I'll skip breakfast."), ...G('And a leg.'), ...T("That's for the breakfast."),
  ...T('Where are the fins?', ...Q), ...Z('I took them off. They were sharp.'), ...T("That's for the fins."), ...T('Can you surf?', ...Q), ...Z("I've watched two hundred videos."), ...G("I've watched the moon landing."), ...Z('Then you know what I mean.'), ...T('Show me.'),
  ...Z('It works!'), ...G('What does?'), ...T('Like a fridge on a popsicle stick.'),
  ...T('Who sold you that?', ...Q), ...Z('A nice man. Blond. Little bun.'), ...Z('White stuff on his nose.'), ...T("It's a very good board."), ...Z('So can you make it longer?'), ...T('Fifty an inch.'), ...Z("That's fair."),
  ...Z('Can you make it shorter?'),
] }] }
