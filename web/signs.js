// writing on things, and putting things on figures (from m-tax, 23 Dec)
import { T } from './world.js'
const V = (x, y, z) => new T.Vector3(x, y, z), M = c => new T.MeshStandardMaterial({ color: c, roughness: .6 })
// plate('MY\nBEACH', w, h, { bg, fg, edge, flat }): a sign whose text always fits
export const plate = (text, w, h, { bg = '#ffffff', fg = '#1d2126', edge = '', flat = 0 } = {}) => { const k = 420 / Math.max(w, h) * 1.6, c = document.createElement('canvas'); c.width = w * k; c.height = h * k; const g = c.getContext('2d'), L = text.split('\n'); g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height)
  if (edge) { g.strokeStyle = edge; g.lineWidth = c.height * .07; g.strokeRect(c.height * .07, c.height * .07, c.width - c.height * .14, c.height * .86) }
  let f = c.height * .8 / L.length; g.font = `${f}px Lilita`; f *= Math.min(1, c.width * .84 / Math.max(...L.map(l => g.measureText(l).width))); g.font = `${f}px Lilita`; g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; L.forEach((l, i) => g.fillText(l, c.width / 2, c.height / 2 + (i - (L.length - 1) / 2) * f * 1.05 + f * .04))
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; const m = flat ? new T.MeshBasicMaterial({ map: t, fog: false }) : new T.MeshStandardMaterial({ map: t, roughness: .85 }), side = flat ? new T.MeshBasicMaterial({ color: bg, fog: false }) : M(bg)
  const b = new T.Mesh(new T.BoxGeometry(w, h, Math.min(w, h) * .05), [side, side, side, side, m, side]); b.castShadow = !flat; return b }
// put something on the surface of a figure where the camera sees it (x, y in the world), it moves with that part and goes away with the shot
export const onto = (w, f, part, x, y, o, tilt = 0) => { f.root.updateMatrixWorld(true); const M0 = []; f.root.traverse(q => { if (q.isMesh && q.visible) M0.push(q) }); const hit = new T.Raycaster(V(x, y, 30), V(0, 0, -1)).intersectObjects(M0, false)[0]; if (!hit) return o
  const p = f[part]; o.position.copy(hit.point).add(V(0, 0, .015)); o.lookAt(hit.point.clone().add(hit.face.normal.clone().transformDirection(hit.object.matrixWorld).setY(.05).normalize())); o.rotateZ(tilt); o.updateMatrixWorld(); w.scene.add(o); p.attach(o); w.temp.push(o); return o }
