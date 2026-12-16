# How to write an episode

One file in `episodes/`, 40 to 60 seconds, 12 to 19 shots. Use the five existing ones as templates.

## The story
1. First second: the problem is already on screen.
2. Stakes rise every 5 to 8 seconds. Plant one small detail early (a wallet, a step, a key).
3. Pay the detail off in the twist. Puns are welcome, explained puns are not.
4. Brody loses, Gary was right all along, "Yesterday was better." Then one last button.
5. Dry and friendly. No real people, brands or clubs.

**Brody Barrels:** picked the name himself, has never been in a barrel, has a theory for everything, owns a beginner card.
**Gary:** boogieboarder, never takes off his fins, knows everyone. Wife Linda, one kid.
**Steve:** gull, wears a fedora, runs things. Also: a polite shark.

## The file
Each shot: `set` (strand, parkplatz), `time` (tag, grau, abend, nacht, morgen), `cam` [[position], [target], angle], optional `cam2` to move there, `push` (slow zoom), `pre`/`post` (pauses), `min` (length), `lines`, `sfx`, `music` (tense, western, chase, sweet, surf, none; runs on until the next one), `big` (caption), `subY` (subtitle height), `init`, `tick`, `over`.

Lines: `['T', 'Subtitle', { say: 'spoken text', speed: 1, gap: .25, muffle: .5 }]`. Voices: T Brody, G Gary, M gull, S shark, L Linda, C kid, K crab, X crowd.

Figures and basic props are in `web/world.js`, the rest of the cast in `web/more.js`, sounds and music in `make.py`.

`python preview.py NAME` draws one picture per shot, `python make.py NAME` films it, `make.retake("NAME", [3, 7])` re-films single shots.

## From season 2 on (number 6 and up)
Read `SERIES.md` first. Places and travel props are in `web/travel.js`.
- `place` per episode or shot: none, `portugal`, `island`, `iceland`. Call `w.scenery()` in `init` for palms, lighthouse or mountains.
- More times of day: tropen, gold, polar, polarnacht, sturm, drinnen. More music: island, sneaky, epic, dream.
- `wipe: 1` on a shot washes the old place away and the new one in. Use it only when place or time changes.
- `tag` is the small line at the very end.
- Figures gesture by themselves while they talk, as long as their hands are free.
- Two people next to each other need about 2.5 m of picture width. Check with `python preview.py NAME`.
