# 40 — Video 14 Script & Shotlist (*$500,000 Free Christmas Event + Weekly Meta*)

- **Composition:** `ShortsEngine` (`src/config/video-14.engine.json`)
- **Output:** `out/video-14-final.mp4` (`1080×1920 @ 60fps`, `20.39s`, `31.97 MB`, `13.15 Mbps`, `-16.8 dB` mean / `-1.6 dB` peak, `0s` trailing silence, `8` cuts `avg 2.27s`, max gap `4.53s`, **`5/5 [PASS]`**)
- **Voiceover:** `gemini-4-live` high-energy default (`Puck`, `public/audio/video-14.mp3`, `62 words`, `20.004s`)
- **BGM:** `public/audio/bgm-v14-whirl.mp3` (*Oh What A Whirl*, `startFromSec: 12.0`, `volume: 0.14`, smooth continuous bed)
- **Goal:** 100% brand-new footage (zero reused `v2`–`v13` clips), fresh untapped server topics (no duels/kit-layout/bamboo), reference-matched mix of tight sunlit Flashback hero shots + HUD-free `F1/F5` live action + unclipped live mouse-hover GUIs.

## Spoken Script
> *"Stop! This Minecraft server is literally handing out five hundred thousand dollars for free right now! Like in three seconds so you don't miss it! On CPVP Network, open slash advent for half a million cash and free Crate Keys, farm boosted Weekly Meta Sea Pickles, and pick three free slash daily rewards! Join now on Java or Bedrock!"*

## 8 Brand-New `v14-*` Clips (Zero Reused Footage)
### Live `1920×1080 @ 60fps` OBS Clips
- `v14-live-f5-fight-flex.mp4` (`4.80s`) — HUD-free `F1/F5` sunrise sprint throwing glowing XP bottles right over hero's head.
- `v14-live-advent.mp4` (`4.02s`) — live `/advent` hover sequence (`DAY 16` `1x CPVP Crate Key` → `DAY 19` `750 Shards` → `DAY 20` `1x CPVP Crate Key` → **`DAY 21` `$500,000`**).
- `v14-live-weeklymeta.mp4` (`3.42s`) — live `/weeklymeta` hover on `Sea Pickle` (`$13.5 ($9)` `1.5×`, `Status: ACTIVE`, `4d 5h 11m`).
- `v14-live-daily.mp4` (`3.02s`) — live `/daily` hover on `CONFIRM SELECTION` (`Selected: 0/3`).

### Sunlit `1080×1920 @ 60fps` Flashback Exports (`2026-12-21T12_15_10.zip`, `overrideTimeOfDay: 1500`, `CLEAR`, `NN5` nametag hidden)
- `v14-fb-hero-action.mp4` (`3.40s`) — tight close-up tracking `NN5` swinging Diamond Sword + XP orbs on sunlit snow plain (`ticks 94920–94988`).
- `v14-fb-combat-outro.mp4` (`3.60s`) — sunlit close tracking shot of `NN5` sprinting, tossing XP bottles, and swinging Diamond Sword (`ticks 94860–94932`).
- `v14-fb-npc-push.mp4` (`3.00s`) — unobstructed sunlit dolly push onto `WEEKLY META` NPC + full hologram (`ticks 95760–95820`, `fov: 48`, no `flipX`).
- `v14-fb-topdown-logo.mp4` (`3.00s`) — sunlit high-angle dolly push onto `NN5` on Spawn beacon (`ticks 95760–95820`).

## Scene Timeline (`11` Scenes)
| # | Start–End | Footage / Framing | VFX & Toast / Plaque | SFX |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `0.00–1.73s` | `v14-live-f5-fight-flex.mp4` (`cover`) | `hook-slam`, White Flash (`0.78`), Shake | `user-vineboom`, `whoosh`, `user-shutter` |
| 2 | `1.73–3.27s` | `v14-fb-hero-action.mp4` (`cover`) | `whip-left`, Gold Flash (`0.56`), Shake | `whoosh` pre, `cash-zing`, `mc-orb` |
| 3 | `3.27–6.26s` | `v14-fb-combat-outro.mp4` (`cover`) | `zoom-punch`, Green Flash (`0.52`), `money-stack.png` pop (`164px`) | `whoosh` pre, `cash-zing`, `mc-orb` |
| 4 | `6.26–8.68s` | `v14-fb-npc-push.mp4` (`cover`) | `whip-up`, Green Flash (`0.58`), `AdvancementToast` (`620×124`, *"Like to save this IP!"*) | `whoosh` pre, `mc-levelup`, `mc-orb` |
| 5 | `8.68–9.92s` | `v14-fb-topdown-logo.mp4` (`cover`) | `ImpactFlash` (`0.70`), `CenterLogoSmash` | `whoosh` pre, `chime`, `user-pop` |
| 6 | `9.92–12.48s` | `v14-live-advent.mp4` (`gui-live`, `guiScaleWidth: 2040`, `guiShiftX: -175`, `0.58×`, `DAY 21: $500,000` unclipped) | Gold Flash (`0.52`), `$500,000 FREE CASH` plaque (`money-stack.png`) | `cash-zing`, `mc-orb` |
| 6b | `12.48–13.65s` | `v14-live-f5-fight-flex.mp4` (`cover`, `startFromSec: 2.6`) | `zoom-punch`, Gold Flash (`0.54`), `crate-key.png` pop (`168px`) | `whoosh` pre, `mc-orb`, `user-pop` |
| 7 | `13.65–15.91s` | `v14-live-weeklymeta.mp4` (`gui-live`, `guiShiftX: -90`) | Green Flash (`0.50`), `1.5X WEEKLY META` plaque (`crown.png`) | `whoosh` pre, `mc-click`, `user-pop` |
| 8 | `15.91–17.65s` | `v14-live-daily.mp4` (`gui-live`, `guiShiftX: -85`) | Green Flash (`0.48`), `3 FREE DAILY REWARDS` plaque (`gift.png`) | `whoosh` pre, `mc-click`, `mc-orb` |
| 9 | `17.65–18.33s` | `v14-fb-hero-action.mp4` (`cover`) | Subtle `ImpactFlash` (`0.38`) | `whoosh` (`0.36`), `mc-orb` (`0.34`) |
| 10 | `18.33–20.38s` | `v14-fb-combat-outro.mp4` (`cover`, blur `16`) | `drive-blur-cta` (`IP: CPVPNETWORK.NET` / `PORT: 19132`) | `user-riser` pre, `chime`, `user-pop` |

## Semantic Caption Keywords Added (`src/components/WordCaptions.tsx`)
- Red: `miss`
- Green: `boosted|five|hundred|thousand|dollars|half|million|cash|rewards|daily|keys|pick|\$500,000|\$500k`
- Gold: `advent|weekly|meta|pickles|sea|three`
