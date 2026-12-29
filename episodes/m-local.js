import { props, T, TIMES, mix, ease, clamp } from '../web/world.js'
import { kevin, dude } from '../web/travel.js'
import { foamie } from '../web/school.js'
import { V, PI, sin, cos, ramp, mixA, M, B, add, bl, cy, hs, mod, many, stage, sea } from '../web/friend.js'
import { light, life, sits, lies, jo, sponge, peel, cam, hump, amp, mouth } from '../web/duo.js'
import { soft, drops, glass, float, rings } from '../web/lens.js'
import { rex, localCap } from '../web/rex.js'
// THE LOCAL (Daniel, 29 Dec 2026, 14:04: "Also produce one with a really random plot twist in the end. Almost brain rot" 14:06: "Instagram works like this: something unexpected is funny. You think too much")
// Every surfer knows the man who says how long he has surfed here. "Twenty years." "Thirty." "Sixty." "Sixty-six million." And like every local who tells you that, he does not get the wave. "Closeout."
// Second version, 29 Dec, 20:13: "Local is not dynamic enough. Too slow." 20:14: "need a frame (why am I watching this?) ... Do more story telling in the beginning". So now it is a race for one wave. "Locals first!": whoever has surfed here longest gets it. Nobody sits.
// The end: somebody comes far too close to Brody's face. A volcano stands on the horizon from the first second.
Object.assign(TIMES, { loc: light(['#46aee6', '#e4f5f2'], { sun: '#fff6e2', si: 2.5, hemi: 1.35, dir: [4, 10, 9] }) })
const cuts = (w, t, C) => { const c = C.filter(q => t >= q[0]).pop() || C[0]; if (c[1] === 'L') { w.view(c[2], c[3], c[4]); if (c[6]) w.cam.rotateZ(c[6]); w.focus = [0, 0, 0]; w.cam.updateMatrixWorld(true); w.sf = c[5]; return C.lastIndexOf(c) } cam(w, c[1], c[2], c[3], c[4], c[6] || 0); w.sf = c[5] || [c[1][2] + 1.3, c[1][2] + 14, 6]; return C.lastIndexOf(c) }
const DAY = { near: '#3fc3c4', far: '#1d8fb0', lite: '#eafaf6', haze: '#a9dbe4', d0: 30, d1: 330, rip: .8 }, WAVE = { deep: '#12788a', mid: '#23acae', glow: '#c9f6e2', foam: '#ffffff', shade: '#b4dde4', flat0: '#2fa9b4' }
const CRIT = { n: 1, lid: .46, brow: [-.012, -.006] }, GAR = { n: 2, lid: .46 }, LOC = { n: 5, lid: .34, brow: [-.03, -.02] }, JO = { n: 3, lid: .22, brow: [.02, .03] }

// ---- far away: a small volcano, and it smokes. Nobody mentions it
const isle = p => { const G = new T.Group(); p.add(G); G.position.set(-19, 0, -92); const C = (r0, r1, h, c, x, y, z) => { const q = add(G, new T.CylinderGeometry(r0, r1, h, 28), M(c, .95), x, y, z); q.castShadow = false; return q }; C(2.6, 17, 15, '#7f8f8c', 0, 7.2, 0); C(2.0, 2.5, .5, '#ff7a3a', 0, 14.6, 0)
  for (let i = 0; i < 26; i++) { const a = hs(i) * PI * 2, r = 12.5 + 6 * hs(i + 3), q = add(G, new T.SphereGeometry(1, 14, 10), M(['#6fa05a', '#86b468', '#5f8f56'][i % 3], .95), r * cos(a), .4, r * sin(a) * .5 + 3); q.scale.set(4 + 2 * hs(i + 5), 1.6 + 2.2 * hs(i + 7), 3); q.castShadow = false }
  G.sm = Array.from({ length: 9 }, () => { const q = add(G, new T.SphereGeometry(1, 16, 12), B('#f7fbfb'), 0, 0, 0); q.castShadow = false; return q }); G.go = t => G.sm.forEach((q, i) => { const u = mod(i / 9 + t * .045, 1); q.position.set(9 * u * u, 15 + 11 * u, 0); q.scale.setScalar((.9 + 3.6 * u) * Math.min(1, u * 9) * (1 - ramp(u, .62, 1))) }); return G }
