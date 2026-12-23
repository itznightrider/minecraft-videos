---
name: minecraft-videos
description: Plan, film, voice, edit, render and check vertical Minecraft Shorts/TikToks for CPVP Network. Use for every new video, script, hook, song choice or fix in this repo, and for setting the factory up on a new PC.
---

# Minecraft videos for CPVP Network

Talk to the user in their language, short and simple. Videos are in English. Do everything you can yourself.

- **First time on this PC** (no `local/factory.json` or no `node_modules`): follow [setup.md](setup.md).
- **Server facts, commands, prices:** [server.md](server.md). Never invent any. Check each one live before it goes into a script.

## Where things go
Only the factory is in Git. Everything about a single video stays on this PC (gitignored):
- `local/production-log.md`: videos, formats and songs used, feedback, stats, reviews. Create it if missing.
- `local/video-XX/`: script, shot list, build script
- `src/config/video-XX.engine.json`, `public/footage/`, `public/audio/`, `public/sfx/`, `out/`

Update with `git pull`. When the user confirms a new general lesson, add one line here or in `server.md` and replace what it overturns. Do not add new notes files.

## Workflow

### 1. Idea
Read `local/production-log.md`. New format **and** new song every video; keep only the quality bar. Pitch 3 different ideas and recommend one. Take three fixes from the last review plus one experiment, and show them with the script.

**Unique features only.** Ask "does nearly every server have this?" If yes, pick another topic; a good story does not save a basic feature. Rated by the server owner: good are lootdrops, Weekly Meta, `/kit` (always the Crystal kit, never Mace), the free respawn kit. Too basic: `/afk`, Sell Axe. Do not depend on events you have to wait for, unless they are already recorded.

First-person stories with a loss and a turn did best so far. Other formats that were approved: reverse-psychology list ("5 reasons you should NEVER join"), a real experiment with a live counter ("How many explosions can one free kit survive?"), and a guessing game answered only near the end ("Three facts about this server, and one is a LIE", Video 24).

Being tested (competitor Shorts with 30k-1M views do this, our own numbers are still open): the first sentence is a claim about **the server**, not the player, and the YouTube title tells the same story instead of "The best server".

### 2. Script (50-65 words, 15-18s, about 240 words a minute)
From 15 server ads the user picked as references (2026-12-23): median 16s and 249 words a minute, ours were 22s and 195. Cut every word that adds nothing; the join line is one short sentence. Openings they use: a rule of the server ("This server gives you one month"), a question the viewer can only answer by joining ("Which country is missing?"), a loss everyone knows ("you probably lost a world before"). Never copy their fake news about real players.

1. Claim with stakes, about 2.5s, that leaves a question open
2. "You see...", told like gossip
3. Complication
4. "And that's not even the best/worst part" at about 60%
5. **One** benefit, never a feature list
6. Exact join step with a reason to do it now; IP on screen, not read out

Best performer (Video 16):
> I just lost my entire kit to one crystal, and I don't even care. You see, on most servers, that's hours of grinding, gone. But watch this. I type slash kit, and boom. Full diamond armor, Sharpness five sword, totems, crystals. All free. And that's not even the best part. You can do it again every fifteen minutes. So join CPVP Network right now, type slash kit, and get your first one. IP and port are right here.

**AIDA check, any "no" means rewrite:** something happens on frame 0 and a question is open? Does every line make you need the next, with a turn before halfway? Is the reward shown on the player? Are there exact steps, a reason to act now and the IP on screen for 4s+?

Then a shot list with one shot per phrase. **Show script and shot list, wait for a yes.** If filming shows something different, change the script, not the facts.

### 3. Film
Start with `powershell -ExecutionPolicy Bypass -File .\scripts\start-factory.ps1`.

**Picture**
- Solo on one account. No other players needed. A real kill or event found in an old replay is a strong hook (hide the names).
- **Never hunt for a place with `/rtp`** (one at most). Walk a few steps, clear the ground and build a small set there: logs, one light block and a rock wall are enough.
- Show the player in the key moment of the story, not a first-person view.
- Player large and centred, about half the frame height, daylight, camera always moving slowly. New shot every 1.0-1.5s, never the same clip or gesture twice, and at least one change of place.
- **Every noun gets its own picture:** show the spoken word literally with a staged gag in the game: items raining, podium, armor appearing in the same framing, a pixel icon popping in. Prefer an acting player facing the camera over another fight.
- **Check the shot list before filming (Video 25 had good numbers and still failed on this):** menus and text screens together at most 2s, and the mouse always moving to a new item; at least one real action or fight in the first half; no place in more than 2 shots; armor or skin changes at least once and stands out from the background (diamond on snow or grass, never iron on birch); 3-4 objects pop in big on their word (item, number, heart, cross); one thing runs through to the end (scoreboard, countdown, stakes). A topic that mostly lives in menus (prices, `/sell`, `/weeklymeta`) is a side line, not a whole video.
- **Explosions at most twice per video,** and no white cloud filling more than a third of the frame for longer than 0.3s. V23 and V24 were 15-18% white, most references 0-2%. Film them at sunset (`time: 12300`): the blast stands out against the dark sky, on snow in daylight it drowns everything.
- **Weak video, good voice and song?** Keep the sound and swap the pictures. Video 25 went from "weak topic" to approved with 12 of 18 new shots: other armor, more places, two blasts on "BOOM" and "GONE", big numbers. An old replay gives new shots from another angle and time of day without playing again.
- Change the place or background about every 2 shots (spawn, arena, forest, water, night, menu), not one arena for the whole video.
- At most one dark or grey shot; film deaths and mining in sunlight too. No empty flyovers, no two similar menu shots.
- Only show what really happened. Real menus, real sale, real death.

