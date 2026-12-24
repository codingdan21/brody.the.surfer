import { T, TIMES, mix, ease, clamp } from '../web/world.js'
import { V, PI, sin, cos, M, B, add, bx, bl, cy, span, rod, hs, mod, canvas, many, stage, eye, pose, reach, mixA, toLens, DRY, sea, beach, beachTick, CAM, timing, ramp, lin, pop, hit, pixel } from '../web/friend.js'
// "That one friend who can sleep anywhere" (studio/brief-friend-series.md, B1, 24 Dec 2026). Series: friend 1.
// STUDIO.md 0b: every shot = one sleeping man, one event, one colour. Nothing hangs on seconds, everything on beats: when the song changes, only BPM changes.
// b = beats since the first frame. The brief counts from 1: its beat n is b = n - 1.
export const BPM = 94
const CUT = [0, 4, 8, 12, 16, 24]
const { F, LEN, clock } = timing(BPM, CUT)
// SOUNDS (not in this file, laid under the finished film). Seconds of the whole film = (beat - 1) x 60 / BPM:
//   POP, the bubble bursts            beat 19 = 11.489 s at 94 BPM (frame 345)
//   THUD, a man falls into sand       beat 22 = 13.404 s at 94 BPM (frame 402)
const CAPTION = ['That one friend', 'who can sleep anywhere']   // laid over the finished film with tools/caption.py, not drawn here

const UP = V(0, 1, 0), dirOf = a => V(cos(a), 0, sin(a)), basis = (x, y, z) => new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z))

// ================= the things
// pillow: thick, blue and white stripes
const stripes = () => canvas(512, 512, (g, W, H) => { g.fillStyle = '#f8fbfd'; g.fillRect(0, 0, W, H); g.fillStyle = '#2d74c4'; for (let i = 0; i < 8; i++) g.fillRect(i * 64 + 14, 0, 30, H) })
const pillow = (L = .82, D = .56, H = .24, m) => { const g = new T.BoxGeometry(1, 1, 1, 26, 12, 26), P = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < P.count; i++) { const x = P.getX(i) * 2, y = P.getY(i) * 2, z = P.getZ(i) * 2, e = Math.max(Math.abs(x), Math.abs(z)), k = Math.sqrt(Math.max(0, 1 - e ** 5)) * (1 - .32 * (x * z) ** 2), pin = 1 - .07 * (1 - Math.abs(x * z)) * e; U.setXY(i, x * .5 + .5, z * .5 + .5); P.setXYZ(i, x * L / 2 * pin, y * H / 2 * (.12 + .88 * k), z * D / 2 * pin) } g.computeVertexNormals(); const q = new T.Mesh(g, m || M('#ffffff', .85, { map: stripes() })); q.castShadow = q.receiveShadow = true; return q }
// the sleep bubble: a clear ball with one white spot
const bubble = p => { const g = new T.Group(), m = new T.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, toneMapped: false, uniforms: { op: { value: 1 } }, vertexShader: 'varying vec3 n, v; void main(){ vec4 q = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-q.xyz); gl_Position = projectionMatrix * q; }', fragmentShader: 'varying vec3 n, v; uniform float op; void main(){ float r = 1. - abs(dot(normalize(n), normalize(v))); vec3 c = mix(vec3(.80,.94,1.), vec3(1.), smoothstep(.35, .75, r)); c = mix(c, vec3(.36,.66,.86), smoothstep(.80, .97, r)); gl_FragColor = vec4(c, op * (.13 + .72 * smoothstep(.25, .85, r))); }' }), b = add(g, new T.SphereGeometry(1, 40, 28), m), s = add(g, new T.SphereGeometry(.2, 16, 12), B('#ffffff')), s2 = add(g, new T.SphereGeometry(.09, 12, 8), B('#ffffff')); b.renderOrder = 5; s.renderOrder = s2.renderOrder = 6; b.castShadow = false; p.add(g)
  g.set = (w, at, dir, r) => { g.visible = r > .004; if (!g.visible) return; const c = at.clone().addScaledVector(dir, r * .96 + (g.neck ?? 0)); g.position.copy(c); g.scale.setScalar(r); const v = w.cam.position.clone().sub(c).normalize(), x = UP.clone().cross(v).normalize(), y = v.clone().cross(x), P = (q, a, b2, k) => { q.position.copy(x).multiplyScalar(a).addScaledVector(y, b2).addScaledVector(v, k) }; P(s, -.42, .45, .74); s.scale.set(1, 1, 1); P(s2, -.18, .66, .7) }; return g }
const BUP = V(-.16, 1, .3).normalize()
const breath = b => .5 + .5 * cos(b * PI)          // big on the brief's beats 1 and 3, small on 2 and 4, in every shot
// clothes peg, .22 m long, its mouth at 0 0 0, it opens towards -y
const peg = (s = 1, col = '#e2b06a') => { const g = new T.Group(), c = M(col, .6); g.leg = [-1, 1].map(k => { const l = new T.Group(); l.position.set(k * .012, .08, 0); g.add(l); bx(l, .024, .22, .05, c, k * .006, .01, 0); const t = bx(l, .02, .05, .05, c, k * .002, -.09, 0); t.rotation.z = k * .2; return l }); const r = add(g, new T.TorusGeometry(.022, .009, 8, 18), M('#8b97a0', .35, { metalness: .4 }), 0, .08, .02); const r2 = add(g, new T.TorusGeometry(.022, .009, 8, 18), M('#8b97a0', .35, { metalness: .4 }), 0, .08, -.02); g.open = k => g.leg.forEach((l, i) => { l.rotation.z = (i ? -1 : 1) * -.32 * k }); g.scale.setScalar(s); return g }

