// The series "That one friend" (studio/brief-friend-series.md): one beach, one light, one camera, for every film.
// Use:  import { beach, beachTick, CAM, ... } from '../web/friend.js'
//   init: w => { const p = stage(w); w.bc = beach(w, p) }                     sky + sea + sand, nothing else
//   tick: (w, t) => { beachTick(w.bc, u, { go }); eye(w, ...CAM.near) }       u = seconds for the water, go = metres the sand has moved (only when the camera travels along)
// Shot options: { time: 'friend', freecam: true, set: 'none', cam: [[0, 1, 5], [0, 1, 0], 44], sea: 0, push: 0, punch: 0, pre: 0, post: 0 }
// Ground = y 0. The picture is drawn round x 0, z 0. Caption lies on y 230 to 460: no faces there.
import { T, TIMES, mix, ease, clamp } from './world.js'
export const V = (x, y, z) => new T.Vector3(x, y, z), PI = Math.PI, sin = Math.sin, cos = Math.cos

// ---- light: 'tag', the light of our good openings, without clouds
TIMES.friend = { ...TIMES.tag, sky: ['#4f9fd0', '#cfe8ee'], fog: '#cfe8ee' }

// ---- beats. const { CUT.. } = timing(BPM, CUT): F first frames, LEN lengths in frames, clock(i)
export const timing = (BPM, CUT) => { const F = CUT.map(n => Math.round(n * 1800 / BPM)), LEN = F.slice(1).map((f, i) => f - F[i])
  return { F, LEN, clock: i => ({ at: n => (n * 1800 / BPM - F[i]) / 30, b: t => (F[i] + t * 30) * BPM / 1800 }) } }   // b(t) = beats since the start of the film (0 = first frame; the brief counts from 1: its beat n = n - 1 here)
export const ramp = (b, a, z) => ease((b - a) / (z - a)), lin = (b, a, z) => clamp((b - a) / (z - a))
export const pop = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2   // comes a little too far and settles
export const hit = (b, n, k = 4) => b < n ? 0 : Math.exp(-(b - n) * k)

// ---- building
export const M = (c, r = .7, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: r, ...o }), B = (c, o = {}) => new T.MeshBasicMaterial({ color: c, fog: false, toneMapped: false, ...o })
export const add = (g, geo, m, x = 0, y = 0, z = 0) => { const q = new T.Mesh(geo, typeof m === 'string' ? M(m) : m); q.position.set(x, y, z); q.castShadow = !(q.material.isMeshBasicMaterial || q.material.isShaderMaterial); g.add(q); return q }
export const bx = (g, w, h, d, c, x, y, z) => add(g, new T.BoxGeometry(w, h, d), c, x, y, z)
export const bl = (g, r, c, x, y, z, sx = 1, sy = 1, sz = 1) => { const q = add(g, new T.SphereGeometry(r, 32, 22), c, x, y, z); q.scale.set(sx, sy, sz); return q }
export const cy = (g, a, b, h, c, x, y, z, n = 24) => add(g, new T.CylinderGeometry(a, b, h, n), c, x, y, z)
export const span = (q, a, b) => { q.position.copy(a).lerp(b, .5); q.scale.y = Math.max(.001, a.distanceTo(b)); q.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); return q }
export const rod = (g, a, b, r, c, n = 10) => span(add(g, new T.CylinderGeometry(r, r, 1, n), c), a, b)
export const hs = n => { const s = sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s) }   // the same "random" number every time
export const mod = (a, b) => ((a % b) + b) % b
export const canvas = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t }
export const many = (p, n, m, seg = 8) => { const q = new T.InstancedMesh(new T.SphereGeometry(1, seg, Math.max(4, seg - 2)), m, n), o = new T.Object3D(); q.frustumCulled = false; p.add(q); q.put = fn => { for (let i = 0; i < n; i++) { const a = fn(i); if (!a) o.scale.setScalar(0); else { o.position.set(a[0], a[1], a[2]); o.scale.set(a[3], a[4] ?? a[3], a[5] ?? a[3]) } o.updateMatrix(); q.setMatrixAt(i, o.matrix) } q.instanceMatrix.needsUpdate = true }; return q }

// ---- stage: everything of the old beach off, both men under full control (the player's own update does nothing). They stay invisible until pose()
export const stage = (w, sh = 4) => { w.beach.visible = w.lot.visible = w.clouds.visible = w.stars.visible = false; w.shadow = sh
  for (const f of [w.T, w.G]) { f.root.visible = false; f.update = () => {}; w.temp.push({ removeFromParent() { delete f.update; f.neck.rotation.set(0, 0, 0); f.head.position.set(0, f.d.headY, 0); f.head.rotation.order = 'XYZ'; f.head.scale.setScalar(1); f.body.rotation.set(0, 0, 0); f.body.position.set(0, f.d.leg * 2 + f.d.foot, 0); f.root.scale.setScalar(1); f.root.rotation.set(0, 0, 0); w.scene.add(f.root) } }) }
  return w.add(new T.Group()) }
