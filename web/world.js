// Figures, props and sets. Everything is built from simple shapes on purpose: that is the look.
import * as T from './three.module.js'
export { T }

let seed = 7
export const rnd = (a = 1, b) => { seed = (seed * 16807) % 2147483647; const r = seed / 2147483647; return b === undefined ? r * a : a + r * (b - a) }
export const reseed = n => { seed = n * 7919 + 7 }
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const ease = x => { x = clamp(x); return x * x * (3 - 2 * x) }
export const mix = (a, b, k) => a + (b - a) * k
const V = (x, y, z) => new T.Vector3(x, y, z)

// ---------- building blocks ----------
const mats = {}
export function mat(color, o = {}) {
  const k = color + JSON.stringify(o)
  return mats[k] ??= new T.MeshStandardMaterial({ color, roughness: .78, metalness: 0, ...o })
}
export function mesh(geo, m, x = 0, y = 0, z = 0, parent) {
  const o = new T.Mesh(geo, typeof m === 'string' ? mat(m) : m)
  o.position.set(x, y, z); o.castShadow = o.receiveShadow = true
  parent?.add(o); return o
}
export const ball = (r, m, x, y, z, p, sx = 1, sy = 1, sz = 1) => { const o = mesh(new T.SphereGeometry(r, 28, 20), m, x, y, z, p); o.scale.set(sx, sy, sz); return o }
export const box = (w, h, d, m, x, y, z, p) => mesh(new T.BoxGeometry(w, h, d), m, x, y, z, p)
export const tube = (r1, r2, h, m, x, y, z, p, seg = 20) => mesh(new T.CylinderGeometry(r1, r2, h, seg), m, x, y, z, p)
const limb = (r, len, m, p, r2 = r) => { // hangs down from its joint
  const g = new T.Group(); p?.add(g)
  tube(r, r2, len, m, 0, -len / 2, 0, g); ball(r, m, 0, 0, 0, g); ball(r2, m, 0, -len, 0, g); return g
}
export function canvasTex(w, h, draw, rx = 1, ry = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h)
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t
}
const speckle = (base, dots, n, size = 2) => (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h)
  for (let i = 0; i < n; i++) { g.fillStyle = dots[i % dots.length]; g.globalAlpha = rnd(.15, .6); g.fillRect(rnd(w), rnd(h), rnd(1, size), rnd(1, size)) }
  g.globalAlpha = 1
}
export function sign(text, w, h, bg = '#fff', fg = '#1b2b3a', font = 120) {
  const t = canvasTex(1024, 1024 * h / w, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.fillStyle = fg; g.font = `${font}px Lilita`; g.textAlign = 'center'; g.textBaseline = 'middle'; const l = text.split('\n'); l.forEach((s, i) => g.fillText(s, W / 2, H / 2 + (i - (l.length - 1) / 2) * font * 1.1)) })
  return new T.MeshStandardMaterial({ map: t, roughness: .9 })
}

