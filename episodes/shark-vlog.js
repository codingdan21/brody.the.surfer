import { props, T, mix, ease, clamp } from '../web/world.js'
import { dude, kevin } from '../web/travel.js'
// In the style of an animal selfie-vlog (a charming creature vlogging its day with a selfie stick, always positive).
// Here: the polite shark vlogs "a good day to make new friends" in the lineup. Surf truth: every surfer's shark fear.
// Feel: cute (1 s, a shark taking a selfie) -> laugh at the panic -> sweet-sad "they are shy" -> big laugh at Brody's "...Hi." -> dread at the button.
const V = (x, y, z) => new T.Vector3(x, y, z), Z = -9
const stick = s => { const m = new T.Mesh(new T.CylinderGeometry(.018, .018, 1.25, 8), new T.MeshStandardMaterial({ color: '#2b2b2b', roughness: .5 })); m.position.set(.55, 1.0, .9); m.rotation.set(1.1, 0, -.5); s.add(m); const p = new T.Mesh(new T.BoxGeometry(.16, .3, .03), new T.MeshStandardMaterial({ color: '#111' })); p.position.set(0, .66, 0); m.add(p); return m }
const shark = (w, x = 0, z = Z, ry = 0) => { const s = w.add(props.shark(), x, -.75, z, ry); w.sh = w.say.S = s; stick(s); s.arms.forEach((a, i) => a.rotation.z = i ? -.9 : .2); return s }
const bob = (w, t, x = 0, z = Z, d = -.75) => w.sh.position.set(x, w.seaY(x, z, t) + d, z)
const SELFIE = [[.75, 1.25, Z + 3.1], [0, .7, Z], 46]   // the phone at the end of the stick
const surfers = [['#f1c19a', '#4a2f1c', '#2a6bd1'], ['#c98b5e', '#151515', '#e0a21a'], ['#f2d0b0', '#c9a25a', '#7a3db8'], ['#8d5a3b', '#2b1a10', '#d23c3c']]
export default {
  nr: 28, angle: 'absurd', feel: 'cute (1 s, a shark taking a selfie) -> laugh at the panic -> sweet-sad "they are shy" -> big laugh at Brody\'s "...Hi." -> dread at the button',
  hook: 'Shark vlog, day 1.', tags: ['#sharkweek', '#surflife'], title: 'Shark Vlog', caption: 'He just wants friends. 🦈📱', comment: 'Would you say hi back? Be honest.', tag: 'FOLLOW FOR DAY 2',
  shots: [
    { music: 'island', time: 'tag', cam: SELFIE, push: .04, pre: .05, post: .25, lines: [['S', 'Good morning, friends! Shark here!', { act: 'cheerful vlogger, warm and excited, smiling', speed: 1.02 }]], sfx: [{ n: 'boing', at: 0, vol: .5 }],
      init: w => { w.swell = .05; shark(w) }, tick: (w, t) => { bob(w, t); w.sh.turn = Math.sin(t * 2) * .1 } },
    { music: 'island', time: 'tag', cam: [[1.9, 1.7, Z + 3.0], [-.5, .5, Z - 4], 46], pre: .2, post: .2, lines: [['S', 'Today is a good day to make new friends!', { act: 'bright, hopeful, innocent', speed: 1.0 }]],
      init: w => { w.swell = .06; shark(w, .2, Z, .5); w.dd = surfers.map((c, i) => w.actor(dude({ skin: c[0], lid: c[0], hair: c[1], suit: c[2], name: 'X' }), 0, 0)) }, tick: (w, t) => { bob(w, t, .2, Z); w.dd.forEach((f, i) => { w.float(f, -2.2 + i * 1.15, Z - 4.2 - (i % 2) * .6, t + i, Math.PI * .9); f.mood('normal') }) } },
    { music: 'chase', time: 'tag', cam: [[1.9, 1.7, Z + 3.0], [-.5, .5, Z - 4], 46], pre: .1, post: .3, lines: [['X', 'SHARK!', { say: 'Shark!', speed: 1.1 }]], sfx: [{ n: 'whoosh', at: .3 }, { n: 'splash', at: .5 }],
      init: w => { w.swell = .06; shark(w, .2, Z, .5); w.dd = surfers.map((c, i) => w.actor(dude({ skin: c[0], lid: c[0], hair: c[1], suit: c[2], name: 'X' }), 0, 0)) }, tick: (w, t) => { bob(w, t, .2, Z); const k = Math.max(0, t - .35); w.dd.forEach((f, i) => { w.float(f, -2.2 + i * 1.15 + (i - 1.5) * k * 1.6, Z - 4.2 - (i % 2) * .6 - k * 3.2, t + i, Math.PI * .9 + (i - 1.5) * .4); f.mood('shock'); f.want.aL = f.want.aR = [.6 + Math.sin(t * 18 + i) * .6, .8, .3]; w.trail(t, f.root.position.x, .1, f.root.position.z, 3) }) } },
    { music: 'sweet', time: 'tag', cam: SELFIE, push: .06, pre: 1.0, post: .6, lines: [['S', '...They are shy.', { act: 'a little hurt, but understanding', say: 'They are shy.', speed: .86 }]],
      init: w => { w.swell = .05; shark(w) }, tick: (w, t) => { bob(w, t); w.sh.turn = -.15 } },
    { music: 'sneaky', time: 'tag', cam: [[.9, 1.4, Z + 3.4], [-.2, .6, Z - .4], 46], pre: .3, post: .4, lines: [['S', 'Oh! A brave one.', { act: 'delighted, pleasantly surprised', speed: .92 }]],
      init: w => { w.swell = .05; shark(w, .35, Z + .2, -.3); w.T.mood('tired'); w.T.board = w.add(kevin(1), 0, 0, 0); w.T.board.rotation.set(-1.4, 0, Math.PI) }, tick: (w, t) => { bob(w, t, .35, Z + .2); w.float(w.T, -.6, Z - .9, t, .3); w.T.mood('tired'); w.T.look(V(-.6, -1, Z + 2)) } },
    { music: 'none', time: 'tag', cam: [[.45, 1.3, Z + 3.3], [-.1, .85, Z - .4], 44], pre: .4, post: .2, lines: [['S', 'Say hi to my followers!', { act: 'friendly and excited, encouraging', speed: 1.0 }], ['T', '...Hi.', { act: 'terrified, tiny frozen voice', say: 'Hi.', speed: .85, beat: 1.4 }]],
      init: w => { w.swell = .05; shark(w, .3, Z - .2, -.35); w.T.board = w.add(kevin(1), 0, 0, 0); w.T.board.rotation.set(-1.4, 0, Math.PI) }, tick: (w, t, s) => { bob(w, t, .3, Z - .2); w.float(w.T, -.55, Z - .6, t, .35); const L = s.L; w.T.mood(t > L[0].start + .4 ? 'shock' : 'tired').look(t > L[0].start + .4 && t < L[1].start - .2 ? V(.3, 1.3, Z - .2) : V(.45, 1.3, Z + 3.3)) } },
    { music: 'none', time: 'tag', cam: [[.8, 1.7, Z + 4.2], [-.3, .4, Z - .6], 42], pre: .2, post: .5, min: 1.6, lines: [], sfx: [{ n: 'big_splash', at: .35 }],
      init: w => { w.swell = .05; shark(w, .3, Z - .2, -.35); w.T.board = w.add(kevin(1), 0, 0, 0); w.T.board.rotation.set(-1.4, 0, Math.PI); w.T.mood('shock') }, tick: (w, t) => { bob(w, t, .3, Z - .2); w.float(w.T, -.55, Z - .6, t, .35); const k = clamp((t - .2) / .3); w.T.body.rotation.z = k * 1.5; w.T.root.position.y -= k * .9; if (t > .35) w.trail(t, -.8, .05, Z - .6, 6) } },
    { music: 'island', time: 'abend', cam: SELFIE, push: .06, pre: .4, post: 1.6, lines: [['S', 'Best day ever.', { act: 'moved, happy, almost crying', speed: .92 }], ['S', 'Tomorrow: the swimming pool!', { act: 'very excited announcement', speed: .98, beat: .9 }]],
      init: w => { w.swell = .05; shark(w) }, tick: (w, t) => { bob(w, t); w.sh.turn = Math.sin(t * 1.5) * .12 } },
  ],
}
