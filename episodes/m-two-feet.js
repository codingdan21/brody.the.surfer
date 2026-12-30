import { props, T, TIMES, mix, ease, clamp } from '../web/world.js'
import { kevin } from '../web/travel.js'
import { beginner, foamie } from '../web/school.js'
import { V, PI, sin, cos, ramp, lin, M, B, add, bx, bl, hs, mod, many, stage, pose, reach, mixA, sea } from '../web/friend.js'
import { life, stands, lies, carry, hump, amp, dale, newBoard, sponge } from '../web/duo.js'
import { soft, glass, float, wetSkin, rings } from '../web/lens.js'
import { cuts, CRIT, GAR, DL, DAY, cloud, shoreB } from '../web/lineup.js'
import { coast, water, hideAll, wall, WL } from '../web/shore.js'
// IT LOOKS SMALL FROM THE BEACH (Daniel, 30 Dec 2026, 13:29: "wave looks small but when paddling out it's huge"). 11:22: "Elicit strong emotions": here it is fear.
// "Two feet." "Boring." Then it grows with every cut, until it hides the sun. And on the beach stand the next two: "Two feet." "Boring." That is where the film starts.
const HANG = [.10, .16, .24, 0], ARMB = [.10, .30, .35, 0]
// ================= the beach. The wave is as high as your knee
const land = (w, pair) => { coast(w, { wave: { H: .50, L: .8, W: 30, z0: -8.5, tail: 5, fs: 1.6 } }); w.wetsuit(w.T, '#22303c'); w.wv.position.z = -8.5; if (pair) { w.h = beginner(2, { name: 'H' }); w.f = beginner(4, { name: 'L' }); { const hc = M(w.f.hc || '#5a3a22', .8), hd = w.f.head; for (let k = 0; k < 6; k++) bl(hd, .075 - .006 * k, hc, .03 * sin(k), .16 - .085 * k, -.30 - .03 * sin(k * .8), 1, 1.25, 1); const rb = add(hd, new T.TorusGeometry(.060, .020, 8, 20), '#ff5a8a', 0, .14, -.285); rb.rotation.x = .4; w.f.lips.material = M('#d3263f', .5) } for (const q of [w.h, w.f]) { w.P.add(q.root); w.temp.push(q.root) } w.b1 = foamie(2.1, '#ff8a1f', .27); w.b2 = foamie(2.0, '#ff8fb0', .27); w.P.add(w.b1, w.b2) } }
const XA = -.60, XB = .62
// two people measure the sea. A with the board, B without a word more than he needs
const two = (w, t, i, A, bA, idA, cA, B_, bB, idB, cB, o = {}) => { const [a, b] = i.L; water(w, t); w.wv.set(t + 3, -.9 + .55 * t, 1); hideAll(w, w.fo); const up = hump(t, a.start - .30, b.start - .10, .22), H = mixA(HANG, reach(A, 'R', -.34, .50, .56, 1, [1.3, .4, .4, .1]), up); stands(A, t, { ...cA, x: XA, z: 0, yaw: PI, say: [i, idA], sway: .5, K: [[-9, -.10, .0], [b.start - .10, -.42, .02], [b.end + .10, -.10, .0]], rest: [ARMB, H], talk: [ARMB, H], beat: 0 }); carry(bA, A, 1, 1.02, .05, .10, .40); stands(B_, t, { ...cB, x: XB, z: .06, yaw: PI, say: [i, idB], sway: .5, K: [[-9, .10, .0], [b.end + .06, .42, .0]], rest: [HANG, ARMB], talk: [HANG, ARMB] }); carry(bB, B_, -1, o.yB ?? .86, .05, .10, .42); A.root.visible = B_.root.visible = true
  return cuts(w, t, [[-9, 'L', [.0, 1.42, 4.7 - .10 * t], [.0, 1.56, 0], 42, [4.9, 90, 5]], [b.start - .16, 'L', [.08, 1.40, -4.55 + .06 * t], [.01, 1.50, 0], 42, [4.6, 50, 6]]]) }
const s0 = (w, t, i) => { hideAll(w, null); two(w, t, i, w.T, w.kb, 'T', CRIT, w.G, w.bb, 'G', GAR) }
const s9 = (w, t, i) => { hideAll(w, w.T, w.G, w.kb, w.bb); two(w, t, i, w.h, w.b1, 'H', { n: 5, lid: .40, brow: [0, 0] }, w.f, w.b2, 'L', { n: 6, lid: .42, brow: [0, 0] }, { yB: 1.0 }) }

