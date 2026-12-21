import { props, T, mix, ease, clamp } from '../web/world.js'
import { kevin } from '../web/travel.js'
import { stick, sprayInit, burst, sprayDraw } from '../web/fx.js'
// Wave pool: the perfect wave, pure joy. Then Steve's bill: nine seconds, ninety euros. Then the extras, ten each,
// faster and faster: towel, wax, air. "...Air?" "You breathed."
const V = (x, y, z) => new T.Vector3(x, y, z)
const steve = (w, x = .45) => { w.ct = w.put(props.counter('WAVE WORLD'), x, 4.0); const g = w.put(props.gull(), x, 4.0); g.position.y = 1.07; g.scale.setScalar(1.5); const h = props.fedora(); h.position.set(0, .085, -.005); h.rotation.x = -.12; g.head.add(h); g.rotation.y = -.35; w.g = w.say.M = g }
// the receipt: a paper strip out of the till that gets longer with every ding, then runs across the floor to Brody's feet
const receipt = (w, x = .45) => { const m = new T.MeshStandardMaterial({ color: '#fff1a8', roughness: .8 }); w.r1 = w.add(new T.Mesh(new T.BoxGeometry(.3, 1, .012), m), x - .3, 0, 4.5); w.r2 = w.add(new T.Mesh(new T.BoxGeometry(.3, .012, 1), m), x - .3, .075, 4.5); w.r1.scale.y = .001; w.r2.scale.z = .001 }
const grow = (w, L, x = .45) => { const a = Math.min(L, 1.02), b = Math.max(0, L - 1.02); w.r1.scale.y = Math.max(a, .001); w.r1.position.set(x - .3, 1.04 - a / 2, 4.5); w.r2.scale.z = Math.max(b, .001); w.r2.position.set(x - .3 - b * .32, .075, 4.5 + b * .38); w.r2.rotation.y = -.7 }
export default {
  nr: 35, angle: 'relatable', feel: 'pure joy (perfect wave) -> pain (ninety euros) -> absurd escalation (towel, wax, AIR) -> laugh',
  hook: 'Wave pool:', tags: ['#wavepool', '#surfing', '#surfers'], title: 'Wave pool', caption: 'The best nine seconds of my life. And my bank account. 💸🌊', comment: 'Would you pay it? 👇',
  shots: [
    { meme: 'Wave pool:', music: 'surf', time: 'drinnen', shadow: 10, cam: [[2.8, 1.7, -5.0], [-.2, 1.6, -12.1], 60], pre: .9, post: .6, lines: [['T', 'BEST DAY OF MY LIFE!', { say: 'Best day of my life!', speed: 1.05 }]], sfx: [{ n: 'rumble', at: 0, vol: .5 }, { n: 'cheer', at: .6, vol: .5 }],
      init: w => { w.pool(); w.swell = .05; w.wv = w.add(props.wave(2.6, 56), 0, 0, -14.4); w.k = w.add(kevin(1), 0, 0, 0); w.k.scale.setScalar(1.05); w.T.mood('proud'); sprayInit(w) },
      tick: (w, t) => { w.wv.position.x = -t * 1.3; w.wv.tick(t); const x = mix(1.8, -1.2, clamp(t / 3.2)), y = 1.0 + Math.sin(t * 2.6) * .35, yaw = -.5 + Math.sin(t * 2.6) * .4, f = w.T; f.pose('surf'); w.ride(f, w.k, x, y, -12.1, t, yaw, -Math.sin(t * 2.6) * .3); f.sink = .12; stick(f, w.k); if (t > .9) { f.want.aL = [.2, 2.6, .2]; f.want.aR = [.2, 2.6, .2] } if (Math.floor(t * 30) % 2) burst(w, x + .5, y, -12.2, 6, 1.8, .6, -.3, t); sprayDraw(w, t) } },
    { music: 'none', time: 'drinnen', cam: [[-.3, 1.7, 11.2], [-.25, 1.3, 4.3], 34], push: .06, pre: .5, post: 1.1, lines: [['M', 'Nine seconds.', { speed: .9 }], ['M', 'Ninety euros.', { speed: .9, beat: .8 }]], sfx: [{ n: 'ding', after: 1, at: .1 }],
      init: w => { w.pool(); steve(w); receipt(w); w.stand(w.T, -.85, 4.7, .6).mood('proud'); w.k = w.carry(w.T, kevin(1), 'L') }, tick: (w, t, s) => { grow(w, t > s.L[1].start ? mix(0, .3, clamp((t - s.L[1].start) / .4)) : 0); w.T.look(w.g.position).mood(t > s.L[1].end ? 'shock' : 'proud') } },
    { music: 'none', time: 'drinnen', cam: [[-.25, 1.75, 11.8], [-.25, 1.05, 4.4], 36], push: .08, pre: .2, post: 1.5, lines: [['M', 'Towel. Ten.', { speed: 1.05, gap: .15 }], ['M', 'Wax. Ten.', { speed: 1.1, gap: .15 }], ['M', 'Air. Ten.', { speed: 1.1 }], ['T', '...Air?', { say: 'Air?', speed: .9, beat: .7 }], ['M', 'You breathed.', { speed: .88, beat: .8 }]], sfx: [{ n: 'ding', after: 0, at: .05 }, { n: 'ding', after: 1, at: .05 }, { n: 'ding', after: 2, at: .05 }, { n: 'ding', after: 4, at: .2 }],
      init: w => { w.pool(); steve(w); receipt(w); w.stand(w.T, -1.05, 4.9, .35).mood('shock') }, tick: (w, t, s) => { const L = [.3, .6, .9, 1.4, 1.4, 2.4], i = s.L.filter(l => t > l.start).length; grow(w, mix(L[Math.max(0, i - 1)], L[i], clamp((t - (s.L[i - 1]?.start ?? 0)) / .35))); w.g.rotation.y = -.35 + (t > s.L[4].start ? .3 : 0); w.T.look(w.g.position).mood(t > s.L[4].end ? 'tired' : 'shock') } },
  ],
}