// ================= Brody asleep: shut eyes, a small smile. wake(1) = both eyes wide open
const sleeper = w => { const f = w.T, h = f.head, lid = M(f.d.lid, .8), ink = M('#5b3419', .8), L = []
  f.eyes.forEach((e, i) => { const g = new T.Group(), R = f.d.eyeR * 1.13; e.parent.add(g); L.push(g); add(g, new T.SphereGeometry(R, 28, 20), lid); const pts = []; for (let k = 0; k <= 16; k++) { const a = (k / 16 - .5) * 2.1, el = -.05 - .42 * cos(a * 1.35); pts.push(V(sin(a) * cos(el), sin(el), cos(a) * cos(el)).multiplyScalar(R * 1.0)) } const q = add(g, new T.TubeGeometry(new T.CatmullRomCurve3(pts), 30, .0105, 8), ink); q.castShadow = false; w.temp.push(g) })
  const sm = new T.Group(), pts = []; for (let k = 0; k <= 16; k++) { const a = (k / 16 - .5) * 2; pts.push(V(a * .112, .078 * a * a - .03, -.075 * a * a)) } const s = add(sm, new T.TubeGeometry(new T.CatmullRomCurve3(pts), 30, .0135, 8), M('#6b2a20', .7)); s.castShadow = false; for (const k of [-1, 1]) bl(sm, .0135, '#6b2a20', k * .112, .048, -.075); const c = [-1, 1].map(k => bl(h, .05, M('#f2997a', .9), k * .135, -.075, .175, 1, .75, .4)); sm.position.set(0, -.165, .235); sm.rotation.x = .18; h.add(sm); w.temp.push(sm, ...c, { removeFromParent() { f.lips.visible = f.hole.visible = true; f.lids.forEach(q => { q.parent.children.forEach(o => { o.visible = true }) }) } })
  f.wake = k => { const on = k > .5; L.forEach(g => { g.visible = !on }); f.lids.forEach(q => { q.visible = on }); sm.visible = !on; f.lips.visible = on; f.hole.visible = on }; f.wake(0); return f }
// he lies on his side, the cheek on the pillow, both hands under it, face to us.
// H: hip in the world. A: direction from his feet to his head. lift: how high the pulled leg is. phi, eps: where the face points (to the left of the lens, upwards). hop: head and pillow jump
const lie = (w, o) => { const f = w.T, u = dirOf(o.A).addScaledVector(UP, o.rise ?? .13).normalize(), H = V(...o.H), side = V(-sin(o.A), 0, cos(o.A)), back = o.back ?? .42
  // chest: to the side of the body axis that is nearer to us, rolled a little towards the sky
  const z = side.clone().multiplyScalar(cos(back)).addScaledVector(UP, sin(back)); z.addScaledVector(u, -z.dot(u)).normalize(); const x = u.clone().cross(z)
  const P = { prone: 1, lR: [o.legR ?? -.05, o.lift ?? .42, .04], lL: o.lL || [.55, .06, 1.15], aL: [0, .1, .1], aR: [0, .1, .1], brow: [.012, .10], lid: o.lid ?? 1, t: o.t || [0, 0, 0] }
  const put = () => { pose(f, P); f.root.position.copy(H); f.root.quaternion.copy(basis(x, u, z)); f.neck.rotation.set(-.1, 0, o.nz ?? .16); f.head.position.y = f.d.headY; f.root.updateMatrixWorld(true)
    const phi = o.phi ?? .5, eps = o.eps ?? .2, Fw = V(-sin(phi) * cos(eps), sin(eps), cos(phi) * cos(eps)), tau = (o.tau ?? .42) + (o.nest || 0), U = dirOf(o.A).multiplyScalar(cos(tau)).addScaledVector(UP, sin(tau)); U.addScaledVector(Fw, -U.dot(Fw)).normalize(); const X = U.clone().cross(Fw); f.head.quaternion.copy(f.neck.getWorldQuaternion(new T.Quaternion()).invert().multiply(basis(X, U, Fw))); f.root.updateMatrixWorld(true); f.Fw = Fw; f.U = U; f.X = X }
  put(); const c = f.head.getWorldPosition(V(0, 0, 0)), pl = w.pl, hop = o.hop || 0
  // pillow under the cheek
  if (pl) { const a = o.A - .12; pl.position.copy(c).addScaledVector(UP, -.315).addScaledVector(dirOf(o.A), .04); pl.rotation.set(o.ptilt || 0, -a, .10); pl.scale.y = o.fluff ?? 1 }
  // the arms are solved once per shot (settle) and stay: solved anew for every picture the elbow would jump
  if (!w.arms) { const T1 = v => f.torso.worldToLocal(v.clone()), chin = c.clone().addScaledVector(f.U, -.27).addScaledVector(UP, -.15), a = T1(chin.clone().addScaledVector(f.Fw, .10)), d = T1(chin.clone().addScaledVector(f.Fw, .20).addScaledVector(UP, .05)); w.arms = [reach(f, 'L', a.x, a.y, a.z, 1, [1.4, .1, 1.6, .2]), reach(f, 'R', d.x, d.y, d.z, 1, [1.2, .1, 1.5, .4])] }
  P.aL = [...w.arms[0]]; P.aR = [...w.arms[1]]; if (o.armIn) P.aL = mixA(P.aL, [-.06, -.02, .04, 0], o.armIn); put()
  f.nose = f.head.localToWorld(V(0, -.06, .245 + .16)); f.ear = f.head.localToWorld(V(-.235, 0, 0)); f.ankle = f.j.fR.getWorldPosition(V(0, 0, 0)); return f }

const settle = (w, o) => { w.arms = null; lie(w, o) }
const pegOn = (w, k = 1) => { const f = w.T, g = w.pg; g.visible = k > 0; const at = f.head.localToWorld(V(0, -.055, .365)); g.position.copy(at); g.quaternion.copy(f.head.getWorldQuaternion(new T.Quaternion())).multiply(new T.Quaternion().setFromEuler(new T.Euler(1.12, 0, 0))); g.translateY(.07); g.open(.12) }   // sits on the tip and sticks out