// ================= out there. They paddle, the wave grows with every cut
const HS = [1.7, 4.2, 15, 34]
const out = n => w => { const p = w.P = stage(w, 5); w.scene.fog = null; w.se = sea(p, { z0: 60, ...DAY }); shoreB(p); cloud(p, 26, 24, -120, 1.5); cloud(p, -44, 32, -130, 1.9); cloud(p, -16, 17, 90, 1.2); cloud(p, 20, 24, 95, 1.5); w.wetsuit(w.T, '#22303c'); w.wt = wetSkin(w, w.T); w.d = dale(); p.add(w.d.root); w.temp.push(w.d.root); w.d.cord.visible = false; w.kb = kevin(1); w.bb = sponge(); w.nb = newBoard('#ff8a1f'); w.nb.tg.visible = false; p.add(w.kb, w.bb, w.nb); const H = HS[n]; w.wl = wall(p, { H, L: [3, 5.4, 15, 30][n], W: [30, 44, 90, 170][n] }); w.rg = rings(p, 8); w.fo = many(p, 420, M('#ffffff', .6, { emissive: '#ffffff', emissiveIntensity: .32 }), 8); w.ra = many(p, 200, M('#eafcff', .2, { emissive: '#bfeaf5', emissiveIntensity: .25 }), 6); w.ra.put(() => 0) }
const crawl = (p, k = 1) => [0, 1].map(q => [1.70 + 1.35 * k * sin(p + q * PI), .30, .55 - .35 * k * sin(p + q * PI + .8), .2])
const X_ = { T: -.55, G: .52, D: 1.42 }, Z_ = { T: 0, G: .15, D: .75 }, FR = { T: 7.5, G: 3.6, D: 9.5 }
// pd: 1 they paddle, 0 they have stopped. K: where they look
const crew = (w, t, i, pd, o = {}) => { water_(w, t); const R = []; for (const [k, f, b, C, id] of [['T', w.T, w.kb, CRIT, 'T'], ['G', w.G, w.bb, GAR, 'G'], ['D', w.d, w.nb, DL, 'Z']]) { const q = o[k] || {}, ph = t * FR[k] + (k === 'D' ? 1 : 0), st = k === 'G' ? [[1.55, .22, 1.0, .2], [1.55, .22, 1.0, .2]] : [[1.62, .3, 1.15, .3], [1.62, .3, 1.15, .3]], cr = k === 'G' ? st : crawl(ph), y = .04 + (o.lift || 0) + .035 * sin(t * 2.2 + X_[k] * 3); f.root.visible = b.visible = true; lies(f, b, t, { ...C, x: X_[k], y, z: Z_[k], yaw: PI + (q.yaw || 0), pit: q.pit ?? 1.02, kick: (k === 'G' ? .40 : .18) * pd, roll: .08 * pd * sin(ph), arms: [mixA(st[0], cr[0], pd), mixA(st[1], cr[1], pd)], say: i ? [i, id] : null, K: [[-9, 0, 0]], ...q }); R.push([X_[k], Z_[k], ph, k]) } w.wt.run(t); w.rg.set(t, R.map(([x, z], n) => [x, .2 * n, .34, .8]))
  w.fo.put(n => { const [x, z, ph, k] = R[n % 3], m = n >> 2, u = mod(hs(n) + t * (1.8 + .7 * hs(n + 1)), 1), sd = m % 2 ? 1 : -1; if (pd < .05 || n > 300) return 0; if (m < 34 && k !== 'G') return [x + sd * (.38 + .2 * hs(n + 3)), .04 + (1.3 + 1.4 * hs(n + 2)) * u * (1 - u), z - .72 + .5 * u, (.012 + .030 * hs(n + 5)) * (1 - .5 * u) * pd]; return [x + (hs(n + 3) - .5) * (.42 + .4 * u), .05 + (k === 'G' ? 3.0 : 1.6) * u * (1 - u) * hs(n + 2), z + 1.05 + 1.1 * u, (.016 + .042 * hs(n + 5)) * (1 - .5 * u) * pd] }) }
