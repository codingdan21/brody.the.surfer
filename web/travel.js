// Season 2: places to go and things to carry there.
import { T, World, TIMES, props, mat, mesh, ball, box, tube, sign, rnd, clamp, ease, mix, canvasTex, torben, guenni, extra } from './world.js'
const V = (x, y, z) => new T.Vector3(x, y, z)

Object.assign(TIMES, {
  tropen: { sky: ['#2f9be0', '#c8f2f0'], fog: '#c8f2f0', sun: '#fff3d0', si: 2.8, hemi: 1.3, dir: [5, 12, 8], sea: ['#0fa3b8', '#8df0dd'] },
  gold: { sky: ['#5a78c8', '#ffd9a0'], fog: '#ffdcae', sun: '#ffd08a', si: 2.7, hemi: 1.15, dir: [-7, 5, 7], sea: ['#0c74a6', '#86d6dc'] },
  polar: { sky: ['#7d95b5', '#dfe9f2'], fog: '#dfe9f2', sun: '#f2f6ff', si: 1.7, hemi: 1.7, dir: [4, 8, 7], sea: ['#27495f', '#8fb2c4'] },
  polarnacht: { sky: ['#071329', '#1d4a5a'], fog: '#1a3d4c', sun: '#b8ffe6', si: 1.3, hemi: .95, dir: [4, 9, 7], sea: ['#12324a', '#4d9aa0'] },
  sturm: { sky: ['#3d4a57', '#9fb0b5'], fog: '#97a8ad', sun: '#e6ecef', si: 1.5, hemi: 1.25, dir: [5, 9, 7], sea: ['#1d4450', '#7fa3a3'] },
  drinnen: { sky: ['#dfe9ee', '#f4f7f8'], fog: '#f4f7f8', sun: '#fff8ec', si: 1.7, hemi: 1.7, dir: [4, 10, 8], sea: ['#1d7f8f', '#7fd0cb'] },
})

