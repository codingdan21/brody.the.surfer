import { props, T, mix, ease, clamp } from '../web/world.js'
import { kid, linda } from '../web/more.js'
import { cast, dude, kevin } from '../web/travel.js'
const V = (x, y, z) => new T.Vector3(x, y, z)
const C = [[0, 2.05, 12.9], [.02, 1.7, 4.5], 32]
// Meme: two minutes of poetry, four words.
const duo = w => { w.swell = .06; w.stand(w.T, -.62, 4.6, .6).mood('proud'); w.l = w.actor(cast.clerk(), .68, 4.5, -.6); w.l.mood('normal') }
export default {
  nr: 107, kind: 'meme', place: 'portugal', title: 'So you fell off', caption: 'Tag the person who has to listen to this every evening. ❤️', comment: 'Who listens to your wave stories? Say thank you here.', meme: 'Explaining a wave to someone who does not surf:',
  shots: [
    { music: 'epic', time: 'gold', cam: C, push: .12, pre: .3, post: .2, lines: [['T', "So it's jacking up, I'm super late, I drop in backwards...", { say: "So it's jacking up, I'm super late, I drop in backwards,", speed: 1.15, gap: .08 }], ['T', 'the lip is THROWING, I see the light, I see my grandmother...', { say: 'the lip is throwing, I see the light, I see my grandmother,', speed: 1.18 }]], init: w => { w.scenery(); duo(w) }, tick: (w, t) => { w.T.look(w.l).mood(t > 3 ? 'shock' : 'proud'); w.T.want.aL = [1.4 + Math.sin(t * 5) * .9, .5, .4]; w.T.want.aR = [1.4 - Math.sin(t * 4.3) * .9, .5, .4]; w.T.want.t = [.12 * Math.sin(t * 3), 0, .12 * Math.sin(t * 2.2)]; w.l.look(w.T) } },
    { music: 'none', time: 'gold', cam: C, push: .08, pre: 1.8, post: 1.5, lines: [['D', 'So you fell off.', { speed: .95, gap: 1.0 }], ['T', '...Yes.', { say: 'Yes.', speed: .85 }]], init: duo, tick: (w, t, s) => { w.l.look(w.T); w.T.look(t > s.L[0].end + .3 && t < s.L[1].start ? V(-.4, 1.8, 12) : w.l).mood(t > s.L[0].end ? 'tired' : 'shock'); if (t < .5) { w.T.want.aL = w.T.want.aR = [2.6, .5, .3] } } },
  ],
}
