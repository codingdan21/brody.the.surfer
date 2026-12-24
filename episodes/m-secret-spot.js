import { T, TIMES, props, mix, ease, clamp, canvasTex } from '../web/world.js'
import { kevin, dude } from '../web/travel.js'
import { plate } from '../web/signs.js'
import { M, add, bx, bl, cy, hs, BOARDS, settle, foamie, beginner, pose, bake, herd, boardGeo } from '../web/school.js'
// "The Secret Spot" (nr 132, studio/brief-secret-spot.md; owner, 24 Dec 2026, 23:31: "start first from a view where you don't see nobody: we got the whole beach for the two of us").
// ONE camera, ONE shot. The two in front hardly move and never turn round. Only the back of the picture changes: 0, 1, 4, 40 on the ridge, 400 down to their shoulders.
// The caption "When he shows you / his secret spot" is laid over the finished film (tools/caption.py, 92, top 246): no face between y 230 and 450.
// We stand in the shallows and look at the land. Picture left is +x. D = distance from the camera.
const V = (x, y, z) => new T.Vector3(x, y, z), PI = Math.PI, sin = Math.sin
TIMES.geheim = { sky: ['#1f86de', '#d3f1ff'], fog: '#dff3fb', sun: '#fff1d2', si: 2.8, hemi: 1.2, dir: [13, 25, -17], sea: ['#0799b4', '#38d3cd'] }

// ================= the place: water in front, a clean dune behind
const ZC = -5.8, CH = 1.5, ZR = 32, FOV = 46, AIM = 3.02   // camera, its height, the ridge, how far up it looks (10 m away)
const soft = (s, k) => (Math.sqrt(s * s + k * k) + s) / 2
const H = (x, z) => .06 * Math.min(z, 12) + .362 * soft(z - 1.5, 2) - .85 * soft(z - ZR, 1.2) + (.32 * sin(x * .3 + .9) + .14 * sin(x * .8 + z * .12)) * ease((z - 9) / 18)
const N = 470, K = 10, NEAR = 150, X1 = .05, Z1 = 7.4   // people, different faces, how many finely modelled, where number 1 stands in the end
const hill = w => { const geo = new T.PlaneGeometry(64, 60, 128, 150).rotateX(-PI / 2).translate(0, 0, 28), a = geo.attributes.position, col = new Float32Array(a.count * 3), A = new T.Color('#c2a883'), B = new T.Color('#fffaf0'), k = new T.Color()
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i); a.setY(i, H(x, z)); k.copy(A).lerp(B, ease((z + .3 + sin(x * .9) * .5) / 3.4)); col.set([k.r, k.g, k.b], i * 3) } geo.setAttribute('color', new T.BufferAttribute(col, 3)); geo.computeVertexNormals()
  const m = new T.MeshStandardMaterial({ roughness: 1, vertexColors: true, map: canvasTex(512, 512, (g, W, Q) => { g.fillStyle = '#f7e8cb'; g.fillRect(0, 0, W, Q); for (let i = 0; i < 9000; i++) { g.globalAlpha = .15 + hs(i) * .4; g.fillStyle = ['#dcc296', '#fffaf0', '#cfb184'][i % 3]; g.fillRect(hs(i + 11) * W, hs(i + 5003) * Q, 1 + hs(i + 7) * 2, 1 + hs(i + 9) * 2) } g.globalAlpha = 1 }, 16, 15) }); const q = w.add(new T.Mesh(geo, m)); q.receiveShadow = true; q.castShadow = false }

// after "Listen." (seconds after its end): everybody listens, his board has fallen, the teacher shouts, all of them drop on his FIRST "Paddle!" (the first sound of the line)
// Each of his three shouts is one stroke; shouts() finds them in the recording (after the quietest moment between two words)
const EAR = .15, FELL = .95, SHOUT = 1.65, DROP = SHOUT + .03, CLICK = .62, WATER = .5

// ================= the people. One figure in one pose = one geometry; three poses, the same person each time
const ARMS = [   // arriving, listening (one hand behind the ear), (lying: see below), phone
  i => ({ aL: [.05, .16, .2], aR: [.05, .16, .2] }),
  i => { const e = [.95, 1.25, 2.3], o = [.05, .14, .15], l = i % 2; return { aL: l ? e : o, aR: l ? o : e, t: [.1, 0, l ? -.1 : .1], h: [0, 0, l ? -.3 : .3] } },
  0,
  i => ({ aL: [.05, .16, .2], aR: [2.5, .2, .4] })]