const water_ = (w, t) => { w.cam.near = .05; w.cam.far = 700; w.se.material.uniforms.t.value = t }
const eyesUp = (f, p) => f.eyes.forEach(q => { q.rotation.x = p })
const UPL = f => ({ K: [[-9, 0, f]] })
// "Three."
const s1 = (w, t, i) => { const [a] = i.L, c = a.start - .34; w.wl.go(t + 2, 4.6, -10 + 1.1 * t, 1); crew(w, t, i, 1, { T: { K: [[-9, .02, -.02], [c, .0, .24]], lid: .44 }, G: { K: [[-9, 0, 0]] } }); cuts(w, t, [[-9, 'L', [.15, .92, 4.1 - .2 * t], [.10, 1.05, -4], 48, [5, 90, 5]], [c, 'L', [X_.T + .12, .66, -2.55], [X_.T + .02, .90, 0], 40, [2.1, 40, 6]]]) }
// "Five."
const s2 = (w, t, i) => { const [a] = i.L, c = a.start - .34; w.wl.go(t + 5, 3.6, -15 + 1.6 * t, 1); crew(w, t + 4, i, mix(1, .25, ramp(t, c, a.end)), { T: { K: [[-9, 0, -.06]], lid: .34, brow: [.02, .02], say: null }, G: { K: [[-9, 0, -.05]] } }); if (t >= c) { lies(w.T, w.kb, t, { ...CRIT, x: X_.T, y: .05, z: 0, yaw: PI, pit: 1.02, say: [i, 'T'], K: [[-9, .0, .22], [a.end + .02, .0, .02]], lid: .28, brow: [.02, .03] }); eyesUp(w.T, -.42 * ramp(t, a.end + .02, a.end + .25)) } cuts(w, t, [[-9, 'L', [.10, .80, 4.0 - .2 * t], [.10, 1.62, -6], 52, [5, 90, 5]], [c, 'L', [X_.T - .10, .62, -2.35], [X_.T + .02, .94, 0], 40, [1.8, 40, 6]]]) }
// "It's getting dark."
const s3 = (w, t, i) => { const [a] = i.L; w.wl.go(t + 8, 2.6, -30 + 1.5 * t, 1); const look = { K: [[-9, .0, -.10], [a.start - .4, .0, -.34], [a.end + .15, .0, -.60]] }; crew(w, t + 8, i, 0, { T: { ...look, say: null, lid: .22, brow: [.04, .04] }, G: { ...look, say: null, lid: .28 }, D: { say: null, K: [[-9, .0, -.10], [a.start - .5, .0, -.62]], lid: .04 } }); lies(w.d, w.nb, t, { ...DL, x: X_.D - .10, y: .05, z: Z_.D - .3, yaw: PI, pit: 1.02, say: [i, 'Z'], K: [[-9, .0, -.10], [a.start - .5, .10, -.50]], lid: .06, brow: [.03, .05] }); cuts(w, t, [[-9, 'L', [.44, .84, -7.3 + .08 * t], [.44, .92, 0], 39, [7.4, 90, 5]]]) }
// "From the beach it was two feet."
const rain = (w, t, x, k = 1) => w.ra.put(n => { const u = mod(hs(n) + t * (1.5 + hs(n + 1)), 1); return n < 200 * k ? [x + (hs(n + 2) - .5) * 2.4, 2.6 - 2.7 * u, -.2 + (hs(n + 3) - .7) * 1.8, .006, .020, .006] : 0 })
const s4 = (w, t, i) => { const [a] = i.L; w.wl.go(t + 11, 1.9, -28, 1); crew(w, t + 12, i, 0, { G: { K: [[-9, .10, -.40]], say: null } }); lies(w.T, w.kb, t, { ...CRIT, x: X_.T, y: .05, z: 0, yaw: PI, pit: 1.02, say: [i, 'T'], K: [[-9, .0, -.16], [a.start - .16, -.28, .20], [a.end + .10, .0, -.10]], lid: .14, brow: [.02, .06] }); eyesUp(w.T, -.45 * (1 - hump(t, a.start - .16, a.end + .10, .2))); rain(w, t, X_.T, .6); cuts(w, t, [[-9, 'L', [X_.T + .20, .52, -2.30 + .05 * t], [X_.T + .04, .94, 0], 40, [1.8, 40, 6]]]) }
// "Whose feet?"
const s5 = (w, t, i) => { const [a] = i.L; w.wl.go(t + 14, 1.4, -26, 1); crew(w, t + 15, i, 0, { T: { K: [[-9, .0, -.46]], say: null, lid: .16 } }); lies(w.G, w.bb, t, { ...GAR, x: X_.G, y: .05, z: .15, yaw: PI, pit: 1.02, say: [i, 'G'], K: [[-9, .0, -.44], [a.start - .20, .30, -.10], [a.end + .20, .0, -.55]], lid: .40 }); rain(w, t, X_.G, 1); cuts(w, t, [[-9, 'L', [X_.G - .14, .36, -1.95 + .05 * t], [X_.G + .0, .78, 0], 40, [1.5, 40, 6]]]) }
// nobody says anything
const s6 = (w, t) => { w.wl.go(t + 17, mix(2.4, .15, ease(clamp(t / 2.0))), -38 + 5.5 * t, 1); crew(w, t + 18, 0, 0, { T: UPL(-.6), G: UPL(-.6), D: UPL(-.6) }); rain(w, t, 0, 1); cuts(w, t, [[-9, 'L', [.35, 1.0 - .1 * t, 6.6 + .5 * t], [.30, 5.4 + 1.2 * t, -6], 66, [7, 400, 4]]]) }

