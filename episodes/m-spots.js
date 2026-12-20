import { props, T, mix, ease, clamp } from '../web/world.js'
import { kevin } from '../web/travel.js'
// Meme: "What it's like to surf..." famous spots, one picture each. Nazaré (22 m, jet skis, lighthouse), Mavericks (cold + polite shark),
// Pipeline (nine locals on one wave, Brody watches), and the payoff every surfer knows: your home break, knee high, "PUMPING!"
const V = (x, y, z) => new T.Vector3(x, y, z)
const shiver = (f, t) => { f.body.rotation.z = Math.sin(t * 38) * .04; f.want.aL = [.9, .2, .9]; f.want.aR = [.9, -.2, -.9] }
// Nazaré: a 22 m dark wall, spray blowing off the lip, tow-in jet skis tiny on the face
const jetski = c => { const g = new T.Group(), M = (col, o = {}) => new T.MeshStandardMaterial({ color: col, roughness: .5, ...o }), add = (geo, m, x, y, z) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o }
  add(new T.BoxGeometry(2.8, .5, 1.0), M(c), 0, .25, 0); add(new T.ConeGeometry(.5, 1.0, 4), M(c), 1.8, .25, 0).rotation.z = -Math.PI / 2; add(new T.BoxGeometry(1.0, .25, .5), M('#15181c'), -.3, .62, 0)
  add(new T.CylinderGeometry(.22, .26, 1.0, 8), M('#15181c'), -.2, 1.25, 0); add(new T.SphereGeometry(.24, 10, 8), M('#e8483f'), -.2, 1.95, 0); return g }
const mist = (w, n = 70) => { w.mist = []; for (let i = 0; i < n; i++) { const m = new T.Mesh(new T.SphereGeometry(1, 10, 8), new T.MeshStandardMaterial({ color: '#f2f6f6', transparent: true, opacity: .55, roughness: 1 })); m.castShadow = false; w.scene.add(m); w.mist.push(m); m.ph = Math.random(); m.x0 = (Math.random() - .5) * 70 } }
const nazare = w => { w.swell = .16; w.wv = w.add(props.wave(22, 140), 0, 0, -36); w.wv.traverse(o => { const c = o.geometry?.attributes?.color; if (!c) return; for (let i = 0; i < c.count; i++) { c.setXYZ(i, c.getX(i) * .42 + .02, c.getY(i) * .5 + .03, c.getZ(i) * .56 + .05) } c.needsUpdate = true })
  w.jets = [w.add(jetski('#ffd23c'), 0, 0, 0), w.add(jetski('#e8483f'), 0, 0, 0)]; w.jets.forEach(j => j.scale.setScalar(.7)); w.T.mood('shock') }
const nazareTick = (w, t) => { const z = -36 + t * .9; w.wv.position.z = z; w.wv.tick(t)
  ;[[-16 + t * 5.5, 5.5, 1], [2 - t * 4.2, 10.5, -1]].forEach(([x, y, d], i) => { const j = w.jets[i]; j.position.set(x, y, z + 16.5 - y * .75); j.rotation.set(0, d > 0 ? 0 : Math.PI, d * .12); w.splash(x - d * 1.4, y, z + 16.6 - y * .75, 6, 2.6) })
  w.float(w.T, 9.0, -1.6, t, Math.PI + .3); w.T.look(V(-4, 12, -30)); w.T.want.aL = [.3, .1, .2] }