**Menus (OBS + computer use)**
- `node scripts/obs-record.mjs` records, the real mouse moves through computer use, GUI scale 3.
- **The mouse must glide, never snap.** Pause the bot with chat `/mcpfabric stop` (`/mcpfabric resume` afterwards). Dragging from an empty slot gives a smooth glide; starting on an item, use many small moves. Cut dead time, speed glides up to 3x, check the clip for jumps.
- When a kit matters: check that `/kit` shows Mode: Crystal, open it, glide, claim, then open the inventory and rest on the item.
- If `get_screen` says `chat`, call `close_screen` before the next command.
- Shift+click does not reach the game: pick the stack up and place it with two clicks. Closing `/sell` sells it.
- `F1` hides the HUD and the "AI has control" banner.
- Run Minecraft windowed or borderless. Exclusive fullscreen freezes computer use and blocks Flashback export.

**World shots (Flashback)**
- Rejoin before the final takes. Travel and takes go in separate recordings; long replays freeze Flashback.
- Clean picture: chat, hotbar and scoreboard off, other players and `minecraft:text_display` hidden (again after every seek), time 1500, weather CLEAR.
- Export all shots in one go: `node scripts/flashback-shots.mjs shots.json 0.5` for a preview, `1` for full quality. `node scripts/flashback-locate.mjs '[[tick,x,y,z]]'` finds the player. Format: first line of each script.
- Find moments fast: log the UTC time while acting and match one jump to its tick; the rest is 20 ticks per second.
- Film motion here. First-person OBS clips of fast falls were choppy (10-20 fps).
- `director_check_path` before exporting. After seeking wait until `director_status` shows the tick.
- Explosions: camera 9-10 blocks away and to the side, otherwise white clouds cover the player. Start about 0.6s before the blast.
- Camera that falls with the player: linear keys every 2 ticks, 1-2 ticks behind the recorded position.
- Throwing the kit away on camera: `drop_slot` for armor 36-39 and offhand 40, then the rest; camera 3-4 blocks in front.
- Use the 15 min kit cooldown: leave the server, film the replay, rejoin.
- The shot for the logo: head below 65% of the frame height.
- Export at even sizes only. Scale 0.375 crashed Minecraft; use 0.5 for previews.
- `get_block` and `raycast` fail on remote servers; `describe_scene.lookingAt` works.

**Always re-encode clips**, otherwise Remotion fails with "No frame found at position":
```bash
ffmpeg -i in.mp4 -c:v libx264 -crf 14 -g 30 -bf 0 -pix_fmt yuv420p -r 60 -an public/footage/vXX-name.mp4
```

### 4. Voice and song
```bash
node scripts/generate-voice.mjs --engine gemini-live --voice "Puck" --instruct "hyped, shouting to a friend, big ups and downs" --text "..." --out public/audio/video-XX
```
- **One uncut take.** Never splice sentences or cut pauses; ask for a faster delivery instead. Keep `--instruct` to a few words. For a list or guessing game: "very fast, hyped game show host". Puck was picked by the user; monotone voices were rejected.
- Write it as spoken: "see pee vee pee Network" ("C P V P" made the voice stop mid-sentence), "slash kit". Fix the caption words afterwards.
- Speed the whole file up until it has about 240 words a minute, usually 1.2-1.3x (`ffmpeg -af atempo=1.25`), check that every word is still understood, then make the word times from that file. One request at a time (free tier).
- Start VoiceStudio first; without it the word times are estimated and drift by up to a second.
- Song: next one from "Song queue" in the log; NCS songs need their credit line in the description. Never used before, no comedy or circus songs, no explicit words. Phonk or trap works. The drop goes on the payoff word. Ask before downloading. Famous songs in a promo can get muted; tell the user.
- **Let the user hear voice and song together before the final render.**
- `node scripts/listen.mjs "question" file-or-url` lets Gemini listen. It is a hint; the user's ear decides.