// ---- camera: the horizon lies at pixel row hor, no matter how high the camera stands
export const eye = (w, [x, y, z], hor, fov, { yaw = 0, roll = 0, focus = [0, 0, 0] } = {}) => { const k = Math.tan(fov * PI / 360), p = -Math.atan((960 - hor) / 960 * k); w.view([x, y, z], [x, y, z - 1], fov); w.cam.quaternion.setFromEuler(new T.Euler(p, yaw, roll, 'YXZ')); w.focus = focus; w.cam.updateMatrixWorld(true) }
// pixel (1080 x 1920) of a point in the world, for checking
export const pixel = (w, v) => { const q = v.clone().project(w.cam); return [Math.round((q.x + 1) * 540), Math.round((1 - q.y) * 960)] }

// ---- people. No smoothing: the pose is exactly what is written here, so every frame can be drawn alone
const base = Object.getPrototypeOf
// THE BODY HAS WEIGHT (Daniel, 26 Dec 2026: "Natural movements!!"). What a film writes is only where a joint wants to be. Every joint gets there like a real one: the trunk first, then the upper arm,
// the forearm last, with a small overshoot; loose arms hang down and stay behind when he turns. Needs the frames in order (player.js sets __fr); a single still shows the wish itself. { nat: 0 } = exact.
const SPRING = { t: [[3.0, .95, .5]], h: [[4.4, .88, .6]], a: [[3.3, .82, .4], [3.1, .82, .4], [2.6, .70, .05], [2.6, .80, .05]] }   // [how fast (Hz), how damped, how much of the speed it knows before]
const weighty = (f, o) => { const C = globalThis.__fr; if (!C || o.nat === 0) { f.mem = 0; return o } const four = a => [a?.[0] || 0, a ? a[1] || 0 : .1, a ? a[2] || 0 : .05, a?.[3] || 0], q = { t: [0, 1, 2].map(i => o.t?.[i] || 0), h: [0, 1, 2].map(i => o.h?.[i] || 0), aL: four(o.aL), aR: four(o.aR) }
  let m = f.mem; if (!m || m.n !== C.n || C.i < m.i || C.i > m.i + 5) m = f.mem = { n: C.n, i: C.i, base: 0, D: 1 }; else if (C.i > m.i) { m.base = m.now; m.D = C.i - m.i; m.i = C.i }
  const now = { yaw: o.yaw || 0 }, B = m.base, D = m.D, N5 = 5 * D, go = k => { const S = SPRING[k[0]]; now[k] = q[k].map((g, j) => { if (!B) return [g, null, g]; let [x, v, g0] = B[k][j]; const vg = (g - g0) * 30 / D; if (v === null) return [g, vg, g]; const [hz, z, c] = S[j] || S[0], W = 2 * Math.PI * hz; for (let s = 1; s <= N5; s++) { v += (W * W * (g0 + (g - g0) * s / N5 - x) + 2 * z * W * (c * vg - v)) / 150; x += v / 150 } return [x, v, g] }) }
  go('t'); go('h'); if (!o.prone) { const tv = (B ? now.t[1][1] || 0 : 0) + (B ? clamp((now.yaw - B.yaw) * 30 / D, -4, 4) : 0); for (const [k, s] of [['aL', 1], ['aR', -1]]) { const l = clamp(1 - q[k][2] / 1.1) * clamp(1 - Math.abs(q[k][0]) / 1.2); q[k][0] += s * .055 * tv * (.35 + .65 * l); q[k][1] -= s * l * .8 * now.t[2][0] } } go('aL'); go('aR'); m.now = now
  const out = { ...o }; for (const k of ['t', 'h', 'aL', 'aR']) out[k] = now[k].map(a => a[0]); return out }