// ================= Gary walks. p: steps (whole number = both feet on the ground, wide apart). hand: the ankle he pulls, in the world
const STEP = .55
const gait = (p, L = STEP) => { const n = Math.floor(p), q = p - n, sw = ease(q), leg = (front, lift) => [Math.atan2(front, .70) + .25 * lift, .07, .06 + 1.0 * lift, 0], st = leg(mix(L / 2, -L / 2, q), 0), mv = leg(mix(-L / 2, L / 2, sw), sin(q * PI) * .8); st[2] = .05 + .1 * sin(q * PI); return { a: mod(n, 2) ? st : mv, b: mod(n, 2) ? mv : st, bob: -.045 + .05 * sin(q * PI) } }
const goGary = (w, o) => { const G = w.G, s = gait(o.p, o.step ?? STEP), k = o.legs ?? 1, z = [0, .08, 0, 0], P = { x: o.at[0], y: (o.at[1] || 0) + s.bob * k, z: o.at[2], yaw: o.yaw, lL: mixA(z, s.a, k), lR: mixA(z, s.b, k), pitch: o.lean ?? .3, t: o.t || [0, .45, 0], aL: o.aL || [-.5, .2, .1], aR: o.aR || [.55 + .25 * cos(o.p * PI), .22, .5], lid: o.lid ?? .4, brow: o.brow || [-.01, 0], h: o.h || [0, 0, 0] }
  P.lL[0] += o.lean ?? .3; P.lR[0] += o.lean ?? .3; pose(G, P)
  if (o.hand) { const a = G.torso.worldToLocal(o.hand.clone()); P.aL = mixA(P.aL, reach(G, 'L', a.x, a.y, a.z, 1, o.q0 || [-.55, .25, .15, 0], 0, .02), o.hold ?? 1) } if (o.hand2) { const a = G.torso.worldToLocal(o.hand2.clone()); P.aR = mixA(P.aR, reach(G, 'R', a.x, a.y, a.z, 1, [1, .2, .4, 0], 0, .02), o.hold ?? 1) }
  P.h = o.h || [0, 0, 0]; pose(G, P); if (o.lens) { P.h = toLens(w, G, o.lens, P.h); P.lid = mix(P.lid, DRY, o.lens); pose(G, P) } return G }

// ================= the drag rig: shots 1, 4 and the end of 5. One camera, one arrangement, the world runs past them
const WALK = .36, AX = .86, HIP = [.0, .17, -.02], MGAT = [-.77, 0, -1.10], W1 = dirOf(WALK)      // walking direction, body direction, both as angle to the picture plane
const pulled = b => STEP * (b - .11 * sin(b * PI * 2))     // metres since the first frame: every step is one pull
const furrow = p => { const t = canvas(512, 256, (g, W, H) => { for (let x = 0; x < W; x += 2) { const e = .09 + .03 * sin(x / W * PI * 6) + .02 * sin(x / W * PI * 14), l = g.createLinearGradient(0, 0, 0, H); l.addColorStop(0, 'rgba(255,240,205,0)'); l.addColorStop(e, 'rgba(255,240,205,.85)'); l.addColorStop(e + .07, 'rgba(150,108,58,.75)'); l.addColorStop(e + .2, 'rgba(176,132,76,.5)'); l.addColorStop(.75, 'rgba(190,146,88,.42)'); l.addColorStop(.86 - e * .3, 'rgba(204,160,100,.5)'); l.addColorStop(.92, 'rgba(255,240,205,.8)'); l.addColorStop(1, 'rgba(255,240,205,0)'); g.fillStyle = l; g.fillRect(x, 0, 2, H) } for (let i = 0; i < 500; i++) { g.fillStyle = i % 2 ? 'rgba(120,84,44,.35)' : 'rgba(255,238,200,.4)'; g.fillRect(hs(i) * W, H * (.18 + hs(i + 3) * .64), 3 + hs(i + 7) * 26, 2) } }); t.wrapS = T.RepeatWrapping; const q = add(p, new T.PlaneGeometry(9, .95).rotateX(-PI / 2), M('#ffffff', 1, { map: t, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 })); q.castShadow = false; q.receiveShadow = true; t.repeat.set(4.5, 1); q.run = (x, z, go) => { q.position.set(x + W1.x * 4.5, .006, z + W1.z * 4.5); q.rotation.y = -WALK; t.offset.x = -go / 2 }; return q }
// his arm is fixed (solved for every picture the elbow would jump). Where he stands follows from the grip: hand = ankle
const ARM = [-.66, .46, .10], YAWG = Math.atan2(-W1.x, -W1.z), palm = w => w.G.j.hL.localToWorld(V(0, -.09, .02))
let GAT; const grip = w => { if (GAT) return; GAT = [0, 0, 0]; goGary(w, { at: GAT, yaw: YAWG, p: .25, aL: ARM }); const h = palm(w), a = lie(w, { H: HIP, A: AX }).ankle; GAT = [a.x - h.x, 0, a.z - h.z] }
// the foot follows the hand up and down
const follow = (w, o, k = 1) => { const f = lie(w, o); return k > 0 ? lie(w, { ...o, lift: (o.lift ?? .42) + (palm(w).y - f.ankle.y) / .92 * k }) : f }
const drag = (w, b, o = {}) => { const g = goGary(w, { at: GAT, yaw: YAWG, p: b, aL: ARM, h: [.05, .55, 0], ...o.gary }), f = follow(w, { H: HIP, A: AX, ...o.lie }); return { f, g, go: pulled(b) } }

const C1 = clock(0)
const cam1 = w => eye(w, ...CAM.near, { focus: [0, .5, -.3] })
const shot1 = w => { const p = stage(w, 3.4); w.scene.fog = null; w.bc = beach(w, p, { dir: -WALK }); w.fu = furrow(p); w.pl = pillow(); p.add(w.pl); sleeper(w); w.bu = bubble(p); w.bump = bl(p, 1, M('#e3c48a', 1), 0, 0, 0, .34, .085, .3); w.bump.receiveShadow = true; cam1(w); settle(w, { H: HIP, A: AX }); grip(w) }
const tick1 = (w, t) => { const b = C1.b(t); cam1(w); const look = ramp(b, 1.78, 2.0) * (1 - ramp(b, 2.75, 3.05)), hop = sin(clamp((b - .82) / .42) * PI), nest = b < 1.3 ? 0 : sin(clamp((b - 1.3) / .6) * PI * 2) * .10
  const { f, go } = drag(w, b, { lie: { nest, rise: .13 + .20 * hop, nz: .16 + .2 * hop, tau: .42 + .10 * hop }, gary: { lens: look, brow: [-.01 + .012 * look, 0] } }); beachTick(w.bc, b * 60 / BPM, { go }); w.fu.run(HIP[0] + .2, HIP[2] + .2, go)
  const hd = f.head.getWorldPosition(V(0, 0, 0)), s = go - pulled(1.03); w.bump.position.set(hd.x + W1.x * s, 0, hd.z + W1.z * s)
  w.bu.set(w, f.nose, BUP, .055 + .095 * breath(b)) }


