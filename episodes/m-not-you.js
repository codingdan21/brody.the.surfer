import { props, T, mix, ease, clamp } from '../web/world.js'
import { dude, kevin } from '../web/travel.js'
import { gent, suitP } from '../web/people.js'
// DRAFT, 23 Dec 2026: "Not You" (studio/scripts/m-not-you.md). Finished: the first picture and all 27 spoken lines, ready to be voiced. Every other shot is a placeholder. Not a film yet: do not film or post.
// Three in a line (positions by the consultant): Gary (near, from behind) -> Brody -> the shark behind him. 0.0 Gary waves, 0.3 the shark's fin answers, 1.0 Brody thinks it was for him.
// THE ARM: always the LEFT one, upper arm out to the side, elbow bent, forearm up, small waggle. Never straight, never to the front.
const V = (x, y, z) => new T.Vector3(x, y, z)
const ARM = (k, a = .16) => [.12, 2.42 + k * a * .3, 0, -.62 + k * a * 1.9]
const beat = t => Math.sin(t * 8.5)          // Gary and the shark wave in the SAME rhythm: that is what ties the two together
const headOf = f => f.head.getWorldPosition(V(0, 0, 0))
const G0 = [.45, 1.25], B0 = [.05, -1.5], S0 = [-.6, -4.4]
const yawTo = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1])
// an OPEN hand, five spread fingers: the normal hand of our figures looks like a raised fist from far away, and that would be another film
const open5 = (w, f, side, c, k = 1.25) => { const h = f.j['h' + side], g = new T.Group(), m = new T.MeshStandardMaterial({ color: c, roughness: .75 }), s = side === 'L' ? 1 : -1
  const palm = new T.Mesh(new T.SphereGeometry(.07, 18, 14), m); palm.scale.set(1, 1.05, .5); palm.position.y = -.05; g.add(palm)
  for (let i = 0; i < 5; i++) { const a = i < 4 ? (i - 1.5) * .3 : -s * 1.15, l = i < 4 ? .1 : .07, q = new T.Mesh(new T.CapsuleGeometry(.0185, l, 6, 10), m); q.position.set(Math.sin(a) * (i < 4 ? .125 : .09), -.05 - Math.cos(a) * (i < 4 ? .125 : .09), 0); q.rotation.z = a; g.add(q) }
  g.traverse(o => { o.castShadow = true }); g.scale.setScalar(k); h.children.forEach(o => { o.visible = false }); h.add(g); w.temp.push(g); return g }
// Brody can only talk or close his mouth. For this film he gets a grin: white teeth in a half moon
const grin = w => { const g = new T.Group(), M = c => new T.MeshStandardMaterial({ color: c, roughness: .4 }); const sh = new T.Shape(); sh.absarc(0, 0, .092, Math.PI, Math.PI * 2, false); sh.closePath()
  const t = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: .02, bevelEnabled: true, bevelSize: .006, bevelThickness: .006, curveSegments: 24 }), M('#ffffff')); t.scale.y = .72; const l = new T.Mesh(new T.TorusGeometry(.096, .011, 8, 30, Math.PI), M('#b5654f')); l.rotation.z = Math.PI; l.scale.y = .76; g.add(t, l); g.position.set(0, -.135, .235); g.rotation.x = .3; w.T.head.add(g); w.temp.push(g); return g }
const first = w => { w.swell = .03; w.stand(w.G, ...G0).mood('dry'); w.stand(w.T, ...B0).mood('normal'); w.carry(w.T, kevin(1), 'R'); open5(w, w.T, 'L', '#efb487', 1.5); open5(w, w.G, 'R', '#f4bda2', 1.35); w.gr = grin(w)
  const s = w.sh = w.say.S = w.add(props.shark(), S0[0], -.5, S0[1]); s.scale.setScalar(1.1); w.G.want.aR = ARM(0) }
