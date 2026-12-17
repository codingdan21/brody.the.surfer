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

## Memes (kind: 'meme')
Short films, 9 to 15 seconds. Numbers from 101 up, file names start with `m-`.
- `meme: 'text'` on the episode (stays all the time) or on a shot (changes). No title, no end line.
- Heads must stay below the banner: aim the camera at y 1.7 (`[[0, 2.05, 12.9], [.02, 1.7, 4.5], 32]`).
- One joke, two or three shots, the last line at most three words. End in silence for about 1.3 seconds, so it loops.
- Formats that work: "How I think / how I actually", "Things every X has heard", "POV: ...", a list that gets worse, an interview with one wrong answer.
- Seasonal ones have to get the number of the right Wednesday or Friday (`config.json`).

## New fields
`comment` (first comment under the post, a real question), `kind` (`story` or `meme`). Lengths: see the length test in `WEEKLY.md`.

## New people and things (web/travel.js)
`dude({ base, skin, lid, hair, suit, bun, goatee, bald, beard, scale, name })` makes a new person. `w.wetsuit()`, `w.frost(f, n)`, `w.pool(text)`.
Props: signpost(text), page(lines), monument, bush, bucket, card(text), mike, contract, podium, trophy, aurora (tick), steam (tick), icicle, barrel (tick).

## Filming without using GitHub minutes
`film.sh` (in the repo) films on the computer where Claude works and puts the finished film on the shelf. About 0.55 seconds per frame there, about 1.7 on GitHub. A private repository has a monthly limit of free minutes, and posting needs them too. So: film there whenever possible, GitHub is the reserve.