// ---------- props ----------
export const props = {
  shortboard(len = 1.75, stripe = '#e8483f') {
    const g = new T.Group(), s = new T.Shape(), w = .235
    s.moveTo(0, len / 2); s.bezierCurveTo(w * .9, len * .33, w * 1.15, 0, w * .62, -len / 2 + .03); s.quadraticCurveTo(0, -len / 2 - .02, -w * .62, -len / 2 + .03); s.bezierCurveTo(-w * 1.15, 0, -w * .9, len * .33, 0, len / 2)
    const geo = new T.ExtrudeGeometry(s, { depth: .035, bevelEnabled: true, bevelSize: .015, bevelThickness: .012, curveSegments: 20 }); geo.translate(0, 0, -.018)
    mesh(geo, '#f6f3ea', 0, 0, 0, g); box(.035, len * .8, .002, stripe, 0, 0, .033, g); box(.035, len * .8, .002, stripe, 0, 0, -.033, g)
    for (const x of [-.1, 0, .1]) { const f = tube(.001, .06, .12, '#222c35', x, -len / 2 + (x ? .26 : .14), -.08, g, 3); f.rotation.x = -1.57; f.scale.x = .25 }
    return g
  },
  bodyboard() {
    const g = new T.Group(), s = new T.Shape()
    s.moveTo(-.16, .52); s.lineTo(.16, .52); s.quadraticCurveTo(.3, .2, .28, 0); s.lineTo(.22, -.5); s.quadraticCurveTo(0, -.4, -.22, -.5); s.lineTo(-.28, 0); s.quadraticCurveTo(-.3, .2, -.16, .52)
    const geo = new T.ExtrudeGeometry(s, { depth: .06, bevelEnabled: true, bevelSize: .012, bevelThickness: .01 }); geo.translate(0, 0, -.03)
    mesh(geo, mat('#ff9838', { emissive: '#3a1400' }), 0, 0, 0, g); box(.3, .07, .002, '#14b8b0', 0, .2, .043, g); box(.3, .07, .002, '#ff3d8b', 0, .1, .043, g); box(.3, .07, .002, '#14b8b0', 0, .2, -.043, g)
    const pts = []; for (let i = 0; i <= 160; i++) { const a = i / 160; pts.push(V(Math.cos(a * 75) * .022 + .12 + a * .06, .4 - a * .62, .07 + Math.sin(a * 75) * .022)) }
    mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 320, .006, 5), '#15181c', 0, 0, 0, g); return g
  },
  phone() { const g = new T.Group(); box(.09, .18, .015, '#15181c', 0, 0, 0, g); const s = box(.078, .16, .002, new T.MeshBasicMaterial({ color: '#bfe9ff' }), 0, 0, .009, g); s.castShadow = false; return g },
  coffee() { const g = new T.Group(); tube(.045, .035, .12, '#f2efe6', 0, 0, 0, g); tube(.047, .047, .015, '#5b3a26', 0, .066, 0, g); tube(.044, .04, .05, '#b98a5a', 0, 0, 0, g); return g },
  icecream() { const g = new T.Group(); tube(.045, .008, .13, '#d79b52', 0, 0, 0, g); ball(.055, '#ff9fc0', 0, .09, 0, g); ball(.045, '#fff3d6', .01, .16, 0, g); return g },
  chair() { const g = new T.Group(); box(.6, .04, .5, '#2bb3c0', 0, .38, 0, g); const b = box(.6, .6, .04, '#2bb3c0', 0, .68, -.27, g); b.rotation.x = -.15; for (const x of [-.28, .28]) for (const z of [-.22, .22]) tube(.018, .018, .4, '#c9ced2', x, .19, z, g); return g },
  bag() { const g = new T.Group(); const b = tube(.1, .085, .24, '#d8b07a', 0, 0, 0, g, 8); for (let i = 0; i < 5; i++) ball(.05, '#c98a43', rnd(-.05, .05), .12 + rnd(.03), rnd(-.05, .05), g); return g },
  fries() { const g = new T.Group(); tube(.075, .045, .14, '#fff', 0, 0, 0, g, 4); for (let i = 0; i < 14; i++) { const f = box(.014, .13, .014, '#f7c53a', rnd(-.045, .045), .1, rnd(-.045, .045), g); f.rotation.set(rnd(-.3, .3), 0, rnd(-.3, .3)) } return g },
  camera() { const g = new T.Group(); box(.17, .11, .07, '#23282e', 0, 0, 0, g); const l = tube(.035, .035, .06, '#0d0f12', -.02, 0, .06, g); l.rotation.x = 1.57; box(.04, .02, .02, '#e8483f', .05, .065, 0, g); return g },
  hairdryer() { const g = new T.Group(); const b = tube(.05, .06, .2, '#ff3d8b', 0, 0, 0, g); b.rotation.x = 1.57; tube(.022, .022, .15, '#ff3d8b', 0, -.09, -.05, g); return g },
  key() { const g = new T.Group(); mesh(new T.TorusGeometry(.035, .01, 8, 20), mat('#e3b93c', { metalness: .5, roughness: .4 }), 0, .04, 0, g); box(.014, .09, .01, '#e3b93c', 0, -.04, 0, g); box(.03, .012, .01, '#e3b93c', .012, -.07, 0, g); return g },
  suitcase() { const g = new T.Group(); box(.24, .17, .08, '#8a4b2a', 0, .085, 0, g); box(.25, .02, .085, '#5b2f19', 0, .1, 0, g); mesh(new T.TorusGeometry(.035, .008, 6, 16, Math.PI), '#3a2012', 0, .17, 0, g); return g },
  crab() { const g = new T.Group(); const mo = ball(.034, '#3a1014', 0, .1, .114, g, 1.3, .2, .4); g.claws = []; g.talk = a => { mo.scale.y = .2 + a * 1.5; g.claws.forEach((c, i) => c.position.y = .13 + a * .08 * (i ? 1 : .5)) }; ball(.12, '#e4502e', 0, .1, 0, g, 1.25, .65, 1); for (const s of [-1, 1]) { tube(.01, .01, .07, '#e4502e', s * .04, .19, .06, g); ball(.028, '#fff', s * .04, .235, .06, g); ball(.013, '#111', s * .04, .235, .085, g); g.claws.push(ball(.055, '#c93f20', s * .2, .13, .07, g, 1.2, .9, .7)); for (let i = 0; i < 3; i++) { const l = tube(.012, .008, .12, '#c93f20', s * .15, .06, -.05 + i * .05, g); l.rotation.z = s * .9 } } return g },
  van(color = '#3fa7b5', roof = '#f4efe2', boards = 0) {
    const g = new T.Group(), s = new T.Shape()
    s.moveTo(-2.1, .35); s.lineTo(2.15, .35); s.lineTo(2.2, 1.0); s.lineTo(1.75, 1.85); s.quadraticCurveTo(1.65, 2.05, 1.4, 2.05); s.lineTo(-1.95, 2.05); s.quadraticCurveTo(-2.15, 2.05, -2.15, 1.8); s.lineTo(-2.1, .35)
    const geo = new T.ExtrudeGeometry(s, { depth: 1.6, bevelEnabled: true, bevelSize: .06, bevelThickness: .06 }); geo.translate(0, 0, -.8)
    mesh(geo, color, 0, 0, 0, g); box(3.5, .1, 1.5, roof, -.25, 2.13, 0, g); box(4.35, .1, 1.76, roof, .02, 1.1, 0, g)
    const glass = mat('#22343f', { roughness: .25 })
    for (const z of [-.865, .865]) { for (const x of [-1.45, -.4, .65]) box(.85, .52, .02, glass, x, 1.56, z, g); box(.02, 1.45, .02, '#1b2329', 1.18, 1.1, z, g); box(.14, .03, .04, '#d7dcdf', 1.0, 1.0, z * 1.02, g) }
    const ws = box(.03, .86, 1.45, glass, 2.0, 1.5, 0, g); ws.rotation.z = .5
    for (const z of [-.55, .55]) { const l = tube(.13, .13, .06, mat('#fff3c4', { emissive: '#665c33' }), 2.22, .82, z, g); l.rotation.z = 1.57 } box(.1, .16, 1.75, '#d7dcdf', 2.22, .42, 0, g); box(.1, .16, 1.75, '#d7dcdf', -2.18, .42, 0, g); box(.02, .13, .45, '#fff', 2.28, .6, 0, g)
    g.wheels = []; g.lights = g.children.filter(o => o.geometry?.type === 'CylinderGeometry' && o.position.x > 2.2)
    for (const x of [-1.35, 1.35]) for (const z of [-.8, .8]) { const a = tube(.46, .46, .06, '#141719', x, .46, z * 1.06, g, 24); a.rotation.x = 1.57; const w = new T.Group(); w.position.set(x, .36, z * 1.1); g.add(w); const r = tube(.36, .36, .2, '#22272b', 0, 0, 0, w, 24); r.rotation.x = 1.57; const h = tube(.17, .17, .22, '#d7dcdf', 0, 0, 0, w, 6); h.rotation.x = 1.57; g.wheels.push(w) }
    for (let i = 0; i < boards; i++) { const b = props.shortboard(2.1, ['#e8483f', '#f0b429', '#2b6cb0', '#2f9e6e'][i % 4]); b.rotation.set(-1.57, 0, 1.57); b.position.set(-.2, 2.28 + i * .09, (i % 2) * .12); g.add(b) }
    return g
  },
  gull() {
    const g = new T.Group(); ball(.16, '#f7f7f4', 0, .3, 0, g, .85, .85, 1.45); const hd = new T.Group(); hd.position.set(0, .5, .18); g.add(hd); g.head = hd
    ball(.1, '#f7f7f4', 0, 0, 0, hd); tube(.05, .06, .16, '#f7f7f4', 0, .4, .14, g).rotation.x = .4
    const b = tube(.004, .035, .15, '#f2a81d', 0, 0, .15, hd, 8); b.rotation.x = 1.57; const jw = new T.Group(); jw.position.set(0, -.02, .08); hd.add(jw); tube(.003, .026, .11, '#d98c10', 0, 0, .055, jw, 8).rotation.x = 1.57; g.jaw = jw; g.talk = a => { jw.rotation.x = a * .75; hd.rotation.x = (g.nod || 0) - a * .2; hd.rotation.y = g.turn || 0; hd.rotation.z = g.tilt || 0 }; for (const s of [-1, 1]) { ball(.03, '#fff', s * .055, .035, .06, hd); ball(.014, '#111', s * .062, .035, .086, hd) }
    g.wings = [-1, 1].map(s => { const w = new T.Group(); w.position.set(s * .11, .36, 0); g.add(w); const m = ball(.16, '#9aa7b0', s * .02, -.04, -.06, w, .22, .6, 1.4); return w })
    for (const s of [-1, 1]) { tube(.01, .01, .18, '#f2a81d', s * .05, .09, 0, g); box(.06, .01, .09, '#f2a81d', s * .05, .005, .03, g) } return g
  },
  fedora(c = '#1d1f26') { const g = new T.Group(); tube(.075, .1, .085, c, 0, .045, 0, g); tube(.102, .104, .022, '#c4281c', 0, .014, 0, g); tube(.17, .17, .012, c, 0, 0, 0, g); ball(.05, c, 0, .085, 0, g, 1.3, .35, 1); return g },
  shades() { const g = new T.Group(); for (const s of [-1, 1]) { const l = tube(.036, .036, .014, mat('#0b0c0f', { roughness: .15 }), s * .055, 0, 0, g); l.rotation.x = 1.57; l.rotation.z = -s * .5 } box(.05, .01, .01, '#0b0c0f', 0, .012, .022, g); return g },
  post(h = 1.35) { const g = new T.Group(); tube(.13, .15, h, '#8a6a48', 0, h / 2, 0, g, 12); tube(.14, .14, .05, '#6f5338', 0, h, 0, g, 12); for (const y of [.3, .36, .42]) mesh(new T.TorusGeometry(.15, .018, 6, 20), '#d9c69a', 0, y * h / .5, 0, g).rotation.x = 1.57; return g },
  lamp() { const g = new T.Group(); tube(.05, .07, 4.2, '#3b4248', 0, 2.1, 0, g); const a = tube(.04, .04, 1.1, '#3b4248', .5, 4.15, 0, g); a.rotation.z = 1.57; const b = box(.5, .1, .24, '#3b4248', 1.0, 4.12, 0, g); const l = box(.42, .03, .18, new T.MeshBasicMaterial({ color: '#fff0c0' }), 1.0, 4.06, 0, g); l.castShadow = b.castShadow = false; const c = mesh(new T.ConeGeometry(1.7, 4.05, 40, 1, true), new T.MeshBasicMaterial({ color: '#ffe9ad', transparent: true, opacity: .09, side: T.DoubleSide, depthWrite: false }), 1.0, 2.03, 0, g); c.castShadow = c.receiveShadow = false; return g },
  paperbag() { const g = new T.Group(); const m = mat('#c99a63', { roughness: 1 }); box(.26, .34, .17, m, 0, .17, 0, g); box(.28, .05, .19, '#b5854f', 0, .345, 0, g); return g },
  duck() { const g = new T.Group(); ball(.14, '#ffd23c', 0, .08, 0, g, .9, .75, 1.3); ball(.09, '#ffd23c', 0, .24, .1, g); const b = ball(.04, '#ff8a1f', 0, .22, .2, g, 1.2, .4, 1); for (const s of [-1, 1]) ball(.014, '#111', s * .045, .27, .17, g); return g },
  grass(n = 9, h = .7) { const g = new T.Group(); for (let i = 0; i < n; i++) { const b = tube(.002, .016, h * rnd(.6, 1.1), ['#8fa55a', '#a9b56c', '#75904b'][i % 3], rnd(-.18, .18), h * .4, rnd(-.18, .18), g, 4); b.rotation.set(rnd(-.35, .35), 0, rnd(-.35, .35)) } return g },
  fire() { const g = new T.Group(); for (let i = 0; i < 5; i++) { const l = tube(.05, .05, .7, '#6b4226', 0, .08, 0, g, 8); l.rotation.set(1.45, 0, i * 1.26) } g.fl = []; for (let i = 0; i < 7; i++) { const f = mesh(new T.ConeGeometry(.12, .5, 6), new T.MeshBasicMaterial({ color: ['#ff8a1f', '#ffd23c', '#ff5a1f'][i % 3] }), rnd(-.13, .13), .32, rnd(-.13, .13), g); f.castShadow = false; g.fl.push(f) } for (let i = 0; i < 9; i++) ball(.09, '#8a8780', Math.cos(i * .7) * .42, .04, Math.sin(i * .7) * .42, g); return g },
  stand() { const g = new T.Group(); box(2.6, 1.1, 1.4, '#f4efe2', 0, .55, 0, g); box(2.8, .08, 1.6, '#e8483f', 0, 1.12, 0, g); for (const x of [-1.25, 1.25]) tube(.04, .04, 1.4, '#d7dcdf', x, 1.8, .65, g); box(2.6, 1.4, .08, '#f4efe2', 0, 1.8, -.65, g); for (let i = 0; i < 7; i++) { const a = box(.4, .06, 1.9, i % 2 ? '#fff' : '#e8483f', -1.2 + i * .4, 2.58, .1, g); a.rotation.x = .18 } box(1.9, .55, .06, sign('FRIES', 1.9, .55, '#ffd23c', '#c4281c', 240), 0, 3.0, .75, g); return g },
}