export default {
  nr: 31, angle: 'relatable', feel: 'awe/fear -> cold fear -> social fear -> pure joy at a tiny wave (that is us)',
  hook: 'What it\'s like to surf:', tags: ['#nazare', '#mavericks', '#pipeline', '#homebreak'], title: 'What it\'s like to surf...', caption: 'Every spot is different. Except yours. 🌊', comment: 'What is YOUR home break like? 👇',
  shots: [
    { meme: 'Nazaré', music: 'epic', time: 'grau', cam: [[12, 1.0, 1.8], [-5, 12.5, -26], 70], push: .04, pre: .6, post: 1.2, lines: [['T', '...I would like to go home now.', { say: 'I would like to go home now.', speed: .9, beat: 1.2 }]], sfx: [{ n: 'rumble', at: 0 }, { n: 'engine', at: .2, vol: .35 }, { n: 'boom', at: 1.4, vol: .6 }],
      init: nazare, tick: nazareTick },
    { meme: 'Mavericks', music: 'none', time: 'grau', cam: [[-.1, 1.15, -5.4], [.1, .55, -11.4], 42], pre: .5, post: .9, lines: [['S', 'Morning.', { speed: .9, beat: .9 }], ['T', 'M-m-m-morning.', { say: 'Mmm, morning.', speed: .85 }]], sfx: [{ n: 'plop', at: .2 }, { n: 'shiver', at: 1.6 }],
      init: w => { w.swell = .09; w.sh = w.say.S = w.add(props.shark(), .7, -.75, -11.6, -.5); w.T.mood('shock') }, tick: (w, t, s) => { w.float(w.T, -.5, -11, t, .4); shiver(w.T, t); w.sh.position.y = mix(-1.4, -.75, ease(clamp(t / .5))); w.T.look(w.sh.position) } },
    { meme: 'Pipeline', music: 'epic', time: 'tag', shadow: 13, cam: [[.2, 1.5, -4.4], [0, 1.0, -12], 52], pre: 3.4, post: 1.4, lines: [['T', '...Best seat in the house.', { say: 'Best seat in the house.', speed: .9 }]], sfx: [{ n: 'rumble', at: .3, vol: .6 }, { n: 'cheer', at: 1.2, vol: .5 }],
      init: w => { w.swell = .08; w.wv = w.add(props.wave(2.3, 70), 0, 0, -13.9); w.ex = []; for (let i = 0; i < 9; i++) { const f = w.extra(i, 0, 0, 0); f.mood('proud'); w.ex.push(f) } w.T.mood('proud') },
      tick: (w, t) => { w.wv.position.x = -t * 1.2; w.wv.tick(t); const go = t > 1.0
        // the whole lineup takes the same wave, nine on one, while Brody sits and watches
        w.ex.forEach((f, i) => { if (!go) { const x = -2.6 + (i % 5) * 1.3 + (i > 4 ? .65 : 0); w.float(f, x, i > 4 ? -11.6 : -10.6, t + i, Math.PI); f.look(V(x, 1, -30)); return }
          const k = t - 1.0, x = 4.2 - k * 2.3 - i * .95, y = .55 + .45 * Math.sin(i * 1.7) * .5 + .25; f.pose('surf'); w.ride(f, f.board, x, y, -12.5, t + i, -.55, -.15); f.sink = .12 })
        w.float(w.T, -.2, -8.4, t, t > 2.6 ? .25 : Math.PI - .5); w.T.look(t > 2.6 ? V(.2, 1.5, -4.4) : V(-1, 1, -12.5)); w.T.mood(t > 2.6 ? 'tired' : 'proud') } },
    { meme: 'Your home break', music: 'happy', time: 'tag', shadow: 13, cam: [[.9, 1.1, -4.4], [-.1, .9, -11.4], 46], pre: .3, post: 1.3, lines: [['T', 'PUMPING!', { speed: 1.0 }], ['G', 'It\'s knee high.', { speed: .9, beat: .9 }], ['T', 'PUMPING!', { say: 'Pumping.', speed: 1.0, beat: .6 }]], sfx: [{ n: 'splash', at: .1, vol: .4 }],
      init: w => { w.swell = .04; w.wv = w.add(props.wave(.55, 30), 0, 0, -12.2); w.k = w.add(kevin(1), 0, 0, 0); w.k.scale.setScalar(1.1); w.T.mood('proud') }, tick: (w, t, s) => { w.wv.position.x = -t * .4; w.wv.tick(t); const x = mix(1.2, -.8, clamp(t / 6)); w.ride(w.T, w.k, x, .25, -11.6, t, -.6, .1); w.T.pose('cheer'); w.float(w.G, -.95, -9.3, t, .9); w.G.mood('dry'); w.G.look(w.T); w.T.mood('proud'); w.T.look(V(0, 1.4, -6)) } },
  ],
}
