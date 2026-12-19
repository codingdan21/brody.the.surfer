import { props, T, mix, ease, clamp } from '../web/world.js'
import { dude, kevin } from '../web/travel.js'
// NEW CORE pilot (CONCEPT.md). Wound at second 1: a show-off with a phone wipes Gary out for content.
// Want: Gary just wants his quiet wave. Escalation: mocked on camera, then Brody sells him out for a selfie.
// Low point ~22 s: Gary alone, wet; Brody's small apology (heart). Turn: the monster set, the influencer runs, Gary goes.
// Payoff: his own livestream made Gary the star. Button: "Can you teach me?" "No."
// Feel: injustice -> sting of betrayal -> warmth -> satisfaction. Why send: everyone knows a guy like that.
const V = (x, y, z) => new T.Vector3(x, y, z)
const chad = () => { const f = dude({ skin: '#d98f57', lid: '#c27a45', hair: '#17120e', suit: '#16d6c3', goatee: true, name: 'N' }); const s = props.shades(); s.scale.setScalar(1.25); s.position.set(0, .07, .25); f.head.add(s); return f }
const phone = (w, f) => { const p = f.hold(props.phone(), 'R'); p.rotation.set(-1.9, 0, 0); return p }
const RIDE = [[.5, 2.5, -.8], [.6, 2.25, -12.4], 42]
const sea = w => { w.swell = .1; w.wv = w.add(props.wave(3.0, 56), 0, 0, -15.2) }
const beach = (w, mood = 'proud') => { w.swell = .05; w.c = w.actor(chad(), .75, 4.5, -.45); w.c.mood(mood); w.ph = phone(w, w.c) }
const waves = (w, h = 7.5, z = -22) => { w.swell = .3; w.ws = [0, 1].map(i => w.add(props.wave(h - i * .8, 64), 0, 0, z - i * 14)) }
const roll = (w, t, z = -20, sp = 2.6, span = 13) => w.ws.forEach((v, i) => { const p = ((t * sp / span + i * .5) % 1); v.position.z = z - 4 + p * span; v.scale.y = Math.sin(Math.PI * clamp(p * .9 + .08)); v.tick(t) })
const SELFIE = { aR: [2.5, -.5, .2] }
const LIE = { aL: [2.2, .35, .9], aR: [2.2, .35, .9], h: [-1.25, 0, 0], lL: [.05, .1, .1], lR: [0, .1, .2] }
export default {
  nr: 26, angle: 'underdog', feel: 'injustice (1 s) -> betrayal and loneliness (~15 s) -> warmth -> satisfaction and a laugh at the end', hook: 'He stole my wave for content.', tags: ['#surfetiquette', '#bodyboarding'], title: 'The Influencer', caption: 'Everyone has met this guy. 📱🌊', comment: 'Tag the friend who would also take the selfie.',
  shots: [
    { music: 'chase', time: 'tag', place: 'portugal', shadow: 11, cam: [[.2, 2.0, -6.4], [.3, 1.6, -11.6], 40], pre: .05, post: .55, lines: [['N', "What's up, guys!", { speed: 1.1 }]], sfx: [{ n: 'boom', at: 0 }, { n: 'big_splash', at: 1.35 }],
      init: w => { sea(w); w.c = w.actor(chad(), 0, 0); w.cb = w.add(props.shortboard(1, '#16d6c3'), 0, 0, 0); w.ph = phone(w, w.c); w.b = w.add(props.bodyboard(), 0, 0, 0); w.G.pose(LIE, true).mood('normal') },
      tick: (w, t) => { w.wv.position.x = -t * 1.3; w.wv.tick(t); const x = mix(2.2, .2, clamp(t / 1.5)); w.ride(w.c, w.cb, x, 1.05, -11.9, t, -.4, Math.sin(t * 3) * .1); w.c.want.aR = SELFIE.aR; w.c.look(V(x + .3, 1.6, -11)); const k = t - 1.25
        if (k < 0) { w.spongeride(w.G, w.b, -.25, .85, -11.4, t, -.35); w.G.look(V(1.5, 1.4, -11.7)).mood(t > .7 ? 'shock' : 'normal') } else { w.G.at(-.25 - k * .8, .95 + k * 1.8 - k * k * 6, -11.4, -.4); w.G.body.rotation.z = k * 5; w.G.pose('cheer'); w.b.position.set(-.6 - k, .5 + Math.max(0, k * 2 - k * k * 4), -11.2); w.b.rotation.z = k * 6 }
        w.trail(t, x + .9, .9, -11.9, 6) } },
    { music: 'sneaky', time: 'tag', place: 'portugal', cam: [[.05, 2.0, 11.4], [.05, 1.55, 4.5], 31], push: .08, pre: .25, post: .45, lines: [['N', 'Two million followers! Say hi, grandpa!', { speed: 1.02 }]],
      init: w => { beach(w); w.stand(w.G, -.62, 4.6, .45).mood('dry'); w.carry(w.G, props.bodyboard(), 'L') }, tick: (w, t) => { w.c.want.aR = SELFIE.aR; w.c.look(w.G); w.G.look(V(0, 1.6, 11)) } },
    { time: 'tag', place: 'portugal', cam: [[.1, 2.05, 12.6], [.1, 1.55, 4.5], 32], push: .06, pre: .2, post: .35, lines: [['T', 'HEY! That was HIS wave!', { say: 'Hey! That was his wave!', speed: 1.05, gap: .35 }], ['N', 'Aww, a fan! Selfie?', { speed: 1.0, gap: .7 }], ['T', '...One selfie.', { say: 'One selfie.', speed: .9 }]],
      init: w => { beach(w); w.stand(w.G, -1.25, 4.3, .55).mood('dry'); w.stand(w.T, -.15, 4.75, .2).mood('angry'); w.carry(w.T, kevin(1), 'L') },
      tick: (w, t, s) => { const L = s.L; w.T.look(w.c).mood(t > L[2].start - .5 ? 'proud' : t > L[1].start + .4 ? 'normal' : 'angry'); w.c.look(w.T); if (t > L[1].end) { w.c.want.aR = SELFIE.aR; w.T.pose('cheer') } w.G.look(t > L[2].start ? w.T : w.c) } },
    { music: 'none', time: 'tag', place: 'portugal', cam: [[-.65, 2.05, 10.2], [-.7, 1.7, 4.5], 30], push: .12, pre: .8, post: .5, lines: [['T', 'Sorry. Two million.', { speed: .9 }]], init: w => { beach(w, 'proud'); w.stand(w.G, -1.25, 4.3, .55).mood('dry'); w.stand(w.T, -.15, 4.75, .2).mood('worried'); w.carry(w.T, kevin(1), 'L') }, tick: (w, t) => { w.G.look(w.T); w.T.look(t > .5 ? w.G : w.c) } },
    { wipe: 1, big: 'LATER', music: 'sweet', time: 'abend', place: 'portugal', cam: [[0, 1.6, 10.6], [0, 1.1, 4.6], 31], push: .1, pre: 1.8, post: .5, lines: [['T', 'I deleted the selfie.', { speed: .86, gap: .7 }], ['G', 'Mm.', { say: 'Hmm.', speed: .9 }]], sfx: [{ n: 'rumble', after: 1, at: .3 }],
      init: w => { w.swell = .05; w.put(props.log(2.0), 0, 4.4, 0); w.stand(w.G, .55, 4.6, -.2).pose('sit', true).mood('tired'); w.stand(w.T, -.55, 4.6, .25).pose('sit', true).mood('worried') },
      tick: (w, t, s) => { w.T.sink = .55; w.G.sink = .33; w.G.look(t > s.L[1].end + .2 ? V(0, 3, -10) : t > s.L[0].start ? w.T : V(.3, .6, 8)).mood(t > s.L[1].end + .2 ? 'normal' : 'tired'); w.T.look(t > s.L[1].end + .3 ? V(0, 3, -10) : w.G) } },
    { music: 'tense', time: 'abend', place: 'portugal', cam: [[0, .9, 10.5], [0, 3.2, -4], 44], push: .05, pre: .4, post: 1.3, lines: [['N', 'Guys! A MONSTER! Watch me— nope.', { say: 'Guys! A monster! Watch me, nope.', speed: 1.05 }]], sfx: [{ n: 'rumble', at: 0 }, { n: 'crash', at: 1.0, vol: .6 }, { n: 'clunk', after: 0, at: -.3 }],
      init: w => { waves(w, 12, -17); w.c = w.actor(chad(), .25, 4.4, Math.PI * .85); w.c.mood('proud'); w.ph = phone(w, w.c) }, tick: (w, t, s) => { roll(w, t + 2.4, -17, 2.2, 12); const e = s.L[0].end - .5; if (t < e) { w.c.want.aR = SELFIE.aR } else { const k = t - e; w.ph.visible = false; w.c.mood('shock'); w.c.at(.25 + k * .2, 0, 4.4 + k * 3.4, Math.PI * .05); w.c.pose('cheer') } } },
    { wipe: 1, music: 'epic', set: 'none', time: 'gold', sea: 0, cam: [[.25, .28, 3.4], [0, -.12, -3], 48], cam2: [[.1, .22, 2.8], [0, -.08, -3], 46], min: 3.6, pre: 3.6, post: .1, lines: [], sfx: [{ n: 'boom', at: 0 }, { n: 'rumble', at: 0, vol: .9 }, { n: 'whoosh', at: .5 }],
      init: w => { w.bar = w.add(props.barrel()); w.b2 = w.add(props.bodyboard(), 0, 0, 0); w.G.pose(LIE, true).mood('proud') }, tick: (w, t) => { w.bar.tick(t); const x = Math.sin(t * 1.1) * .12; w.spongeride(w.G, w.b2, x, -.78 + Math.sin(t * 2) * .03, -.6, t, .12); w.trail(t, x, -.85, -1.3, 5) } },
    { wipe: 1, music: 'island', time: 'abend', place: 'portugal', cam: [[0, 2.0, 11.6], [0, 1.55, 4.5], 31], push: .08, pre: .3, post: .4, lines: [['T', 'You are still live.', { speed: .95, gap: .35 }], ['N', 'How many are watching?', { speed: 1.0, gap: .45 }], ['T', 'All of them. Watching Gary.', { speed: .92 }]],
      init: w => { w.swell = .06; w.c = w.actor(chad(), .7, 4.5, -.45); w.c.mood('worried'); w.stand(w.T, -.6, 4.6, .45).mood('proud'); w.ph = phone(w, w.T) }, tick: (w, t, s) => { w.T.look(w.c); w.c.look(w.T).mood(t > s.L[2].start + .6 ? 'shock' : 'worried') } },
    { music: 'none', time: 'abend', place: 'portugal', cam: [[.1, 1.95, 10.4], [.1, 1.55, 4.5], 31], push: .1, pre: .3, post: 1.4, lines: [['N', '...Can you teach me?', { say: 'Can you teach me?', speed: .92, gap: .7 }], ['G', 'No.', { speed: .86 }]],
      init: w => { w.swell = .06; w.c = w.actor(chad(), -.42, 4.6, .45); w.c.mood('worried'); w.stand(w.G, .62, 4.5, -.45).mood('dry'); w.carry(w.G, props.bodyboard(), 'L') }, tick: (w, t, s) => { w.c.look(w.G); w.G.look(t > s.L[1].start - .3 ? w.c : V(1, 1.4, 12)) } },
  ],
}