Object.assign(props, {
  palm(h = 4.2) {
    const g = new T.Group(); let x = 0; for (let i = 0; i < 9; i++) { const s = tube(.1 - i * .004, .13 - i * .004, h / 9 + .03, i % 2 ? '#9a7348' : '#8a6640', x, (i + .5) * h / 9, 0, g, 9); s.rotation.z = -.04 * i * .7; x += .012 * i * 1.6 }
    const top = g.top = new T.Group(); top.position.set(x, h, 0); g.add(top); for (let i = 0; i < 9; i++) { const f = new T.Group(); f.rotation.y = i * .698; top.add(f); const L = []; for (let q = 0; q < 5; q++) { const b = box(.34 - q * .05, .02, .46, i % 2 ? '#4f9a45' : '#3f8a3c', 0, .12 + .1 * Math.sin(q * .9) - q * q * .075, .25 + q * .38, f); b.rotation.x = .1 + q * .24; L.push(b) } }
    for (let i = 0; i < 4; i++) ball(.11, '#6b4423', Math.cos(i * 1.6) * .16, -.1, Math.sin(i * 1.6) * .16, top); return g
  },
  volcano() { const g = new T.Group(); const c = mesh(new T.ConeGeometry(16, 15, 26, 1, true), mat('#5d7a5a', { flatShading: true, fog: true }), 0, 6, 0, g); mesh(new T.ConeGeometry(4.3, 4, 22, 1, true), mat('#6d5a50', { flatShading: true }), 0, 11.6, 0, g); for (let i = 0; i < 5; i++) { const b = ball(1.2 + i * .5, '#ffffff', i * .8, 14.5 + i * 1.5, 0, g, 1.3, .8, 1); b.castShadow = false } c.castShadow = false; return g },
  mountain(h = 12, snow = true) { const g = new T.Group(); mesh(new T.ConeGeometry(h * .9, h, 7), mat('#56636e', { flatShading: true }), 0, h / 2, 0, g); if (snow) mesh(new T.ConeGeometry(h * .42, h * .46, 7), mat('#f5f9fc', { flatShading: true }), 0, h * .775, 0, g); return g },
  lighthouse() { const g = new T.Group(); const r = mesh(new T.CylinderGeometry(4.6, 6.4, 5, 9), mat('#9b7a58', { flatShading: true }), 0, 1, 0, g); r.castShadow = false; box(3.2, 1.6, 2.2, '#d9c9a0', 0, 4.3, 0, g); tube(.55, .7, 2.6, '#e8483f', 0, 6.2, 0, g); tube(.4, .4, .7, '#fff3c4', 0, 7.8, 0, g); mesh(new T.ConeGeometry(.6, .6, 14), '#c4281c', 0, 8.45, 0, g); return g },
  scooter() { const g = new T.Group(), c = '#ff3d8b'; for (const x of [-.6, .6]) { const w = tube(.22, .22, .12, '#22272b', x, .22, 0, g, 20); w.rotation.x = 1.57; const h = tube(.09, .09, .13, '#d7dcdf', x, .22, 0, g, 12); h.rotation.x = 1.57 } box(.75, .07, .34, c, 0, .3, 0, g); box(.6, .34, .34, c, -.42, .5, 0, g); box(.66, .1, .3, '#22272b', -.4, .72, 0, g); const f = box(.08, .85, .32, c, .5, .66, 0, g); f.rotation.z = -.25; const b = tube(.02, .02, .7, '#22272b', .4, 1.12, 0, g); b.rotation.x = 1.57; ball(.09, '#fff3c4', .52, .98, 0, g); return g },
  notebook() { const g = new T.Group(); box(.17, .23, .025, '#1f5f8f', 0, 0, 0, g); box(.155, .215, .028, '#f5efdc', .004, 0, 0, g); box(.17, .23, .006, '#1f5f8f', 0, 0, .016, g); box(.02, .24, .036, '#e8483f', -.05, 0, 0, g); return g },
  counter(text = 'CHECK-IN') { const g = new T.Group(); box(2.4, 1.05, .7, '#f2f5f6', 0, .52, 0, g); box(2.5, .07, .8, '#1b98a6', 0, 1.08, 0, g); box(1.5, .4, .02, sign(text, 1.5, .4, '#1b98a6', '#ffffff', 190), 0, .62, .36, g); box(.9, .25, .9, '#8f9aa0', -1.9, .13, .1, g); box(.8, .03, .8, '#2b3238', -1.9, .27, .1, g); return g },
  boardbag(len = 2.1) { const g = new T.Group(), s = new T.Shape(), w = .33; s.moveTo(0, len / 2); s.bezierCurveTo(w * .9, len * .36, w * 1.1, 0, w * .9, -len / 2 + .06); s.quadraticCurveTo(0, -len / 2 - .05, -w * .9, -len / 2 + .06); s.bezierCurveTo(-w * 1.1, 0, -w * .9, len * .36, 0, len / 2); const e = new T.ExtrudeGeometry(s, { depth: .16, bevelEnabled: true, bevelSize: .04, bevelThickness: .05, curveSegments: 18 }); e.translate(0, 0, -.08); mesh(e, '#8e9aa3', 0, 0, 0, g); box(.05, len * .9, .02, '#22272b', 0, 0, .135, g); box(.3, .12, .02, '#ffd21f', 0, .35, .14, g); return g },
  coat() { const g = new T.Group(); mesh(new T.CylinderGeometry(.26, .44, 1.35, 20, 1, true), mat('#b08a57', { side: T.DoubleSide }), 0, .72, 0, g); for (let i = 0; i < 4; i++) ball(.028, '#4a2c18', 0, .35 + i * .27, .37 - i * .035, g); for (const s of [-1, 1]) { const a = tube(.09, .11, .75, '#a57f4d', s * .36, .98, 0, g); a.rotation.z = s * .22 } return g },
  seat(c = '#2b6cb0') { const g = new T.Group(); box(.62, .16, .6, c, 0, .48, 0, g); const b = box(.62, .95, .14, c, 0, .98, -.3, g); b.rotation.x = -.08; box(.42, .22, .12, '#f2f5f6', 0, 1.4, -.32, g); for (const x of [-.36, .36]) box(.07, .08, .5, '#5c6a73', x, .72, 0, g); box(.5, .36, .4, '#3a444b', 0, .2, 0, g); return g },
  planewall() { const g = new T.Group(); box(9, 3.4, .1, '#f2f1ec', 0, 1.7, 0, g); for (let i = 0; i < 6; i++) { const x = -3.4 + i * 1.35; const f = mesh(new T.CapsuleGeometry(.24, .2, 8, 20), '#d8dcdc', x, 1.75, .04, g); f.scale.z = .2; const w = mesh(new T.CapsuleGeometry(.18, .2, 8, 20), new T.MeshBasicMaterial({ color: '#7cc7f0' }), x, 1.75, .08, g); w.scale.z = .2; w.castShadow = false } box(9, .5, .6, '#e3e5e2', 0, 2.95, .3, g); return g },
  sausage() { const g = new T.Group(); tube(.008, .008, .75, '#8a6640', 0, .3, 0, g); const q = mesh(new T.CapsuleGeometry(.035, .15, 8, 14), '#a5482a', 0, .68, 0, g); for (let i = 0; i < 3; i++) box(.05, .006, .06, '#5b2312', 0, .63 + i * .05, .01, g); return g },
  log(w = 1.5) { const g = new T.Group(); const l = tube(.17, .19, w, '#7a5636', 0, .18, 0, g, 12); l.rotation.z = 1.57; for (const s of [-1, 1]) { const c = tube(.15, .15, .01, '#c9a56b', s * w / 2, .18, 0, g, 12); c.rotation.z = 1.57 } return g },
  map() { // the trip, drawn by someone who failed geography
    const t = canvasTex(1024, 720, (q, W, H) => { q.fillStyle = '#f3e3bd'; q.fillRect(0, 0, W, H); q.fillStyle = '#9fd8dc'; q.fillRect(30, 30, W - 60, H - 60); q.fillStyle = '#cdb77e'; const L = [[300, 250, 120, 80], [340, 420, 110, 130], [150, 170, 90, 55], [690, 260, 190, 110], [850, 520, 100, 60], [620, 480, 60, 35], [95, 430, 60, 120]]; for (const [x, y, a, b] of L) { q.beginPath(); q.ellipse(x, y, a, b, x * .01, 0, 7); q.fill() } q.strokeStyle = '#c4281c'; q.lineWidth = 9; q.setLineDash([24, 16]); q.beginPath(); q.moveTo(300, 210); q.quadraticCurveTo(210, 300, 250, 330); q.quadraticCurveTo(480, 560, 640, 480); q.quadraticCurveTo(300, 60, 150, 165); q.quadraticCurveTo(500, 130, 850, 520); q.stroke(); q.setLineDash([]); q.font = '80px Lilita'; q.fillStyle = '#c4281c'; q.textAlign = 'center'; for (const [x, y] of [[250, 350], [640, 500], [150, 185], [850, 540]]) q.fillText('X', x, y) }); const g = new T.Group(); const m = box(1.5, .015, 1.05, new T.MeshStandardMaterial({ map: t, roughness: 1 }), 0, 0, 0, g); return g
  },
  iceblock(h = 2.25, w = 1.25) { const g = new T.Group(); const m = new T.MeshStandardMaterial({ color: '#7fd0f5', transparent: true, opacity: .3, roughness: .12 }); box(w, h, .95, m, 0, h / 2, 0, g); box(w + .06, .1, 1.0, '#f6fbff', 0, h, 0, g); return g },
  beanie(c = '#e8483f') { const g = new T.Group(); mesh(new T.SphereGeometry(.28, 24, 12, 0, 6.2832, 0, 1.5), c, 0, 0, 0, g).scale.y = .9; mesh(new T.TorusGeometry(.265, .045, 10, 28), '#ffffff', 0, .02, 0, g).rotation.x = 1.57; ball(.08, '#ffffff', 0, .28, 0, g); return g },
  bandage() { const g = new T.Group(); for (const s of [-.35, .35]) { const b = box(.5, .045, .075, '#b9c2c7', 0, 0, 0, g); b.rotation.z = s } return g },
  statue() { const g = new T.Group(); box(1.5, .9, 1.5, '#8d948f', 0, .45, 0, g); box(1.7, .14, 1.7, '#7b827e', 0, .95, 0, g); return g },
  torch() { const g = new T.Group(); tube(.04, .05, 1.9, '#7a5636', 0, .95, 0, g); tube(.1, .06, .2, '#5b3a26', 0, 1.95, 0, g); g.fl = [0, 1, 2].map(i => { const f = mesh(new T.ConeGeometry(.09, .38, 6), new T.MeshBasicMaterial({ color: ['#ff8a1f', '#ffd23c', '#ff5a1f'][i] }), (i - 1) * .04, 2.2, (i % 2) * .04, g); f.castShadow = false; return f }); return g },
  barrel() { // inside the wave: a turning tunnel of water with daylight at the end
    const g = new T.Group(); const tx = canvasTex(512, 512, (q, W, H) => { const l = q.createLinearGradient(0, 0, 0, H); for (const [p, c] of [[0, '#0b6f86'], [.25, '#1aa3b4'], [.5, '#8ff0e4'], [.7, '#24a9b8'], [1, '#0b6f86']]) l.addColorStop(p, c); q.fillStyle = l; q.fillRect(0, 0, W, H); for (let i = 0; i < 260; i++) { q.globalAlpha = rnd(.05, .4); q.fillStyle = i % 3 ? '#eafffb' : '#0a5a70'; q.fillRect(rnd(W), rnd(H), rnd(30, 190), rnd(1, 5)) } q.globalAlpha = 1 }, 3, 2); tx.wrapS = tx.wrapT = T.RepeatWrapping
    const c = mesh(new T.CylinderGeometry(1.75, 1.35, 22, 40, 1, true), new T.MeshBasicMaterial({ map: tx, side: T.BackSide, fog: false }), 0, 0, 0, g); c.rotation.x = 1.5708; c.castShadow = c.receiveShadow = false; g.tx = tx
    const e = mesh(new T.CircleGeometry(1.36, 40), new T.MeshBasicMaterial({ map: canvasTex(256, 256, (q, W, H) => { const l = q.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, W / 2); l.addColorStop(0, '#fffdf0'); l.addColorStop(.45, '#ffeeb8'); l.addColorStop(1, '#8ff0e4'); q.fillStyle = l; q.fillRect(0, 0, W, H) }), fog: false }), 0, 0, -10.9, g); e.castShadow = false
    g.tick = t => { tx.offset.x = -t * .35; tx.offset.y = t * .85 }; return g
  },
})
// Kevin, the board. He has been through a lot
export function kevin(stage = 0) { const b = props.shortboard(); if (stage) { for (const z of [.052, -.052]) for (const y of [.02, .12, -.08]) { const t = box(.46, .07, .008, '#b9c2c7', 0, y, z, b); t.rotation.z = y * 2.2 - .1 } if (stage > 1) for (const [x, y] of [[.09, .5], [-.1, -.45]]) { const p = props.bandage(); p.scale.setScalar(.42); p.position.set(x, y, .055); b.add(p) } } return b }
export function kevinHalf(top) { // after the airline
  const g = new T.Group(), s = new T.Shape(), w = .235, L = .875, d = top ? 1 : -1; s.moveTo(-.2, 0); for (let i = 0; i < 6; i++) s.lineTo(-.16 + i * .066, (i % 2 ? .05 : -.02) * d); s.lineTo(.215, 0)
  if (top) { s.bezierCurveTo(w * .9, .5, .1, .72, 0, L); s.bezierCurveTo(-.1, .72, -w * .9, .5, -.2, 0) } else { s.lineTo(w * .62, -L + .03); s.quadraticCurveTo(0, -L - .02, -w * .62, -L + .03); s.lineTo(-.2, 0) }
  const e = new T.ExtrudeGeometry(s, { depth: .035, bevelEnabled: true, bevelSize: .012, bevelThickness: .012 }); e.translate(0, 0, -.018); mesh(e, '#f6f3ea', 0, 0, 0, g); for (const z of [.033, -.033]) box(.035, L * .85, .002, '#e8483f', 0, d * L * .47, z, g)
  if (!top) for (const x of [-.1, 0, .1]) { const f = tube(.001, .06, .12, '#222c35', x, -L + (x ? .26 : .14), -.08, g, 3); f.rotation.x = -1.57; f.scale.x = .25 } return g
}