### 5. Edit
Build `src/config/video-XX.engine.json` for the `ShortsEngine` composition with a small script. [examples/build-video.mjs](../../../examples/build-video.mjs) ties every shot and sound to a spoken word; [example.engine.json](../../../src/config/example.engine.json) is its result. All options: `src/config/shorts-schema.ts`. The example's footage, audio and song are not in the repo.

- Captions: one white Montserrat word in the middle of the frame (45-55% height, not at 72% like V23 and V24), thick black outline, small pop on each word, natural case. At most one red bad word and one green good word (`captionWordColors`). Never over menu text (`captionShifts`) or the logo (`captionHideWindows`).
- Logo pop on "CPVP Network", over action footage, above the player and never covering them.
- `IP: CPVPNETWORK.NET` and `PORT: 19132` visible for the last 4s+, ending on a blurred card.
- Menus: `framing: "gui-push"` with `guiViews`, framed right from the first frame, tooltips not cut off. Show the window **exactly centred, left-right and up-down**, over a dark blurred background with a slow zoom, caption below it. A tooltip that sticks out to one side gets its own centred shot (cut the window and the tooltip out with `ffmpeg crop` + `overlay`), while the mouse moves to a new item every 0.3-0.5s. As few menu shots as possible, and they must not look alike.
- Numbers that change many times a second (height, clock): `commandLabels` with `plain` and `still`.
- **Effects that carry meaning (approved in Video 24), each tied to a spoken word:** good = big green check (`verdicts`) + green flash + level-up sound; bad = red cross + red flash + buzzer; special moment = short white flash; server name = short purple flash over the whole screen; loss = the shot turns black and white. Flashes cover the whole screen and are gone after 0.1-0.25s (`durationFrames` 6-14, no `edge`); a long glow on the edges looked weak. A list or guessing format gets a `factBoard`.
- **Pop-ins on their word (approved in Video 25):** `pixelPop` for an item icon (size 330-460, above the player's head, time counts from the start of the shot), `commandLabels` with `plain` for big numbers ("+50%", "+$405.00", "?") in green, white or yellow at `topPx` 230-430. A countdown 3-2-1-0 runs on the words before the blast, 0 in red. An icon that gets crossed out needs about 0.2s alone before the cross. Item icons come from your own Minecraft jar (`assets/minecraft/textures/item`) into `public/icons/mc/`.
- **Transitions:** `push-left`, `push-up` or `spin`, same style as exit of one shot and entry of the next, with a button or pressure plate click plus swoosh. `zoom-punch` for payoffs.
- No like request, toast, emoji or badge without a meaning for the story. No pulsing zooms. Never mirror footage with readable text.
- Music about 0.085-0.11 (loud masters need the lower value), lower under key words. Effects only from `public/sfx/even/` (all equally loud; run `node scripts/level-sfx.mjs` after adding a sound) at 0.25-0.42, an explosion on a spoken word at most 0.2. No effect on the first 0.3s of a key word, and no explosion over a line that has nothing to do with it.

### 6. Render and check
Before the final render: draft with `--scale=0.25`, make a picture strip (`ffmpeg -vf "fps=2.5,scale=150:-1,tile=15x3"`) and hold it next to a strip of a good reference. Pace and brightness numbers alone say nothing about whether a video is good.

Close Minecraft and OBS first (ask the user if they are in use).
```bash
node scripts/render-fast.mjs --comp ShortsEngine --config src/config/video-XX.engine.json --out out/video-XX-draft.mp4 --draft
```
Faster than a draft: `npx.cmd remotion bundle src/index.ts --out-dir out/bundle`, then stills from that folder (4 in parallel). Only the sound, for a transcript in about 15s: `npx.cmd remotion render ShortsEngine out/mix.mp3 --codec=mp3 --props=<config>`.

Look at frames from every shot, fix, then hand the final render, mastering and checks to the `video-finisher` subagent. Look at its contact sheets yourself. Required: `analyze-video.mjs` all PASS (1080x1920, 60 fps, mean -15 to -17.8 dB; a WARN only about cuts is fine with soft transitions, it does not count them) and every key word understood in the transcript of the **final mix**.

### 7. Deliver and learn
- Give the final MP4, the phone copy under 30 MB, a TikTok caption, a YouTube title and description. **The user uploads it.** Say what you could not check, including that you cannot hear it.
- Log it in `local/production-log.md`: format, song, three weakest moments with timestamps, three fixes, one experiment.
- After 1-3 days, not earlier, ask once for the stats. Real numbers beat your opinion; one video proves little.

## Faster every time
The user wants each video done quicker. Reuse the scripts here and the build script of the last video instead of working things out again, run independent steps in parallel, and do not wait for rare events.

## Never
- Unproven claims about real people or other servers, other creators' face cams, readable names of other players.
- Asking for, printing or committing API keys.
- Promising a price that came from a one-time player order.
