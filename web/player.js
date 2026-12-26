// Plays one episode frame by frame. make.py decides the timing from the real length of the voices.
import { World, reseed, ease, mix, clamp } from './world.js'
import './more.js'
import './travel.js'
const W = 1080, H = 1920, FPS = 30
const out = document.createElement('canvas'); out.width = W; out.height = H; document.body.append(out)
const g = out.getContext('2d')
let w, ep, plan, cur = -1, starts

window.load = async name => {
  await document.fonts.load('80px Lilita'); await document.fonts.load('700 60px Fredoka')
  ep = (await import(`/episodes/${name}.js`)).default
  return { nr: ep.nr, title: ep.title, caption: ep.caption, kind: ep.kind || 'story', comment: ep.comment || '', angle: ep.angle || '', hook: ep.hook || '', feel: ep.feel || '', look: ep.look || '', markY: ep.markY || 0, loop: !!ep.loop, tags: ep.tags || [], shots: ep.shots.map(s => ({ ...s, init: 0, tick: 0, lines: (s.lines || []).map(([who, text, o]) => ({ who, text: text.replaceAll('*', ''), ...o })) })) }
}
window.start = p => { plan = p; reseed(ep.nr); { const z = window.SMALL || 1; w = new World(W * z, H * z) } let t = 0; starts = plan.map(s => { const a = t; t += s.frames; return a }); cur = -1; return t }

