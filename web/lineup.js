// The line-up as a set (from m-local, 29 Dec 2026): sea, volcano, waves from behind, everybody on a board, and race() = they paddle towards us
import { props, T, TIMES, mix, ease, clamp } from '../web/world.js'
import { kevin, dude } from '../web/travel.js'
import { foamie } from '../web/school.js'
import { V, PI, sin, cos, ramp, mixA, M, B, add, bl, cy, hs, mod, many, stage, sea } from '../web/friend.js'
import { light, life, sits, lies, jo, dale, newBoard, sponge, peel, cam, hump, amp, mouth } from '../web/duo.js'
import { soft, drops, glass, float, rings } from '../web/lens.js'
import { localCap } from '../web/rex.js'
export const cuts = (w, t, C) => { const c = C.filter(q => t >= q[0]).pop() || C[0]; if (c[1] === 'L') { w.view(c[2], c[3], c[4]); if (c[6]) w.cam.rotateZ(c[6]); w.focus = [0, 0, 0]; w.cam.updateMatrixWorld(true); w.sf = c[5]; return C.lastIndexOf(c) } cam(w, c[1], c[2], c[3], c[4], c[6] || 0); w.sf = c[5] || [c[1][2] + 1.3, c[1][2] + 14, 6]; return C.lastIndexOf(c) }
export const DAY = { near: '#3fc3c4', far: '#1d8fb0', lite: '#eafaf6', haze: '#a9dbe4', d0: 30, d1: 330, rip: .8 }, WAVE = { deep: '#12788a', mid: '#23acae', glow: '#c9f6e2', foam: '#ffffff', shade: '#b4dde4', flat0: '#2fa9b4' }
export const CRIT = { n: 1, lid: .46, brow: [-.012, -.006] }, GAR = { n: 2, lid: .46 }, LOC = { n: 5, lid: .34, brow: [-.03, -.02] }, JO = { n: 3, lid: .22, brow: [.02, .03] }, DL = { n: 4, lid: .14, brow: [.02, .04] }

// ---- far away: a small volcano, and it smokes. Nobody mentions it
export const isle = p => { const G = new T.Group(); p.add(G); G.position.set(-19, 0, -92); const C = (r0, r1, h, c, x, y, z) => { const q = add(G, new T.CylinderGeometry(r0, r1, h, 28), M(c, .95), x, y, z); q.castShadow = false; return q }; C(2.6, 17, 15, '#7f8f8c', 0, 7.2, 0); C(2.0, 2.5, .5, '#ff7a3a', 0, 14.6, 0)
  for (let i = 0; i < 26; i++) { const a = hs(i) * PI * 2, r = 12.5 + 6 * hs(i + 3), q = add(G, new T.SphereGeometry(1, 14, 10), M(['#6fa05a', '#86b468', '#5f8f56'][i % 3], .95), r * cos(a), .4, r * sin(a) * .5 + 3); q.scale.set(4 + 2 * hs(i + 5), 1.6 + 2.2 * hs(i + 7), 3); q.castShadow = false }
  G.sm = Array.from({ length: 9 }, () => { const q = add(G, new T.SphereGeometry(1, 16, 12), B('#f7fbfb'), 0, 0, 0); q.castShadow = false; return q }); G.go = t => G.sm.forEach((q, i) => { const u = mod(i / 9 + t * .045, 1); q.position.set(9 * u * u, 15 + 11 * u, 0); q.scale.setScalar((.9 + 3.6 * u) * Math.min(1, u * 9) * (1 - ramp(u, .62, 1))) }); return G }
// ---- the beach. Only the view from behind the T-Rex sees it
export const shoreB = p => { const z = 40, g = add(p, new T.PlaneGeometry(420, 24).rotateX(-PI / 2 - .10), M('#efd7a2', .95), 0, 1.0, z + 12); g.castShadow = false; const f = add(p, new T.PlaneGeometry(420, 1.2).rotateX(-PI / 2), B('#ffffff', { transparent: true, opacity: .9 }), 0, .06, z + .2); f.renderOrder = 3; f.castShadow = false
  for (let i = 0; i < 40; i++) { const q = add(p, new T.SphereGeometry(1, 18, 12), M(['#6fa05a', '#86b468', '#5f8f56'][i % 3], .95), (i - 20) * 5 + 3 * hs(i), 2.4, z + 26 + 5 * hs(i + 9)); q.scale.set(6 + 4 * hs(i + 3), 2.4 + 2.6 * hs(i + 5), 5); q.castShadow = false } for (const [x, c] of [[-5.5, '#ff6b5a'], [3.4, '#ffd23c'], [8.5, '#2f8fe0'], [-12, '#ffffff']]) { cy(p, .05, .05, 2.2, '#e9ecee', x, 1.8, z + 7, 8); const q = add(p, new T.ConeGeometry(1.35, .62, 16), c, x, 3.0, z + 7); q.castShadow = false } }