const suits = (f, c) => f.root.traverse(o => { if (o.isMesh && o.material.color && ['#2c3944', '#ff3d8b'].includes('#' + o.material.color.getHexString())) o.material = mat(c, { roughness: .65 }) })
const plain = f => { f.skull.material = mat(f.d.skin); if (f.tache) f.tache.visible = false; return f }
const dropHat = f => { const h = f.head.children.find(o => o.type === 'Group' && o.children.length === 2 && o.position.y > .1); if (h) h.visible = false }
export const cast = {
  clerk() { const f = plain(guenni()); suits(f, '#1b5f8f'); dropHat(f); ball(.3, '#3a2417', 0, .07, -.05, f.head, 1.1, .95, 1); ball(.13, '#3a2417', 0, .36, -.08, f.head); for (const s of [-1, 1]) ball(.026, '#ffd23c', s * .31, -.13, .05, f.head); f.lips.material = mat('#d3263f'); const n = box(.34, .07, .03, '#ffd21f', 0, .5, .25, f.torso); n.rotation.x = -.35; f.torso.children[0].material = mat('#1b5f8f'); f.name = 'D'; return f },
  big() { const f = torben(); suits(f, '#c4281c'); f.root.scale.set(1.45, 1.22, 1.45); for (const s of [-1, 1]) { f.j['a' + (s > 0 ? 'L' : 'R')].scale.set(1.6, 1, 1.6) } for (let i = 0; i < 7; i++) { const b = box(.05, .018, .012, '#24404c', -.09 + (i % 3) * .09, .28 + Math.floor(i / 3) * .07, .128, f.torso); b.rotation.z = i } f.name = 'B'; return f },
  old() { const f = plain(guenni()); suits(f, '#c9539b'); dropHat(f); ball(.29, '#f1efe8', 0, .08, -.06, f.head, 1.12, .95, 1); for (let i = 0; i < 9; i++) ball(.085, '#f1efe8', Math.cos(i * .4) * .3, .16 + Math.sin(i * .4) * .17, .04, f.head); for (const s of [-1, 1]) { const g = mesh(new T.TorusGeometry(.078, .011, 8, 20), '#22272b', s * .092, .03, .315, f.head) } f.lips.material = mat('#c4687a'); f.root.scale.setScalar(.86); f.torso.children[0].material = mat('#8fd0c8'); f.name = 'O'; return f },
  surfer(i, name = 'P') { const f = extra(i); f.name = name; return f },
}

