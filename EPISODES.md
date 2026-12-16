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