export const cloud = (p, x, y, z, s) => { for (let i = 0; i < 6; i++) { const q = add(p, new T.SphereGeometry(1, 16, 12), B('#ffffff'), x + (i - 2.5) * 2.1 * s, y + .5 * s * hs(i + x), z); q.scale.set(2.0 * s, (1.0 + .7 * hs(i + 4 + x)) * s, 1); q.castShadow = false } }
export const hAt = (g, x, z) => { const s = x - g.px, zz = z - g.position.z, C = a => g.cut(s, a, x, g.gr); if (zz > C(0)[1]) return 0; let lo = 0, hi = 1; if (zz < C(1)[1]) { lo = 2; hi = 3 } for (let i = 0; i < 14; i++) { const m = (lo + hi) / 2; if (C(m)[1] > zz) lo = m; else hi = m } return Math.max(0, C(lo)[0]) }

// ---- the man with the cap
export const local = () => { const f = dude({ skin: '#ee9474', lid: '#d67a5c', hair: '#7a5638', brow: '#7a5638', suit: '#1b1e23', bald: true, name: 'L' }); const g = new T.Group(); f.head.add(g); const H = M('#7a5638', .8); for (const s of [-1, 1]) { const a = add(g, new T.CapsuleGeometry(.030, .10, 6, 12), H, s * .052, -.112, .268); a.rotation.z = PI / 2 - s * .22; const b = add(g, new T.CapsuleGeometry(.027, .13, 6, 12), H, s * .118, -.200, .225); b.rotation.z = s * .10; b.rotation.x = .18 } f.tach = g; const c = localCap(); f.head.add(c); return f }

export const TX = -.84, LX = -.20, GX = .44, JX = 1.02
export const bay = (w, o = {}) => { const p = w.P = stage(w, 5); w.scene.fog = null; w.se = sea(p, { z0: 60, ...DAY }); w.is = isle(p); cloud(p, 26, 24, -120, 1.5); cloud(p, -44, 32, -130, 1.9); cloud(p, 58, 13, -130, 1.2)
  w.wetsuit(w.T, '#22303c'); w.kb = kevin(1); w.bb = sponge(); w.l = local(); w.j = jo(); w.lb = foamie(2.5, '#f3f0e6', .27); w.jb = foamie(2.7, '#ff8fb0', .29); p.add(w.kb, w.bb, w.l.root, w.j.root, w.lb, w.jb); w.temp.push(w.l.root, w.j.root); w.wetsuit(w.l, '#1b1e23')
  w.d = dale(); p.add(w.d.root); w.temp.push(w.d.root); w.d.cord.visible = false; w.nb = newBoard('#ff8a1f'); w.nb.tg.visible = false; p.add(w.nb); w.rg = rings(p, 8)
  w.dm = add(p, new T.SphereGeometry(1, 48, 24), M('#2ba9b6', .35), 0, -5, 0); w.dm.castShadow = false; w.fo = many(p, 420, M('#ffffff', .6, { emissive: '#ffffff', emissiveIntensity: .32 }), 8); w.fo.put(() => 0); w.dr = many(p, 260, M('#ffffff', .5, { emissive: '#ffffff', emissiveIntensity: .3 }), 7); w.dr.put(() => 0)
  w.wv = peel(p, { H: 2.3, L: 2.6, W: 40, z0: -30, y0: 0, dir: 1, tail: 26, ...WAVE }); w.wv.visible = false; w.w2 = peel(p, { H: 1.5, L: 2.2, W: 40, z0: -7, y0: 0, dir: 1, tail: 26, ...WAVE }); w.w2.visible = false; w.f2 = many(p, 160, M('#ffffff', .6, { emissive: '#ffffff', emissiveIntensity: .32 }), 7); w.f2.put(() => 0) }