// ---- the beach. Only the view from behind the T-Rex sees it
const shoreB = p => { const z = 40, g = add(p, new T.PlaneGeometry(420, 24).rotateX(-PI / 2 - .10), M('#efd7a2', .95), 0, 1.0, z + 12); g.castShadow = false; const f = add(p, new T.PlaneGeometry(420, 1.2).rotateX(-PI / 2), B('#ffffff', { transparent: true, opacity: .9 }), 0, .06, z + .2); f.renderOrder = 3; f.castShadow = false
  for (let i = 0; i < 40; i++) { const q = add(p, new T.SphereGeometry(1, 18, 12), M(['#6fa05a', '#86b468', '#5f8f56'][i % 3], .95), (i - 20) * 5 + 3 * hs(i), 2.4, z + 26 + 5 * hs(i + 9)); q.scale.set(6 + 4 * hs(i + 3), 2.4 + 2.6 * hs(i + 5), 5); q.castShadow = false } for (const [x, c] of [[-5.5, '#ff6b5a'], [3.4, '#ffd23c'], [8.5, '#2f8fe0'], [-12, '#ffffff']]) { cy(p, .05, .05, 2.2, '#e9ecee', x, 1.8, z + 7, 8); const q = add(p, new T.ConeGeometry(1.35, .62, 16), c, x, 3.0, z + 7); q.castShadow = false } }
const cloud = (p, x, y, z, s) => { for (let i = 0; i < 6; i++) { const q = add(p, new T.SphereGeometry(1, 16, 12), B('#ffffff'), x + (i - 2.5) * 2.1 * s, y + .5 * s * hs(i + x), z); q.scale.set(2.0 * s, (1.0 + .7 * hs(i + 4 + x)) * s, 1); q.castShadow = false } }
const hAt = (g, x, z) => { const s = x - g.px, zz = z - g.position.z, C = a => g.cut(s, a, x, g.gr); if (zz > C(0)[1]) return 0; let lo = 0, hi = 1; if (zz < C(1)[1]) { lo = 2; hi = 3 } for (let i = 0; i < 14; i++) { const m = (lo + hi) / 2; if (C(m)[1] > zz) lo = m; else hi = m } return Math.max(0, C(lo)[0]) }

// ---- the man with the cap
const local = () => { const f = dude({ skin: '#ee9474', lid: '#d67a5c', hair: '#7a5638', brow: '#7a5638', suit: '#1b1e23', bald: true, name: 'L' }); const g = new T.Group(); f.head.add(g); const H = M('#7a5638', .8); for (const s of [-1, 1]) { const a = add(g, new T.CapsuleGeometry(.030, .10, 6, 12), H, s * .052, -.112, .268); a.rotation.z = PI / 2 - s * .22; const b = add(g, new T.CapsuleGeometry(.027, .13, 6, 12), H, s * .118, -.200, .225); b.rotation.z = s * .10; b.rotation.x = .18 } f.tach = g; const c = localCap(); f.head.add(c); return f }

const TX = -.84, LX = -.20, GX = .44, JX = 1.02
const bay = (w, o = {}) => { const p = w.P = stage(w, 5); w.scene.fog = null; w.se = sea(p, { z0: 60, ...DAY }); w.is = isle(p); cloud(p, 26, 24, -120, 1.5); cloud(p, -44, 32, -130, 1.9); cloud(p, 58, 13, -130, 1.2)
  w.wetsuit(w.T, '#22303c'); w.kb = kevin(1); w.bb = sponge(); w.l = local(); w.j = jo(); w.lb = foamie(2.5, '#f3f0e6', .27); w.jb = foamie(2.7, '#ff8fb0', .29); p.add(w.kb, w.bb, w.l.root, w.j.root, w.lb, w.jb); w.temp.push(w.l.root, w.j.root); w.wetsuit(w.l, '#1b1e23')
  w.r1 = rex(); w.r2 = rex({ lie: 1 }); shoreB(p); w.rb = foamie(5.6, '#d8c38a', .50); p.add(w.r1, w.r2, w.rb); w.r1.visible = w.r2.visible = w.rb.visible = false; w.rg = rings(p, 8)
  w.dm = add(p, new T.SphereGeometry(1, 48, 24), M('#2ba9b6', .35), 0, -5, 0); w.dm.castShadow = false; w.fo = many(p, 420, M('#ffffff', .6, { emissive: '#ffffff', emissiveIntensity: .32 }), 8); w.fo.put(() => 0); w.dr = many(p, 260, M('#ffffff', .5, { emissive: '#ffffff', emissiveIntensity: .3 }), 7); w.dr.put(() => 0)
  w.wv = peel(p, { H: 2.3, L: 2.6, W: 40, z0: -30, y0: 0, dir: 1, tail: 26, ...WAVE }); w.wv.visible = false; w.w2 = peel(p, { H: 1.5, L: 2.2, W: 40, z0: -7, y0: 0, dir: 1, tail: 26, ...WAVE }); w.w2.visible = false; w.f2 = many(p, 160, M('#ffffff', .6, { emissive: '#ffffff', emissiveIntensity: .32 }), 7); w.f2.put(() => 0) }
