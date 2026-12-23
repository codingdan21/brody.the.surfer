import { props, T, mix, ease, clamp } from '../web/world.js'
import { dude } from '../web/travel.js'
// "I also surf." Brody interviews the kook and wins every round - until it turns out what the kook does for a living.
// Callback ending: Brody gives the kook's own answers ("I also dentist." - "Where?" - "On holiday. Once.").
const V = (x, y, z) => new T.Vector3(x, y, z)
const P = { T: [-.85, 4.7, .35], G: [.05, 4.5, .1], H: [1.35, 4.3, -.45] }, HY = { T: 2.12, G: 1.92, H: 2.06 }
const cu = (k, dx = .12, d = 2.4) => { const [x, z] = P[k]; return [[x + dx, HY[k] + .04, z + d], [x, HY[k] - .02, z], 30] }
const M = (c, r = .6) => new T.MeshStandardMaterial({ color: c, roughness: r })
const box = (w, h, d, m, x, y, z) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; return b }
const headOf = f => f.head.getWorldPosition(V(0, 0, 0))
const toCam = (f, k) => f.look(V(P[k][0] + .5, HY[k], P[k][1] + 3))
const kook = w => { const f = w.actor(dude({ skin: '#f1c6a8', lid: '#dba98b', hair: '#5a3b22', suit: '#ff8a1f', name: 'H' }), 0, 0); const b = new T.Mesh(new T.SphereGeometry(.2, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), M('#5a3b22', .9)); b.scale.set(1.5, 1.05, 1.5); b.position.set(0, .1, -.02); b.rotation.z = .22; f.head.add(b); return f }
const blue = w => { const g = new T.Group(); const b = props.shortboard(1.9, '#ffffff'); b.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); if (!o.material.map) o.material.color.multiply(new T.Color('#3d8bff')); else o.material.color.set('#4b96ff') } }); g.add(b); const t = props.card('SALE', '#c4281c'); t.scale.setScalar(.34); t.position.set(.16, .1, .12); g.add(t); return g }
// the dentist's beach house: white, glass, a pool nobody uses
const villa = () => { const g = new T.Group(), W = M('#f7f5ef', .7), G = new T.MeshStandardMaterial({ color: '#7fd0e6', roughness: .1, metalness: .3, emissive: '#1e5a6a', emissiveIntensity: .25 }), D = M('#a9743f', .7)
  g.add(box(5.2, .3, 3.4, W, 0, .15, 0), box(4.6, 1.5, 2.6, G, 0, 1.05, -.2), box(5.2, .22, 3.4, W, 0, 1.9, 0), box(3.2, 1.4, 2.2, G, -.7, 2.7, -.3), box(3.8, .22, 2.9, W, -.7, 3.5, -.2), box(.22, 1.7, .22, W, 2.4, 1.05, 1.5), box(.22, 1.7, .22, W, -2.4, 1.05, 1.5), box(1.1, .06, 2.7, D, 1.9, 2.05, .2))
  for (const x of [-1.6, -.7, .2]) g.add(box(.07, 1.4, .07, W, x, 2.7, .82)); for (const x of [-1.5, 0, 1.5]) g.add(box(.08, 1.5, .08, W, x, 1.05, 1.12))
  g.add(box(2.6, .12, 1.3, W, -.4, .3, 2.4), box(2.3, .14, 1.0, M('#35c3e8', .15), -.4, .31, 2.4)); return g }