const phone = () => { const g = new T.Group(); bx(g, .195, .345, .02, '#eef3f6', 0, 0, -.01); bx(g, .165, .315, .03, '#1d2329', 0, 0, 0); for (const [y, r, c] of [[.095, .034, '#ffffff'], [.02, .024, '#7fc4ee']]) { const l = cy(g, r, r, .014, c, .035, y, .02, 10); l.rotation.x = PI / 2 } return g }
const who = i => { const cap = [0, 5, 7, 9].includes(i), f = beginner(i + 1, { hair: !cap }); if (cap) { const c = add(f.head, new T.SphereGeometry(.31, 26, 12, 0, 6.2832, 0, 1.62), '#ffd21f', 0, .11, -.03); c.scale.set(.94, 1.02, 1.04); c.rotation.x = -.22; bx(f.head, .04, .03, .46, '#ff7a1f', 0, .4, -.02) } return f }
const person = (i, k, q, skip) => { const f = who(i); pose(f, { ...ARMS[k](i) }); f.mood(['normal', 'proud', 'normal', 'worried'][i % 4]); settle(f); f.look(null); f.update(0, .01, 0)
  f.root.updateMatrixWorld(true); const h = f.j.hR.getWorldPosition(V(0, 0, 0)); if (k === 3) { const p = phone(); f.root.add(p); p.position.copy(f.root.worldToLocal(h.clone())).add(V(0, .15, .05)) }
  const g = bake(f.root, q, skip); g.computeBoundingBox(); const d = -g.boundingBox.min.y; g.translate(0, d, 0); g.lens = h.add(V(.04, d + .24, .12)); return g }
// nobody's head may touch the heads of the two in front (seen from the camera, in pixels)
const FPX = 960 / Math.tan(FOV * PI / 360), YH = 960 + FPX * (AIM - CH) / 10, HEADS = [[270, 1050, 135, 185], [898, 1170, 225, 170]]
const clear = (x, z) => { const D = z - ZC, r = .33 * FPX / D, X = 540 - FPX * x / D, Y = YH - FPX * (H(x, z) + 1.92 - CH) / D; return D > 17 || HEADS.every(([a, b, c, d]) => ((X - a) / (c + r)) ** 2 + ((Y - b) / (d + r)) ** 2 > 1) }
const places = () => { const P = [], put = (x, z, s = 1) => P.push([x, z, (hs(P.length + 31) - .5) * .3, s * (.95 + hs(P.length + 77) * .13)])
  for (let z = 1.9, r = 0; z < ZR + .4 && P.length < N; z += .8 + z * .014, r++) { const D = z - ZC, W = D * .239 + .5, sp = .79, n = Math.ceil(W * 2 / sp); for (let c = 0; c < n; c++) { const x = (c - (n - 1) / 2) * sp + (r % 2 ? .2 : -.2) + (hs(P.length + 5) - .5) * .22, a = x / D, y = Math.abs(a - .005)
        if (z < Z1 + .5 && y < .078) continue                 // the gap between the two heads belongs to number 1
        if (Math.abs(z - Z1) < 1.7 && Math.abs(x - X1) < 1.3) continue
        if (z > ZR - 2.6 && Math.abs(x - X1) < 1.25) continue   // on the ridge: the teacher
        const zz = z + (hs(P.length + 300) - .5) * .35; if (clear(x, zz)) put(x, zz) } } return P }