const wat = (w, t) => { w.cam.near = .05; w.cam.far = 500; w.se.material.uniforms.t.value = t; w.is.go(t + 20) }
const REST = [[.55, .16, .62], [.55, .16, .62]]
const brody = (w, t, i, o = {}) => sits(w.T, w.kb, t, { ...CRIT, x: TX, yaw: .06, say: i ? [i, 'T'] : null, sway: 0, ...o })
const gary = (w, t, i, o = {}) => sits(w.G, w.bb, t, { ...GAR, x: GX, yaw: -.05, say: i ? [i, 'G'] : null, ...o })
const man = (w, t, i, o = {}) => { sits(w.l, w.lb, t, { ...LOC, x: LX, yaw: -.75, say: i ? [i, 'K'] : null, ...o }); const a = i ? amp(i, 'K', t) : 0; w.l.tach.position.y = .010 * a; }
const joan = (w, t, i, o = {}) => sits(w.j, w.jb, t, { ...JO, x: JX, yaw: -.12, say: i ? [i, 'JO'] : null, ...o })
const rip = (w, t, X = [TX, LX, GX, JX], l = 0) => w.rg.set(t, X.map((x, k) => [x, .25 * k, .24, .55]), l)
const hide = (w, ...L) => { for (const q of L) (q.root || q).visible = false }

// ================= the race. Everybody paddles towards us, the wave comes from behind. V = how fast, T0 = when this shot starts in the race
const crawl = (p, k = 1) => [0, 1].map(q => [1.70 + 1.35 * k * sin(p + q * PI), .30, .55 - .35 * sin(p + q * PI + .8), .2]), V_ = 1.7, FREQ = { T: 9.5, L: 11.5, J: 13.5, G: 4 }
const race = (w, t, T0, P, i, o = {}) => { const Z = V_ * t; wat(w, t + T0); w.is.position.x = -15; w.wv.visible = true; w.wv.position.z = Z - mix(17, 7.2, clamp((T0 + t) / 9)); w.wv.set(t + T0 + 5, o.px ?? (-7 + .5 * (T0 + t)), mix(.72, 1, clamp((T0 + t) / 5))); const W = { T: [w.T, w.kb, CRIT, 'T'], L: [w.l, w.lb, LOC, 'K'], J: [w.j, w.jb, JO, 'JO'], G: [w.G, w.bb, GAR, 'G'] }, R = []
  for (const k in W) { const [f, bd, C, id] = W[k], q = P[k]; f.root.visible = bd.visible = !!q; if (!q) continue; const ph = (t + T0) * FREQ[k], x = q.x, z = Z + q.z, y = .04 + .035 * sin((t + T0) * 5 + x * 3) + (q.y || 0); lies(f, bd, t, { ...C, x, y, z, yaw: q.yaw || 0, pit: q.pit ?? 1.02, kick: k === 'G' ? .42 : .22, roll: (k === 'G' ? .05 : .10) * sin(ph), arms: q.arms || (k === 'G' ? [[1.55, .22, 1.0, .2], [1.55, .22, 1.0, .2]] : crawl(ph)), K: q.K, lid: q.lid ?? C.lid, brow: q.brow || C.brow, say: i && q.say ? [i, id] : null, o: q.o }); if (k === 'L') w.l.tach.position.y = .010 * (i && q.say ? amp(i, id, t) : 0); R.push([x, z, k, ph]) }
  w.rg.set(t, R.flatMap(([x, z], n) => [[x, .2 * n, .32, .9]]).slice(0, 8)); w.dr.put(() => 0); w.f2.put(() => 0)
  // hands go in, feet kick, a trail of foam behind everybody
  w.fo.put(n => { const q = R[n % R.length]; if (!q) return 0; const [x, z, k] = q, m = n >> 2, sd = m % 2 ? 1 : -1, u = mod(hs(n) + (t + T0) * (1.9 + .8 * hs(n + 1)), 1), h = hs(n + 2); if (m < 34 && k !== 'G') return [x + sd * (.36 + .20 * hs(n + 3) + .18 * u), .04 + (1.5 + 1.5 * h) * u * (1 - u), z + .72 - .55 * u + .25 * (hs(n + 4) - .5), (.014 + .034 * hs(n + 5)) * (1 - .5 * u)]; if (m < 72) return [x + (hs(n + 3) - .5) * (.42 + .3 * u), .05 + (k === 'G' ? 3.4 : 1.9) * u * (1 - u) * (.3 + h), z - 1.05 - 1.0 * u, (.018 + .045 * hs(n + 5)) * (1 - .5 * u)]; return [x + (hs(n + 3) - .5) * (.5 + .9 * u), .03, z - 1.3 - 2.6 * u, (.07 + .12 * hs(n + 4)) * (1 - u), .03, (.10 + .16 * hs(n + 5)) * (1 - u)] }); return Z }