export const pose = (f, o0) => { const o = weighty(f, o0); f.root.visible = true; f.root.position.set(o.x || 0, o.y || 0, o.z || 0); f.root.rotation.set(0, o.yaw || 0, 0); f.sink = o.prone ? f.d.leg * 2 + f.d.foot : (o.sink || 0); f.body.rotation.set(o.pitch || 0, 0, o.roll || 0)
  for (const k of ['aL', 'aR', 'lL', 'lR', 't']) f.want[k] = [...(o[k] || [0, .1, .05])]; f.want.t = [...(o.t || [0, 0, 0])]; f.want.h = [0, 0, 0]; f.now = structuredClone(f.want); f.gaze = null; f.hR = null; f.blinkAt = 1e9; f.lively = false; f.walkV = 0; f.phase = 0; f.talkT = 0; f.amp = 0; f.gA = 0; const bw = o.brow || [0, 0]; f.moodWant = [bw[0], bw[1], o.lid ?? .2]; f.moodNow = [...f.moodWant]; base(f).update.call(f, 0, 0, 0)
  f.neck.rotation.set(o.neck || 0, 0, 0); const h = o.h || [0, 0, 0], e = o.eye || [0, 0]; f.head.rotation.set(h[0], h[1], h[2] || 0, 'YXZ'); f.eyes.forEach(q => q.rotation.set(e[0], e[1], 0)); f.root.updateMatrixWorld(true); return f }
// which arm angles put the palm at this point (torso coordinates)? Solved once per target
const RC = {}
// stay > 0: keeps close to the start angles q0, so that a moving target never makes the elbow jump (about .02)
export const reach = (f, k, x, y, z, S = 1, q0 = [.8, .2, 1, .2], out = 0, stay = 0) => { const id = [f.d.shoulder, k, x, y, z, S, ...q0, out, stay].map(q => q.toFixed ? q.toFixed(3) : q).join(); if (RC[id]) return RC[id]; const s = k === 'L' ? 1 : -1, a = new T.Group(), e = new T.Group(), h = new T.Group(); a.add(e); e.add(h); a.position.set(s * f.d.shoulder, f.d.torsoH - .07, 0); a.scale.setScalar(S); e.position.y = -.31; h.position.y = -.37; const G = V(x, y, z), p = V(0, 0, 0), err = q => { a.rotation.set(-q[0], 0, s * q[1]); e.rotation.set(-q[2], 0, -s * q[3]); a.updateMatrixWorld(true); return h.getWorldPosition(p).distanceTo(G) + .012 * Math.abs(q[3]) + .004 * Math.abs(q[1]) + (q[2] < 0 ? -q[2] : 0) - out * s * e.getWorldPosition(V(0, 0, 0)).x + stay * q.reduce((m, v, i) => m + (v - q0[i]) ** 2, 0) }
  let q = [...q0], b = err(q), st = .5; while (st > .003) { let ok = 0; for (let i = 0; i < 4; i++) for (const d of [st, -st]) { const n = [...q]; n[i] += d; const v = err(n); if (v < b - 1e-6) { b = v; q = n; ok = 1 } } if (!ok) st *= .6 } return RC[id] = q }
export const mixA = (a, b, k) => [0, 1, 2, 3].map(i => mix(a[i] || 0, b[i] || 0, k))
// THE LOOK, the logo of the series: which head angles turn this face into the lens? Call after pose(); returns [h, eye] for a second pose(). k 0..1 = how far
export const toLens = (w, f, k = 1, from = [0, 0, 0]) => { const q = f.neck.getWorldQuaternion(new T.Quaternion()).invert(), v = w.cam.position.clone().sub(f.head.getWorldPosition(V(0, 0, 0))).applyQuaternion(q), yaw = clamp(Math.atan2(v.x, v.z), -1.9, 1.9), pit = -Math.atan2(v.y, Math.hypot(v.x, v.z)); return [mix(from[0], pit, k), mix(from[1], yaw, k), mix(from[2] || 0, 0, k)] }
export const DRY = .48   // his eyelids in that moment: half down

// ---- water, drawn by the graphics card. Colours go to the screen exactly as written here
const RAW = c => new T.Color().setStyle(c, T.LinearSRGBColorSpace)
const NOI = `precision highp float; float h1(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float no(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }
float fb(vec2 p){ return .52*no(p) + .27*no(p*2.03+7.3) + .14*no(p*4.1+3.1) + .07*no(p*8.3+1.7); }`
export const mats = (u, frag, o = {}) => new T.ShaderMaterial({ uniforms: Object.fromEntries(Object.entries(u).map(([k, v]) => [k, { value: typeof v === 'string' ? RAW(v) : Array.isArray(v) ? (v.length === 2 ? new T.Vector2(...v) : V(...v)) : v }])), side: T.DoubleSide, fog: false, toneMapped: false,
  vertexShader: `varying vec3 n, wp; void main(){ n = normalize(mat3(modelMatrix) * normal); vec4 p = modelMatrix * vec4(position, 1.); wp = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }`, fragmentShader: NOI + 'varying vec3 n, wp; uniform float t;' + frag, ...o })