const lineUp = i => { if (i < 4) return [[0, 0], [1.5, .1], [-1.45, .2], [2.75, 0]][i]; const c = i - 4, s = c % 2 ? 1 : -1, n = Math.floor(c / 2); return [s * (.75 + (n % 13) * .78 + (n > 12 ? .36 : 0) + hs(i) * .12) + X1, n > 12 ? 1.0 : 0] }   // the forty on the ridge
// ----- flat on their bellies on the dry sand, all in the same direction. The arms are extra parts, so that they can turn like windmills
const TURN = .5, LIFT = .17   // how far they lie turned away from us, belly above the sand
const lay = (x, z, a) => { const g = .25, up = V(H(x - g, z) - H(x + g, z), 2 * g, H(x, z - g) - H(x, z + g)).normalize(), d = V(sin(a), 0, Math.cos(a)); d.addScaledVector(up, -d.dot(up)).normalize(); return new T.Matrix4().makeBasis(up.clone().cross(d), up, d) }
const PRONE = { aL: [0, .2, .2], aR: [0, .2, .2], lL: [-.06, .13, .05], lR: [-.06, .13, .05], t: [-.5, 0, 0], h: [-.8, 0, 0] }
const flatPlaces = F => { const P = []; for (let z = 5.1, r = 0; z < ZR - .5; z += 1.5 + z * .022, r++) { const D = z - ZC, W = D * .239 + 1, sp = 1.2, n = Math.ceil(W * 2 / sp); for (let c = 0; c < n; c++) { const x = (c - (n - 1) / 2) * sp + (r % 2 ? .3 : -.3) + (hs(P.length + 5) - .5) * .14
      if (z < Z1 + 2.4 && Math.abs(x / D - .012) < .1) continue          // number 1 has the gap to himself
      if (z > ZR - 2.4 && Math.abs(x - X1) < 1.3 || z < 8 && x > .5) continue   // clean sand behind Brody's face
      const hx = x - .47, hz = z - .87, hd = hz - ZC, h = .33 * FPX / hd, X = 540 - FPX * hx / hd, Y = YH - FPX * (H(hx, hz) + .62 - CH) / hd; if (D < 17 && !HEADS.every(([a, b, e, g]) => ((X - a) / (e + h)) ** 2 + ((Y - b) / (g + h)) ** 2 > 1)) continue
      let k = 0, m = 1e9; F.forEach((f, i) => { const d = (f[0] - x) ** 2 + (f[1] - z) ** 2; if (d < m) { m = d; k = i } }); P.push({ x, z, who: (k < NEAR ? k : k - NEAR) % K, s: F[k][3], c: (r + c) % 2, m: lay(x, z, PI + TURN + (hs(P.length + 60) - .5) * .16) }) } } return P }
const lying = (w, p) => { const P = flatPlaces(w.F), L = new T.Matrix4().makeTranslation(0, LIFT, 0).multiply(new T.Matrix4().makeRotationX(PI / 2)), sets = [P.filter(a => a.z < 13), P.filter(a => a.z >= 13)].map((list, far) => { const B = Array.from({ length: K }, (_, i) => list.filter(a => a.who === i)), max = Math.max(...B.map(b => b.length)), G = Array.from({ length: K }, (_, i) => { const f = who(i), J = f.j; pose(f, PRONE); f.mood('normal'); f.neck.rotation.x = -.5; settle(f); f.look(null); f.update(0, .01, 0); f.update(0, .01, 0); f.root.updateMatrixWorld(true); const q = far ? .22 : .42, sk = far ? .03 : .012, I = f.root.matrixWorld.clone().invert(), M0 = L.clone().multiply(new T.Matrix4().makeTranslation(0, -(f.d.leg * 2 + f.d.foot), 0))
        const arms = [J.aL, J.aR].map(a => ({ g: bake(a, q, sk), m: M0.clone().multiply(I).multiply(a.parent.matrixWorld).multiply(new T.Matrix4().makeTranslation(...a.position)) })); J.aL.visible = J.aR.visible = false; const body = bake(f.root, q, sk).applyMatrix4(M0); return { body, arms } })
      const h = [G.map(g => g.body), G.map(g => g.arms[0].g), G.map(g => g.arms[1].g)].map(g => herd(p, g, K * max, { shadow: !far })); h.forEach(q => q.put(() => null)); return { B, G, h } }); w.lie = { P, sets }; return sets }