const jolt = (t, a = 1) => [.018 * a * sin(t * 31), .022 * a * sin(t * 37 + 1)]
const at = (Z, p) => [p[0], p[1], p[2] + Z]

// 0: one wave, one man. And then somebody who was here first. "Locals first!"
const t0 = (w, t, i) => { const [a] = i.L, k = ease(clamp((t - .35) / .75)), Z = V_ * t, [jx, jy] = jolt(t); race(w, t, 0, { T: { x: -.34 - .12 * ramp(t, a.start, a.start + .3), z: 0, K: [[-9, .0, .0], [a.start - .05, .45, .0]], roll: 0 }, L: { x: mix(1.35, .40, k), z: mix(-2.6, .50, k), yaw: -.10 * (1 - k), say: 1, K: [[-9, -.10, .0], [a.start - .10, -.42, .0]], lid: .20 } }, i); cuts(w, t, [[-9, 'L', at(Z, [.05 + jx, .62 + jy, 3.9 - .30 * t]), at(Z, [.0, 1.02, 0]), 44, [5.0, 60, 5], .03 * sin(t * 3)]]) }
// 1: "I've been surfing here for twenty years!"  Next to them, low, and the wave behind
const t1 = (w, t, i) => { const [a] = i.L, c = a.start + .60 * (a.end - a.start), Z = V_ * t, [jx, jy] = jolt(t, .8); race(w, t, 1.7, { T: { x: -.46, z: .10 - .25 * t, K: [[-9, .48, .0], [c + .1, .30, .0], [a.end, -.02, .0]], lid: .44 }, L: { x: .40, z: .45, say: 1, K: [[-9, -.50, .0], [c + .3, .0, .0]], lid: .18, brow: [-.05, -.04] } }, i); cuts(w, t, [[-9, 'L', at(Z, [-1.45 + jx, .58 + jy, 3.45]), at(Z, [.30, 1.12, .55]), 38, [4.4, 50, 6], -.05], [c, 'L', at(Z, [-.42 + jx, .74 + jy, 3.05]), at(Z, [-.44, 1.02, .3]), 35, [3.6, 40, 6], .04]]) }
// 2: "Thirty." He does not even use his arms   3: "Sixty, dear."
const t2 = (w, t, i) => { const k = ease(clamp(t / .5)), Z = V_ * t, [jx, jy] = jolt(t, 1.2); race(w, t, 4.3, { G: { x: .10, z: mix(-2.2, .30, k) + .5 * t, say: 1, K: [[-9, .0, .0]], lid: .48 }, L: { x: 1.02, z: .15 - .5 * t, K: [[-9, -.70, .0]], lid: .02, brow: [.05, .05] } }, i); cuts(w, t, [[-9, 'L', at(Z, [-.55 + jx, .36 + jy, 3.15 + .3 * t]), at(Z, [.30, .84, .3]), 40, [4.2, 50, 6], .07]]) }
const t3 = (w, t, i) => { const k = ease(clamp(t / .45)), Z = V_ * t, [jx, jy] = jolt(t, 1.2); race(w, t, 5.6, { J: { x: -.06, z: mix(-2.2, .45, k) + .6 * t, say: 1, K: [[-9, .10, .0]], lid: .16 }, G: { x: .98, z: .0 - .4 * t, K: [[-9, -.60, .0]], lid: .20 }, T: { x: -1.08, z: -.5, K: [[-9, .5, .0]] } }, i); cuts(w, t, [[-9, 'L', at(Z, [.62 + jx, 1.40 + jy, 3.35 + .3 * t]), at(Z, [-.22, .62, .35]), 40, [4.5, 50, 6], -.06]]) }

