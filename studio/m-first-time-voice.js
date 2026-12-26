// only the voices for "First time surfing" (Daniel, 26 Dec 2026, 16:26: "Yes start filming"). Two takes each
const T1 = 'patient surf teacher, friendly, casual, natural, clear', T2 = 'relaxed, a bit dry, like he says it every day, clear', Z1 = 'calm, polite, completely serious, states a plain fact, natural, clear', Z2 = 'warm, unhurried, sincere, a little proud, never joking, clear'
const two = (w, s, a, b, f = [.4, .5]) => [[w, s, { act: a, speed: 1, feel: f[0] }], [w, s, { act: b, speed: 1, feel: f[1] }]]
export default { nr: 137, hook: '', title: 'voices', caption: '', comment: '', tags: [], shots: [{ music: null, set: 'none', time: 'dawn', cam: [[0, 1, 5], [0, 1, 0], 44], tick() {}, lines: [
  ...two('T', 'Leash on your back foot.', T1, T2),
  ...two('Z', "They're next to each other.", Z1, 'puzzled but polite, slow, looks down at his own feet, serious, clear', [.35, .45]),
  ...two('T', 'Did you wax?', T1, T2),
  ...two('Z', 'Yes. It hurt.', Z1, 'honest, a little brave about it, serious, a short pause between the two sentences, clear', [.35, .45]),
  ...two('T', 'Paddle! Paddle! Paddle!', 'shouting across the water, urgent, excited, natural, clear', 'loud, fast, urgent, outdoors, clear', [.7, .85]),
  ...two('Z', "I didn't bring one.", Z1, 'apologetic, calm, polite, serious, clear', [.35, .45]),
  ...two('T', 'Stand up! Stand up!', 'shouting across the water, urgent, excited, natural, clear', 'loud, fast, urgent, outdoors, clear', [.7, .85]),
  ...two('Z', "I'm standing.", Z2, 'proud, calm, reports that the job is done, serious, clear', [.35, .45]),
  ...two('T', 'Just look where you want to go.', 'very tired, patient to the end, quiet, slow, natural, clear', 'exhausted, flat, almost gives up, clear', [.4, .5]),
  ...two('Z', 'One vanilla, please.', Z2, 'polite, content, ordinary, as in a shop, clear', [.35, .45]),
  ...two('T', 'How did you do that?', 'out of breath, stunned, quiet, natural, clear', 'amazed, out of breath, serious, clear', [.5, .6]),
  ...two('Z', 'I looked where I wanted to go.', Z1, Z2, [.35, .45]),
  ...two('Z', 'Make it two.', Z2, 'dry, kind, turns back to the counter, matter of fact, clear', [.35, .45]),
] }] }