// ---------- characters ----------
const POSES = { // arm: [forward, outward, elbow]  leg: [forward, outward, knee]  torso/head: [nod, turn, tilt]
  stuckDown: { aL: [2.5, .5, 1.2], aR: [1.2, .9, 1.4], lL: [1.1, .4, 1.3], lR: [.2, .3, .6] },
  reach: { aR: [1.35, .1, .1], aL: [.3, .3, .6], lL: [1.1, .15, 1.6], lR: [.9, .15, 1.5], t: [.35, 0, 0] },
  stand: { aL: [0, .14, .15], aR: [0, .14, .15], lL: [0, .05, 0], lR: [0, .05, 0], t: [0, 0, 0], h: [0, 0, 0] },
  board: { aL: [0, .14, .15], aR: [.05, .42, .25] },
  point: { aR: [1.5, .1, .05] },
  pointL: { aL: [1.5, .1, .05] },
  phone: { aR: [.75, .05, 1.35], h: [.22, 0, 0] },
  offer: { aR: [1.1, .1, .6] },
  sip: { aR: [1.15, -.1, 1.75] },
  hips: { aL: [-.25, .75, .25, 1.75], aR: [-.25, .75, .25, 1.75] },
  think: { aR: [.95, -.35, 2.1], aL: [.75, -.5, 1.4], h: [.05, 0, .12] },
  cheer: { aL: [2.8, .35, .2], aR: [2.8, .35, .2] },
  size: { aL: [2.95, .1, 0], aR: [.2, .25, .1], h: [-.2, 0, 0] },
  hush: { aR: [1.25, -.45, 2.0], t: [.2, 0, 0] },
  shrug: { aL: [.35, .5, 1.5], aR: [.35, .5, 1.5], h: [0, 0, .12] },
  lie: { aL: [2.4, .25, .3], aR: [2.4, .25, .3], lL: [-.05, .05, .1], lR: [-.05, .08, .1], h: [-1.0, 0, 0] },
  sit: { aL: [.45, .1, .5], aR: [.45, .1, .5], lL: [1.5, .12, 1.45], lR: [1.5, .12, 1.45] },
  straddle: { aL: [.5, .2, .4], aR: [.5, .2, .4], lL: [.9, .55, 1.1], lR: [.9, .55, 1.1] },
  surf: { aL: [.5, 1.35, .1], aR: [-.2, 1.35, .1], lL: [.7, .45, .95], lR: [.45, .45, .95], t: [.35, 0, 0], h: [-.25, 0, 0] },
  squat: { aL: [.7, .1, .6], aR: [.9, .1, .6], lL: [1.6, .25, 2.2], lR: [1.6, .25, 2.2], t: [.3, 0, 0] },
  drive: { aL: [1.2, .05, .5], aR: [1.2, .05, .5], lL: [1.4, .1, 1.3], lR: [1.4, .1, 1.3] },
  stuck: { aL: [2.7, .1, 1.9], aR: [.5, .5, 1.6], t: [.25, 0, .15] },
  wave: { aR: [2.7, .35, .4] },
}
const MOODS = { // brow height, brow angle (+ = worried, - = angry), eyelid (0 open, 1 shut)
  normal: [0, 0, .18], dry: [-.01, 0, .4], proud: [.03, .05, .38], worried: [.045, .38, .05], shock: [.07, .2, -.12], angry: [-.025, -.35, .3], tired: [0, .25, .62], suspicious: [-.02, -.12, .5],
}