const O = new T.Object3D(), RM = new T.Matrix4(), EU = new T.Euler()
// the arm goes ahead, down through the sand, back, and up through the air. One shout = one arm; after the last shout they simply keep his rhythm
const stroke = (t, c, q) => { const [a, b, d] = q.words, s = clamp((d - a) / 2, .42, .56), n = t < b ? (t - a) / (b - a) : t < d ? 1 + (t - b) / (d - b) : 2 + (t - d) / s, k = Math.floor(n), f = n - k; return -(k + mix(f, ease(f), .6)) * PI + c * PI }
const lieTick = (w, t, on, q) => { for (const { B, G, h } of w.lie.sets) { h.forEach(e => e.L.forEach(m => { m.visible = on })); if (!on) continue; B.forEach((list, k) => list.forEach((a, j) => { const th = stroke(t, a.c, q), M1 = new T.Matrix4().makeTranslation(a.x, H(a.x, a.z), a.z).multiply(a.m).multiply(RM.makeRotationZ(sin(th) * .09)).scale(V(a.s, a.s, a.s)); h[0].L[k].setMatrixAt(j, M1); G[k].arms.forEach((r, n) => h[n + 1].L[k].setMatrixAt(j, M1.clone().multiply(r.m).multiply(RM.makeRotationFromEuler(EU.set(-(th + n * PI), 0, n ? -.24 : .24))))) })); h.forEach(e => e.L.forEach(m => { m.instanceMatrix.needsUpdate = true })) } }
const crowd = w => { const p = w.add(new T.Group()), F = w.F = places(), n = F.length; const near = F.slice(0, 39).sort((a, b) => a[0] / (a[1] - ZC) - b[0] / (b[1] - ZC)); near.map((_, i) => i).sort((a, b) => lineUp(a + 1)[0] - lineUp(b + 1)[0]).forEach((i, k) => { F[i] = near[k] })   // from the ridge straight down: nobody crosses in front of number 1
  const far = n - NEAR; w.herds = [0, 1, 2, 3].map(k => { if (k === 2) return lying(w, p); const g1 = Array.from({ length: K }, (_, i) => person(i, k, .42, .012)), g2 = Array.from({ length: K }, (_, i) => person(i, k, .22, .03)); return { a: herd(p, g1, NEAR, { shadow: true }), b: herd(p, g2, far, { shadow: true }), lens: g1.map(g => g.lens) } })
  w.brd = herd(p, [boardGeo(.6, 1.9)], n, { shadow: true, color: i => BOARDS[Math.floor(hs(i * 3 + 2) * 8)] }); w.fl = herd(p, [new T.SphereGeometry(1, 10, 8).toNonIndexed()], n, { mat: new T.MeshBasicMaterial({ color: '#ffffff', fog: false, toneMapped: false }) }); w.state = -9 }
// person i at time t: [x, y, z, yaw, scale, pitch, roll]. q = the four moments
const START = 41
const run = (i, F, t, q) => { const [xf, zf, yaw, s] = F[i], Df = zf - ZC, k0 = i < 39 ? (i < 3 ? q.t4 + i * .1 : q.t40 + hs(i) * .22) : 99, L = i < 39 ? lineUp(i + 1) : null; let x, z, mv = 0
  const S = q.ear - q.t400, wave = Math.min(2, Math.floor(i / F.length * 3)), lag = S * wave * .345 + hs(i) * .02, dur = S * .29, u = clamp((t - q.t400 - lag) / dur), e = u * (2 - u)
  if (L) { if (t < k0) return null; const r = ease((t - k0) / .28), zr = mix(ZR + 4.5, ZR + .1 + L[1] * 1.1, r); x = mix(L[0], xf, e); z = mix(zr, zf, e); mv = r < 1 ? 1 : 0 } else { if (u <= 0) return null; x = mix(xf * (START / Df) * .95, xf, e); z = mix(ZR + 5, zf, e) } if (u > 0 && u < 1) mv = 1
  return [x, H(x, z) + Math.abs(sin(t * 17 + i * 2)) * .12 * mv, z, PI + yaw * (1 - mv), s, 0, sin(t * 17 + i * 2) * .1 * mv] }
const crowdTick = (w, t, q) => { const F = w.F, n = F.length, busy = t > q.t4 - .1 && t < q.ear + .05, st = t < q.ear - .02 ? 0 : t < q.ear + .5 ? 1 : t < q.drop ? 2 : t < q.up ? 3 : t < q.click - .1 ? 4 : 5
  if (!busy && st === w.state && ![1, 5].includes(st)) return; const first = st !== w.state; w.state = st
  const k = i => st === 0 ? 0 : st === 1 ? (t > q.ear + (i / n) * .3 + hs(i + 3) * .12 ? 1 : 0) : st === 2 ? 1 : st === 3 ? 2 : 3
  const P = Array.from({ length: n }, (_, i) => run(i, F, t, q)); w.herds.forEach((h, m) => { if (m === 2) return; const on = st === 1 ? m < 2 : m === k(0); for (const x of [...h.a.L, ...h.b.L]) x.visible = on && t > q.t4 - .1; if (on) { h.a.put(i => k(i) === m ? P[i] : null); h.b.put(i => k(i + NEAR) === m ? P[i + NEAR] : null) } })
  w.brd.L[0].visible = t > q.t4 - .1 && st !== 3; w.brd.put(i => { const a = P[i]; if (!a || i < 3 || i % 4 !== 1 || Math.abs(F[i][0] - X1) < 1.5 && F[i][1] < 15) return null; const x = a[0] + (hs(i) > .5 ? .43 : -.43), z = a[2] + .12; return [x, a[1] + .98, z, 0, 1, -PI / 2 + .06, a[6]] })
  w.fl.L[0].visible = st === 5; if (st === 5) w.fl.put(i => { const a = P[i], L = w.herds[3].lens[i % K], s = a[4]; if (hs(i + 9) > (t - q.click + .1) / .2) return null; return [a[0] - L.x * s, a[1] + L.y * s, a[2] - L.z * s, 0, .075 + hs(i) * .05] }) }