export const wat = (w, t) => { w.cam.near = .05; w.cam.far = 500; w.se.material.uniforms.t.value = t; w.is.go(t + 20) }
export const REST = [[.55, .16, .62], [.55, .16, .62]]
export const brody = (w, t, i, o = {}) => sits(w.T, w.kb, t, { ...CRIT, x: TX, yaw: .06, say: i ? [i, 'T'] : null, sway: 0, ...o })
export const gary = (w, t, i, o = {}) => sits(w.G, w.bb, t, { ...GAR, x: GX, yaw: -.05, say: i ? [i, 'G'] : null, ...o })
export const man = (w, t, i, o = {}) => { sits(w.l, w.lb, t, { ...LOC, x: LX, yaw: -.75, say: i ? [i, 'K'] : null, ...o }); const a = i ? amp(i, 'K', t) : 0; w.l.tach.position.y = .010 * a; }
export const joan = (w, t, i, o = {}) => sits(w.j, w.jb, t, { ...JO, x: JX, yaw: -.12, say: i ? [i, 'JO'] : null, ...o })
export const rip = (w, t, X = [TX, LX, GX, JX], l = 0) => w.rg.set(t, X.map((x, k) => [x, .25 * k, .24, .55]), l)
export const hide = (w, ...L) => { for (const q of L) (q.root || q).visible = false }

// ================= the race. Everybody paddles towards us, the wave comes from behind. V = how fast, T0 = when this shot starts in the race
export const crawl = (p, k = 1) => [0, 1].map(q => [1.70 + 1.35 * k * sin(p + q * PI), .30, .55 - .35 * sin(p + q * PI + .8), .2]), V_ = 1.7, FREQ = { T: 9.5, L: 11.5, J: 13.5, G: 4, D: 10.5 }
export const race = (w, t, T0, P, i, o = {}) => { const Z = V_ * t; wat(w, t + T0); w.is.position.x = -15; w.wv.visible = true; w.wv.position.z = Z - mix(17, 7.2, clamp((T0 + t) / 9)); w.wv.set(t + T0 + 5, o.px ?? (-7 + .5 * (T0 + t)), mix(.72, 1, clamp((T0 + t) / 5))); const W = { T: [w.T, w.kb, CRIT, 'T'], L: [w.l, w.lb, LOC, 'K'], J: [w.j, w.jb, JO, 'JO'], G: [w.G, w.bb, GAR, 'G'], D: [w.d, w.nb, DL, 'Z'] }, R = []
  for (const k in W) { const [f, bd, C, id] = W[k], q = P[k]; f.root.visible = bd.visible = !!q; if (!q) continue; const ph = (t + T0) * FREQ[k], x = q.x, z = Z + q.z, y = .04 + .035 * sin((t + T0) * 5 + x * 3) + (q.y || 0); lies(f, bd, t, { ...C, x, y, z, yaw: q.yaw || 0, pit: q.pit ?? 1.02, kick: k === 'G' ? .42 : .22, roll: (k === 'G' ? .05 : .10) * sin(ph), arms: q.arms || (k === 'G' ? [[1.55, .22, 1.0, .2], [1.55, .22, 1.0, .2]] : crawl(ph)), K: q.K, lid: q.lid ?? C.lid, brow: q.brow || C.brow, say: i && q.say ? [i, id] : null, o: q.o }); if (k === 'L') w.l.tach.position.y = .010 * (i && q.say ? amp(i, id, t) : 0); R.push([x, z, k, ph]) }
  w.rg.set(t, R.flatMap(([x, z], n) => [[x, .2 * n, .32, .9]]).slice(0, 8)); w.dr.put(() => 0); w.f2.put(() => 0)
  // hands go in, feet kick, a trail of foam behind everybody
  w.fo.put(n => { const q = R[n % R.length]; if (!q) return 0; const [x, z, k] = q, m = n >> 2, sd = m % 2 ? 1 : -1, u = mod(hs(n) + (t + T0) * (1.9 + .8 * hs(n + 1)), 1), h = hs(n + 2); if (m < 34 && k !== 'G') return [x + sd * (.36 + .20 * hs(n + 3) + .18 * u), .04 + (1.5 + 1.5 * h) * u * (1 - u), z + .72 - .55 * u + .25 * (hs(n + 4) - .5), (.014 + .034 * hs(n + 5)) * (1 - .5 * u)]; if (m < 72) return [x + (hs(n + 3) - .5) * (.42 + .3 * u), .05 + (k === 'G' ? 3.4 : 1.9) * u * (1 - u) * (.3 + h), z - 1.05 - 1.0 * u, (.018 + .045 * hs(n + 5)) * (1 - .5 * u)]; return [x + (hs(n + 3) - .5) * (.5 + .9 * u), .03, z - 1.3 - 2.6 * u, (.07 + .12 * hs(n + 4)) * (1 - u), .03, (.10 + .16 * hs(n + 5)) * (1 - u)] }); return Z }
export const jolt = (t, a = 1) => [.018 * a * sin(t * 31), .022 * a * sin(t * 37 + 1)]
export const at = (Z, p) => [p[0], p[1], p[2] + Z]