class Figure {
  constructor(d) {
    this.d = d; this.root = new T.Group(); this.body = new T.Group(); this.root.add(this.body)
    this.want = {}; this.now = {}; this.amp = 0; this.talkT = 0; this.mood('normal'); this.moodNow = [...MOODS.normal]; this.blinkAt = 1.5; this.walkV = 0; this.phase = 0; this.gaze = null
    const skin = mat(d.skin), suit = mat(d.suit, { roughness: .62 }), b = this.body
    b.position.y = d.leg * 2 + d.foot
    this.torso = new T.Group(); b.add(this.torso)
    d.torso(this.torso, skin, suit)
    this.neck = new T.Group(); this.neck.position.y = d.torsoH; this.torso.add(this.neck); tube(.075, .085, .16, skin, 0, .02, 0, this.neck)
    this.head = new T.Group(); this.head.position.y = d.headY; this.neck.add(this.head)
    this.buildFace(skin); d.hair(this.head, skin, this)
    this.j = {}
    for (const [k, s] of [['L', 1], ['R', -1]]) {
      const a = limb(d.armR, .31, d.sleeve ? suit : skin, this.torso, d.armR * .85); a.position.set(s * d.shoulder, d.torsoH - .07, 0)
      const e = limb(d.armR * .82, .28, skin, a, d.armR * .65); e.position.y = -.31
      const hand = new T.Group(); hand.position.y = -.31; e.add(hand); ball(.062, skin, 0, -.02, 0, hand, .9, 1.1, .7); for (let i = 0; i < 4; i++) ball(.021, skin, -.036 + i * .024, -.085, .005, hand, 1, 1.7, 1); ball(.022, skin, -s * .055, -.02, .03, hand, 1, 1.6, 1)
      const l = limb(d.legR, d.leg, suit, b, d.legR * .85); l.position.set(s * d.hip, 0, 0)
      const n = limb(d.legR * .82, d.leg, d.barelegs ? skin : suit, l, d.legR * .6); n.position.y = -d.leg
      const f = new T.Group(); f.position.y = -d.leg; n.add(f); d.feet(f, skin, s)
      this.j['a' + k] = a; this.j['e' + k] = e; this.j['h' + k] = hand; this.j['l' + k] = l; this.j['n' + k] = n; this.j['f' + k] = f
    }
    this.pose('stand', true)
  }
  buildFace(skin) {
    const d = this.d, h = this.head, [sx, sy, sz] = d.headS, R = .27
    this.skull = ball(R, skin, 0, 0, 0, h, sx, sy, sz)
    const tex = canvasTex(512, 256, (g, W, H) => { g.fillStyle = d.skin; g.fillRect(0, 0, W, H); for (let i = 0; i < 2600; i++) { const a = rnd(); g.fillStyle = d.stubble; g.globalAlpha = .28; const y = H * (.6 + .3 * a), x = W * (.25 + (rnd() - .5) * .42); g.fillRect(x, y, 1.6, 2.2) } g.globalAlpha = 1 })
    this.skull.material = new T.MeshStandardMaterial({ map: tex, roughness: .75 })
    this.eyes = []; this.lids = []; this.brows = []
    for (const s of [1, -1]) {
      const e = new T.Group(); e.position.set(s * d.eyeX, d.eyeY, R * sz * .86); h.add(e)
      ball(d.eyeR, mat('#fbfaf4', { roughness: .3 }), 0, 0, 0, e)
      const p = new T.Group(); e.add(p); ball(d.eyeR * .46, mat('#15110e', { roughness: .2 }), 0, 0, d.eyeR * .72, p, 1, 1, .7); ball(d.eyeR * .11, new T.MeshBasicMaterial({ color: '#fff' }), d.eyeR * .16, d.eyeR * .18, d.eyeR * .97, p)
      const lid = mesh(new T.SphereGeometry(d.eyeR * 1.1, 24, 12, 0, 6.2832, 0, 1.5708), new T.MeshStandardMaterial({ color: d.lid, side: T.DoubleSide, roughness: .8 }), 0, 0, 0, e)
      const bag = mesh(new T.SphereGeometry(d.eyeR * 1.08, 24, 12, 0, 6.2832, 0, 1.5708), new T.MeshStandardMaterial({ color: d.lid, side: T.DoubleSide, roughness: .8 }), 0, 0, 0, e); bag.rotation.x = Math.PI + .5
      const br = box(d.eyeR * 2.1, .028, .04, d.brow, s * d.eyeX, d.eyeY + d.eyeR * 1.55, R * sz * .88, h)
      this.eyes.push(p); this.lids.push(lid); this.brows.push([br, s])
    }
    d.nose(h, skin, R * sz)
    for (const s of [1, -1]) ball(.06, skin, s * R * sx * .98, -.01, 0, h, .45, 1, .8)
    const m = this.mouth = new T.Group(); m.position.set(0, d.mouthY, R * sz * d.mouthZ); m.rotation.x = d.mouthTilt; h.add(m)
    this.hole = ball(.075, mat('#3a1014', { roughness: 1 }), 0, 0, 0, m, 1, .1, .35); this.hole.castShadow = false
    this.tongue = ball(.045, '#c4525a', 0, 0, .012, m, 1, .3, .35)
    this.lips = mesh(new T.TorusGeometry(.076, .013, 10, 30), d.lip, 0, 0, .004, m)
  }
  mood(n) { this.moodWant = MOODS[n]; return this }
  pose(n, now) { this.want = { ...POSES.stand, ...(typeof n === 'string' ? POSES[n] : n) }; if (now) this.now = structuredClone(this.want); return this }
  at(x, y, z, yaw = 0) { this.root.visible = true; this.root.position.set(x, y, z); this.root.rotation.set(0, yaw, 0); this.body.rotation.set(0, 0, 0); this.body.position.y = this.d.leg * 2 + this.d.foot; this.sink = 0; return this }
  look(p) { this.gaze = p; return this }
  hold(o, side = 'R') { this.j['h' + side].add(o); o.position.set(0, -.07, .03); o.rotation.set(-1.57, 0, 0); return o }
  under(o, side = 'R') { // board clamped under the arm
    this.torso.add(o); const s = side === 'R' ? -1 : 1; o.position.set(s * (this.d.shoulder + this.d.carry), this.d.torsoH * .3, .05); o.rotation.set(0, 1.57, 0); o.rotateZ(1.57 + .12); return o
  }
  eyePos() { return this.head.getWorldPosition(V(0, 0, 0)) }
  walk(v) { this.walkV = v; return this }
  update(t, dt, amp) {
    const k = 1 - Math.exp(-dt * 9), n = this.now, w = this.want, j = this.j
    for (const p in w) { n[p] ??= [0, 0, 0]; for (let i = 0; i < 4; i++) n[p][i] = mix(n[p][i] || 0, w[p][i] || 0, k) }
    this.amp = mix(this.amp, amp, .55); if (amp > .08) this.talkT += dt
    this.phase += dt * this.walkV * 5.2
    this.gA = mix(this.gA || 0, amp > .1 && this.lively ? 1 : 0, 1 - Math.exp(-dt * 5)); const gs = this.gA, busy = k => this.j['h' + k].children.length > 6 || this.torso.children.some(o => o.carried && Math.sign(o.position.x) === (k === 'L' ? 1 : -1))
    const g = Math.min(1, Math.abs(this.walkV)), sw = Math.sin(this.phase) * .62 * g, up = x => Math.max(0, x) * .9 * g, c = Math.cos(this.phase)
    for (const [K, s] of [['L', 1], ['R', -1]]) {
      const a = [...n['a' + K]], l = n['l' + K]
      if (gs > .01 && a[0] < .35 && a[1] < .5 && !busy(K)) { const q = Math.sin(this.talkT * (K === 'L' ? 5.1 : 6.3) + (K === 'L' ? 1.2 : 0)); a[0] += gs * (.42 + .3 * q); a[1] += gs * (.12 + .1 * q); a[2] += gs * (1.05 + .45 * q) }
      j['a' + K].rotation.set(-a[0] + s * sw * .5 * (a[0] < .3 ? 1 : .1), 0, s * a[1]); j['e' + K].rotation.set(-a[2], 0, -s * (a[3] || 0))
      j['l' + K].rotation.set(-l[0] - s * sw, 0, s * l[1]); j['n' + K].rotation.x = l[2] + up(s * c) * 1.1; j['f' + K].rotation.x = -up(s * c) * .5
    }
    const br = Math.sin(t * 1.9 + this.d.leg * 9) * .012, nod = Math.sin(this.talkT * 9) * .05 * Math.min(1, this.amp * 2)
    this.torso.rotation.set(n.t[0] + br + (this.lively ? nod * .5 : 0), n.t[1] + (this.lively ? Math.sin(t * .7 + this.d.leg * 5) * .05 : 0), n.t[2] + Math.sin(this.phase) * .07 * g + (this.lively ? Math.sin(t * .9) * .018 : 0)); this.body.position.y = this.d.leg * 2 + this.d.foot + Math.abs(c) * .05 * g - (this.sink || 0)
    let hx = n.h[0], hy = n.h[1], ex = 0, ey = 0
    if (this.gaze) {
      const o = this.neck.getWorldPosition(V(0, 0, 0)); o.y += this.d.headY; const p = this.gaze.eyePos ? this.gaze.eyePos() : this.gaze.clone(); const q = this.torso.getWorldQuaternion(new T.Quaternion()).invert(), v = p.sub(o).applyQuaternion(q)
      const yaw = Math.atan2(v.x, v.z), pit = -Math.atan2(v.y, Math.hypot(v.x, v.z)); hy = clamp(yaw * .72, -1.25, 1.25); hx = clamp(pit * .72, -.8, .7); ey = clamp(yaw - hy, -.5, .5); ex = clamp(pit - hx, -.4, .4)
    }
    this.hR ??= [hx, hy, ex, ey]; const tk = 1 - Math.exp(-dt * 7); [hx, hy].forEach((x, i) => this.hR[i] = mix(this.hR[i], x, tk)); this.hR[2] = mix(this.hR[2], ex, .5); this.hR[3] = mix(this.hR[3], ey, .5)
    this.head.rotation.set(this.hR[0] + nod, this.hR[1], n.h[2] + Math.sin(this.talkT * 5.3) * .035 * this.amp)
    for (const e of this.eyes) e.rotation.set(this.hR[2], this.hR[3], 0)
    for (let i = 0; i < 3; i++) this.moodNow[i] = mix(this.moodNow[i], this.moodWant[i], k)
    if (t > this.blinkAt + .14) this.blinkAt = t + 1.4 + ((t * 7.3 + this.d.leg * 31) % 1) * 2.6
    const shut = t > this.blinkAt ? 1 : this.moodNow[2], lid = mix(-1.15, .95, clamp(shut, -.1, 1))
    for (const l of this.lids) l.rotation.x = lid
    for (const [b, s] of this.brows) { b.position.y = this.d.eyeY + this.d.eyeR * 1.5 + this.moodNow[0] + this.amp * .012; b.rotation.z = -s * this.moodNow[1] }
    const o = clamp(this.amp * 1.25), wob = .5 + .5 * Math.sin(this.talkT * 17)
    this.hole.scale.set(mix(1, .78 + wob * .18, o), mix(.06, .85, o), .35); this.lips.scale.set(mix(1, .8 + wob * .18, o), mix(.1, .88, o), 1); this.tongue.position.y = -.03 * o; this.tongue.visible = o > .25
    this.d.talk?.(this, o)
  }
}