// ================= everything with a time, from the real voices
const shouts = l => { const E = l?.env; if (!E) return [0, .55, 1.1]; const top = Math.max(...E), n = E.findLastIndex(v => v > .06) + 1, on = (a, b) => { let m = Math.floor(a * n); for (let k = m; k < b * n; k++) if (E[k] < E[m]) m = k; while (m < n - 1 && E[m] < .3 * top) m++; return m / 30 }; return [0, on(.22, .48), on(.52, .82)] }
const beats = i => { const L = i?.L ?? [], s = (n, d) => L[n]?.start ?? d, e = (n, d) => L[n]?.end ?? d, q = {}; q.show = s(0, .2); const G = L[1], heard = G?.env ? G.start + (G.env.findLastIndex(v => v > .06) + 1) / 30 + .02 : 3.8; q.t1 = Math.max(3.6, heard); q.soul = s(2, 4.3); q.soulE = e(2, 5.1); q.t4 = Math.max(q.soul + .22, q.t1 + .5); q.t40 = Math.max(q.soul + .62, q.t4 + .35); q.lis = s(3, 5.4); q.t400 = Math.max(q.lis + .1, q.t40 + .4); const le = e(3, 6); q.ear = Math.max(le + EAR, q.t400 + .7); q.fell = le + FELL; q.tip = q.fell - .42; q.piz = s(4, le + SHOUT); q.drop = q.piz + DROP - SHOUT; q.words = shouts(L[4]).map(k => q.drop + k); q.ask = s(5, 9.2); q.askE = e(5, 10.3); q.no = s(6, 10.6); q.post = s(7, 11.6); q.up = q.post + .3; q.end = e(7, 12.4); q.click = q.end + CLICK; return q }

// a surf teacher like every other: red T-shirt, black shorts, cap, whistle
const coach = () => { const f = dude({ skin: '#c98d62', lid: '#b0764c', hair: '#3a2417', suit: '#1d2126', name: 'E' }), t = f.torso, R = '#e0261c', J = f.j; t.children.forEach(o => { if (o.type === 'Group' && ![f.neck, J.aL, J.aR].includes(o) || ['#b5654f', '#ffffff', '#5b3a26'].includes('#' + o.material?.color?.getHexString())) o.visible = false }); t.children[0].material = M(R, .8); const b = cy(t, .19, .2, .16, R, 0, .16, 0, 28); b.scale.z = .74; cy(t, .1, .12, .05, R, 0, .555, 0)
  for (const k of ['L', 'R']) { cy(J['a' + k], .078, .092, .19, R, 0, -.07, 0); bl(J['a' + k], .082, R, 0, .01, 0); J['l' + k].children.forEach(o => { if (o.isMesh) o.scale.set(1.3, 1, 1.3) }); J['n' + k].children.forEach(o => { if (o.isMesh) o.material = M('#c98d62') }) }
  const c = new T.Group(), d = add(c, new T.SphereGeometry(.3, 28, 14, 0, 6.2832, 0, 1.5), '#ffffff', 0, 0, 0); d.scale.set(.92, 1.0, 1.0); const v = cy(c, .2, .2, .025, R, 0, .015, .27, 26); v.scale.set(1.05, 1, 1.15); bl(c, .035, R, 0, .3, 0); c.position.set(0, .14, -.02); c.rotation.x = -.2; f.head.add(c)
  const st = add(t, new T.TorusGeometry(.125, .012, 8, 26), '#ffd21f', 0, .5, .05); st.rotation.x = 1.0; bx(t, .06, .045, .04, '#ffd21f', 0, .37, .16); const w = cy(t, .034, .034, .04, '#ffd21f', .03, .355, .16); w.rotation.x = PI / 2; return f }