// flat sea. shore: the z where it ends on the sand, with a thin white edge
export const sea = (p, o) => { const g = new T.PlaneGeometry(1400, 420, 4, 4).rotateX(-PI / 2); g.translate(0, 0, o.z0 - 210)
  const m = add(p, g, mats({ t: 0, near: o.near, far: o.far, lite: o.lite, haze: o.haze, d0: o.d0 ?? 30, d1: o.d1 ?? 300, rip: o.rip ?? 1, sh: o.sh ?? 0, fr: o.fr ?? 1, shore: o.shore ?? 1e3 },
    `uniform vec3 near, far, lite, haze; uniform float d0, d1, rip, sh, fr, shore; void main(){ float d = distance(wp, cameraPosition);
    float a1 = fb(vec2(wp.x * .55 * fr + t * .10, wp.z * 1.5 * fr - t * .35)), a2 = fb(vec2(wp.x * 1.9 * fr - t * .2, wp.z * 5.5 * fr + t * .5)), k = 1. / (1. + d * d * .0016 * fr * fr);
    vec3 c = mix(near, far, 1. - exp(-max(0., shore - wp.z) / d0)); c = mix(c, lite, rip * (smoothstep(.5, .78, a1) * .30 * (.35 + .65 * k) + smoothstep(.56, .74, a2) * .34 * k)); c *= 1. - rip * .16 * smoothstep(.5, .25, a1);
    c = mix(c, haze, smoothstep(0., 1., d / d1)); float al = 1.;
    if (sh > 0.) { float e = shore + .35 * sin(wp.x * .35 + 1.) + .16 * sin(wp.x * 1.3 + t * .5) + .16 * sin(t * 1.1); if (wp.z > e) discard; al = mix(.45, 1., smoothstep(0., 6., e - wp.z)); float fo = smoothstep(.55, .1, e - wp.z); c = mix(c, vec3(1.), fo * .92); al = max(al, fo * .92); }
    gl_FragColor = vec4(c, al); }`, { transparent: !!o.sh })); m.frustumCulled = false; m.renderOrder = 1; m.receiveShadow = false; return m }

// ---- THE BEACH. Sand (flat, y 0), a strip of turquoise sea, plain sky (comes from the light 'friend'). Nothing else
// shore: z where the water ends (-14 = far behind them; film 2 can bring it nearer). dir: direction in which the sand runs (angle round y), only for a camera that travels along
export const SAND = '#e6c88f'
const sandTex = () => { const t = canvas(1024, 1024, (g, W, H) => { g.fillStyle = SAND; g.fillRect(0, 0, W, H)
    for (let i = 0; i < 70; i++) { const x = hs(i) * W, y = hs(i + 40) * H, r = 50 + hs(i + 80) * 110; for (const ox of [-W, 0, W]) for (const oy of [-H, 0, H]) { const l = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); const c = i % 2 ? '214,176,116' : '246,224,178'; l.addColorStop(0, `rgba(${c},.34)`); l.addColorStop(1, `rgba(${c},0)`); g.fillStyle = l; g.fillRect(x + ox - r, y + oy - r, 2 * r, 2 * r) } }
    for (let i = 0; i < 9000; i++) { g.fillStyle = ['#c9a56b', '#f7e6bf', '#b98f55'][i % 3]; g.globalAlpha = .18 + hs(i) * .4; const s = 1 + hs(i * 7) * 2.6; g.fillRect(hs(i + 9) * W, hs(i * 3 + 1) * H, s, s) } g.globalAlpha = 1 }); t.wrapS = t.wrapT = T.RepeatWrapping; return t }
let ST
export const beach = (w, p, { shore = -14, dir = 0, near = '#7fdcd6', far = '#1f93a6', lite = '#e2fbf6', haze = '#3fa3b8' } = {}) => { const b = { dir }, tx = ST ??= sandTex(), m = new T.MeshStandardMaterial({ map: tx, roughness: 1 })
  const g = new T.PlaneGeometry(120, 120).rotateX(-PI / 2); b.sand = add(p, g, m, 0, 0, 0); b.sand.rotation.y = dir; b.sand.castShadow = false; b.sand.receiveShadow = true; b.tile = 4; tx.repeat.set(120 / b.tile, 120 / b.tile)   // one tile = 4 m
  b.sea = sea(p, { z0: shore + 6, shore, sh: 1, near, far, lite, haze, d0: 9, d1: 420, rip: .8, fr: .8 }); b.sea.position.y = .02; return b }
export const beachTick = (b, u, { go = 0 } = {}) => { b.sea.material.uniforms.t.value = u; b.sand.material.map.offset.x = -go / b.tile }
// the first camera of the series: [position, horizon row, fov]. Both men fit in; Gary's head lands between y 650 and 760 at about 4.5 to 6 m
export const CAM = { near: [[.05, 1.4, 5.1], 775, 49] }