// ================= 4: the man with the cap moves back a little. Behind them the sea gets up
const R0 = .62, RZ = -2.75, RX = .10, RS = 1.35, ry = t => { const u = clamp((t - R0) / .85); return -6.0 + 5.90 * (1 - (1 - u) ** 2.6) + .16 * Math.exp(-Math.max(0, t - R0 - 1.0) * 3) * sin(Math.max(0, t - R0 - 1.0) * 9) }
const foamAt = (w, t, T0, x0, z0, K = 1) => w.fo.put(i => { const u = t - T0 - .5 * hs(i + 8); if (u < 0) return 0; const a = hs(i) * PI * 2; if (i < 170) { const s = clamp(u / (.8 + .6 * hs(i + 2))), v = .8 + 1.5 * hs(i + 1); if (s >= 1) return 0; return [x0 + cos(a) * v * (.6 + .6 * s), (2.6 + 3.4 * hs(i + 3)) * s * K - 5.4 * s * s * K, z0 + sin(a) * v * (.5 + .5 * s), (.05 + .13 * hs(i + 4)) * (1 - .6 * s)] } const r = (1.0 + 1.5 * hs(i + 1)) * (1 + .22 * Math.min(3, u)), k = Math.min(1, u * 3) * (1 - .55 * ramp(u, 1.0, 4)); return [x0 + cos(a) * r, .03 + .03 * sin(t * 3 + i), z0 + sin(a) * r * .75, (.14 + .20 * hs(i + 3)) * k, (.06 + .07 * hs(i + 4)) * k, (.12 + .16 * hs(i + 5)) * k] })
const pour = (w, t, T0, K = 1) => w.dr.put(i => { const u = t - T0; if (u < 0) return 0; const s = mod(hs(i) + t * (1.3 + .6 * hs(i + 1)), 1), H = [3.0, 2.95, 1.75, 2.2][i % 4], sd = i % 2 ? 1 : -1, x = [.30 * sd * hs(i + 2), .38 * sd, .62 * sd, .45 * sd][i % 4], z = [1.05, .5, .55, .1][i % 4]; if (hs(i + 6) > K * Math.exp(-u * .75) * 1.1) return 0; const y = w.r1.position.y + H * RS - 4.4 * s * s; return y < 0 ? 0 : [RX + x * RS + .1 * hs(i + 9), y, RZ + z * RS + .15 * s, .016 + .024 * hs(i + 3)] })
const t4 = (w, t) => { const u = t - R0, sh = u > 0 ? .05 * Math.exp(-u * 2.4) : 0, go = 1 - ramp(t, R0 + .05, R0 + .35), Z = 0, lift = .30 * hump(t, R0 - .10, R0 + .55, .35) + .08 * Math.exp(-Math.max(0, u - .9) * 1.6) * sin(Math.max(0, u - .9) * 6)
  const L = (x, z, K) => ({ x, z: z + .8 * Math.min(t, R0 + .2), K, y: lift, arms: go < .98 ? [mixA(crawl(t * 11)[0], [1.3, .30, .9, .2], 1 - go), mixA(crawl(t * 11)[1], [1.3, .30, .9, .2], 1 - go)] : null, lid: mix(.40, .04, 1 - go), brow: [.05 * (1 - go), .05 * (1 - go)], o: .28 * (1 - go) }), v0 = w.wv; race(w, 0, 6.6 + t, { T: L(-.90, -.25, [[-9, 0, .0]]), L: L(-.28, -.05, [[-9, 0, .0]]), J: L(.34, .30, [[-9, 0, .0]]), G: L(.95, .02, [[-9, 0, .0]]) }, null); w.wv.visible = t < R0 + .1; w.wv.position.z = -11.5 + 1.2 * t
  cuts(w, t, [[-9, 'L', [.05 + sh * sin(t * 47), 1.05 + .5 * ramp(t, R0, R0 + .9) + sh * sin(t * 61), 6.3 + .7 * ramp(t, R0, R0 + .8)], [.05, mix(1.15, 2.15, ramp(t, R0 - .05, R0 + .75)), 0], 46, [9.5, 40, 5]], [R0 + 1.05, 'L', [2.45, .34, .75], [RX + .05, 2.45, RZ + .5], 62, [6.5, 60, 4], -.05]])
  const b = ramp(t, .10, R0 + .08), d = 1 - ramp(t, R0 + .12, R0 + .42); w.dm.visible = b * d > .01; w.dm.position.set(RX, -.5, RZ); w.dm.scale.set(2.9 * (.6 + .4 * b), .5 + 1.5 * b * d, 1.9 * (.6 + .4 * b)); w.r1.visible = t > R0 - .1; w.r1.set(t, { s: RS, x: RX, y: ry(t), z: RZ, lid: mix(1, .48, ramp(t, R0 + 1.10, R0 + 1.35)), look: [0, mix(-.25, .16, ramp(t, R0 + .6, R0 + 1.3))] }); if (t > R0 - .05) foamAt(w, t, R0 - .05, RX, RZ, 1.45); pour(w, t, R0 + .1) }