const BX = .57, GX = -.71, ZD = -1.0
const secret = w => { w.swell = .14; w.shadow = 21; w.T.lively = w.G.lively = false; w.scene.fog.near = 9; w.scene.fog.far = 150; w.clouds.visible = false; const cl = w.add(new T.Group()), cm = new T.MeshBasicMaterial({ color: '#ffffff', fog: false, toneMapped: false }); for (const [X, Y, s] of [[170, 590, 1], [915, 545, .8]]) for (let i = 0; i < 5; i++) { const b = bl(cl, s * [1.1, 1.7, 2.1, 1.6, 1][i], cm, (540 - X) / FPX * 90 + (i - 2) * 1.75 * s, CH + (YH - Y) / FPX * 90 + [0, .35, .5, .2, 0][i] * s, 90 + ZC, 1.25, .62, .4); b.castShadow = false }
  const sea = w.sea; sea.position.set(0, WATER, 2.3); w.temp.push({ removeFromParent() { sea.position.set(0, 0, 0) } })
  hill(w); for (let i = 0; i < 16; i++) { const s = i % 2 ? 1 : -1, x = s * (5.4 + hs(i) * 3.4), g = props.grass(10, .8 + hs(i + 3) * .5); g.position.set(x, H(x, ZR - .4), ZR - .4 + hs(i + 9)); w.add(g, x, H(x, ZR - .4) - .05, ZR - .4 + hs(i + 9)) }
  w.kv = kevin(1); w.carry(w.T, w.kv, 'R'); w.bb = props.bodyboard(); w.carry(w.G, w.bb, 'L'); w.T.blinkAt = w.G.blinkAt = 1e9
  const hat = w.G.head.children.find(o => o.type === 'Group' && o.children.length === 2 && o.position.y > .1); hat.rotation.x = -.26; w.temp.push({ removeFromParent() { hat.rotation.x = -.08; w.G.neck.rotation.y = w.T.neck.rotation.y = 0 } })
  const fg = w.fg = new T.Group(); add(fg, new T.CapsuleGeometry(.021, .1, 6, 12), '#f4bda2', -.03, -.13, .005); w.G.j.hR.add(fg); fg.visible = false; w.temp.push(fg)
  crowd(w); const f = w.n1 = beginner(7); const no = plate('1', .34, .34, { bg: '#ffffff', fg: '#10212e' }); no.position.set(0, .34, .19); f.torso.add(no); w.extras.push(f); w.add(f); f.root.scale.setScalar(1); f.blinkAt = 1e9; for (const k of ['L', 'R']) { for (const q of ['a', 'e']) f.j[q + k].children.forEach(o => { if (o.isMesh) o.material = M('#ffffff', .7, { emissive: '#ffffff', emissiveIntensity: .12 }) }); bl(f.j['h' + k], .085, M('#ffffff', .7, { emissive: '#ffffff', emissiveIntensity: .12 }), 0, -.05, 0, 1, 1.2, .8) } w.b1 = w.add(foamie(2.1, '#ff5a4a')); w.b1.rotation.order = 'YXZ'
  const E = w.E = coach(); w.extras.push(E); w.add(E); E.root.scale.multiplyScalar(1.4); E.blinkAt = 1e9; w.bx = w.add(new T.Group()); bx(w.bx, 1.3, .9, .8, '#c98a43', 0, .35, 0); for (const y of [.12, .42, .7]) bx(w.bx, 1.34, .05, .84, '#a66f32', 0, y, 0) }

