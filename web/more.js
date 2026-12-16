// More cast, props and moves for the longer films.
import { T, World, props, mat, mesh, ball, box, tube, sign, rnd, clamp, guenni } from './world.js'
const V = (x, y, z) => new T.Vector3(x, y, z)
const extrude = (f, depth, bevel = .02) => new T.ExtrudeGeometry(f, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel })

Object.assign(props, {
  shark() { // stands upright in the water, like a polite man at a counter
    const g = new T.Group(), c = '#6f8796', w = '#f3f6f5'; ball(.62, c, 0, .55, 0, g, .95, 1.75, .9); ball(.56, w, 0, .5, .12, g, .85, 1.6, .85)
    const h = g.head = new T.Group(); h.position.set(0, 1.45, .05); g.add(h); ball(.5, c, 0, .05, .05, h, 1.05, .8, 1.15); ball(.3, c, 0, .12, .5, h, 1.1, .62, 1.3); ball(.43, w, 0, -.12, .12, h, 1.0, .62, 1.15)
    const m = g.jaw = new T.Group(); m.position.set(0, -.14, .5); h.add(m); const hole = ball(.2, '#3a1014', 0, 0, 0, m, 1.25, .16, .7)
    for (let i = 0; i < 7; i++) { const t = mesh(new T.ConeGeometry(.032, .085, 5), '#fff', -.18 + i * .06, .012, .1 + .05 * Math.cos((i - 3) * .5), m); t.rotation.x = Math.PI }
    for (const s of [-1, 1]) {
      ball(.115, '#fff', s * .3, .24, .4, h); ball(.055, '#111', s * .31, .24, .495, h); const l = mesh(new T.SphereGeometry(.125, 20, 10, 0, 6.2832, 0, 1.5708), mat('#5f7685', { side: T.DoubleSide }), s * .3, .24, .4, h); l.rotation.x = -.45
      for (let i = 0; i < 3; i++) box(.01, .17, .02, '#4e6270', s * (.505 - i * .012), -.05, -.02 - i * .09, h)
    }
    const f = new T.Shape(); f.moveTo(-.3, 0); f.quadraticCurveTo(-.2, .5, -.34, .65); f.quadraticCurveTo(.12, .45, .3, 0); const d = mesh(extrude(f, .05), c, .025, .75, -.5, g); d.rotation.set(-.9, -1.57, 0, 'YXZ')
    g.arms = [-1, 1].map(s => { const a = new T.Group(); a.position.set(s * .55, .85, .1); g.add(a); ball(.3, c, s * .02, -.28, .02, a, .32, 1.15, .7); return a })
    g.talk = a => { hole.scale.y = .16 + a * .95; m.position.y = -.14 - a * .03; h.rotation.set((g.nod || 0) - a * .07, g.turn || 0, g.tilt || 0) }; return g
  },
  fin() { // swims towards +z of its yaw
    const g = new T.Group(), f = new T.Shape(); f.moveTo(-.46, -.3); f.quadraticCurveTo(-.25, .45, .4, .85); f.quadraticCurveTo(.3, .4, .5, -.3); const geo = extrude(f, .06, .03); geo.translate(0, 0, -.03)
    mesh(geo, '#5f7685', 0, 0, 0, g).rotation.y = 1.57; for (const s of [-1, 1]) { const w = ball(.12, '#f4fbfb', s * .13, 0, -.1, g, .7, .25, 3.4); w.castShadow = false } return g
  },
  wallet() { const g = new T.Group(); box(.2, .14, .03, '#6b4226', 0, 0, 0, g); box(.2, .012, .034, '#4a2c18', 0, .03, 0, g); box(.17, .13, .006, sign('SURF SCHOOL\nBEGINNER', .17, .13, '#7df3e6', '#10212e', 165), 0, .115, 0, g); return g },
  wave(h = 4, w = 44) { // one hollow, rolling wave, open towards +z
    const g = new T.Group(), P = [[-2.6, -.05], [-1.7, .3], [-.9, .72], [-.35, .95], [.02, 1.02], [.3, .97], [.5, .82], [.56, .68], [.44, .74], [.22, .76], [0, .62], [-.1, .4], [0, .18], [.3, .05], [1.1, -.05]].map(([z, y]) => V(0, y, z)), c = new T.CatmullRomCurve3(P, false, 'centripetal'), N = 44, M = 60
    const top = v => .5 + .5 * Math.exp(-(((v - .5) * 2.4) ** 4)), geo = new T.PlaneGeometry(1, 1, M, N), p = geo.attributes.position, col = new Float32Array(p.count * 3), A = new T.Color('#0c5f72'), B = new T.Color('#86ded2'), F = new T.Color('#fff'), k = new T.Color()
    for (let i = 0; i < p.count; i++) { const u = Math.floor(i / (M + 1)) / N, v = (i % (M + 1)) / M, q = c.getPoint(u); p.setXYZ(i, (v - .5) * w, q.y * h * top(v), q.z * h * .8); k.copy(A).lerp(B, clamp(q.y * .8 + (u > .5 ? .1 : 0))); if (u > .3 && u < .58) k.lerp(F, clamp(1 - Math.abs(u - .47) * 9) * .95); col.set([k.r, k.g, k.b], i * 3) }
    geo.setAttribute('color', new T.BufferAttribute(col, 3)); geo.computeVertexNormals(); const m = mesh(geo, new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, side: T.DoubleSide, roughness: .3 }), 0, 0, 0, g); m.castShadow = false
    g.foam = []; for (let i = 0; i < 80; i++) { const v = rnd(), b = ball(rnd(.12, .34) * h * .15, '#ffffff', (v - .5) * w, (.92 + rnd(-.06, .08)) * h * top(v), rnd(.1, .5) * h * .8, g, 1.5, .8, 1); b.castShadow = false; b.y0 = b.position.y; g.foam.push(b) }
    g.tick = t => g.foam.forEach((b, i) => { b.position.y = b.y0 + Math.sin(t * 5 + i * 1.7) * h * .025 }); return g
  },
  umbrella(c = '#e8483f') { const g = new T.Group(); tube(.025, .025, 2.1, '#eee', 0, 1.05, 0, g); for (let i = 0; i < 8; i++) mesh(new T.ConeGeometry(1.05, .5, 3, 1, true, i * .7854, .7854), mat(i % 2 ? '#ffffff' : c, { side: T.DoubleSide }), 0, 2.1, 0, g); return g },
  house() {
    const g = new T.Group(); box(3.4, 2.3, 2.6, '#f4efe2', 0, 1.15, 0, g); const r = mesh(new T.ConeGeometry(2.75, 1.5, 4), '#c9523f', 0, 3.02, 0, g); r.rotation.y = .7854; box(.75, 1.5, .06, '#17b7ae', 0, .75, 1.32, g); ball(.04, '#e3b93c', .26, .75, 1.37, g)
    for (const x of [-1.15, 1.15]) { box(.75, .7, .05, '#22343f', x, 1.2, 1.31, g); box(.85, .06, .1, '#fff', x, .83, 1.33, g) } box(2.3, .55, .07, sign("GARY'S HOUSE", 2.3, .55, '#ffe14d', '#10212e', 155), 0, 1.95, 1.36, g); return g
  },
  surfbaby() { return props.shortboard(.95, '#ff3d8b') },
  towel(c = '#ff3d8b') { const g = new T.Group(); for (let i = 0; i < 6; i++) box(.75, .02, .28, i % 2 ? '#ffffff' : c, 0, .015, -.7 + i * .28, g); return g },
  cane() { const g = new T.Group(); tube(.02, .02, .95, '#6b4226', 0, -.3, 0, g); const h = mesh(new T.TorusGeometry(.06, .02, 8, 16, Math.PI), '#6b4226', .06, .175, 0, g); return g },
  beard(len = .4, c = '#f1efe8') { const g = new T.Group(); for (let i = 0; i < 7; i++) { const a = (i - 3) / 3, l = len * (1 - Math.abs(a) * .45), b = mesh(new T.ConeGeometry(.075, l, 8), c, a * .16, -l / 2, -Math.abs(a) * .09, g); b.rotation.x = Math.PI } ball(.09, c, 0, 0, 0, g, 2.2, .7, .9); return g },
  veil() { const g = new T.Group(), m = mat('#ffffff', { transparent: true, opacity: .75, side: T.DoubleSide }); const a = mesh(new T.CylinderGeometry(.24, .42, .75, 24, 1, true, 1.57, Math.PI), m, 0, -.25, -.02, g); a.castShadow = false; for (let i = 0; i < 7; i++) ball(.045, i % 2 ? '#ffd9e6' : '#ffffff', Math.cos(i * .52) * .25, .13, Math.sin(i * .52) * .12 + .05, g); return g },
  santa() { const g = new T.Group(); tube(.26, .27, .09, '#ffffff', 0, 0, 0, g); const c = mesh(new T.ConeGeometry(.24, .5, 20), '#c4281c', .02, .27, 0, g); c.rotation.z = -.15; ball(.07, '#ffffff', .1, .52, 0, g); return g },
  ring() { const g = new T.Group(); mesh(new T.TorusGeometry(.3, .1, 12, 28), '#ff8a1f', 0, 0, 0, g).rotation.x = 1.57; return g },
})

