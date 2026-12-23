import { T } from '../web/world.js'
import { dude, kevin } from '../web/travel.js'
// DRAFT, 23 Dec 2026: "Nobody Here Today" (studio/scripts/m-school-day.md). Real: every spoken line, the order, the pauses and the banner. PLACEHOLDER: every picture. Not a film yet: do not film or post.
// Brody is always on the left, Gary always on the right. Silent shots are in here with their real length, so that the total is right.
// THE 13 s CLIP: shots marked CLIP (station 1 and station 3), cut straight from one to the other.
const V = (x, y, z) => new T.Vector3(x, y, z), Z = -1.5
const FIG = {  // placeholder figures: only size and colour are right
  T: (w, x) => { w.stand(w.T, x, Z).mood('proud'); w.carry(w.T, kevin(1), 'R') }, G: (w, x) => w.stand(w.G, x, Z).mood('dry'),
  E: (w, x) => { const f = w.actor(dude({ skin: '#c8553d', lid: '#a8432f', hair: '#4a3222', suit: '#d2201f', name: 'E' }), x, Z); w.wetsuit(f, '#d2201f'); f.root.scale.set(1.4, 1.08, 1.15); f.mood('proud') },   // the ski teacher: red triangle. Goggles, white goggle mark, stripe and poles come with the real shots
  J: (w, x) => { const f = w.actor(dude({ skin: '#f4c9a8', lid: '#d9a888', hair: '#c4622d', suit: '#ffd21f', name: 'J' }), x, Z); w.wetsuit(f, '#ffd21f'); f.root.scale.set(.8, .95, .8); f.mood('worried') } }   // the comedian: thin, yellow vest
const ph = (n, who, lines, o = {}) => ({ meme: `Beginners: ${n}`, music: 'none', time: 'tag', push: .02, punch: 0, pre: .3, post: .4, cam: [[.05, 1.9, who.length > 2 ? 5.6 : 3.8], [.05, 1.35, Z], 40], lines, sfx: [], ...o,
  init: w => { w.swell = .03; w.T.root.visible = who.includes('T'); w.G.root.visible = who.includes('G'); [...who].forEach((k, i) => FIG[k](w, .05 + (i - (who.length - 1) / 2) * .95)) },
  tick: w => { w.T.root.visible = who.includes('T'); w.G.root.visible = who.includes('G') } })