const secretTick = (w, t, i) => { const q = beats(i), B = w.T, G = w.G; crowdTick(w, t, q); const swim = t >= q.drop && t < q.up; lieTick(w, t, swim, q)
  // ---- the two in front. They never look back
  B.at(BX, H(BX, ZD), ZD, PI - .1); G.at(GX, H(GX, ZD), ZD, PI + .12); const cam = V(0, CH + .25, ZC), show = t < q.t1 - 1.15
  B.want.aR = [0, .2, .2]; B.want.aL = show ? [.4, 1.2 + sin(t * 2.2) * .05, .9] : [0, .14, .15]; B.want.t = [0, 0, 0]; B.neck.rotation.y = 0
  if (t < q.t1 - 1.6) B.mood('proud').look(t < q.show + 1.9 ? cam : V(GX, 1.6, ZD - .8)); else if (t < q.lis + .1) { B.moodWant = [.04, .1, 1]; B.want.t = [-.1, 0, 0]; B.look(V(.2, 2.6, ZC)) } else if (t < q.ask) B.mood('proud').look(V(.35, 1.9, ZC)); else if (t < q.askE + .05) B.mood('normal').look(V(-.2, 1.65, ZC)); else if (t < q.no + .75) B.mood('normal').look(cam); else B.mood('worried').look(t < q.post ? V(1.6, 2.3, ZC + 1) : V(.5, .9, ZC + 1))
  G.want.aL = [0, .2, .15]; const fin = t > q.lis - .16 && t < q.drop + .1; w.fg.visible = fin; G.want.aR = fin ? [1.0, .5, 1.7] : [0, .16, .2]; const sl = ease((t - q.ask + .22) / .2)
  G.mood(t > q.show + 2.1 && t < q.lis - .3 ? 'proud' : 'dry').look(sl > 0 ? V(BX, 1.85, ZD - .75) : fin ? V(-.35, 1.9, ZC) : cam); G.neck.rotation.y = -(G.hR?.[1] ?? 0) * .82 * sl   // only his eyes go to Brody
  // ---- number 1: over the ridge, stops, later down into the gap. He stays in the middle
  const f = w.n1, up = ease((t - q.t1) / .34), dn = clamp((t - q.t400) / (q.ear - q.t400) / .27), e = dn * (2 - dn), z = mix(mix(ZR + 4.6, ZR - .1, up), Z1, e), mv = (up > 0 && up < 1) || (dn > 0 && dn < 1) ? 1 : 0, y = H(X1, z), on = t >= q.t1, ear = t > q.ear + .1 && t < q.drop, wv = t > q.up + .12
  f.at(X1, y + Math.abs(sin(t * 17)) * .1 * mv, z, PI); f.root.visible = w.b1.visible = on; f.body.rotation.z = sin(t * 17) * .09 * mv; f.pose({ aL: [.12, .34, .75], aR: [.05, .16, .2] })
  if (ear) { f.pose({ aL: [.95, 1.25, 2.3], aR: [.05, .14, .15], t: [.08, 0, -.1], h: [0, 0, -.28] }) }
  f.neck.rotation.x = 0; if (swim) { const x = X1 + .3, zz = Z1 + .2, th = stroke(t, 0, q); f.at(x, H(x, zz), zz); f.root.quaternion.setFromRotationMatrix(lay(x, zz, PI + .27)); f.pose({ ...PRONE, aL: [th, .24, .2], aR: [th + PI, .24, .2] }, true); f.body.rotation.set(PI / 2, 0, 0); f.sink = f.d.leg * 2 + f.d.foot - LIFT; f.neck.rotation.x = -.5; if (t - q.drop < .034) f.hR = null } else if (t >= q.up && t < q.up + .034) { f.pose('stand', true); f.hR = null }
  if (wv) f.pose({ aL: [.05, .16, .2], aR: [.05, 2.62 + sin(t * 15) * .34, .1] }); f.mood(wv ? 'proud' : 'normal').look(t > q.tip + .1 && t < q.fell + .35 ? V(X1 - .1, y - .5, z - 2.6) : cam)
  // his board: he lets go of it to put the hand behind the ear. It takes its time, then it falls towards us
  const a = clamp((t - q.tip) / (q.fell - q.tip)) ** 2.4, bn = t > q.fell ? Math.exp(-(t - q.fell) * 11) * Math.abs(sin((t - q.fell) * 22)) * .1 : 0, slope = .347, lean = a * (PI / 2 + slope) - bn, bx0 = X1 - .56, by = H(bx0, z - .1) + .05; w.b1.position.set(bx0, by + Math.cos(lean) * 1.05 + (y > 0 ? Math.abs(sin(t * 17)) * .1 * mv : 0), z - .1 - sin(lean) * 1.05); w.b1.rotation.set(lean, PI, 0)
  if (swim) { const fr = Math.round(t * 30), first = t - q.drop < .034, S = '#ecd9b2', near = w.lie.sets[0].B.flat(); if (first) near.forEach(a => w.splash(a.x, H(a.x, a.z) + .05, a.z - .3, 3, .8, S)); else if (fr % 2) { const a = near[Math.floor(hs(fr) * near.length)]; if (a) w.splash(a.x, H(a.x, a.z) + .1, a.z + .1, 3, .85, S); if (fr % 6 === 1) w.splash(X1 + .3, H(X1, Z1) + .1, Z1 + .1, 3, .8, S) } }
  // ---- the teacher on the ridge
  const E = w.E, r = ease((t - q.piz + .42) / .25); E.at(X1, H(X1, ZR + .2) + .75 - (1 - r) * 4.5, ZR + .2, PI); E.root.visible = r > 0; w.bx.position.set(X1, H(X1, ZR + .2), ZR + .2); w.bx.visible = E.root.visible; const h = swim ? stroke(t, 0, q) : 0, U = k => 2.35 + .75 * sin(h + k); E.pose({ aL: swim ? [U(0), .22, .2] : [2.75, .42, .2], aR: swim ? [U(PI), .22, .2] : [2.75, .42, .2] }); E.mood('proud').look(cam)
  // ---- the camera stands still. It jumps once
  const j = t - q.drop, hop = j > 0 && j < .4 ? Math.exp(-j * 11) * sin(j * 34) * .07 : 0; w.view([0, CH + hop, ZC], [0, AIM + hop * 2.2, ZC + 10], FOV); w.focus = [0, 4, 13]; w.cam.updateMatrixWorld(true) }