const fin = (f, s) => { const g = new T.Group(); f.add(g); g.rotation.y = s * .16; const sh = new T.Shape(); sh.moveTo(-.07, -.06); sh.lineTo(.07, -.06); sh.lineTo(.135, .36); sh.lineTo(.04, .33); sh.lineTo(-.11, .4); sh.closePath(); const geo = new T.ExtrudeGeometry(sh, { depth: .02, bevelEnabled: true, bevelSize: .008, bevelThickness: .006 }); const m = mesh(geo, '#ffd21f', 0, -.06, 0, g); m.rotation.x = 1.57; ball(.085, '#ffd21f', 0, -.02, .03, g, .95, .65, 1.35); for (const x of [-.06, 0, .07]) { const r = box(.012, .012, .3, '#e0a800', x, -.05, .22, g); r.rotation.y = x * .6 } }

export const torben = () => new Figure({
  skin: '#efb487', lid: '#dd9d6e', stubble: '#8a5a2c', suit: '#2c3944', brow: '#c9a24a', lip: '#b5654f', leg: .45, foot: .07, legR: .085, armR: .058, hip: .1, shoulder: .235, torsoH: .6, headY: .34, carry: .1,
  headS: [.82, 1.18, .9], eyeX: .088, eyeY: .075, eyeR: .068, mouthY: -.165, mouthZ: .83, mouthTilt: .32,
  torso(t, skin, suit) {
    const c = mesh(new T.CapsuleGeometry(.165, .3, 8, 24), skin, 0, .34, 0, t); c.scale.set(1.12, 1, .72); ball(.16, suit, 0, .03, 0, t, 1.12, .8, .85); tube(.185, .18, .09, suit, 0, .13, 0, t).scale.z = .72
    for (const s of [-1, 1]) { const a = limb(.04, .26, suit, t, .03); a.position.set(s * .2, .12, .02); a.rotation.z = s * .12; ball(.014, '#b5654f', s * .075, .43, .118, t) } // sleeves hanging from the waist
    mesh(new T.TorusGeometry(.1, .008, 8, 30), '#5b3a26', 0, .56, .03, t).rotation.x = 1.15; const z = mesh(new T.ConeGeometry(.018, .06, 5), '#fff', 0, .46, .13, t); z.rotation.x = Math.PI
  },
  nose(h, skin, z) { const n = mesh(new T.ConeGeometry(.052, .2, 16), skin, 0, -.02, z + .05, h); n.rotation.x = 1.9; ball(.047, skin, 0, -.055, z + .115, h); const zinc = '#f5fbff'; ball(.05, zinc, 0, -.035, z + .1, h, 1.02, .75, 1.0); for (const s of [-1, 1]) { const c = mesh(new T.CapsuleGeometry(.021, .075, 6, 12), zinc, s * .125, -.06, z * .83, h); c.rotation.set(0, s * .6, 1.5 + s * .1); c.scale.z = .5 } },
  hair(h) {
    const c = '#e3bd5d'; const cap = mesh(new T.SphereGeometry(.285, 28, 16, 0, 6.2832, 0, 1.12), c, 0, .035, -.028, h); cap.scale.set(.84, 1.14, .94); cap.rotation.x = -.42
    ball(.095, c, 0, .35, -.13, h, 1, .9, 1); mesh(new T.TorusGeometry(.055, .014, 8, 20), '#e8483f', 0, .295, -.1, h).rotation.x = 1.1
    for (const [x, y, r] of [[.21, .0, .25], [-.21, .02, -.2]]) { const l = mesh(new T.CapsuleGeometry(.013, .16, 4, 8), c, x, y, .1, h); l.rotation.z = r }
    const g = mesh(new T.ConeGeometry(.05, .11, 10), c, 0, -.31, .135, h); g.rotation.x = Math.PI - .25
  },
  feet(f, skin) { ball(.065, skin, 0, -.02, .05, f, .8, .6, 1.7) },
})