// ================= shot 4: the Moon. The same walk, the same camera
TIMES.mond = { sky: ['#000000', '#000000'], fog: '#000000', sun: '#ffffff', si: 3.3, hemi: .62, dir: [5, 8, 7], sea: ['#000000', '#000000'] }
const C4 = clock(3), MS = STEP * 1.15
const moonTex = () => { const t = canvas(1024, 1024, (g, W, H) => { g.fillStyle = '#9b9da0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 90; i++) { const x = hs(i) * W, y = hs(i + 40) * H, r = 40 + hs(i + 80) * 120; for (const ox of [-W, 0, W]) for (const oy of [-H, 0, H]) { const l = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r), c = i % 2 ? '120,122,126' : '196,197,198'; l.addColorStop(0, `rgba(${c},.35)`); l.addColorStop(1, `rgba(${c},0)`); g.fillStyle = l; g.fillRect(x + ox - r, y + oy - r, 2 * r, 2 * r) } } for (let i = 0; i < 5000; i++) { g.fillStyle = i % 2 ? '#6f7276' : '#c9cacb'; g.globalAlpha = .2 + hs(i) * .4; const s = 1 + hs(i * 7) * 3; g.fillRect(hs(i + 9) * W, hs(i * 3 + 1) * H, s, s) } g.globalAlpha = 1 }); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(30, 30); return t }
const crater = (p, r) => { const g = new T.Group(); p.add(g); const a = add(g, new T.TorusGeometry(r, r * .16, 10, 48), M('#aeb0b2', 1)); a.rotation.x = PI / 2; a.scale.z = .55; const c = add(g, new T.CircleGeometry(r * .97, 40).rotateX(-PI / 2), M('#66696d', 1), 0, .012, 0); c.castShadow = false; c.receiveShadow = true; return g }
const CR = [[-.6, 1.25, .34], [2.6, .8, .5], [5.2, -2.6, .75], [1.2, -4.2, .9], [7.6, 1.9, .4], [-3.2, -2.0, .55]]     // along the way, beside the way, radius
const MOON = { H: [HIP[0], 1.02, HIP[2]], A: 1.06, phi: .42, rise: .17, lift: 0, legR: .06, lL: [.28, .10, .55], tau: .30, eps: .10, armIn: 1 }, PAN = { A: .10, rise: .03, back: .34, lift: .10, legR: .02, lL: [.12, .04, .25], phi: .12, eps: .22, tau: .22, nz: .06 }   // how he lies on the Moon, on the loudspeaker
const moon = w => { const p = stage(w, 3.6); w.scene.fog = null; w.scene.background = new T.Color('#000000'); const g = w.gr = add(p, new T.PlaneGeometry(120, 120).rotateX(-PI / 2), new T.MeshStandardMaterial({ map: moonTex(), roughness: 1 })); g.rotation.y = -WALK; g.castShadow = false; g.receiveShadow = true; w.cr = CR.map(c => crater(p, c[2]))
  const e = bl(p, 1, B('#ffffff', { map: canvas(512, 256, (q, W, H) => { q.fillStyle = '#2f86d6'; q.fillRect(0, 0, W, H); q.fillStyle = '#49a45c'; for (const [x, y, a, b2] of [[300, 90, 34, 30], [322, 146, 20, 34], [396, 80, 46, 24], [250, 150, 16, 20], [130, 96, 40, 30], [150, 160, 22, 34]]) { q.beginPath(); q.ellipse(x, y, a, b2, .4, 0, 7); q.fill() } q.strokeStyle = 'rgba(255,255,255,.92)'; q.lineCap = 'round'; for (let i = 0; i < 16; i++) { q.lineWidth = 6 + hs(i) * 9; const x = hs(i + 2) * W, y = 26 + hs(i + 5) * 200; q.beginPath(); q.moveTo(x, y); q.quadraticCurveTo(x + 30, y - 12, x + 50 + hs(i + 8) * 40, y + 4); q.stroke() } q.fillStyle = '#ffffff'; q.fillRect(0, 0, W, 20); q.fillRect(0, H - 18, W, 18) }) }), 0, 0, 0); w.earth = e; e.rotation.y = -2.3; e.rotation.z = .3
  w.pl = pillow(); p.add(w.pl); sleeper(w); w.bu = bubble(p); w.pg = peg(1.3, '#e8342e'); p.add(w.pg); w.du = many(p, 130, M('#c4c5c7', 1), 7); w.bo = bubble(p); settle(w, MOON) }
const tick4 = (w, t) => { const b = C4.b(t), q = mod(b, 1), go = MS * (b - 12); cam1(w); w.gr.material.map.offset.x = -go / 4
  w.earth.position.set(.05 + 45 * (522 - 540) / 2107, 1.4 + 45 * (775 - 590) / 2107, 5.1 - 45); w.earth.scale.setScalar(1.95)
  w.cr.forEach((g, i) => { const [a, s] = CR[i], k = a + go - 1.4; g.position.set(W1.x * k - W1.z * s * -1 * -1, .0, W1.z * k + W1.x * s) })
  // his arm stays as it is, Brody hangs on his hand like a balloon: solved for every picture the elbow would jump
  const fl = .10 * sin(q * PI), rise = .16 + .04 * sin(b * PI / 2 + .6), G = { at: [MGAT[0], fl, MGAT[2]], yaw: Math.atan2(-W1.x, -W1.z), p: b, step: STEP * 1.1, lean: .16, aL: [-.72, .24, .08], h: [.0, .62, 0], aR: [.5 + .3 * cos(b * PI), .5, .4] }
  goGary(w, G); const hand = w.G.j.hL.localToWorld(V(0, -.09, .02)), a0 = lie(w, { ...MOON, rise }).ankle, H = V(...MOON.H).add(hand).sub(a0).add(V(0, -.03, 0)), f = lie(w, { ...MOON, rise, H: [H.x, H.y, H.z] }); pegOn(w)
  const hd = w.G.head.localToWorld(V(0, .06, 0)); w.bo.position.copy(hd); w.bo.set(w, hd.clone(), V(0, 0, 0), .485)
  // the dust hangs in the air: one small cloud per step, it does not fall
  w.du.put(i => { const n = 9 + Math.floor(i / 20), age = b - n, j = i % 20; if (age < 0) return; const side = n % 2 ? .14 : -.14, k = MS * age, a = hs(i) * 6.283, r = (.08 + .30 * (1 - Math.exp(-age * 2))) * (.4 + hs(i + 5) * .8), s = .006 + hs(i * 3) ** 2 * .016; return [MGAT[0] - .04 + W1.x * (k - .1) - W1.z * side + cos(a) * r, .04 + (.10 + .42 * hs(i + 9)) * (1 - Math.exp(-age * 1.6)), MGAT[2] + .10 + W1.z * (k - .1) + W1.x * side + sin(a) * r * .7, s, s, s] })
  w.bu.set(w, f.ear, BUP, .13 + .13 * breath(b)) }

// ================= shot 3: the loudspeaker. It lies on its back and throws him, on the beat
TIMES.rosa = { sky: ['#f08fa8', '#ffc9b0'], fog: '#ffc9b0', sun: '#ffe2c0', si: 2.6, hemi: 1.25, dir: [-6, 9, 8], sea: ['#000000', '#000000'] }
const C3 = clock(2), SX = .20, SH = 1.35, HITS = [[8, .30], [9, .90], [10, 1.64]]
const ground = (p, k = .24) => { const q = add(p, new T.PlaneGeometry(400, 200).rotateX(-PI / 2), new T.ShadowMaterial({ color: '#5a2c10', opacity: k })); q.castShadow = false; q.receiveShadow = true; return q }
const speaker = p => { const g = new T.Group(), K = M('#2d323d', .75), R = M('#c9cfd6', .35, { metalness: .3 }), C = M('#5a6275', .85, { side: T.DoubleSide }); g.position.set(SX, 0, 0); p.add(g); const s = new T.Shape(), a = 1.52, r = .16; s.moveTo(-a + r, -a * .9); s.lineTo(a - r, -a * .9); s.quadraticCurveTo(a, -a * .9, a, -a * .9 + r); s.lineTo(a, a * .9 - r); s.quadraticCurveTo(a, a * .9, a - r, a * .9); s.lineTo(-a + r, a * .9); s.quadraticCurveTo(-a, a * .9, -a, a * .9 - r); s.lineTo(-a, -a * .9 + r); s.quadraticCurveTo(-a, -a * .9, -a + r, -a * .9); const h = new T.Path(); h.absarc(0, 0, 1.2, 0, PI * 2, true); s.holes.push(h)
  const b = add(g, new T.ExtrudeGeometry(s, { depth: SH - .06, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, curveSegments: 40 }).rotateX(-PI / 2), K, 0, .03, 0); b.receiveShadow = true; const r1 = add(g, new T.TorusGeometry(1.24, .075, 14, 64), R, 0, SH + .01, 0); r1.rotation.x = PI / 2; for (const x of [-1.3, 1.3]) for (const z of [-1.15, 1.15]) cy(g, .06, .06, .05, R, x, SH + .02, z, 14)
  const m = g.mem = new T.Group(); m.position.y = SH; g.add(m); const su = add(m, new T.TorusGeometry(1.10, .10, 14, 64), M('#15181e', .6), 0, -.03, 0); su.rotation.x = PI / 2; su.scale.z = .6; const co = add(m, new T.CylinderGeometry(1.04, .36, .34, 56, 1, true), C, 0, -.20, 0); co.receiveShadow = true; bl(m, .40, M('#f2b63c', .45), 0, -.36, 0, 1, .55, 1); return g }
const loud = w => { const p = stage(w, 4.6); w.scene.fog = null; ground(p); w.sp = speaker(p); w.pl = pillow(); p.add(w.pl); sleeper(w); w.bu = bubble(p); w.pg = peg(1.3, '#e8342e'); p.add(w.pg); settle(w, { H: [SX - .30, SH + .20, .28], ...PAN }) }
const tick3 = (w, t) => { const b = C3.b(t); eye(w, [0, 3.7, 10.6], 455, 30, { focus: [.2, 1.5, 0] }); let y = 0, m = 0; for (const [n, h] of HITS) if (b >= n && b < n + 1) { const q = clamp((b - n) / .96); y = h * 4 * q * (1 - q) } if (b >= 11) y = (b - 11) * 13
  for (let n = 8; n < 12; n++) if (b >= n) m = [.14, .20, .27, .36][n - 8] * Math.exp(-(b - n) * 5.5) * cos((b - n) * 17); w.sp.mem.position.y = SH + m
  const f = lie(w, { H: [SX - .30, SH + .20 + Math.max(y, m * .5), .28], ...PAN }); pegOn(w); w.bu.set(w, f.ear, BUP, .055 + .095 * breath(b))
  const gone = b > 11.5; f.root.visible = w.pl.visible = w.pg.visible = !gone; if (gone) w.bu.visible = false
  const up = ramp(b, 11.22, 11.55), foll = b < 11 ? .10 * Math.min(1, y) : 0; goGary(w, { at: [-.80, 0, 1.95], yaw: 1.02, p: 0, legs: 0, lean: 0, t: [0, 0, 0], aL: [.05, .16, .15], aR: [.05, .16, .15], h: [mix(-.10 - foll, -.62, up), .10, 0], lid: mix(.42, .25, up) }) }

// ================= shot 2: hung out to dry
TIMES.gelb = { sky: ['#fbe9a6', '#fbe9a6'], fog: '#fbe9a6', sun: '#fff6de', si: 2.2, hemi: 1.45, dir: [4, 9, 8], sea: ['#000000', '#000000'] }
const C2 = clock(1), LY = 1.86
const line = w => { const p = stage(w, 3.4); w.scene.fog = null; ground(p, .20); w.rp = add(p, new T.BufferGeometry(), M('#ffffff', .8)); w.pl = pillow(); p.add(w.pl); sleeper(w); w.bu = bubble(p); w.pg = peg(1.3, '#e8342e'); p.add(w.pg); w.p2 = [0, 1].map(() => { const g = peg(1.45); p.add(g); return g }); w.p3 = [0, 1].map(() => { const g = peg(1); p.add(g); return g }); w.temp.push({ removeFromParent() { w.G.j.aR.scale.setScalar(1) } }); w.dr = many(p, 26, M('#8fd6ee', .15, { emissive: '#3aa6cc', emissiveIntensity: .35 }), 10) }
const tick2 = (w, t) => { const b = C2.b(t), f = w.T; eye(w, [.0, 1.40, 5.2], 990, 49, { focus: [0, 1.1, 0] })
  const sw = .26 * cos((b - 4) * PI) * Math.exp(-(b - 4) * .22), x0 = .20 + sw * .55, roll = -sw * .62, y = LY - .97 - .56
  // Brody hangs from both shoulders
  pose(f, { x: x0, y, z: 0, roll: 0, aL: [.02, .10 + roll * .4, .10], aR: [.02, .10 - roll * .4, .10], lL: [.02, .05 + roll * .5, .10], lR: [.02, .05 - roll * .5, .16], h: [.20, .02, .20 + roll * .6], neck: .06, lid: 1, brow: [.012, .10] })
  { const piv = V(x0, LY, 0), q = new T.Quaternion().setFromAxisAngle(V(0, 0, 1), roll * .55); f.root.position.sub(piv).applyQuaternion(q).add(piv); f.root.quaternion.copy(q); f.root.updateMatrixWorld(true) }
  for (const k of ['fL', 'fR']) f.j[k].rotation.x = .75; f.root.updateMatrixWorld(true)
  const sh = [1, -1].map(k => f.torso.localToWorld(V(k * .262, .582, .0))); w.p2.forEach((g, i) => { const k = i ? 1 : -1; g.position.copy(sh[i ? 0 : 1]); g.rotation.set(0, 0, -k * .62 + roll * .55); g.translateY(.10); g.translateZ(.03); g.open(.45) })
  const px = 1.02 + sw * .5, pr = -sw * .5; w.pl.quaternion.setFromEuler(new T.Euler(PI / 2, 0, 0)); w.pl.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(V(0, 0, 1), PI / 2 + pr)); w.pl.position.set(px + sin(pr) * .42, LY + .07 - .42, 0); w.p3.forEach((g, i) => { g.position.set(px + (i ? .15 : -.15), LY + .13, .02); g.rotation.set(0, 0, pr); g.open(.2) })
  const c = new T.CatmullRomCurve3([V(-3, LY + .62, -.02), V(-1.4, LY + .30, -.02), sh[1].clone().add(V(0, .04, 0)), V(x0, LY + .055, -.10), sh[0].clone().add(V(0, .04, 0)), V(px - .2, LY + .09, 0), V(px + .2, LY + .10, 0), V(3, LY + .62, 0)], false, 'centripetal'); w.rp.geometry.dispose(); w.rp.geometry = new T.TubeGeometry(c, 90, .014, 8)
  // Gary: the third peg. He steps in, clips it on, steps back
  f.nose = f.head.localToWorld(V(0, -.06, .245 + .16)); f.ear = f.head.localToWorld(V(-.235, 0, 0)); const on = b >= 6, arm = b < 6 ? ramp(b, 5.2, 5.95) : 1 - ramp(b, 6.3, 6.95), press = hit(b, 6, 6); pegOn(w); const pe = w.pg.position.clone(), pq = w.pg.quaternion.clone(), G = w.G, in_ = b < 6 ? ramp(b, 5.0, 5.8) : 1 - ramp(b, 6.4, 7.1), o = { at: [mix(-.78, -.33, in_), .06 * arm, .26], yaw: 1.52, p: b < 6 ? in_ : 1 + (1 - in_), legs: sin(in_ * PI), lean: .02 + .10 * arm, t: [0, .1, 0], aL: [.05, .2, .2], h: [-.28 - .12 * arm, .25, 0], lid: .42 }, low = [.55, .10, 1.1, 0]
  goGary(w, o); const grab = w.pg.localToWorld(V(-.02, .10, .0)).add(V(-.04, .01, .02)), a = G.torso.worldToLocal(grab.clone()), AS = mix(1, 1.22, arm), hi = reach(G, 'R', a.x, a.y, a.z, AS, [1.9, -.1, .1, 0], 0, .01); G.j.aR.scale.setScalar(AS); goGary(w, { ...o, aR: mixA(low, hi, arm) });
  if (!on) { const h = G.j.hR.localToWorld(V(0, -.10, .03)), q = G.j.hR.getWorldQuaternion(new T.Quaternion()).multiply(new T.Quaternion().setFromEuler(new T.Euler(PI, 0, 0))); w.pg.position.copy(h).lerp(pe, ramp(arm, .8, 1)); w.pg.quaternion.copy(q).slerp(pq, ramp(arm, .6, 1)); w.pg.open(ramp(arm, .5, .9) * .9) } else w.pg.open(.12 + .12 * press)
  // the bubble: nose, then nothing, then out of the ear
  if (b < 6) w.bu.set(w, f.nose, V(.86, .16, .48).normalize(), .055 + .095 * breath(b)); else w.bu.set(w, f.ear, V(-.75, .62, .2).normalize(), b < 7 ? 0 : mix(.17 * pop(lin(b, 7, 7.3)), .055 + .095 * breath(b), ramp(b, 7.3, 7.9)))
  const src = [f.j.fL, f.j.fR, f.j.hL, f.j.hR].map(j => j.getWorldPosition(V(0, 0, 0))); w.dr.put(i => { if (i > 13) return; const q = mod(hs(i) + (b - 4) * .62, 1), k = src[i % 4], y0 = k.y - .12, y1 = y0 - 2.6 * q * q; if (y1 < .01) return; const r = .014 + .010 * hs(i + 4); return [k.x + (hs(i + 7) - .5) * .06, y1, k.z + (hs(i + 9) - .5) * .05, r, r * (1.2 + q), r] }) }

// ================= shot 5: his own bed, on the first beach. The only place where it does not work
const C5 = clock(4), A5 = .70, U5 = dirOf(A5), N5 = V(-sin(A5), 0, cos(A5)), BED = V(.26, 0, 0), TOP = .56, ZC = 6.35   // BED: the point under his hip. TOP: height of the mattress. ZC: camera, further back than in shot 1
const onBed = (s, q, y = 0) => BED.clone().addScaledVector(U5, s).addScaledVector(N5, q).add(V(0, y, 0))
const soft = (L, H, D, m, e = 9) => { const g = new T.BoxGeometry(1, 1, 1, 24, 8, 18), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const v = V(P.getX(i) * 2, P.getY(i) * 2, P.getZ(i) * 2), r = (Math.abs(v.x) ** e + Math.abs(v.y) ** (e / 2.2) + Math.abs(v.z) ** e) ** (-1 / e); P.setXYZ(i, v.x * r * L / 2, v.y * r * H / 2, v.z * r * D / 2) } g.computeVertexNormals(); const q = new T.Mesh(g, m); q.castShadow = q.receiveShadow = true; return q }
const bed = p => { const g = new T.Group(), W = M('#ffffff', .75, { emissive: '#dfe9f2', emissiveIntensity: .22 }), W2 = M('#f4f8fb', .8, { emissive: '#dfe9f2', emissiveIntensity: .16 }); p.add(g); g.position.copy(BED); g.rotation.y = -A5   // local x = towards his head, local z = towards us
  const base = soft(2.62, .24, 1.36, W2, 14); base.position.set(.10, .20, 0); g.add(base); for (const x of [-1.02, 1.22]) for (const z of [-.54, .54]) cy(g, .06, .05, .12, '#d9b98a', x, .05, z, 16); const mt = soft(2.56, .32, 1.32, W, 12); mt.position.set(.10, TOP - .15, 0); g.add(mt);
  // the blanket: a cloth over the body. s0 = its upper edge, full = how much body is under it
  const NX = 60, NZ = 40, geo = new T.PlaneGeometry(1, 1, NX, NZ), P = geo.attributes.position, tx = canvas(64, 512, (q, w, h) => { q.fillStyle = '#ffffff'; q.fillRect(0, 0, w, h); q.fillStyle = '#bcdcf2'; q.fillRect(0, 0, w, h * .13) }); const U = geo.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, Math.floor(i / (NX + 1)) / NZ, (i % (NX + 1)) / NX)
  const c = add(g, geo, new T.MeshStandardMaterial({ map: tx, roughness: .9, side: T.DoubleSide, emissive: '#dfe9f2', emissiveIntensity: .18 })); c.receiveShadow = true; c.frustumCulled = false; const roll = add(g, new T.BufferGeometry(), M('#bcdcf2', .9))
  const Y = (x, z, full, s0) => { const q = Math.abs(z) / .72, over = clamp((q - .93) / .07), prof = mix(.24, .43, ease((x + .75) / 1.3)) * mix(.55, 1, ease((x + 1.15) / .35)), b = Math.exp(-(((z - .02) / .27) ** 2) * 1.2) * prof * full; return TOP + .05 + b + .012 * sin(x * 9 + z * 4) * (1 - over) + .05 * (1 - full) * sin(x * 5 + 1) * sin(z * 6) * (q < .85 ? 1 : 0) - .24 * ease(over) }
  g.cover = (s0, full) => { for (let i = 0; i < P.count; i++) { const x = mix(-1.2, s0, (i % (NX + 1)) / NX), k = Math.floor(i / (NX + 1)) / NZ * 2 - 1, z = k * .72 * (Math.abs(k) > .93 ? 1 : 1); P.setXYZ(i, x, Y(x, z, full, s0), z) } P.needsUpdate = true; geo.computeVertexNormals(); const L = []; for (let i = 0; i <= 24; i++) { const z = (i / 12 - 1) * .72; L.push(V(s0, Y(s0, z, full, s0) + .005, z)) } roll.geometry.dispose(); roll.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(L), 50, .035, 8) }
  g.edge = (s0, z, full) => g.localToWorld(V(s0, Y(s0, z, full, s0) + .02, z)); return g }