const base = (k = .5) => (g, t, i, w) => { if (k) float(w, t, k); if (w.sf) soft(g, w, ...w.sf); glass(g, .6) }
// the shadow of the wave falls on them. f(t, i): 0..1
const dark = (f, k = .7) => (g, t, i, w) => { base(k)(g, t, i, w); const d = f(t, i); if (d <= 0) return; g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = d; g.fillStyle = '#5a86a4'; g.fillRect(0, 0, 1080, 1920); g.restore() }
const S = o => ({ music: null, set: 'none', time: 'sho', sea: 0, freecam: true, cam: [[0, 1, 5], [0, 1, 0], 44], push: 0, punch: 0, pre: 0, post: 0, subY: 1480, lines: [], sfx: [], over: base(), init: w => land(w, 0), ...o })
const DD = 'dead dry, flat, quiet, clear', GG = 'bone dry, flat, no emotion at all, matter of fact, clear', Z = 'friendly, calm, polite, sincerely happy, completely serious, not a trace of irony, '
export default {
  nr: 149, tight: true, loop: true, end: false, kind: 'meme', angle: 'relatable', feel: 'boring -> three -> five -> it gets dark -> whose feet? -> boring',
  hook: '', title: 'It looks small from the beach', caption: 'Send this to somebody who says it is only two feet.', comment: 'Two feet. Boring.', tags: ['#surfing', '#bigwave', '#surfhumor'], tag: '',
  shots: [
    S({ pre: .45, post: .42, time: 'sho', tick: s0, lines: [['T', 'Two feet.', { act: 'bored, dry, like an expert, clear', speed: 1, feel: .3 }], ['G', 'Boring.', { act: GG, speed: .97, feel: .15, beat: .40 }]] }),
    S({ pre: 1.15, post: .10, init: out(0), tick: s1, lines: [['T', 'Three.', { act: DD, speed: 1, feel: .25 }]] }),
    S({ pre: 1.15, post: .30, init: out(1), tick: s2, lines: [['T', 'Five.', { act: 'small, worried, dry, clear', speed: 1, feel: .4 }]] }),
    S({ pre: .95, post: .75, init: out(2), time: 'shoB', tick: s3, over: dark((t, i) => .74 * ramp(t, .15, .95)), lines: [['Z', "It's getting dark.", { act: Z + 'surprised, clear', speed: 1, feel: .4 }]] }),
    S({ pre: .60, post: .25, init: out(2), time: 'shoB', tick: s4, over: dark(() => .74), lines: [['T', 'From the beach it was two feet.', { act: DD, speed: 1, feel: .3 }]] }),
    S({ pre: .40, post: .65, init: out(2), time: 'shoB', tick: s5, over: dark(() => .82), lines: [['G', 'Whose feet?', { act: GG, speed: .97, feel: .15 }]] }),
    S({ min: 1.95, init: out(3), tick: s6, over: dark(t => .75, 1.2) }),
    S({ pre: 1.0, post: .55, init: w => land(w, 1), tick: s9, lines: [['H', 'Two feet.', { act: 'relaxed, bored, clear', speed: 1, feel: .3 }], ['L', 'Boring.', { act: 'bored, dry, clear', speed: 1, feel: .3, beat: .35 }]] }),
  ],
}