function wrap(text, max) { const r = ['']; for (const x of text.split(' ')) { const t = (r.at(-1) + ' ' + x).trim(); if (g.measureText(t).width > max && r.at(-1)) r.push(x); else r[r.length - 1] = t } return r }
function words(lines, y, size, font, fill, tilt = 0, pop = 1, gap = 1.12, stroke = .2) {
  g.save(); g.translate(W / 2, y); g.rotate(tilt); g.scale(pop, pop); g.font = font.replace('#', size); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'
  lines.forEach((l, i) => { const yy = (i - (lines.length - 1) / 2) * size * gap; g.lineWidth = size * stroke; g.strokeStyle = '#10212e'; g.strokeText(l, 0, yy + size * .03); g.fillStyle = fill; g.fillText(l, 0, yy) }); g.restore()
}
const INK = { T: '#7df3e6', G: '#ffe14d', M: '#ff9d7a', K: '#ffab91', S: '#9fd0ff', L: '#d7a6ff', C: '#ff9fd0', X: '#ffe14d', A: '#ff8fa3', F: '#b8e986', R: '#ffa63d', E: '#ff7566', J: '#cdb8ff', W: '#ff8f8f' }
function caption(l, k, y, cap) {  // cap: [1, 4] = how many words stand together, only where the automatic split looks wrong
  const ws = l.text.split(' '), len = ws.map(x => x.length + 1.6 + (/[.,?!]$/.test(x) ? 3 : 0)), all = len.reduce((a, b) => a + b); let acc = 0, now = ws.length - 1
  for (let i = 0; i < ws.length; i++) { acc += len[i] / all; if (k < acc) { now = i; break } }
  const groups = [[]]; ws.forEach((x, i) => { const c = groups.at(-1); c.push(i); if (/[.?!,]$/.test(x) && i < ws.length - 1 && (c.length > 1 || /[.?!]$/.test(x)) || c.length >= 4 && ws.length - i > 2) groups.push([]) })
  if (cap) { groups.length = 0; let a = 0; for (const n of cap) { groups.push(ws.map((_, i) => i).slice(a, a + n)); a += n } }
  const c = groups.find(c => c.includes(now)), F = 84; g.save(); g.font = `${F}px Lilita`; g.textBaseline = 'middle'; g.lineJoin = 'round'
  const rows = [[]]; let x = 0; for (const i of c) { const w = g.measureText(ws[i].toUpperCase()).width; if (x + w > (cap ? 985 : 900) && rows.at(-1).length) { rows.push([]); x = 0 } rows.at(-1).push([i, w]); x += w + 24 }
  rows.forEach((r, n) => { let x = W / 2 - (r.reduce((a, b) => a + b[1], 0) + 24 * (r.length - 1)) / 2; for (const [i, w] of r) { const on = i === now, yy = y + n * F * 1.12; g.save(); g.translate(x + w / 2, yy); if (on) g.scale(1.08, 1.08); g.textAlign = 'center'; g.lineWidth = 20; g.strokeStyle = '#10212e'; g.strokeText(ws[i].toUpperCase(), 0, 3); g.fillStyle = on ? INK[l.who] || '#ffc7a0' : '#fff'; g.fillText(ws[i].toUpperCase(), 0, 0); g.restore(); x += w + 24 } }); g.restore()
}
function wash(g, k) { // k 0..1 covers the picture, 1..2 uncovers it
  g.save(); const x = k <= 1 ? -1300 + k * 1300 : (k - 1) * 1500; g.translate(x, 0)
  const blob = (c, d) => { g.fillStyle = c; g.beginPath(); g.moveTo(-400, -50); if (k <= 1) { g.lineTo(1080 + d, -50); for (let y = 0; y <= 1970; y += 110) g.quadraticCurveTo(1230 + d + (y / 110 % 2 ? 70 : 0), y - 55, 1100 + d + Math.sin(y * .02) * 50, y); g.lineTo(-400, 1970) } else { g.lineTo(1500, -50); g.lineTo(1500, 1970); for (let y = 1970; y >= 0; y -= 110) g.quadraticCurveTo(-190 - d + (y / 110 % 2 ? 60 : 0), y - 55, -60 - d + Math.sin(y * .02) * 50, y) } g.fill() }
  blob('#ffffff', 60); blob('#7df3e6', 0); blob('#1b98a6', -70); g.restore()
}
// the line on top that makes it a meme: stays the whole time (or per shot)
function banner(text, t, alpha = 1) {
  g.save(); g.globalAlpha = alpha; g.font = '700 62px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; const L = text.split('\n').flatMap(l => wrap(l, 820)), h = 80, y0 = 290, k = Math.min(1, .86 + t * 1.6)
  g.translate(W / 2, y0 + L.length * h / 2); g.scale(k, k); g.translate(-W / 2, -y0 - L.length * h / 2)
  g.fillStyle = '#ffffff'; L.forEach((l, i) => { const w = g.measureText(l).width + 64; g.beginPath(); g.roundRect(W / 2 - w / 2, y0 + i * h - 6, w, h + 12, 24); g.fill() }); g.fillStyle = '#10212e'; L.forEach((l, i) => g.fillText(l, W / 2, y0 + i * h + h / 2 + 3)); g.restore()
}
window.frame = i => {
  let n = starts.findLastIndex(a => a <= i); window.__fr = { i, n }; const s = ep.shots[n], p = plan[n], f = i - starts[n], t = f / FPS, dt = 1 / FPS, T = i / FPS
  const info = { dur: p.frames / FPS, L: p.lines, k: t / (p.frames / FPS), go: (a, b) => ease((t - a) / (b - a)) }
  const step = (t, dt) => {
    const amp = { T: 0, G: 0 }; for (const l of p.lines) { const e = Math.floor((t - l.start) * FPS); if (e >= 0 && e < l.env.length) amp[l.who] = l.env[e] }
    s.tick?.(w, t, info); w.T.update(T + t * 0, dt, amp.T); w.G.update(T + 3, dt, amp.G); w.extras.forEach((f, q) => f.update(T + q * 1.7, dt, amp[f.name] || 0)); for (const q in w.say) w.say[q].talk(amp[q] || 0); w.update(T, dt * (s.rate?.(t) ?? 1))  // s.rate: slow motion for spray and bits
  }
  if (n !== cur) { cur = n; reseed(ep.nr * 100 + n); w.reset(); w.T.lively = w.G.lively = ep.nr > 5; w.place(s.place || ep.place); w.set(s.set || 'strand'); w.time(s.time || 'tag'); w.shadow = s.shadow; s.init?.(w, info); const a = s.cam; w.view(a[0], a[1], a[2]); for (let q = 0; q < 12; q++) { w.T.update(T, .1, 0); w.G.update(T + 3, .1, 0) } }
  step(t, dt)
  const a = s.cam, b = s.cam2, k = ease(info.k), sh = s.shake?.(t) || 0
  const push = s.push ?? .07, punch = Math.exp(-t * 14) * (s.punch ?? .05); const pull = v => v.map((c, q) => c + (a[1][q] - c) * (push * k - punch))
  if (!s.freecam) w.view((b ? a[0].map((v, q) => mix(v, b[0][q], k)) : pull(a[0]).map((v, q) => v + Math.sin(T * (1.1 + q * .3)) * .006 + Math.sin(T * 61 + q) * sh)).map((v, q) => (s.look || ep.look) === 'vlog' ? v + Math.sin(T * (1.7 + q * .6) + q) * .035 + Math.sin(T * (4.3 + q) + q * 2) * .012 : v), b ? a[1].map((v, q) => mix(v, b[1][q], k)) : a[1], b ? mix(a[2], b[2], k) : a[2])
  w.render(); g.drawImage(w.r.domElement, 0, 0, W, H)
  if ((s.look || ep.look) === 'vlog') { // phone-camera look: warm grade, soft vignette
    g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(255,190,120,.35)'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'
    const v = g.createRadialGradient(W / 2, H * .45, H * .25, W / 2, H * .5, H * .75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(10,5,0,.5)'); g.fillStyle = v; g.fillRect(0, 0, W, H); g.restore() }
  s.over?.(g, t, info, w)
  // a foam wave washes one place away and the next one in
  if (s.wipe && f < 10) wash(g, 1 + f / 10); else if (ep.shots[n + 1]?.wipe && p.frames - f <= 9) wash(g, 1 - (p.frames - f) / 9)
  const bn = s.meme ?? ep.meme; if (bn) banner(bn, s.meme && n ? t : T)
  else if (ep.hook && T < 3.4) banner(ep.hook, T, T > 3.1 ? (3.4 - T) / .3 : 1) // the opening promise, from the very first frame
  else if (ep.kind !== 'meme' && !ep.hook && T < 1.9) { const q = T < .25 ? 0.6 + 2.2 * T + Math.sin(T * 12.5) * .12 : T > 1.75 ? 1 - (T - 1.75) * 5 : 1; g.font = '132px Lilita'; words(wrap(ep.title.toUpperCase(), 900), 345, 132, '#px Lilita', '#7df3e6', -.045, q, 1.0, .24) }
  else if (s.big && t < 1.7) words((g.font = '112px Lilita', s.big.split('\n').flatMap(l => wrap(l, 930))), 345, 112, '#px Lilita', '#fff', -.03, Math.min(1, .7 + t * 1.6), 1.05, .22)
  for (const [q, l] of p.lines.entries()) if (t >= l.start - .03 && t < Math.min(l.end + .3, (p.lines[q + 1]?.start ?? 99) - .03)) caption(l, clamp((t - l.start) / (l.end - l.start)), s.subY || 1390, s.lines?.[q]?.[2]?.cap)
  if (i >= plan.reduce((a, s) => a + s.frames, 0) - 24 && ep.tag && ep.end !== false && ep.kind !== 'meme') { g.globalAlpha = .9; words([ep.tag], 560, 46, '#px Lilita', '#fff'); g.globalAlpha = 1 }  // upper third: the bottom is under Instagram's caption
  return out.toDataURL('image/jpeg', .93)
}