export const guenni = () => new Figure({
  skin: '#f4bda2', lid: '#e3a388', stubble: '#6f6a66', suit: '#ff3d8b', brow: '#77736f', lip: '#b8604f', sleeve: true, barelegs: true, leg: .33, foot: .07, legR: .105, armR: .075, hip: .125, shoulder: .315, torsoH: .6, headY: .27, carry: .06,
  headS: [1.12, .98, 1], eyeX: .092, eyeY: .035, eyeR: .062, mouthY: -.16, mouthZ: .86, mouthTilt: .5,
  torso(t, skin, suit) {
    const m = new T.MeshStandardMaterial({ roughness: .6, map: canvasTex(256, 256, (g, W, H) => { g.fillStyle = '#17b7ae'; g.fillRect(0, 0, W, H); g.fillStyle = '#ff3d8b'; g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W, 80); for (let i = 16; i >= 0; i--) g.lineTo(i * 16, 90 + (i % 2) * 30); g.fill(); g.fillStyle = '#ffe23c'; for (let i = 0; i < 16; i++) { g.beginPath(); g.moveTo(i * 16, 130 + (i % 2) * 30); g.lineTo(i * 16 + 16, 130 + ((i + 1) % 2) * 30); g.lineTo(i * 16 + 16, 139 + ((i + 1) % 2) * 30); g.lineTo(i * 16, 139 + (i % 2) * 30); g.fill() } }) })
    ball(.3, m, 0, .3, .035, t, 1.02, 1.12, 1.0); ball(.22, suit, 0, .02, 0, t, 1.12, .7, .95); box(.014, .34, .012, '#15181c', 0, .4, .31, t).rotation.x = -.28
  },
  nose(h, skin, z) { ball(.062, '#dd7f68', 0, -.045, z + .045, h, 1.05, .9, 1) },
  hair(h, skin, me) {
    const g = '#8d8883'; me.tache = new T.Group(); me.tache.position.set(0, -.105, .262); h.add(me.tache)
    for (const s of [-1, 1]) { ball(.06, g, s * .055, 0, .01, me.tache, 1.25, .62, .6); const d = ball(.045, g, s * .125, -.045, -.02, me.tache, .75, 1.35, .6); d.rotation.z = s * .4 }
    const hat = new T.Group(); hat.position.set(0, .13, -.01); hat.rotation.x = -.08; h.add(hat)
    const tx = new T.MeshStandardMaterial({ roughness: .9, side: T.DoubleSide, map: canvasTex(256, 128, (c, W, H) => { c.fillStyle = '#c6f03a'; c.fillRect(0, 0, W, H); for (let i = 0; i < 26; i++) { c.fillStyle = ['#6b3fd4', '#ff3d8b', '#17b7ae'][i % 3]; c.save(); c.translate(rnd(W), rnd(H)); c.rotate(rnd(6)); c.fillRect(-11, -3, 22, 6); c.restore() } }, 2, 1) })
    tube(.235, .3, .19, tx, 0, .1, 0, hat, 30); mesh(new T.CylinderGeometry(.3, .44, .11, 30, 1, true), tx, 0, -.04, 0, hat)
    for (const s of [-1, 1]) ball(.05, g, s * .275, -.03, -.06, h, .7, 1.5, 1.1)
  },
  feet(f, skin, s) { fin(f, s) },
  talk(me, o) { me.tache.position.y = -.105 + o * .018; me.tache.rotation.z = Math.sin(me.talkT * 11) * .05 * o },
})

