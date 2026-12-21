import { props, T, mix, ease, clamp } from '../web/world.js'
import { kevin } from '../web/travel.js'
// Surf truth: the surfer vs bodyboarder feud, and every surfer who thinks bodyboarding is easy.
// Want: Brody wants to prove "a baby could do this". In the way: the sea, and his own pride.
// Escalation: stands up on it (falls) -> spins like a carousel -> washed up at Gary's feet ("for a baby", callback).
// Low point ~20 s: on the log, sand everywhere. Gary's confession turns it. Payoff: the barrel, lying down, pure joy.
// Button: Kevin saw everything.
const V = (x, y, z) => new T.Vector3(x, y, z)
const LIE = { aL: [2.2, .35, .9], aR: [2.2, .35, .9], h: [-1.25, 0, 0], lL: [.05, .1, .1], lR: [0, .1, .2] }
const C = [[0, 2.0, 11.8], [0, 1.55, 4.5], 31]
const SHORE = [[.15, 1.05, 3.9], [.0, .75, -.6], 40]
export default {
  nr: 27, angle: 'relatable', feel: 'smug surfer (1 s) -> his humiliation, bodyboarders grin -> his sadness and Gary\'s confession (~20 s) -> pure joy in the barrel -> guilty laugh at the end',
  hook: 'Surfer tries bodyboarding.', tags: ['#bodyboarding', '#surferproblems'], title: 'Just Lie Down', caption: 'Every surfer thinks it is easy. Once. 🟧', comment: 'Bodyboarders: how long did it take YOU?', tag: 'TEAM LIE DOWN',
  shots: [
    { music: 'sneaky', time: 'tag', cam: C, push: .07, pre: .05, post: .2, lines: [['T', 'This? A baby could do this.', { speed: 1.0 }]], sfx: [{ n: 'boing', at: 0, vol: .5 }],
      init: w => { w.swell = .05; w.stand(w.T, -.6, 4.6, .45).mood('proud'); w.bb = w.T.hold(props.bodyboard(), 'R'); w.bb.rotation.set(0, 0, 0); w.stand(w.G, .7, 4.5, -.45).mood('dry'); w.kv = w.put(kevin(1), -1.12, 3.8, .3); w.kv.position.y = .92; w.kv.rotation.z = .1 },
      tick: (w, t) => { w.T.want.aR = [.9 + Math.sin(t * 6) * .12, -.2, .5]; w.T.look(V(-.2, 1.7, 11)); w.G.look(w.T) } },
    { music: 'sneaky', time: 'tag', cam: [[.35, 1.95, 8.8], [.55, 1.45, 4.5], 30], pre: .5, post: .35, lines: [['G', 'Go on then.', { speed: .86 }]],
      init: w => { w.swell = .05; w.stand(w.T, -.6, 4.6, .45).mood('proud'); w.stand(w.G, .7, 4.5, -.45).mood('dry') }, tick: (w, t) => { w.G.look(V(.35, 1.95, 8.8)) } },
    { meme: 'Try 1:', music: 'surf', time: 'tag', cam: SHORE, pre: .3, post: .2, lines: [['G', 'Lie DOWN.', { say: 'Lie down.', speed: .9, beat: 0 }]], sfx: [{ n: 'whoosh', at: .1 }, { n: 'big_splash', at: 1.35 }],
      init: w => { w.swell = .06; w.b = w.add(props.bodyboard(), 0, 0, 0); w.T.mood('proud') },
      tick: (w, t) => { const y = w.seaY(.0, -.6, t); w.b.position.set(0, y + .02, -.6); w.b.rotation.set(-1.5, 0, Math.sin(t * 9) * .25 * clamp(t), 'YXZ'); if (t < 1.3) { w.T.at(Math.sin(t * 10) * .06, y + .06, -.6, 0); w.T.pose({ aL: [.3, 1.5, .1], aR: [.3, -1.5, .1], lL: [.4, 0, .2], lR: [-.3, 0, .1] }); w.T.body.rotation.z = Math.sin(t * 12) * .25 * t } else { const k = t - 1.3; w.T.at(-k * .6, y + .06 + k * 1.2 - k * k * 6, -.6, 0); w.T.body.rotation.z = k * 6; w.T.pose('cheer'); w.T.mood('shock'); if (k > .3) w.T.at(-.3, y - .62, -.75, 0); w.trail(t, 0, y, -.6, 7) } } },
    { meme: 'Try 2:', music: 'none', time: 'tag', cam: [[.25, .85, 3.0], [.05, .3, -.6], 38], push: .08, pre: .2, post: .3, lines: [['T', '...Lie down?', { say: 'Lie down?', speed: .9 }]],
      init: w => { w.swell = .05; w.b = w.add(props.bodyboard(), 0, 0, 0); w.T.pose(LIE, true).mood('suspicious') }, tick: (w, t) => { w.spongeride(w.T, w.b, 0, w.seaY(0, -.6, t), -.6, t, 0) } },
    { meme: 'Try 2:', music: 'chase', time: 'tag', shadow: 11, cam: [[.4, 2.3, -.4], [.5, 1.5, -12], 42], pre: .1, post: .1, min: 3.4, lines: [], sfx: [{ n: 'rumble', at: 0, vol: .6 }, { n: 'whoosh', at: .7 }, { n: 'whoosh', at: 1.5 }, { n: 'whoosh', at: 2.3 }],
      init: w => { w.swell = .1; w.wv = w.add(props.wave(2.6, 56), 0, 0, -13.6); w.b = w.add(props.bodyboard(), 0, 0, 0); w.T.pose(LIE, true).mood('shock') },
      tick: (w, t) => { w.wv.position.x = -t * 1.3; w.wv.tick(t); const x = mix(1.4, -.6, clamp(t / 3.4)); w.spongeride(w.T, w.b, x, .9 + Math.sin(t * 3) * .12, -11.6, t, t * 7.5); w.trail(t, x, .8, -11.6, 6) } },
    { wipe: 1, music: 'none', time: 'tag', cam: [[.0, 2.0, 10.6], [.0, 1.05, 4.6], 32], push: .08, pre: 1.3, post: 1.0, lines: [['G', 'Not bad. For a baby.', { speed: .86 }]], sfx: [{ n: 'thud', at: .15 }, { n: 'plop', at: .55 }],
      init: w => { w.swell = .05; w.stand(w.G, .55, 4.4, -.3).mood('dry'); w.bb = w.add(props.bodyboard(), 0, 0, 0); w.T.pose(LIE, true).mood('tired') },
      tick: (w, t) => { const k = clamp(t / .18); const gy = w.G.root.position.y; w.spongeride(w.T, w.bb, -.45, mix(gy + .5, gy + .06, k), 4.95, 0, .5); w.G.look(t < .8 ? V(-.45, .2, 4.9) : V(0, 1.6, 10)); w.T.look(V(0, 1.8, 10)) } },
    { music: 'sweet', time: 'tag', cam: [[.0, 2.0, 10.6], [.0, 1.05, 4.6], 32], push: .1, pre: .5, post: .9, lines: [['G', 'My first year, I cried every day.', { speed: .84 }], ['T', '...One more.', { say: 'One more.', speed: .9, beat: 1.0 }]],
      init: w => { w.swell = .05; w.stand(w.G, .55, 4.4, -.3).mood('normal'); w.bb = w.add(props.bodyboard(), 0, 0, 0); w.T.pose(LIE, true).mood('tired') },
      tick: (w, t, s) => { w.spongeride(w.T, w.bb, -.45, w.G.root.position.y + .06, 4.95, 0, .5); w.T.look(t > s.L[0].end ? V(0, 2.4, -10) : V(.7, 1.5, 4.3)).mood(t > s.L[0].end ? 'angry' : 'tired'); w.G.look(V(.0, 1.6, 10)) } },
    { wipe: 1, meme: 'Try 3:', music: 'epic', time: 'gold', shadow: 11, cam: [[.4, 2.3, -.4], [.5, 1.5, -12], 42], pre: 2.4, post: 0, min: 2.4, lines: [], sfx: [{ n: 'rumble', at: 0, vol: .7 }, { n: 'whoosh', at: .6 }],
      init: w => { w.swell = .1; w.wv = w.add(props.wave(2.6, 56), 0, 0, -13.6); w.b = w.add(props.bodyboard(), 0, 0, 0); w.T.pose(LIE, true).mood('proud') },
      tick: (w, t) => { w.wv.position.x = -t * 1.3; w.wv.tick(t); const x = mix(1.4, -.3, clamp(t / 2.4)); w.spongeride(w.T, w.b, x, .9 + Math.sin(t * 2) * .1, -11.6, t, -1.1); w.trail(t, x, .8, -11.6, 6) } },
    { meme: 'Try 3:', music: 'epic', set: 'none', time: 'gold', sea: 0, cam: [[.25, .28, 3.4], [0, -.12, -3], 48], cam2: [[.1, .22, 2.8], [0, -.08, -3], 46], min: 4.2, pre: 4.0, post: .1, lines: [], sfx: [{ n: 'boom', at: 0 }, { n: 'rumble', at: 0, vol: .9 }, { n: 'whoosh', at: .6 }],
      init: w => { w.bar = w.add(props.barrel()); w.b2 = w.add(props.bodyboard(), 0, 0, 0); w.T.pose(LIE, true).mood('proud') }, tick: (w, t) => { w.bar.tick(t); const x = Math.sin(t * 1.1) * .12; w.spongeride(w.T, w.b2, x, -.78 + Math.sin(t * 2) * .03, -.6, t, .12); w.trail(t, x, -.85, -1.3, 5) } },
    { music: 'none', time: 'gold', cam: [[.75, 1.85, 7.4], [.8, 1.72, 4.3], 24], pre: 1.5, post: .1, lines: [], sfx: [{ n: 'tink', at: .7, vol: .6 }],
      init: w => { w.swell = .05; w.stand(w.G, .8, 4.3, 0).mood('shock') }, tick: (w, t) => { w.G.look(V(.2, 1.8, 12)).mood(t > .7 ? 'tired' : 'shock') } },
    { wipe: 1, music: 'none', time: 'gold', cam: [[-.35, 1.95, 11.0], [-.3, 1.4, 4.5], 31], push: .1, pre: .3, post: 1.6, lines: [['T', 'Best wave of my life.', { speed: .88 }], ['T', '...Kevin.', { say: 'Kevin.', speed: .86, beat: 1.6 }], ['T', 'It meant nothing.', { speed: .84, beat: .9 }]],
      init: w => { w.swell = .05; w.stand(w.T, -.15, 4.7, 0).mood('proud'); w.bb = w.T.hold(props.bodyboard(), 'R'); w.bb.rotation.set(0, 0, 0); w.kv = w.put(kevin(1), -1.0, 4.4, .3); w.kv.position.y = .92; w.kv.rotation.z = .12; w.stand(w.G, .85, 4.3, -.4).mood('proud') },
      tick: (w, t, s) => { const L = s.L; const turn = t > L[0].end + .5; w.T.want.aR = turn ? [-.9, .3, .2] : [.9, -.1, .4]; w.T.root.rotation.y = turn ? mix(0, -.9, ease((t - L[0].end - .5) / .35)) : 0; w.T.look(turn ? V(-1.0, 1.2, 4.4) : V(-.1, 1.8, 10)).mood(turn ? 'worried' : 'proud'); w.G.look(w.T) } },
  ],
}