// the burst: one ring of short white strokes, three frames, then nothing
const burst = p => { const L = Array.from({ length: 10 }, () => { const q = add(p, new T.CylinderGeometry(.012, .004, 1, 6), B('#ffffff')); q.renderOrder = 7; q.visible = false; return q }); return (at, k, w) => L.forEach((q, i) => { q.visible = k > 0 && k < 1; if (!q.visible) return; const a = i / 10 * PI * 2 + .2, d = V(cos(a), sin(a), .25).normalize(), r = .16 + .22 * Math.sqrt(k), l = .13 * (1 - k * k); span(q, at.clone().addScaledVector(d, r), at.clone().addScaledVector(d, r + l)) }) }
const LAND = onBed(.16, 1.20, .17), GT = onBed(-.02, 1.0), GF = onBed(-1.16, .74)    // where he lands, where Gary tucks him in, where Gary stops when it goes pop
const shot5 = w => { const p = stage(w, 4.2); w.scene.fog = null; w.bc = beach(w, p, { dir: -WALK }); w.wd = new T.Group(); p.add(w.wd); w.bd = bed(w.wd); w.pl = pillow(); p.add(w.pl); sleeper(w); w.bu = bubble(p); w.pg = peg(1.3, '#e8342e'); p.add(w.pg); w.bst = burst(p); settle(w, { H: HIP, A: AX }); grip(w) }
const tick5 = (w, t) => { const b = C5.b(t), f = w.T
  // the camera stands still, then it travels off with Gary and ends exactly in the first picture of the film
  const tr = ramp(b, 21.9, 23.55), PULL = 1.75, go = PULL * (lin(b, 22.8, 24) ** 1.25), D = V(HIP[0] - LAND.x, 0, HIP[2] - LAND.z).multiplyScalar(tr).addScaledVector(W1, go)   // D: how far the world has moved in the picture
  eye(w, [mix(0, CAM.near[0][0], tr), 1.4, mix(ZC, CAM.near[0][2], tr)], CAM.near[1], CAM.near[2], { focus: [0, .5, 0] }); beachTick(w.bc, b * 60 / BPM); w.bc.sand.position.set(D.x, 0, D.z); w.wd.position.copy(D)
  // Brody: in bed, awake, over the edge, asleep again
  const awake = b >= 18 && b < 20.97, k = lin(b, 20.28, 21), over = k > 0, out = b >= 21, kick = b < 18 ? 0 : hit(b, 18, 5), bounce = out ? Math.abs(sin((b - 21) * 7)) * Math.exp(-(b - 21) * 5) * .10 : 0
  const pos = onBed(0, 0, TOP + .20).lerp(LAND, k); pos.y = k < .38 ? TOP + .20 + .07 * sin(k / .38 * PI / 2) : mix(TOP + .27, .17, ((k - .38) / .62) ** 2); pos.add(D).addScaledVector(W1, -go); pos.y += bounce
  const lift = .42 * ramp(b, 22.55, 22.9), Ax = mix(A5, AX, ramp(b, 22.9, 24)); const LO = { H: [pos.x, pos.y, pos.z], A: Ax, lift, legR: mix(.1, -.05, ramp(b, 22.55, 22.9)), lL: over || out ? [mix(.2, .55, k), .06, mix(.4, 1.15, k)] : [.2, .06, .4], hop: 0, eps: mix(.2, .42, awake && !over ? 1 : 0), phi: awake && !over ? .30 : .5, armIn: 1 - lin(k, 0, .3) }; lie(w, LO)
  f.wake(awake ? 1 : 0); if (awake) { f.lids.forEach(q => { q.rotation.x = -1.35 }); f.brows.forEach(([q]) => { q.position.y += .045 * (1 + kick) }); f.eyes.forEach(e => { e.rotation.set(-.12, 0, 0); e.parent.scale.setScalar(1.34 + .30 * kick) }); f.lips.scale.set(.5, .42, 1); f.hole.scale.set(.5, .4, .35) } else f.eyes.forEach(e => e.parent.scale.setScalar(1))
  if (over && !out) { const q = new T.Quaternion().setFromAxisAngle(U5, ease(k * .92 + .04) * PI * 2), c = f.root.position.clone(); f.root.quaternion.premultiply(q); w.pl.position.sub(c).applyQuaternion(q).add(c); w.pl.quaternion.premultiply(q); f.root.updateMatrixWorld(true) }
  // the blanket: to the chin, pat, done
  const up = ramp(b, 16.12, 16.8), s0 = mix(.12, .74, up), full = 1 - ramp(b, 20.35, 20.8), pat = b > 16.8 && b < 17.35 ? sin(clamp((b - 16.86) / .28) * PI) : 0; w.bd.cover(s0, full)
  // Gary
  const off = ramp(b, 17.22, 18.16), look = ramp(b, 19.86, 20.06) * (1 - ramp(b, 21.35, 21.7)), back = ramp(b, 21.7, 22.5), g1 = V(...GAT).sub(V(...HIP)).add(V(pos.x, 0, pos.z)), at = GT.clone().lerp(GF, off).add(D).lerp(g1, back), y0 = Math.atan2(U5.x * .9 - N5.x * .5, U5.z * .9 - N5.z * .5), yL = Math.atan2(-1, -.18), yW = Math.atan2(-W1.x, -W1.z), yaw = mix(mix(y0, yL + PI * 2, ramp(b, 17.15, 17.6)), yW + PI * 2, back)
  const tuckEnd = 17.55, hd = w.bd.edge(s0, .16, full).add(V(0, .05 + .16 * pat, 0)), h2 = w.bd.edge(s0, .30, full).add(V(0, .05, 0)), tuck = 1 - ramp(b, 17.12, tuckEnd), take = ramp(b, 22.35, 22.75), p = b < 20 ? off * 2 : 2 + back * 2, legs = mix(mix(mix(.25, 1, ramp(b, 17.12, 17.4)), .5, ramp(b, 17.9, 18.25)), 1, ramp(b, 21.7, 22.0))
  const o = { at: [at.x, 0, at.z], yaw, p: b < 22.8 ? p : 22 + 2 * lin(b, 22.8, 24), legs, lean: mix(.42 * tuck + .06 * (1 - tuck), .30, take) + .35 * sin(take * PI) * (b < 22.9 ? 1 : 0), t: [0, .45 * ramp(b, 22, 22.5) + .25 * look, 0], h: mixA([.25 * tuck, -.1, 0], [.05, .55, 0], Math.max(back, off * .3)).slice(0, 3), lens: look, brow: [-.01 + .012 * look, 0] }
  o.aL = mixA([.1, .15, .2], ARM, take); o.aR = [mix(.1, .55 + .25 * cos(b * PI), take), mix(.15, .22, take), mix(.2, .5, take)]; if (tuck > 0) { o.hand = hd; o.hand2 = h2; o.hold = tuck; o.q0 = [1, .2, .4, 0] } goGary(w, o); if (take > 0) follow(w, LO, ramp(b, 22.6, 22.95))
  // peg and bubble: gone on beat 18, a new bubble, bigger than ever, from 22
  const fr = (b - 18) * 60 / BPM * 30, nose = f.nose, ear = f.ear; if (b < 18) { w.lastE = ear.clone().addScaledVector(BUP, .15); w.lastN = nose.clone() } if (fr < 0) pegOn(w, 1); else { const s = fr / 30, n = w.lastN || nose; w.pg.visible = s < .9; w.pg.position.set(n.x - 1.5 * s, n.y + 3.3 * s - 4.2 * s * s, n.z + 1.5 * s); w.pg.rotation.set(s * 14, s * 5, s * 11); w.pg.open(.8) }
  w.bst(w.lastE || ear, fr < 0 ? 0 : fr / 5 + .12, w); if (b < 18) w.bu.set(w, ear, BUP, .055 + .095 * breath(b) + .06 * ramp(b, 17.3, 18)); else w.bu.set(w, nose, BUP, b < 21.9 ? 0 : mix(.055 + .095 * breath(b), .10 + .11 * pop(lin(b, 22, 22.4)), 1 - ramp(b, 22.8, 23.6)) * ramp(b, 21.9, 22.25))
  // close-up for the best laugh: the sleeping smile, the bubble swells, POP, two round eyes. Then wide again for Gary's look
  if (b >= 17.42 && b < 19.42) { const n = w.lastN && b >= 18 ? w.lastN : nose; eye(w, [n.x + .20, n.y + .42, n.z + 2.25 - .12 * lin(b, 17.42, 19.42)], 800, 38, { focus: [n.x, n.y, n.z] }) } }

const S = (i, o) => ({ time: 'friend', freecam: true, cam: [[0, 1, 5], [0, 1, 0], 44], set: 'none', music: 'none', pre: 0, post: 0, push: 0, punch: 0, sea: 0, min: LEN[i] / 30, lines: [], ...o })
export default {
  nr: 130, tight: true, loop: true, end: false, kind: 'meme', angle: 'relatable', feel: 'I know him -> sleeps there too -> even there? -> of course not in a bed',
  hook: '', title: 'That one friend who can sleep anywhere', caption: "Send this to him. He'll see it when he wakes up.", comment: 'He woke up once. We had just found him a bed. (Gary)', tags: ['#surfing'], tag: '',
  shots: [
    S(0, { init: shot1, tick: tick1 }),
    S(1, { time: 'gelb', init: line, tick: tick2 }),
    S(2, { time: 'rosa', init: loud, tick: tick3 }),
    S(3, { time: 'mond', init: moon, tick: tick4 }),
    S(4, { init: shot5, tick: tick5 }),
  ],
}