// a quick crowd figure
export function extra(i) {
  const f = (i % 2 ? torben : guenni)(); const c = ['#2b6cb0', '#2f9e6e', '#e8483f', '#f0b429', '#7a4fc9', '#333b44'][i % 6]
  f.root.traverse(o => { if (o.isMesh && ['#2c3944', '#ff3d8b'].includes('#' + o.material.color?.getHexString())) o.material = mat(c, { roughness: .62 }) })
  const s = rnd(.88, 1.06); f.root.scale.set(s, s, s); return f
}

// ---------- sets ----------
export const TIMES = {
  tag: { sky: ['#4f9fd0', '#cfe8ee'], fog: '#cfe8ee', sun: '#fff2d8', si: 2.5, hemi: 1.25, dir: [6, 11, 9], sea: ['#1d7f8f', '#7fd0cb'] },
  grau: { sky: ['#8fa3ae', '#d5dcdd'], fog: '#d5dcdd', sun: '#f2f4f5', si: 1.5, hemi: 1.6, dir: [4, 12, 7], sea: ['#4e7680', '#a9c3c2'] },
  abend: { sky: ['#4a4f8c', '#ffb072'], fog: '#f2a878', sun: '#ffbf86', si: 2.2, hemi: 1.25, dir: [-9, 4, 4], sea: ['#1f5fb0', '#8fb6ee'] },
  nacht: { sky: ['#0b1230', '#2c4074'], fog: '#25365f', sun: '#9db8ff', si: 1.5, hemi: 1.0, dir: [5, 9, 7], sea: ['#1a3a66', '#5b83b8'] },
  morgen: { sky: ['#8db6dc', '#ffe0c4'], fog: '#fbe2cf', sun: '#ffdcb0', si: 2.1, hemi: 1.15, dir: [9, 5, 6], sea: ['#3a7f9a', '#f3cfc0'] },
}
export class World {
  constructor(W, H) {
    const r = this.r = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(W, H, false); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.02
    this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(35, W / H, .05, 400)
    this.hemi = new T.HemisphereLight('#fff', '#c9a97a', 1); this.sun = new T.DirectionalLight('#fff', 2); this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); this.sun.shadow.bias = -.0006; this.sun.shadow.normalBias = .02
    this.scene.add(this.hemi, this.sun, this.sun.target)
    this.fill = new T.DirectionalLight('#fff', .55); this.scene.add(this.fill, this.fill.target)
    this.fire = new T.PointLight('#ff8a3c', 0, 9, 1.4); this.scene.add(this.fire)
    this.T = torben(); this.G = guenni(); this.temp = []; this.bits = []; this.extras = []; this.say = {}; this.scene.add(this.T.root, this.G.root)
    this.buildBeach(); this.buildLot(); this.time('tag'); this.swell = .12
  }
  time(n) {
    const c = this.tm = TIMES[n]; this.scene.background = canvasTex(8, 512, (g, w, h) => { const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(.05, c.sky[0]); l.addColorStop(.62, c.sky[1]); g.fillStyle = l; g.fillRect(0, 0, w, h) })
    this.scene.fog = new T.Fog(c.fog, 25, 120); this.sun.color.set(c.sun); this.sun.intensity = c.si; this.hemi.intensity = c.hemi; this.clouds.visible = n !== 'nacht'; this.stars.visible = n === 'nacht'
    this.seaA = new T.Color(c.sea[0]); this.seaB = new T.Color(c.sea[1]); return this
  }
  buildBeach() {
    const g = this.beach = new T.Group(); this.scene.add(g)
    const sand = new T.MeshStandardMaterial({ roughness: 1, map: canvasTex(512, 512, speckle('#e2c48f', ['#c9a56b', '#f4dfb4', '#b98f55'], 9000, 3), 26, 26) })
    const p = new T.PlaneGeometry(120, 90, 120, 110); p.rotateX(-Math.PI / 2); p.translate(0, 0, 5); const a = p.attributes.position
    for (let i = 0; i < a.count; i++) a.setY(i, World.ground(a.getX(i), a.getZ(i))); p.computeVertexNormals(); mesh(p, sand, 0, 0, 0, g).castShadow = false
    this.sea = mesh(new T.PlaneGeometry(130, 80, 150, 96).rotateX(-Math.PI / 2).translate(0, 0, -39), new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: .35, transparent: true, opacity: .86 }), 0, 0, 0, g); this.sea.castShadow = false
    const n = this.sea.geometry.attributes.position.count; this.sea.geometry.setAttribute('color', new T.BufferAttribute(new Float32Array(n * 3), 3))
    for (let i = 0; i < 46; i++) { let x = rnd(-22, 22); if (Math.abs(x) < 2.2) x += x < 0 ? -2.4 : 2.4; const t = props.grass(10, .9), z = rnd(13.5, 24); t.position.set(x, World.ground(x, z), z); g.add(t) }
    this.clouds = new T.Group(); this.scene.add(this.clouds); const cm = new T.MeshBasicMaterial({ color: '#fff', fog: false, transparent: true, opacity: .9 })
    for (const [x, y, z, s] of [[-26, 25, -80, 4], [14, 31, -80, 5], [38, 20, -85, 3.4], [-50, 36, -85, 5], [4, 17, -90, 2.4]]) for (let i = 0; i < 5; i++) { const b = ball(s * rnd(.5, 1), cm, x + (i - 2) * s * .9, y + rnd(-.3, .5) * s * .4, z, this.clouds, 1.5, .6, .4); b.castShadow = false }
    this.stars = new T.Group(); this.scene.add(this.stars); for (let i = 0; i < 90; i++) { const b = ball(rnd(.08, .22), new T.MeshBasicMaterial({ color: '#fff', fog: false }), rnd(-60, 60), rnd(8, 60), -90, this.stars); b.castShadow = false } const mo = ball(4, new T.MeshBasicMaterial({ color: '#fff6d8', fog: false }), 13, 34, -92, this.stars); mo.castShadow = false
  }
  static ground(x, z) { const s = z < 12 ? z * .06 : .72 + ease((z - 12) / 6) * 1.7; return s + Math.sin(x * .7 + z * .4) * .025 + Math.sin(x * .23) * .05 * ease((z - 2) / 8) }
  seaY(x, z, t) { const s = this.swell, far = clamp(-z / 14, .15, 1); return s * far * (Math.sin(z * .55 + t * 1.5 + Math.sin(x * .13) * 1.3) + .45 * Math.sin(x * .6 + z * .9 + t * 2.1) + .25 * Math.sin(x * 1.7 - t * 2.6)) + .012 * Math.sin(x * 3 + z * 4 + t * 3) }
  buildLot() {
    const g = this.lot = new T.Group(); this.scene.add(g); const as = new T.MeshStandardMaterial({ roughness: 1, map: canvasTex(512, 512, speckle('#8b8d8d', ['#6f7273', '#a9abaa', '#5f6263'], 8000, 3), 22, 22) })
    const p = mesh(new T.PlaneGeometry(140, 60).rotateX(-Math.PI / 2), as, 0, 0, 6, g); p.castShadow = false
    for (let i = -9; i < 10; i++) { const l = box(.1, .01, 5, '#e9e9e4', i * 3.1 - 1.55, .006, -2, g); l.castShadow = false }
    const dune = mesh(new T.SphereGeometry(1, 60, 20), new T.MeshStandardMaterial({ roughness: 1, map: canvasTex(512, 512, speckle('#e2c48f', ['#c9a56b', '#f4dfb4', '#b98f55'], 7000, 3), 20, 6) }), 0, -.2, -11, g); dune.scale.set(60, 2.1, 5)
    for (let i = 0; i < 60; i++) { const t = props.grass(9, .9), x = rnd(-26, 26); t.position.set(x, 1.35 + rnd(-.3, .3), rnd(-8.9, -7.6)); g.add(t) }
    const sea = mesh(new T.PlaneGeometry(200, 60).rotateX(-Math.PI / 2), mat('#3d93a0'), 0, 1.2, -50, g); sea.castShadow = false
    this.van1 = props.van('#3fa7b5', '#f4efe2', 3); this.van1.position.set(-3.1, 0, -2.4); this.van1.rotation.y = -1.57; this.van2 = props.van('#e0893a', '#fff3da', 0); this.van2.position.set(3.1, 0, -2.4); this.van2.rotation.y = -1.57; g.add(this.van1, this.van2)
  }
  add(o, x = 0, y = 0, z = 0, ry = 0) { const r = o.root ?? o; r.position.set(x, y, z); r.rotation.y = ry; this.scene.add(r); this.temp.push(r); return o }
  set(n) { this.beach.visible = n === 'strand'; this.lot.visible = n === 'parkplatz' }
  stand(f, x, z, yaw = 0) { return f.at(x, this.lot.visible ? 0 : World.ground(x, z), z, yaw) }
  put(o, x, z, ry = 0, dy = 0) { return this.add(o, x, (this.lot.visible ? 0 : World.ground(x, z)) + dy, z, ry) }
  wear(f, o, x = 0, y = 0, z = 0) { f.head.add(o); o.position.set(x, y, z); this.temp.push(o); return o }
  extra(i, x, z, ry) { const f = extra(i); this.put(f, x, z, ry); this.extras.push(f); return f }
  float(f, x, z, t, yaw = Math.PI) { // sitting on the board, waiting
    const y = this.seaY(x, z, t); if (!f.board) { f.board = this.add(props.shortboard(), x, y, z); f.board.rotation.set(-1.4, 0, yaw + Math.PI) }
    f.board.position.set(x, y - .04, z); f.at(x, y, z + .15 * Math.cos(yaw), yaw); f.sink = f.d.leg * 2 + f.d.foot - .16; f.body.rotation.x = Math.sin(t * 1.5) * .04 }
  reset() { // clean stage before every shot
    for (const o of this.temp) o.removeFromParent(); this.temp = []; this.extras = []; this.say = {}; for (const b of this.bits) b.o.removeFromParent(); this.bits = []; this.fire.intensity = 0
    for (const f of [this.T, this.G]) { f.board = null; f.j.lL.visible = f.j.lR.visible = true; f.torso.children.forEach(o => { o.visible = true }); f.pose('stand', true); f.mood('normal'); f.moodNow = [...f.moodWant]; f.look(null); f.walk(0); f.at(0, 0, 0); f.root.visible = false; f.amp = 0; f.hR = null; for (const k of ['hL', 'hR']) for (const o of [...f.j[k].children].slice(6)) o.removeFromParent(); for (const o of f.torso.children.filter(o => o.carried)) o.removeFromParent() }
    this.van1.visible = this.van2.visible = true; this.van1.position.set(-3.1, 0, -2.4); this.van2.position.set(3.1, 0, -2.4); this.swell = .12
  }
  carry(f, o, side) { o.carried = true; return f.under(o, side) }
  splash(x, y, z, n = 14, pow = 1, color = '#f4fbfb') { for (let i = 0; i < n; i++) { const o = ball(rnd(.008, .032), color, x, y, z, this.scene); this.bits.push({ o, v: V(rnd(-1.6, 1.6) * pow, rnd(1.4, 3.4) * pow, rnd(-1.6, 1.6) * pow), life: rnd(.5, 1.1) }) } }
  view(from, to, fov = 35) { this.cam.fov = fov; this.cam.position.set(...from); this.cam.lookAt(...to); this.cam.updateProjectionMatrix(); this.focus = to }
  update(t, dt) {
    if (this.beach.visible) {
      const p = this.sea.geometry.attributes.position, c = this.sea.geometry.attributes.color, k = new T.Color(), w = new T.Color('#f7ffff')
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = this.seaY(x, z, t); p.setY(i, y); k.copy(this.seaA).lerp(this.seaB, clamp(.35 + y / (this.swell * 2.4 + .05) * .5 + clamp(1 + z / 9) * .45)); const f = this.swell > .05 ? clamp((Math.sin(z * .9 + t * 1.1 + Math.sin(x * .5) * .9) - .86) * 7) * clamp(1.15 + z / 16) : 0; const e = clamp((z + .9 + Math.sin(x * .8 + t) * .3 + Math.sin(t * 1.1) * .4) * 1.4); k.lerp(w, Math.max(f, e) * .9); c.setXYZ(i, k.r, k.g, k.b) }
      p.needsUpdate = c.needsUpdate = true
    }
    for (const b of this.bits) { b.v.y -= 9 * dt; b.o.position.addScaledVector(b.v, dt); b.life -= dt; b.o.visible = b.life > 0 }
    const f = this.focus; this.fill.position.copy(this.cam.position); this.fill.target.position.set(...f); this.fill.intensity = this.tm.hemi * .5; this.sun.target.position.set(f[0], f[1], f[2]); this.sun.position.set(f[0] + this.tm.dir[0], f[1] + this.tm.dir[1], f[2] + this.tm.dir[2]); const s = this.sun.shadow.camera, q = this.shadow ?? 7; s.left = s.bottom = -q; s.right = s.top = q; s.far = 60; s.updateProjectionMatrix()
  }
  render() { this.r.render(this.scene, this.cam) }
}