const beach = (w, decor = true) => { w.swell = .05; if (decor) { w.put(props.umbrella('#ffd23c'), -2.6, 3.2); w.put(props.towel('#2bb3c0'), -2.3, 3.6, .3); w.put(props.signpost('LOCALS ONLY'), 3.3, 2.4, -.3) } w.stand(w.T, ...P.T).mood('dry'); w.stand(w.G, ...P.G).mood('dry'); w.h = kook(w); w.stand(w.h, ...P.H).mood('proud'); w.b = w.add(blue(w), P.H[0] + .55, .95, P.H[1] + .12); w.b.rotation.set(0, -.2, Math.PI + .1) }
const holdB = w => { w.h.want.aL = [.35, .85, .3] }
const L3 = ['H', 'On holiday. Once!', { act: 'extremely proud, bragging, as if it were a world title', speed: 1, feel: .8, loud: 1.2 }]
const ask = (text, act, o = {}) => ({ music: 'none', time: 'tag', cam: cu('T'), pre: .15, post: .25, lines: [['T', text, { act, speed: .95, feel: .5, ...o }]], init: w => beach(w), tick: w => { holdB(w); w.T.mood('suspicious'); toCam(w.T, 'T') } })
const says = (text, act, o = {}, x = {}) => ({ music: 'none', time: 'tag', cam: cu('H', -.15), pre: .2, post: .45, lines: [['H', text, { act, speed: 1, feel: .8, loud: 1.15, ...o }]], init: w => beach(w), tick: w => { holdB(w); w.h.mood('proud'); toCam(w.h, 'H') }, ...x })
const gary = (text, act, o = {}, x = {}) => ({ music: 'none', time: 'tag', cam: cu('G'), pre: .3, post: .5, lines: [['G', text, { act, speed: .9, feel: .2, loud: .85, ...o }]], sfx: [{ n: 'rimshot', after: 0, at: .1, vol: .6 }], init: w => beach(w), tick: w => { holdB(w); toCam(w.G, 'G') }, ...x })
export default {
  nr: 106, angle: 'relatable', feel: 'smug superiority, round by round -> the villa -> silence -> humiliation -> he copies the kook word for word',
  hook: 'He says he also surfs.', tags: ['#surfer', '#kook', '#surfhumor'], title: 'I also surf', caption: "“What board is it?” “Blue.” 🟦 Everybody knows this guy.", comment: 'What was YOUR first board? Blue counts 👇',
  shots: [
    { meme: 'He says he also surfs.', music: 'none', time: 'tag', cam: [[.3, 2.0, 12.6], [.3, 1.62, 4.5], 38], pre: .15, post: .3, lines: [['H', 'I also surf!', { act: 'loud, proud, bursting into the conversation', speed: 1.05, feel: .9, loud: 1.25 }]], sfx: [{ n: 'whoosh', at: 0, vol: .6 }],
      init: w => { beach(w) }, tick: (w, t) => { holdB(w); w.h.want.aR = [.5, 2.3, .3]; w.T.look(t > .5 ? headOf(w.h) : V(-3, 1.9, 6)); w.G.look(t > .7 ? headOf(w.h) : V(-3, 1.9, 6)) } },
    ask('Where?', 'suspicious, short, like a police interview'),
    { ...says('On holiday. Once!', ''), lines: [L3] },
    gary('He holds that board like a stolen fridge.', 'dry sports commentator, bored', {}, { cam: [[.85, 1.85, 10.6], [.85, 1.5, 4.4], 34], tick: (w, t) => { w.b.position.set(P.H[0] + .12, 1.0 + Math.sin(t * 9) * .02, P.H[1] + .5); w.b.rotation.set(0, .05, Math.PI + .12 + Math.sin(t * 7) * .04); w.stand(w.h, P.H[0], P.H[1], -.1).walk(1.2); w.h.want.aL = [1.35, .45, .5]; w.h.want.aR = [1.35, .45, .5]; w.G.look(headOf(w.h)); w.h.mood('proud').look(V(.6, 2, 9)) } }),
    ask('What board is it?', 'testing him, slowly, like a trick question'),
    says('Blue.', 'completely confident, delighted that he knows the answer', { loud: 1.05 }, { sfx: [{ n: 'vineboom', after: 0, at: 0, vol: .8 }] }),
    ask('And how big was the wave?', 'losing patience, sarcastic', { feel: .6 }),
    says('Warm.', 'dreamy, happy memory', { loud: .95, feel: .6 }),
    gary('That was a bathtub.', 'bone dry, final verdict'),
    { ...ask('So what do you do when you do NOT surf?', 'mocking, smug, sure he is about to win', { say: 'So what do you do when you do not surf?', feel: .7 }), tick: w => { holdB(w); w.T.mood('proud'); toCam(w.T, 'T') } },
    says("I'm a dentist.", 'friendly, casual, modest', { loud: 1, feel: .4, say: 'I am a dentist.' }),
    { music: 'none', time: 'tag', cam: [[.35, 2.3, 14.6], [.3, 2.2, 3], 40], pre: 1.0, post: 1.1, lines: [['H', "That's my beach house.", { act: 'friendly, casual, pointing it out like nothing special', say: "That's my beach house.", speed: .98, feel: .4 }]], sfx: [{ n: 'zoom', at: 0, vol: .5 }, { n: 'kaching', after: 0, at: .05, vol: .9 }],
      init: w => { beach(w, false); w.v = w.add(villa(), .3, .05, .2); w.v.rotation.y = .2; w.v.scale.setScalar(1.22) }, tick: (w, t) => { holdB(w); w.h.want.aR = [.3, 1.5, .1]; w.h.look(V(-2, 2.4, .5)); const k = t > .5; w.T.look(k ? V(-2, 2.6, .3) : headOf(w.h)).mood(k ? 'shock' : 'dry'); w.G.look(k ? V(-2, 2.4, .3) : headOf(w.h)).mood(k ? 'shock' : 'dry') } },
    { music: 'none', time: 'tag', cam: cu('T'), push: .2, pre: 1.5, post: 0, min: 1.6, lines: [], sfx: [{ n: 'crickets', at: 0, vol: .9 }], init: w => beach(w), tick: w => { w.T.mood('shock'); toCam(w.T, 'T') } },
    gary('Brody lives in a van.', 'flat, factual, betraying his friend without mercy', {}, { sfx: [{ n: 'trombone', after: 0, at: .05, vol: .6 }] }),
    { ...ask('...I also dentist.', 'small, desperate, trying to sound casual', { say: 'I also dentist.', feel: .5, loud: .8 }), pre: .8, tick: w => { holdB(w); w.T.mood('worried'); toCam(w.T, 'T') } },
    says('Where?', 'suspicious, short, like a police interview', { loud: .95, feel: .4 }, { post: .15, tick: w => { holdB(w); w.h.mood('suspicious'); toCam(w.h, 'H') } }),
    { ...ask('On holiday. Once.', 'tiny, ashamed, looking away', { feel: .3, loud: .75 }), pre: .7, post: 1.2, sfx: [{ n: 'vineboom', after: 0, at: .1, vol: .9 }], tick: (w, t, s) => { holdB(w); w.T.mood('tired'); w.T.look(V(t > s.L[0].end + .2 ? P.T[0] + .3 : -3, 1.9, 8)) } },
  ],
}
