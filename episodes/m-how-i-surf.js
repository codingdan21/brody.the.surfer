import { props, T, mix, ease, clamp } from '../web/world.js'
import { kid, linda } from '../web/more.js'
import { cast, dude, kevin } from '../web/travel.js'
const V = (x, y, z) => new T.Vector3(x, y, z)
const C = [[0, 2.05, 12.9], [.02, 1.7, 4.5], 32]
// Meme: the film in his head, and the film on the phone.
export default {
  nr: 104, kind: 'meme', place: 'portugal', title: 'How I surf', caption: 'Never watch the video. Ever. 📱', comment: 'Have you ever watched yourself surf? How long did you need to recover?',
  shots: [
    { meme: 'How I think I look surfing:', music: 'epic', time: 'gold', shadow: 12, cam: [[1.9, 1.2, -4.2], [.5, 2.6, -14], 42], cam2: [[-.5, 1.2, -4.0], [-.3, 2.6, -14], 42], min: 4.0, pre: 0, lines: [], sfx: [{ n: 'rumble', at: 0 }, { n: 'cheer', at: .8 }, { n: 'whoosh', at: 1.6 }], init: w => { w.swell = .16; w.scenery(); w.wv = w.add(props.wave(6.4, 64), 0, 0, -15.4); w.k = w.add(kevin(0), 0, 0, 0); w.T.mood('proud') }, tick: (w, t) => { w.wv.position.x = -t * 2; w.wv.tick(t); const x = mix(2.2, -1.4, clamp(t / 4)), y = 1.9 + Math.sin(t * 1.9) * .55; w.ride(w.T, w.k, x, y, -12.9, t, -.4, Math.sin(t * 1.9) * .35); w.T.look(V(x, 2.6, -4)); w.trail(t, x + .8, y - .15, -12.9, 9) } },
    { meme: 'How I actually look surfing:', music: 'none', time: 'tag', cam: [[0, 1.75, 7.6], [0, 1.25, -1.2], 32], push: .05, pre: 2.2, post: 1.3, lines: [['C', 'Are you stuck, mister?', { speed: 1.0, gap: .7 }], ['T', '...No.', { say: 'No.', speed: .85 }]], sfx: [{ n: 'plop', at: .3 }, { n: 'plop', at: 1.4 }], init: w => { w.scenery(); w.swell = .02; w.wv = w.add(props.wave(.34, 30), 0, 0, -2.0); w.k = w.add(kevin(0), 0, 0, 0); w.T.pose('surf', true).mood('shock'); w.c = w.actor(kid(), 1.6, .2, -1.3) }, tick: (w, t, s) => { w.wv.position.x = -t * .3; w.wv.tick(t); w.ride(w.T, w.k, -.5 + Math.sin(t * 16) * .012, .08, -1.2, t, -.3, Math.sin(t * 7) * .09); w.T.want.aL = [.5 + Math.sin(t * 9) * .5, 1.35, .1]; w.T.want.aR = [-.2 - Math.sin(t * 9) * .5, 1.35, .1]; const k = clamp(t / 2); w.c.at(mix(2.4, .62, k), -.1, -.6, k < 1 ? -1.5 : -1.1); w.c.walk(k < 1 ? .8 : 0).look(k < 1 ? null : w.T); w.T.look(t > s.L[0].end ? w.c : V(-2, 1.4, 3)).mood(t > s.L[0].end ? 'tired' : 'shock') } },
  ],
}
