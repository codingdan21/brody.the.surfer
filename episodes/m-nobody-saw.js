import { props, T, ball, mix, ease, clamp } from '../web/world.js'
import { kid, linda } from '../web/more.js'
import { cast, dude, kevin } from '../web/travel.js'
const V = (x, y, z) => new T.Vector3(x, y, z)
const C = [[0, 2.05, 12.9], [.02, 1.7, 4.5], 32], ONE = [[0, 2.0, 11.4], [.02, 1.85, 4.5], 30]
// Meme: physics.
const crowd = (w, up) => { w.swell = .06; const A = [w.actor(linda(), -.75, 4.4, 0), w.actor(kid(), 0, 4.8, 0), w.actor(cast.old(), .8, 4.4, 0)]; w.A = A; A.forEach((f, i) => { f.mood('tired'); const p = f.hold(props.phone(), 'R'); p.rotation.set(-.3, 0, 0); f.pose('phone', true) }) }
const RIDE = [[1.2, 1.6, -3.4], [.3, 2.2, -12.6], 38], RIDE2 = [[-.6, 1.6, -3.2], [-.3, 2.2, -12.6], 38]
const wv = (w, m) => { w.swell = .1; w.wv = w.add(props.wave(4.6, 58), 0, 0, -14); w.k = w.add(kevin(1), 0, 0, 0); w.T.mood(m) }
export default {
  nr: 114, kind: 'meme', title: 'Nobody saw it', caption: 'A law of nature. Send this to a witness who was not looking. 📵', comment: 'Best wave of your life: who was watching? Exactly.',
  shots: [
    { meme: 'Best wave of my life:', music: 'epic', time: 'gold', shadow: 11, cam: RIDE, cam2: RIDE2, min: 2.6, pre: 0, lines: [], sfx: [{ n: 'rumble', at: 0 }, { n: 'whoosh', at: .6 }], init: w => wv(w, 'proud'), tick: (w, t) => { w.wv.position.x = -t * 1.8; w.wv.tick(t); const x = mix(1.6, -.9, clamp(t / 2.8)); w.ride(w.T, w.k, x, 1.4 + Math.sin(t * 2.2) * .4, -12.2, t, -.4, Math.sin(t * 2.2) * .28); w.trail(t, x + .8, 1.3, -12.2, 8) } },
    { meme: 'Everyone on the beach:', music: 'none', time: 'gold', cam: C, min: 1.9, pre: 0, lines: [], sfx: [{ n: 'gull', at: .5, vol: .4 }], init: w => crowd(w), tick: w => w.A.forEach(f => f.look(null)) },
    { meme: 'Me falling off at walking speed:', music: 'none', time: 'gold', shadow: 11, cam: RIDE, cam2: RIDE2, min: 2.3, pre: 0, lines: [], sfx: [{ n: 'boing', at: .6 }, { n: 'big_splash', at: 1.3 }], init: w => wv(w, 'shock'), tick: (w, t) => { w.wv.position.x = -t * .8; w.wv.tick(t); const k = t - .6; if (k < 0) w.ride(w.T, w.k, .3, 1.1, -12.2, t, -.4, Math.sin(t * 20) * .2); else { w.T.at(.3 - k * .5, 1.1 + k * 2 - k * k * 4.6, -12.2, -.4); w.T.body.rotation.z = -k * 5; w.T.pose('cheer'); w.k.position.set(.8, 1.1 + k * 1.2 - k * k * 2, -12.2); w.k.rotation.z = k * 4 } if (t > 1.3 && t < 1.7) w.splash(-.1, .3, -12, 8, 1.4) } },
    { meme: 'Everyone on the beach:', music: 'none', time: 'gold', cam: C, push: .12, pre: .3, post: 1.3, lines: [['O', 'Did you film it?', { speed: 1.0, gap: .25 }], ['C', 'In slow motion!', { speed: 1.05 }]], sfx: [{ n: 'cheer', at: .05 }], init: w => { crowd(w); w.A.forEach(f => { f.mood('shock'); f.moodNow = [...f.moodWant] }) }, tick: (w, t, s) => { w.A.forEach((f, i) => { f.want.aR = [1.35, -.15, .5]; f.look(V(0, 1.6, 12)) }); if (t > s.L[0].start && t < s.L[1].end) { w.A[2].look(w.A[1]); w.A[1].look(w.A[2]) } } },
  ],
}
