## 2026-12-23, "Size S" (m-wetsuit-s, 35 s, finished film, goes out 24 Dec)
Gut: "Who is 'he'? The fat one?"
Verdict: SHOW THE OWNER, but in the new cut below. The version in fertig/ should not go out as it is.
What stays: "...What size?" (24.8) and "Refunds: twenty euros." (32.1). Dry, wrong, complete logic. More of that.
Biggest problem: 0.0 to 4.4. "He bought his wetsuit online. Size S." is said over a picture of Brody and Gary. Gary is round, wears a tight pink suit, and Brody's hand points at him from 2.5. So a stranger thinks the joke is Gary. The man it is about walks in at 4.7, after the swipe decision.
Times ten:
1. The man first. Swap the first two shots. Frame 1 is the man himself, first words "It was on SALE, bro-dude!", label next to his face: "Man: L. / Wetsuit: S." The label says what the picture does not show (see list B, 1).
2. It becomes a loop. Last line "Refunds: twenty euros." runs straight into "It was on SALE, bro-dude!". For that the tail after the last word must go (33.9 to 35.1).
3. The boom comes back. Vine boom on "sausage in cling film", and the same boom when Gary IS the sausage ("...It's fine."). Today the second boom sits on "Ten euros" (24.5), where there is no joke, and runs into Gary's question.
Throw out: the penguin shot, 13.6 to 17.5. From 7.0 to 17.5 four heads talk in a row and nothing happens. It is the second comparison after the sausage, and it describes a walk nobody sees. Without it "I can't feel my legs." cuts straight to "On three!". Also out: rimshot (17.1), trombone (34.1), slide whistle at the snap, "dun" (28.5): they tell people when to laugh.
Who sends it to whom: to the friend who gets a wetsuit for Christmas, with the words "...it's fine". Send moment: Gary in the black suit (30.0 today, 26.0 in the new cut).
Bet after 7 days (new cut): Instagram shares per 1,000 views 1.6, skipped 23 %; YouTube likes per 1,000 views 6.0

### A. Tomorrow, no filming, in order of value
Seconds = the film as it is now. I ran all of this in a throwaway copy: it works with tools/tight.py unchanged, 35.1 s -> 30.9 s, and the speech model still understands every line when tested shot by shot, except Steve's "S.", which it hears as "Yes." (in the old cut too: the subtitle has to carry it). I cannot hear: somebody must listen to the first two seconds (his squeezed voice is now the first thing people hear), the airhorn and the crickets.
1. Swap shots 0 and 1, in episodes/m-wetsuit-s.js and in long/m-wetsuit-s.mp4 (frames 168-291 first, then 0-167, then the rest). Label on frames 168-291: white boxes as in banner(), two lines, centre x 275, top y 470, left of his face.
2. Take out shot 4, the penguin (long: frames 553-687; and its two lines in the .js). The owner praised the dry lines of this film on 22 Dec, so this one is his call. If he wants it back: same cut with the penguin = about 35 s.
3. End: post 1.0 -> 0.45, no trombone, the cash register stays.
4. The silent second before "...I'll take it." (26.9 to 27.8) gets the crickets. The crickets at 13.0 go: at -33 to -41 dB against voices around -12 they were only dead air.
5. Sounds, one per joke: cash register on every price ("to save money", "Ten euros", "twenty euros"), boom on both sausages, airhorn when he is free (21.0).
Entry for tools/cuts.json after steps 1 and 2 (numbers = new shot order):
```
"m-wetsuit-s": {
 "0": {"pre": 0.35, "post": 0.1, "mute": ["kaching"]},
 "1": {"beats": {"1": 0.25}, "post": 0.3, "mute": ["crickets"], "sfx": [{"n": "kaching", "after": 1, "at": 0, "vol": 0.7}]},
 "2": {"post": 0.08},
 "3": {"pre": 0.6, "post": 0.1, "mute": ["crickets"]},
 "4": {"beats": {"1": 0.22}, "post": 1.6, "mute": ["slide_up"], "sfx": [{"n": "airhorn", "after": 1, "at": 0.4, "vol": 0.8}]},
 "5": {"pre": 0.75, "post": 0.2, "mute": ["vineboom"], "sfx": [{"n": "kaching", "after": 0, "at": 0, "vol": 0.6}]},
 "6": {"pre": 0.35},
 "7": {"pre": 0.12, "post": 0.15},
 "8": {"pre": 0.8, "post": 0.3, "mute": ["dun"], "sfx": [{"n": "crickets", "at": 0.0, "vol": 1.5}]},
 "9": {"pre": 1.0, "post": 0.55, "sfx": [{"n": "vineboom", "after": 0, "at": 0, "vol": 0.6}]},
 "10": {"pre": 0.35, "post": 0.45, "mute": ["trombone"]}
}
```
Pauses left, each one a joke: boom on his silent face (9.9 to 10.5), Gary and the crickets (23.1 to 23.9), after "...It's fine." (27.5 to 28.4).

### Texts
**Instagram** (shares, profile)
- Caption: “...It's fine.” Send this to whoever gets a wetsuit for Christmas. Before they cut the label off. 🎁
- First comment: Same man who gave Brody's board a tiny ding on Tuesday. Same gull who sold the fin. It's all on our profile. 🎩

**YouTube** (likes)
- Title: Man: L. Wetsuit: S.
- Description: He walks like a penguin carrying shopping bags. 🐧 But it was on sale.
- First comment: Likes are free. Refunds are twenty euros. (Steve) 🎩

Out: "Tag the friend who buys everything on sale 👇". It is begging without a joke, and any page could have written it.
Time: why the evening? Presents in Germany are opened on the 24th in the evening, so the film is useful before that. The last film went out today at 20:03, the 12-hour rule is over at 08:03. My proposal: around noon. The numbers say nothing about times yet ("too early").

### B. Needs a new filming, does not hold up tomorrow
1. The suit is not too small. We see a slim man in a black shirt that fits. Belly out, sleeves end at the elbow, zip about to burst, squeezed legs. This is the real reason why the label is needed.
2. The penguin walk: he waddles past behind Gary while Gary describes it. Then the line comes back in.
3. "Plan B:" covers the man's eyes from 17.5 to 22.3, exactly while he is being pulled apart.
4. "One minute later" (29.1 to 32.1): Gary's hand is cut off at the edge, and the man stands next to him outside the picture. He belongs in it, proud, in Gary's pink suit.
5. LOCALS ONLY is cut off in all three Steve shots.
6. 0.5 to 2.4: banner and subtitle say the same sentence twice.
7. The detail nobody had to do is missing. Steve's post is empty. Tuesday's fin should hang there, "10 €", without a word.

### Against ourselves
- STUDIO.md says 35 to 70 s, this cut is 31 s. The film with the most shares so far is 23 s long (It Was This Big, 3.0 per 1,000), but that is one film and six shares. No proof, just no reason to keep four weak seconds for a rule.
- The bet is about 3 to 5 shares at the usual 2,000 to 3,000 views. One friend more or less moves it.
- Against today's standard (complex, graphic) this is a good film of the old kind, not a benchmark. The film is told, not shown.