const say = (who, text, act, o) => [who, text, { act, ...o }]
export default {
  nr: 132, tight: true, loop: true, kind: 'meme', angle: 'relatable', feel: 'how beautiful -> somebody is there -> oh no, they are listening too -> he posted it',
  hook: '', title: 'The secret spot', tags: ['#secretspot', '#surfschool'],
  caption: 'Send this to the friend who posted it.', comment: 'It has a car park now. (Gary)',
  shots: [{
    id: '1', music: null, time: 'geheim', freecam: true, cam: [[0, CH, ZC], [0, AIM, ZC + 10], FOV], pre: .2, post: .78, push: 0, punch: 0,
    init: w => { secret(w); secretTick(w, 0); [w.T, w.G, w.n1, w.E].forEach(settle) }, tick: secretTick,
    // white only in the last three frames; frame 0 is clear at once
    over: (g, t, i) => { const k = [.45, .85, 1][Math.round((t - i.dur) * 30) + 3]; if (k) { g.save(); g.globalAlpha = k; g.fillStyle = '#ffffff'; g.fillRect(0, 0, 1080, 1920); g.restore() } },
    // from "Listen." on: only the sea. Then his board, one thud, one click
    sfx: [{ n: 'plop', after: 3, at: FELL, vol: 1.1 }, { n: 'thud', after: 3, at: DROP, vol: 1.7 }, { n: 'shutter', after: 7, at: CLICK, vol: 1.1 }],
    lines: [
      say('T', "We've got the whole beach to ourselves.", 'an estate agent showing his very best property, hugely proud, beaming, quick, every word clear', { speed: 1.04, feel: .6, loud: 1.05, gap: .1 }),
      say('G', 'Nobody knows this place.', 'bone dry and flat, but quietly pleased, for once he has nothing to complain about', { speed: .98, feel: .2, loud: .92, beat: .1 }),
      say('T', 'Not a soul.', 'eyes closed, breathing in the sea air, blissful and soft, but every word clear', { speed: .98, feel: .5, loud: .95, beat: .45 }),
      say('G', 'Listen.', 'bone dry, hushed, one calm word, a bird watcher who wants everybody to be quiet', { speed: .93, feel: .2, loud: .92, beat: .25 }),
      say('E', 'Paddle! Paddle! PADDLE!', 'surf instructor shouting across a whole beach, excited, loud, quick, every word clear with a long open A', { say: 'Paddle! Paddle! Paddle!', speed: 1, feel: .8, loud: 1.2, far: 1, beat: SHOUT }),
      say('G', 'Did you tell anyone?', 'bone dry, quiet, without moving his head, he already knows the answer', { speed: .97, feel: .15, loud: .92, beat: .3 }),
      say('T', 'No.', 'honest and quick, a clear and completely innocent denial', { speed: 1, feel: .5, beat: .28 }),
      say('T', 'I posted it.', 'smaller and quieter, he only understands it while he is saying it, guilty, clearly spoken', { speed: .98, feel: .5, loud: .85, beat: .6 }),
    ],
  }],
}