const G0 = { stand: World.prototype.stand, put: World.prototype.put }
Object.assign(World.prototype, {
  stand(f, x, z, yaw = 0) { return this.flat !== undefined ? f.at(x, this.flat, z, yaw) : G0.stand.call(this, f, x, z, yaw) },
  put(o, x, z, ry = 0, dy = 0) { return this.flat !== undefined ? this.add(o, x, this.flat + dy, z, ry) : G0.put.call(this, o, x, z, ry, dy) },
  hall(text = 'DEPARTURES') { // a very clean airport
    this.flat = 0; box(40, .1, 30, '#d9e0e3', 0, -.05, 0, this.add(new T.Group())); const g = this.add(new T.Group()); for (let i = -9; i < 10; i++) { const l = box(.03, .012, 30, '#c3ccd0', i * 1.6, 0, 0, g); l.castShadow = false } box(40, 6, .2, '#eef3f5', 0, 3, -5.2, g)
    for (let i = -3; i < 4; i++) { const w = box(2.9, 2.7, .05, new T.MeshBasicMaterial({ color: '#9fdcf5' }), i * 3.3, 2.1, -5.05, g); w.castShadow = false; box(.12, 2.8, .12, '#a9b5ba', i * 3.3 + 1.55, 2.1, -5, g) } box(3.6, .62, .12, sign(text, 3.6, .62, '#10212e', '#ffd21f', 150), -.2, 4.05, -4.6, g); return g
  },
  cabin() { this.flat = 0; const g = this.add(new T.Group()); box(20, .1, 12, '#57656e', 0, -.05, 0, g); return g },
  place(p) { // recolours the beach and puts up scenery
    const sand = this.sandM ??= this.beach.children.find(o => o.isMesh && o !== this.sea).material, tint = { iceland: '#4c5157', portugal: '#fff1da', island: '#fff6e0' }[p] || '#ffffff'; sand.color.set(tint)
    this.beach.children.forEach(o => { if (o.type === 'Group') o.visible = p !== 'iceland' }); this.at = p; this.flat = undefined; this.tint = p
  },
  scenery(p = this.at) {
    if (p === 'island') { [[-4.6, 5.2, 4.6], [-6.2, 8, 5.2], [5.2, 4.2, 4.8], [6.6, 8.5, 4.2], [-3.9, 10.5, 5.4], [4.3, 11.5, 4.6]].forEach(([x, z, h], i) => { const q = this.put(props.palm(h), x, z, i * 1.3); q.rotation.z = x > 0 ? .13 : -.13 }); this.add(props.volcano(), -17, -1, -62) }
    if (p === 'portugal') this.add(props.lighthouse(), 13, -.5, -34)
    if (p === 'iceland') { [[-20, 15], [-6, 11], [9, 17], [24, 13]].forEach(([x, h], i) => this.add(props.mountain(h), x, -1, -62 - i * 3, i)); for (let i = 0; i < 16; i++) { const x = Math.sin(i * 12.9) * 5, z = 1.6 + (i * .77) % 7; this.put(ball(.5, '#f6fbff', 0, 0, 0, null, 1.7, .12, 1), x, z) } }
  },
  ride(f, b, x, y, z, t, yaw = -.35, lean = 0) { b.position.set(x, y, z); b.rotation.set(-1.42 + Math.sin(t * 3) * .05, yaw + 1.8, 0, 'YXZ'); f.at(x, y + .03, z, yaw); f.sink = .2; f.body.rotation.z = lean + Math.sin(t * 3.4) * .06; f.want.aL = [.5, 1.35 + Math.sin(t * 8) * .15, .1]; f.want.aR = [-.2, 1.35 - Math.sin(t * 7) * .15, .1] },
  spongeride(f, b, x, y, z, t, yaw = -.35) { b.position.set(x, y, z); b.rotation.set(-1.45 + Math.sin(t * 3) * .05, yaw + Math.PI, 0, 'YXZ'); f.root.visible = true; f.sink = f.d.leg * 2 + f.d.foot; f.root.position.set(x - Math.sin(yaw) * .5, y + .14, z - Math.cos(yaw) * .5); f.root.rotation.y = yaw; f.body.rotation.x = 1.22; f.body.rotation.z = Math.sin(t * 3) * .05 },
  trail(t, x, y, z, n = 3, k = 'q') { const q = Math.floor(t * 10); if (this['_' + k] !== q) { this['_' + k] = q; this.splash(x, y, z, n, .5) } },
})