const tickFirst = (w, t, s) => { const k = beat(t), up = t > 1.0
  w.G.root.rotation.y = yawTo(G0, S0); w.G.want.aR = ARM(k); w.G.look(V(S0[0], 1.4, S0[1]))
  w.T.root.rotation.y = yawTo(B0, [.2, 6]); w.T.look(headOf(w.G)); w.T.moodWant = t > .5 ? [.05, -.02, .12] : [0, 0, .18]; if (up) w.T.want.aL = [.12, 2.3 + Math.sin(t * 17) * .08, 0, -.72 + Math.sin(t * 17) * .42]
  const talk = s.L[1] && t > s.L[1].start - .05 && t < s.L[1].end; w.gr.visible = t > .5 && !talk; w.T.mouth.visible = !w.gr.visible
  w.sh.rotation.y = yawTo(S0, G0) * .8; w.sh.nod = .1; w.sh.arms[0].rotation.z = mix(-.15, -2.6 + k * .28, ease(clamp((t - .3) / .18))); w.sh.arms[1].rotation.z = .2 }
const CAM = [[-.1, 3.1, 6.2], [.2, 1.1, -1.35], 47]
// ---- placeholder: from here on only the voices are real. Same place, the right figures standing in a row, no props, no sounds, no jokes in the picture yet
const FIG = {  // placeholder figures: only size and colour are right (cap, zinc nose, snorkel, wellies come with the real shots)
  T: (w, x) => w.stand(w.T, x, B0[1]).mood('normal'), G: (w, x) => w.stand(w.G, x, B0[1]).mood('dry'),
  S: w => { const s = w.say.S = w.add(props.shark(), S0[0], -.5, S0[1]); s.scale.setScalar(1.1) },
  A: (w, x) => { const f = w.actor(dude({ skin: '#e8b08c', lid: '#cf9674', hair: '#7a5a36', suit: '#ffd21f', name: 'A' }), x, B0[1]); w.wetsuit(f, '#ffd21f'); f.root.scale.set(.86, 1.16, .86) },
  F: (w, x) => { const f = w.actor(dude({ skin: '#e9a58c', lid: '#cd8a72', hair: '#8d8883', suit: '#6b4a2c', name: 'F' }), x, B0[1]); w.wetsuit(f, '#6b4a2c'); f.root.scale.set(1.35, .8, 1.35) },
  P: (w, x) => { const f = w.actor(gent(w), x, B0[1]); suitP(w, f); f.mood('proud') } }
