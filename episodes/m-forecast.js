import { props, T, mix, ease, clamp } from '../web/world.js'
import { kevin } from '../web/travel.js'
// Meme: the forecast and the sea have never met.
const V = (x, y, z) => new T.Vector3(x, y, z), Z = -11
const C = [[0, 1.7, -3.6], [0, 1.9, Z - 3], 38]
const one = (w, s = .08) => { w.swell = s; w.T.board = w.add(kevin(1), 0, 0, Z); w.T.board.rotation.set(-1.4, 0, Math.PI); w.T.pose('straddle', true) }
export default {
  nr: 116, kind: 'meme', angle: 'absurd', place: 'portugal', title: 'Forecast', caption: 'Never trust the app. Never. 📱🌊', comment: 'Which forecast app lies the most? (No names. Just vibes.)',
  shots: [
    { meme: 'Forecast: "small, clean, perfect for beginners"', music: 'island', time: 'tag', cam: [[1.1, 1.55, -5.6], [0, 1.4, Z], 34], cam2: [[5.4, 2.6, -2.0], [-1.0, 4.2, Z - 6], 52], pre: .05, post: 1.0, lines: [['T', 'Small one, Kevin.', { speed: 1.0 }]], sfx: [{ n: 'rumble', at: 0 }, { n: 'boom', at: 1.25 }], init: w => { one(w); w.wv = w.add(props.wave(9.5, 80), 0, 0, -22); w.T.mood('proud') }, tick: (w, t, s) => { w.float(w.T, 0, Z, t, 0); w.wv.position.z = mix(-30, -19, clamp(t / 2.6)); w.wv.scale.y = mix(.4, 1, ease(t / 1.5)); w.wv.tick(t); w.T.look(V(0, 1.5, -3)).mood(t > s.L[0].end + .1 ? 'shock' : 'proud') } },
    { meme: 'Forecast: "8 feet. Epic. Once a year."', music: 'none', time: 'tag', cam: [[.25, 1.7, -3.9], [.25, 1.4, Z], 31], pre: .45, post: 1.3, lines: [['T', 'Epic.', { speed: .85, gap: .5 }], ['G', 'Told you.', { speed: .88 }]], sfx: [{ n: 'plop', at: .1 }], init: w => { one(w, .004); w.b2 = w.add(props.bodyboard(), 0, 0, Z); w.G.pose('straddle', true).mood('dry'); w.d = w.add(props.duck(), 0, 0, 0); w.d.scale.setScalar(2.4); w.T.mood('tired') }, tick: (w, t, s) => { w.float(w.T, -.45, Z, t, .05); const y = w.seaY(.95, Z, t); w.b2.position.set(.95, y - .02, Z); w.b2.rotation.set(-1.5, Math.PI - .3, 0, 'YXZ'); w.G.at(.95, y, Z, -.3); w.G.sink = .6; w.G.want.lL = w.G.want.lR = [1.0, .5, 1.2]; w.d.position.set(mix(-1.6, .9, t / 4), w.seaY(0, Z - 1, t) + .08, Z - 1.1); w.d.rotation.y = 1.4; w.T.look(t > s.L[0].end + .2 ? w.G : V(0, 1.4, -4)); w.G.look(t > s.L[1].start - .2 ? w.T : V(0, 1.4, -4)) } },
  ],
}
