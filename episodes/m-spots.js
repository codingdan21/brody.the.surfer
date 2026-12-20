import { props, T, mix, ease, clamp } from '../web/world.js'
import { kevin } from '../web/travel.js'
// Meme: "What it's like to surf..." famous spots, one picture each. Nazaré (too big), Mavericks (cold + polite shark),
// Pipeline (the whole lineup turns), and the payoff every surfer knows: your home break, knee high, "PUMPING!"
const V = (x, y, z) => new T.Vector3(x, y, z)
const shiver = (f, t) => { f.body.rotation.z = Math.sin(t * 38) * .04; f.want.aL = [.9, .2, .9]; f.want.aR = [.9, -.2, -.9] }
export default {
  nr: 31, angle: 'relatable', feel: 'awe/fear -> cold fear -> social fear -> pure joy at a tiny wave (that is us)',
  hook: 'What it\'s like to surf:', tags: ['#nazare', '#mavericks', '#pipeline', '#homebreak'], title: 'What it\'s like to surf...', caption: 'Every spot is different. Except yours. 🌊', comment: 'What is YOUR home break like? 👇',
  shots: [
    { meme: 'Nazaré', music: 'epic', time: 'grau', shadow: 13, cam: [[.6, .7, 2.4], [0, 6.2, -16], 66], push: .06, pre: .4, post: 1.1, lines: [['T', '...I would like to go home now.', { say: 'I would like to go home now.', speed: .9, beat: 1.0 }]], sfx: [{ n: 'rumble', at: 0 }],
      init: w => { w.swell = .1; w.wv = w.add(props.wave(14, 90), 0, 0, -20); w.T.mood('shock') }, tick: (w, t) => { w.wv.position.z = -20 + t * .5; w.wv.tick(t); w.float(w.T, 0, -7.6, t, Math.PI); w.T.look(V(0, 9, -20)); w.T.want.aL = [.3, .1, .2] } },
    { meme: 'Mavericks', music: 'none', time: 'grau', cam: [[-.1, 1.15, -5.4], [.1, .55, -11.4], 42], pre: .5, post: .9, lines: [['S', 'Morning.', { speed: .9, beat: .9 }], ['T', 'M-m-m-morning.', { say: 'Mmm, morning.', speed: .85 }]], sfx: [{ n: 'plop', at: .2 }, { n: 'shiver', at: 1.6 }],
      init: w => { w.swell = .09; w.sh = w.say.S = w.add(props.shark(), .7, -.75, -11.6, -.5); w.T.mood('shock') }, tick: (w, t, s) => { w.float(w.T, -.5, -11, t, .4); shiver(w.T, t); w.sh.position.y = mix(-1.4, -.75, ease(clamp(t / .5))); w.T.look(w.sh.position) } },
    { meme: 'Pipeline', music: 'none', time: 'tag', cam: [[0, 1.6, -4.2], [0, .4, -11], 46], pre: 2.3, post: 1.0, lines: [['T', '...Aloha?', { say: 'Aloha?', speed: .9 }]], sfx: [{ n: 'whoosh', at: 1.0, vol: .4 }],
      init: w => { w.swell = .08; w.ex = []; for (let i = 0; i < 9; i++) { const f = w.extra(i, 0, 0, 0); f.mood('dry'); w.ex.push(f) } w.T.mood('proud') }, tick: (w, t) => { w.float(w.T, 0, -9.2, t, Math.PI); w.ex.forEach((f, i) => { const x = -3.2 + (i % 5) * 1.6 + (i > 4 ? .8 : 0), z = i > 4 ? -12.4 : -11, turn = t > 1.0 + i * .06; w.float(f, x, z, t + i, turn ? Math.atan2(-x, -9.2 - z) : Math.PI); f.look(turn ? w.T : V(x, 1, -30)) }); w.T.mood(t > 1.4 ? 'shock' : 'proud') } },
    { meme: 'Your home break', music: 'happy', time: 'tag', shadow: 13, cam: [[.9, 1.1, -4.4], [-.1, .9, -11.4], 46], pre: .3, post: 1.3, lines: [['T', 'PUMPING!', { speed: 1.0 }], ['G', 'It\'s knee high.', { speed: .9, beat: .9 }], ['T', 'PUMPING!', { say: 'Pumping.', speed: 1.0, beat: .6 }]], sfx: [{ n: 'splash', at: .1, vol: .4 }],
      init: w => { w.swell = .04; w.wv = w.add(props.wave(.55, 30), 0, 0, -12.2); w.k = w.add(kevin(1), 0, 0, 0); w.k.scale.setScalar(1.1); w.T.mood('proud') }, tick: (w, t, s) => { w.wv.position.x = -t * .4; w.wv.tick(t); const x = mix(1.2, -.8, clamp(t / 6)); w.ride(w.T, w.k, x, .25, -11.6, t, -.6, .1); w.T.pose('cheer'); w.float(w.G, -.95, -9.3, t, .9); w.G.mood('dry'); w.G.look(w.T); w.T.mood('proud'); w.T.look(V(0, 1.4, -6)) } },
  ],
}