const quiet = (n, who, sec, o = {}) => ph(n, who, [], { pre: 0, post: 0, min: sec, ...o })
const say = (who, text, act, o) => [who, text, { act, ...o }]
// Same words + same act = the SAME recording (make.py, cbx_key). The order from the beach comes twice (4b and 8c) and has to sound the same: his feet obey the sound.
const PIZZA = () => say('E', 'Everybody, PIZZA!', 'ski instructor shouting a happy order across a whole slope, long, loud, every word clear', { say: 'Everybody, pizza!', speed: 1, feel: .8, loud: 1.2, far: 1 })
export default {
  nr: 124, tight: true, angle: 'relatable', feel: 'that is us, last August -> how many are there -> they are everywhere -> one perfect second -> he is one of them now',
  hook: 'A quiet surf with Gary', title: 'Surfing with Gary, day 1: nobody here today', tags: ['#surfschool', '#beginnersurf'],
  caption: '“There\'s still room.” “Standing room.”', comment: 'What level are you? (Gary: sea level.)',
  shots: [
    // ---- 1. car park
    ph('0', 'TG', [say('T', 'Nobody here today.', 'hugely proud, showing an empty beach to a friend who is filming, relaxed, quick', { speed: 1.02, feel: .6, loud: 1.05 })], { pre: .6, post: .3 }),   // 1a CLIP, placeholder
    ph('40', 'TG', [say('G', 'Nobody brought friends.', 'bone dry, flat, looking past him at something behind him, simply reporting', { speed: .97, feel: .15, loud: .92 })], { pre: .9, post: .4 }),   // 1b CLIP, placeholder (banner flips 0, 4, 40)
    quiet('40', 'T', 1.2),   // 1c CLIP, placeholder: he turns round, the small one closes the door
    // ---- 2. the walk
    ph('40', 'TGE', [say('G', 'Do they bite?', 'bone dry, flat, a sensible question about somebody else\'s dogs', { speed: .97, feel: .2, loud: .92 }), say('E', 'Only the short ones.', 'loud, cheerful and proud, a little out of breath because he is being pulled along, clearly spoken', { speed: 1.02, feel: .65, loud: 1.05, beat: .35 })], { pre: .7, post: .5 }),   // 2a placeholder
    // 2b is OUT (4 s too many): "You teach surfing?" "Skiing. Here, the mountain moves." First line to come back if the real voices are quicker than planned. It has no recording.
    // ---- 3. the sea
    quiet('400', 'TG', 2.4),   // 3a CLIP, placeholder: over the dune, then PAUSE 1 (1.0 s, four hundred people say sorry)
    ph('400', 'TG', [say('T', "There's still room.", 'stubbornly hopeful, nodding, trying to convince himself, quick', { speed: 1.02, feel: .5 }), say('G', 'Standing room.', 'bone dry, flat, final, like an usher at a sold-out theatre', { speed: .93, feel: .15, loud: .92, beat: .35 })], { pre: .2, post: .55 }),   // 3b CLIP ENDS HERE, placeholder
    // ---- 4. walking out over the boards
    ph('400', 'TG', [say('T', 'Easy paddle-out.', 'very pleased with himself, as if this had been his idea, relaxed', { speed: 1.02, feel: .55 }), say('G', "It's laminate.", 'bone dry, flat, a man who knows about floors', { speed: .95, feel: .15, loud: .92, beat: .35 })], { pre: .7, post: .4 }),   // 4a placeholder
    ph('400', 'TG', [PIZZA()], { pre: .45, post: 1.0 }),   // 4b placeholder: only his voice from far off. The noses turn on the long "PIZZA" (his word is the picture), the floor opens (0.4), Brody drops through (0.6)
    ph('400', 'G', [say('G', 'Tuna.', 'slow and clear, bone dry, ordering in a restaurant without looking up', { speed: .93, feel: .15, loud: .95 })], { pre: .25, post: .4 }),   // 4c placeholder
    // ---- 5. the line-up
    ph('400', 'TGE', [say('E', 'What level are you?', 'friendly and brisk, filling in a form, clearly spoken', { speed: 1.03, feel: .55 }), say('G', 'Sea level.', 'bone dry, flat, answering for somebody who is under water up to his eyes', { speed: .95, feel: .15, loud: .92, beat: .35 })], { pre: .7, post: .7 }),   // 5a placeholder: he pulls the vest over the bun
    ph('400', 'TG', [say('T', 'Busy line-up.', 'cool and dry, very pleased with his own joke, talking to a camera', { speed: 1, feel: .5 }), say('G', 'It was number four.', 'bone dry, a witness at the police station, completely sure', { speed: .95, feel: .15, loud: .92, beat: .45 })], { pre: .4, post: .65 }),   // 5b placeholder: number four puts his hands up
    // 5c is OUT (4.3 s too many, and beginners as animals was already told in 2a): the shoal, "Is that the surf school?" "Don't feed them." It has no recording.
    // ---- 6. stand up
    ph('400', 'E', [say('E', 'And now, STAND UP!', 'ski instructor giving a happy order to a whole slope, every word clear, the last two words loud and long', { say: 'And now, stand up!', speed: 1, feel: .8, loud: 1.2 })], { pre: .3, post: .05 }),   // 6a placeholder
    ph('400', 'J', [say('J', 'Is this thing on?', 'nervous young comedian in front of a completely silent room, still hopeful, clearly spoken', { speed: 1, feel: .65 })], { pre: .6, post: .4 }),   // 6b placeholder: curtain, spotlight, sinking
    ph('400', 'TG', [say('G', "He's dying out there.", 'bone dry, a theatre critic in the third row, no pity', { speed: .95, feel: .2, loud: .92 })], { pre: .4, post: .4 }),   // 6c placeholder: wide, the water reaches his hip
    // ---- 7. the visitors
    ph('4,000', 'TG', [say('T', "They're dropping in.", 'looking far up, cool, pleased with his own joke, trying to stay calm', { speed: 1.02, feel: .55 }), say('G', 'They could have called.', 'bone dry, slightly put out, a man who does not like unannounced visitors', { speed: .95, feel: .2, loud: .92, beat: .8 })], { pre: .9, post: .45 }),   // 7a placeholder: plop, plop with a cake, plop with flowers, all before Gary answers
    quiet('4,000', 'TG', 1.6),   // 7b placeholder: Gary bends down for the flowers, forty boards go over his hat, all of them into Brody
    ph('4,000', 'TG', [say('T', 'This is going south.', 'watching something fly away, dry, resigned, still proud of the joke', { speed: 1, feel: .45 }), say('G', 'Early this year.', 'bone dry, a bird watcher, mildly surprised', { speed: .95, feel: .2, loud: .92, beat: .35 })], { pre: .9, post: .45 }),   // 7c placeholder: the hedgehog honks, the boards take off in a V
    // ---- 8. the one wave
    ph('0', 'G', [say('G', 'All yours.', 'slow and clear, quiet, for once almost kind', { speed: .93, feel: .3, loud: .85 })], { pre: .8, post: .35 }),   // 8a placeholder
    quiet('0', 'T', 2.0),   // 8b placeholder: slow motion, the best picture of the film
    ph('0', 'T', [PIZZA()], { pre: .1, post: .2 }),   // 8c placeholder: his feet obey
    quiet('0', 'T', .9),   // 8d placeholder: PAUSE 2 (0.8): he is gone, the small one rides the same wave to the end
    ph('0', 'G', [say('G', 'Still tuna.', 'slow and clear, bone dry, the waiter has asked a second time', { speed: .93, feel: .15, loud: .92 })], { pre: .4, post: .4 }),   // 8e placeholder: he lays the flowers on the water
    // ---- 9. the way back
    ph('4,001', 'TE', [say('E', 'Four thousand and one. Perfekt.', 'counting the last sheep of the day, warm, deeply satisfied, clearly spoken', { say: 'Four thousand and one. Perfect.', speed: 1.03, feel: .5 }), say('T', "I'm not with them!", 'indignant and offended, in his normal speaking voice, not shouting', { speed: 1.03, feel: .65, loud: 1.1, beat: .25 }), say('E', 'Day one, they all say this.', 'kind and patient, reassuring, he has heard it a thousand times', { speed: 1.03, feel: .5, beat: .3 })], { pre: .5, post: .3 }),   // 9a placeholder
    quiet('4,001', 'G', 1.2),   // 9b placeholder: PAUSE 3 (1.2): Gary looks at the empty seat
    ph('4,002', 'TG', [say('T', 'What are you doing here?', 'surprised, low voice, secretly very happy about it', { speed: 1.02, feel: .55 }), say('G', 'Carpool.', 'slow and clear, bone dry, the most normal thing in the world', { speed: .93, feel: .15, loud: .95, beat: .45 })], { pre: .6, post: .4 }),   // 9c placeholder
    quiet('4,002', 'TG', 1.5),   // 9d placeholder: the wave in the bus
  ],
}