// ================= 5: "Sixty-six million."
const say5 = (w, t, i, who, o) => { const a = amp(i, who, t); w.r1.visible = true; w.r1.set(t + 5, { s: RS, x: RX, y: -.10, z: RZ, o: Math.min(1, a * 1.25), ...o }) }
const t5 = (w, t, i) => { const [a] = i.L; wat(w, t + 16); cuts(w, t, [[-9, ...[[RX + .50, 3.55, 2.95 - .42 * ease(clamp(t / 1.9))], 1440, 33, [RX + .04, 3.10, RZ + 1.5], [4.6, 34, 4]]]]); say5(w, t, i, a.who, { lid: mix(.46, 1, hump(t, .10, .24, .08)) , look: [.06, .20] }); hide(w, w.T, w.kb, w.G, w.bb, w.j, w.jb, w.l, w.lb); pour(w, t + .8, 0); w.rg.set(t, []) }

// ================= 6: four people look up. "Your wave."
const UP = -.42, behind = (w, t, o = {}) => { w.r1.visible = true; w.r1.set(t + 3, { s: RS, x: RX, y: -.10, z: RZ, ...o }) }, froth = w => w.fo.put(k => { if (k < 170) return 0; const an = hs(k) * PI * 2, r = 1.9 + 1.9 * hs(k + 1); return [RX + cos(an) * r, .03, RZ + sin(an) * r * .8, .10 + .16 * hs(k + 3), .05, .10 + .12 * hs(k + 5)] })
// They have turned round. Seen from up there, next to his nose
const t6 = (w, t, i) => { const [a] = i.L; wat(w, t + 20); const g = ramp(t, a.end + .02, a.end + .75); cuts(w, t, [[-9, 'L', [RX, 5.15 - .06 * t, RZ + 1.95], [RX, .55, .30], 60, [9, 40, 4], .03]]); behind(w, t, { look: [.0, .42] }); brody(w, t, i, { x: TX - .30 * g, z: .45, yaw: PI - .22, K: [[-9, .05, -.92]], lid: .40 }); man(w, t, 0, { x: LX - .02 - .50 * g, z: .30, yaw: PI - .05, K: [[-9, .0, -.95]], lid: .02, brow: [.06, .05], o: .20 }); gary(w, t, 0, { x: GX + .28 * g, z: .45, yaw: PI + .10, K: [[-9, .0, -1.0]], lid: .40 }); joan(w, t, 0, { x: JX + .34 * g, z: .45, yaw: PI + .22, K: [[-9, .0, -.95]], lid: .10 }); w.rg.set(t, [TX, LX, GX, JX].map((x, k) => [x, .25 * k, .30, .7]));  w.dr.put(k => { if (k > 40) return 0; const q = mod(hs(k) + t * 1.1, 1); return [RX + (hs(k + 1) - .5) * .9, 4.0 - 4 * q * q, RZ + 1.5 + .5 * hs(k + 2), .02 + .02 * hs(k + 3)] }) }

