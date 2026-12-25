# Without Upload-Post: how we get out when we want to (25 Dec 2026)

Owner, 25 Dec, 13:34: "We can keep upload post for now since we pay for a membership there. But please work on a way to be independent of upload post for the future."

**Today:** everything goes through Upload-Post, automatically. Nothing changes until he says so.

## The switch
config.json, `route`: one word per platform, `upload-post`, `vidiq` or `off`. post.py refuses every platform that is not on `upload-post`, vidiq.py only takes the ones on `vidiq`. So a film can never go out both ways. Rehearsed on 25 Dec without posting: 7 days, 11 drafts, switch there and back.

## Way 2: vidIQ (ready)
Already connected to all three accounts, posting costs no credits, up to a year ahead.
1. Change `route`, push. Check that nothing is still waiting at Upload-Post for these days (status.txt).
2. `python3 vidiq.py 7` prints one draft per film: link for vidiq_video_upload, text and settings for vidiq_social_post_draft_create.
3. Show him the week, publish after his yes (one yes for the week).
4. `python3 vidiq.py --done FILM PLATFORM YYYY-MM-DDTHH:MM POSTID` for each one.

| | Upload-Post | vidIQ |
|---|---|---|
| Goes out without anybody | yes | no: Claude lines up a week, he says yes once |
| First comment (Gary's jokes) | automatic | by hand in the app |
| Song from TikTok's library | yes | no: the song has to be in the film |
| Song from Instagram's library | no | no |
| Numbers every day | yes | YouTube free with our own key; Instagram and TikTok cost credits (10 per look) |
| Trial reels | yes | yes |

Not tested yet: a real post to TikTok through vidIQ (Instagram and YouTube worked with the tax film on 23 Dec).

## Way 3: our own line, no service in between (not built)
- **YouTube:** possible. Since 2 Nov 2026 films uploaded by one's own small program are no longer locked to private. Needs from him once: a Google Cloud project and one login. Scheduling and first comments work there.
- **Instagram:** possible for one's own account without Meta's review. Needs from him once: a Meta developer app and one login, renewed about every 60 days. No scheduling: our program has to run at the minute, and GitHub's timers are often hours late, so a better clock is needed too.
- **TikTok:** not possible. Programs that TikTok has not audited may only post privately, and it does not audit programs for personal use. TikTok always needs a service.
Worth it only if vidIQ disappoints: he wants it uncomplicated.

## Looked at and no
- **Composio:** posts to Instagram, no songs, nothing that vidIQ does not have.
- **Agent Reach** (GitHub, asked by him 25 Dec, 13:41): only searches and reads (people, profiles, posts). No posting, no songs. On Instagram "experimental", works with a copy of the browser login, and its own readme recommends a second account because Instagram may restrict accounts that are read automatically. Not on brody.the.surfer.

## Order when the membership ends
Two weeks before: one film to TikTok through vidIQ as a test. One week before: Instagram and TikTok to `vidiq`, YouTube stays. If the week is clean: YouTube too, and the timers in post.yml and stats.yml off.