const bald = f => { f.skull.material = mat(f.d.skin); f.tache.visible = false }
export function linda() {
  const f = guenni(); bald(f); f.root.traverse(o => { if (o.isMesh && o.material.color && '#' + o.material.color.getHexString() === '#ff3d8b') o.material = mat('#7a4fc9', { roughness: .62 }) })
  for (const s of [-1, 1]) { ball(.12, '#a4502c', s * .27, -.1, -.06, f.head, .6, 2.1, .9); ball(.03, '#ffd23c', s * .32, -.12, .05, f.head) } ball(.16, '#a4502c', 0, -.12, -.2, f.head, 1.5, 1.6, .7); f.lips.material = mat('#d3263f'); f.name = 'L'; f.root.scale.setScalar(.97); return f
}
export function kid() { const f = guenni(); bald(f); f.root.scale.setScalar(.56); f.head.scale.setScalar(1.25); f.name = 'C'; return f }

Object.assign(World.prototype, {
  bag(f, on = true) { // a paper bag over the whole head. The hat stays on top, of course
    if (!f.sack) { const g = new T.Group(); box(.66, .72, .6, mat('#c99a63', { roughness: 1 }), 0, 0, 0, g); box(.7, .07, .64, '#b5854f', 0, .37, 0, g); box(.5, .22, .01, sign('TOP\nSECRET', .5, .22, '#c99a63', '#a12a1c', 185), 0, .02, .306, g); f.sack = g; f.head.add(g); f.hatG = f.head.children.find(o => o.type === 'Group' && o.children.length === 2 && o.position.y > .1 && f.tache); f.hatY = f.hatG?.position.y }
    f.sack.position.set(0, -.02, .02); f.sack.visible = on; f.head.children.forEach(o => { if (o !== f.sack) o.visible = !on || o === f.hatG }); if (f.hatG) f.hatG.position.y = on ? .42 : f.hatY; return f.sack },
  recolor(f, map) { this.swaps ??= []; f.root.traverse(o => { const k = o.isMesh && o.material.color && '#' + o.material.color.getHexString(); if (k && map[k]) { this.swaps.push([o, o.material]); o.material = mat(map[k], { roughness: .7 }) } }) },
  actor(f, x, z, ry = 0) { this.put(f, x, z, ry); this.extras.push(f); return f },
  prone(f, x, z, t, yaw, board) { // lying on a board in the water
    const y = this.seaY(x, z, t) * .6 + .03, k = f.d.leg === .45 ? .62 : .5
    if (board) { board.position.set(x, y, z); board.rotation.set(-1.57 + Math.sin(t * 2) * .03, yaw + Math.PI, 0, 'YXZ') }
    f.root.visible = true; f.sink = f.d.leg * 2 + f.d.foot; f.root.position.set(x - Math.sin(yaw) * k, y + .17, z - Math.cos(yaw) * k); f.root.rotation.y = yaw; f.body.rotation.x = 1.22; return y
  },
})
const reset = World.prototype.reset
World.prototype.reset = function () { for (const [o, m] of this.swaps || []) o.material = m; this.swaps = []; for (const f of [this.T, this.G]) { if (f.sack) this.bag(f, false); f.head.children.forEach(o => { o.visible = o !== f.sack }) } reset.call(this) }