// ================= 7: he paddles. The arms do not reach the water. The wave goes by
const pad = (t, k = 1) => [0, 1].map(i => { const p = t * 21 + i * PI; return [-1.15 + .95 * k * sin(p), -.55 + .45 * k * cos(p), .30] })
const WT = 2.55, t7 = (w, t) => { wat(w, t + 25); const g = w.wv; g.visible = true; const zc = mix(-13, 7.6, clamp((t - .0) / 3.15)); g.position.z = zc; g.set(t + 5, -10.5 + 1.0 * t, mix(.55, 1, ramp(t, 0, 1.4))); const h = (x, z) => hAt(g, x, z), y = h(0, 0), pt = clamp(Math.atan2(h(0, -1.2) - h(0, 1.2), 2.4), -.5, .5), k = 1 - ramp(t, 2.75, 3.05)
  const n = cuts(w, t, [[-9, [.55, 1.05, 6.4 - .10 * t], 1020, 36, [.10, 1.15, .6], [8.0, 40, 4]], [.95, [2.35, .62, 3.05], 1130, 30, [.62, .80, .95], [3.9, 20, 7]], [1.60, [4.3, 2.35, 9.2], 1000, 42, [.10, 1.15, .1], [12, 44, 4]]]); if (n === 2) { const c = h(4.3, 9.2); w.cam.position.y += c * .55; w.cam.updateMatrixWorld(true) }
  w.r2.visible = w.rb.visible = true; w.r2.set(t, { y: y - .02, pitch: pt * .8, lid: mix(.40, .52, ramp(t, 2.8, 3.1)), look: [mix(0, .55, ramp(t, 2.85, 3.25)), mix(.06, .02, k)], arm: pad(t, k) }); w.rb.position.set(0, y + .02, -.35); w.rb.rotation.set(-PI / 2 + pt * .8, PI, 0, 'YXZ'); hide(w, w.T, w.kb, w.G, w.bb, w.l, w.lb, w.j, w.jb); w.rg.set(t, [[0, 0, .9, .5], [0, .5, .9, .5]], y) }

// ================= 8: "Closeout."
const t8 = (w, t, i) => { const [a] = i.L; wat(w, t + 31); cuts(w, t, [[-9, 'L', [RX - 2.9 + .10 * t, 4.3, -10.6], [RX + .55, 1.75, 2], 45, [16, 90, 3]], [a.start - .34, ...[[RX + .50, 3.55, 2.55], 1440, 33, [RX + .04, 3.10, RZ + 1.5], [4.6, 34, 4]]]]); const L = t < a.start - .34; w.w2.visible = L; if (L) { w.w2.position.z = 9.5 + 1.8 * t; w.w2.rotation.y = 0; w.w2.set(t + 3, -5 + 2.6 * t, 1.15) } say5(w, t, i, a.who, { lid: .50, look: [mix(.45, .0, ramp(t, a.start - .30, a.start - .05)), .12], eye: [0, 0] }); if (L) { brody(w, t, 0, { x: TX - .26, K: [[-9, .25, UP * .7]] }); man(w, t, 0, { x: LX - .46, z: -.42, yaw: .1, K: [[-9, .15, UP * .8]], lid: .10 }); gary(w, t, 0, { x: GX + .24, K: [[-9, -.15, UP * .7]] }); joan(w, t, 0, { x: JX + .30, K: [[-9, -.25, UP * .8]] }) } else hide(w, w.T, w.kb, w.G, w.bb, w.l, w.lb, w.j, w.jb); w.rg.set(t, []) }

// ================= 9: "Yeah. Closeout." Everybody nods
const t9 = (w, t, i) => { const [a] = i.L; wat(w, t + 35); const nd = q => .10 * Math.max(0, sin((t - a.end + .35 - q) * 6.5)) * ramp(t, a.end - .35 + q, a.end - .1 + q); cuts(w, t, [[-9, 'L', [-1.55, .82, 5.55 - .05 * t], [.10, 1.02, 0], 35, [7.6, 60, 5]]]); brody(w, t, 0, { K: [[-9, .05, .02 + nd(.10)]] }); man(w, t, 0, { x: LX, z: -.30, yaw: .0, K: [[-9, .0, .02 + nd(.25)]] }); behind(w, t, { look: [.0, .10] }); froth(w); gary(w, t, i, { K: [[-9, .02, .0 + nd(0)]] }); joan(w, t, 0, { K: [[-9, -.05, .02 + nd(.18)]] }); rip(w, t) }