const ph = (who, ...lines) => ({ music: 'none', time: 'tag', cam: [[.05, 1.9, who.length > 2 ? 5.6 : 3.6], [.05, 1.35, B0[1]], 38], pre: .15, post: .2, lines, sfx: [], init: w => { w.swell = .03; [...who].forEach((k, i) => FIG[k](w, .05 + (i - (who.length - 1) / 2) * .85)) } })
const say = (who, text, act, o) => [who, text, { act, ...o }]
// Same words + same act = the SAME recording (make.py, cbx_key). Wanted twice: "Not you." (shots 2 and 29) and "Morning." (shots 1 and 30), the second time it has to sound exactly like the first.
const NOT_YOU = 'bone dry, flat, final, not unkind, looking past him', MORNING = 'dry, but for once almost warm, greeting an old friend'
export default {
  nr: 47, angle: 'relatable', feel: 'oh no, I have done that', hook: 'When somebody waves at you', title: "He wasn't waving at you", caption: '“Not you.” “I know. I\'m drowning.” 👋', tag: '', end: false, tight: true, markY: 140,
  shots: [
    { meme: 'When somebody\nwaves at you:', music: 'none', time: 'tag', cam: CAM, push: .02, punch: 0, pre: .12, post: .1, lines: [['G', 'Morning.', { act: 'dry, but for once almost warm, greeting an old friend', speed: 1 }], ['T', 'MORNING, GARY!', { say: 'Morning, Gary!', act: 'overjoyed, far too loud, he has waited years for this', feel: .9, loud: 1.2, beat: .35 }]], sfx: [], init: first, tick: tickFirst },
    // ---- placeholder shots, numbers as in the script. One-word lines: "slow and clear", because the voice converter loses very short words
    ph('G', say('G', 'Not you.', NOT_YOU, { speed: .9, feel: .15, loud: .92 })),  // 2 placeholder
    ph('TS', say('S', 'Morning, Gary.', 'calm, warm, extremely polite, greeting an old friend', { speed: .97, feel: .3 })),  // 3 placeholder
    ph('T', say('T', "I know. I'm drowning.", 'casual, a little too relaxed, quickly covering up an embarrassing moment', { speed: 1, feel: .5 })),  // 4 placeholder
    ph('G', say('G', "You're standing.", 'bone dry, flat, simply stating a fact', { speed: .95, feel: .15, loud: .92 })),  // 5 placeholder
    ph('T', say('T', 'Barely.', 'slow and clear, quietly brave, sticking to his lie', { speed: .95, feel: .45, loud: .9 })),  // 6 placeholder
    // 7, 8: silent, not built (the dive, stuck in the sand)
    ph('TA', say('A', 'How deep?', 'cheerful and brisk, a professional at work, clearly spoken, as if asking about the weather', { speed: 1.02, feel: .6 })),  // 9 placeholder
    ph('T', say('T', 'Ankle.', 'slow and clear, helpful, like telling somebody his shoe size', { speed: .95, feel: .45 })),  // 10 placeholder
    ph('TA', say('A', 'One or both?', 'cheerful and practical, every word clearly spoken, like asking how many sugars in the tea', { speed: 1, feel: .6 })),  // 11 placeholder
    ph('T', say('T', '...Both.', 'slow and clear, careful, he had to look down and count', { say: 'Both.', speed: .95, feel: .45 })),  // 12 placeholder
    ph('TA', say('A', 'Both! Send everything.', 'loud into a telephone, thrilled, the best day of his year, clearly spoken', { speed: 1.05, feel: .75, loud: 1.2 })),  // 13 placeholder
    // 14, 15, 16: silent, not built (submarine, ONE SURVIVOR, night / snow / morning)
    ph('TAG', say('A', "I can't get him up.", 'cheerful, a little strained from pulling, not worried at all', { speed: 1.02, feel: .6 })),  // 17 placeholder
    ph('TG', say('G', "He's up.", 'bone dry, flat, slow, watching a lift go past', { speed: .92, feel: .15, loud: .92 })),  // 18 placeholder
    ph('TA', say('A', 'Time of death?', 'friendly and polite, in a good mood, clearly spoken, like asking somebody for the time', { speed: 1, feel: .5 })),  // 19 placeholder
    ph('T', say('T', 'Ten past nine.', 'helpful, precise, reading it from his watch, no sadness at all', { speed: 1, feel: .4 })),  // 20 placeholder
    ph('TA', say('A', 'Cheers.', 'slow and clear, cheerful, casual, like thanking somebody for a pen', { speed: .98, feel: .5 })),  // 21 placeholder
    // 22, 23: silent, not built (the coffin). 24: not "whispering" in the stage direction: a whisper has no pitch, and the checker (cbx_check.py) throws it out
    ph('ATF', say('A', 'Did you know him?', 'quiet and low at a funeral, but still in a good mood, clearly spoken', { speed: 1, feel: .4, loud: .8 })),  // 24 placeholder
    ph('ATF', say('F', 'He waved at me once.', 'quiet, slow, deeply moved, holding back the tears', { speed: .92, feel: .45, loud: .85 })),  // 25 placeholder
    // 26: silent, not built (the queue of mourners)
    ph('G', say('G', "I've lost my best friend.", 'bone dry, solemn at a lectern, for him this is a breakdown', { speed: .92, feel: .25 })),  // 27 placeholder
    ph('T', say('T', "I'm right here, Gary.", 'tearful, touched and hurt at the same time, quiet', { speed: .97, feel: .7, loud: .9 })),  // 28 placeholder
    ph('G', say('G', 'Not you.', NOT_YOU, { speed: .9, feel: .15, loud: .92 })),  // 29 placeholder, same recording as 2
    ph('GTS', say('G', 'Morning.', MORNING, { speed: 1 })),  // 30 placeholder, same recording as 1
    // 31, 32: silent, not built (the bronze hand, the plaque)
    ph('TG', say('G', 'Thumbs exist.', 'bone dry, flat, not looking at him', { speed: .92, feel: .15, loud: .92 })),  // 33 placeholder
    // 34, 35: silent, not built (shaka, thumb, the same in bronze)
    ph('PG', say('P', 'Morning!', 'jovial and booming, slow and clear, delighted that somebody greets him', { speed: 1, feel: .6, loud: 1.1 }), say('G', "That's a statue.", 'bone dry, flat, simply stating a fact', { speed: .95, feel: .15, loud: .92, beat: .25 })),  // 36 placeholder
    ph('P', say('P', "I know. I'm hitch-hiking.", 'casual, a little too relaxed, quickly covering up an embarrassing moment, still jovial', { speed: 1, feel: .5 })),  // 37 placeholder
    // 38, 39: silent, not built (submarine, hatch)
  ],
}