// ================= 10: the first picture again. Somebody comes too close
const FACE = t => [[-.62, 1.18, 4.15 - .05 * t], 850, 36, [-.40, 1.0, 0], [5.5, 24, 7]]
const t10 = (w, t) => { wat(w, t + 40); cuts(w, t, [[-9, ...FACE(t)]]); const k = 1 - (1 - clamp(t / .85)) ** 3; brody(w, t, 0, { K: [[-9, .04, .02], [.42, .30, .0], [1.05, .05, .02]], lid: mix(.46, .30, hump(t, .4, 1.0)) }); w.r1.visible = true; w.r1.set(t, { s: 1.08, x: mix(2.9, 1.10, k) - .05 * ramp(t, 1.5, 2.1), y: -2.35, z: .02, yaw: -PI / 2 + .06, lid: .46, look: [-.05, .10], eye: [0, .1] }); hide(w, w.G, w.bb, w.j, w.jb, w.l, w.lb); rip(w, t, [TX]) }

const words = (g, a, b, y = 235) => { g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = '106px Lilita'; for (const [q, Y] of [[a, y], [b, y + 118]]) { g.lineWidth = 26; g.strokeStyle = '#0c1c2e'; g.strokeText(q, 540, Y + 4); g.fillStyle = '#ffffff'; g.fillText(q, 540, Y) } g.restore() }
const head = (g, t, i, w) => { float(w, t, .6); if (w.sf) soft(g, w, ...w.sf); glass(g, .7) }, headT = (g, t, i, w) => { head(g, t, i, w); words(g, 'SURFING A NEW SPOT', 'BE LIKE') }, wet = T0 => (g, t, i, w) => { head(g, t, i, w); drops(g, t, T0, .8, 4) }
const S = o => ({ music: null, set: 'none', time: 'loc', sea: 0, freecam: true, cam: [[0, 1, 5], [0, 1, 0], 44], push: 0, punch: 0, pre: 0, post: 0, subY: 1430, lines: [], sfx: [], over: head, init: w => bay(w), ...o })
export default {
  nr: 142, tight: true, loop: true, end: false, kind: 'meme', angle: 'relatable', feel: 'too close -> who was here first -> a T-Rex -> he misses the wave -> closeout',
  hook: '', title: 'The local', caption: 'Send this to your local.', comment: 'He was here first.', tags: ['#localsonly', '#surfhumor', '#surfing'], tag: '',
  shots: [
    S({ pre: .60, post: .04, tick: t0, lines: [['K', 'Locals first!', { act: 'shouting over the water, angry, out of breath, clear', speed: 1, feel: .7, tempo: 1.15 }]] }),
    S({ pre: .04, post: .22, tick: t1, lines: [['K', "I've been surfing here for twenty years!", { act: 'shouting while he paddles, out of breath, proud, fast, clear', speed: 1, feel: .65, tempo: 1.28 }]] }),
    S({ pre: .34, post: .12, tick: t2, lines: [['G', 'Thirty.', { act: 'flat, short, not even looking, clear', speed: 1, feel: .3 }]] }),
    S({ pre: .30, post: .12, tick: t3, lines: [['JO', 'Sixty, dear.', { act: 'cheerful, brisk, not out of breath at all, clear', speed: 1, feel: .45 }]] }),
    S({ min: 2.15, tick: t4, over: wet(R0 + .20) }),
    S({ pre: .30, post: .22, tick: t5, lines: [['S', 'Sixty-six million.', { act: 'flat, matter of fact, bored, deep, clear', speed: 1, feel: .25, tempo: 1.12 }]] }),
    S({ pre: .50, post: .35, tick: t6, lines: [['T', 'Your wave.', { act: 'low, flat, immediate, clear', speed: 1, feel: .3 }]] }),
    S({ min: 3.45, tick: t7 }),
    S({ pre: .95, post: .28, tick: t8, lines: [['S', 'Closeout.', { act: 'dead dry, casual, hiding that he is embarrassed, clear', speed: 1, feel: .3 }]] }),
    S({ pre: .16, post: .35, tick: t9, lines: [['G', 'Yeah. Closeout.', { act: 'deadpan, dry, loyal, clear', speed: 1, feel: .25 }]] }),
    S({ min: 1.70, tick: t10 }),
  ],
}
