# 39 — Video 13 Script & Shotlist (*Everything Free in 60 Seconds*)

- **Composition:** `ShortsEngine` (`src/config/video-13.engine.json`)
- **Output:** `out/video-13-final.mp4` (`1080×1920 @ 60fps`, `19.05s`, `30.6 MB`, `13.47 Mbps`, `-16.2 dB` mean / `-1.5 dB` peak, `0s` trailing silence, `8` cuts `avg 2.12s`, **`5/5 [PASS]`**)
- **Voiceover:** `gemini-4-live` high-energy default (`Puck`, `public/audio/video-13.mp3`, `56 words`, `18.636s`)
- **BGM:** `public/audio/bgm-v13-jubilation.mp3` (*Jubilation*, `startFromSec: 0.5`, `volume: 0.14`, smooth continuous bed into CTA — no abrupt cutout over `"Mace duels"`)
- **Goal:** Fix weak first frames, replace distant empty Flashback flyovers with player-centric HUD-free `F1/F5` live OBS Spawn clips, and give viewers an explicit reason to like.

## Spoken Script
> *"Stop scrolling! This server gives you everything in sixty seconds! Like right now so you don't lose this IP. On CPVP Network, grab a free stacked Crystal kit, edit your exact slot layout, auto-sell to the highest player order, and grind Crystal, Sword, or Mace duels! Join now on Java or Bedrock!"*

## Key Upgrades Introduced
1. **Explosive Frame-0 Hook (`0.00s–4.53s`, 3 rapid beats):**
   - `0.00s`: `hook-slam` (`scale 1.28→1.0`, `blur 10→0`, `brightness 1.55→1.0` over `10f`) + boosted radial white camera flash (`peakOpacity: 0.78`) + `impactShake` + layered `user-vineboom` + `whoosh` + `user-shutter`.
   - `1.11s`: Gold screen flash + DAY→NIGHT cut into F5 beacon End Crystal flex (`cash-zing` + `mc-equip-netherite`).
   - `2.57s`: Green screen flash + 1st-person night lantern walk toward `SELL`, `RANDOM TELEPORT` globe, and `SERVER SHOP` + `clock.png` pixel pop.
2. **Explicit Reason to Like (`4.53s`):** Spoken *"Like right now so you don't lose this IP."* synced to `"Advancement Made! / Like to save this IP!"` toast + green flash + `mc-levelup` + `mc-orb`.
3. **4 Fresh HUD-Free `1920×1080 @ 60fps` Live OBS Clips:**
   - `v13-live-f5-sprint-spawn.mp4` (`3.70s`, daylight F5 Spawn stairs sprint past Christmas Tree & Candy Canes)
   - `v13-live-f5-gear-flex.mp4` (`4.50s`, night Spawn beacon F5 close-up hotbar swap flex)
   - `v13-live-spawn-npc-walk.mp4` (`4.40s`, 1st-person glowing lantern walk up to spinning `RANDOM TELEPORT` globe)
   - `v13-live-f5-night-spawn-run.mp4` (`4.80s`, night F5 sprint down lantern-lit Spawn boulevard)

## Scene Timeline (`12` Scenes)
| # | Start–End | Footage / Framing | VFX & Toast / Plaque | SFX |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `0.00–1.11s` | `v13-live-f5-sprint-spawn.mp4` (`cover`) | `hook-slam`, White Flash (`0.78`), Shake | `user-vineboom`, `whoosh`, `user-shutter` |
| 2 | `1.11–2.57s` | `v13-live-f5-gear-flex.mp4` (`cover`) | `whip-left`, Gold Flash (`0.56`), Shake | `whoosh` pre, `cash-zing`, `mc-equip-netherite` |
| 3 | `2.57–4.53s` | `v13-live-spawn-npc-walk.mp4` (`cover`) | `zoom-punch`, Green Flash (`0.50`), `clock.png` pop (`164px`) | `whoosh` pre, `user-pop`, `mc-orb` |
| 4 | `4.53–7.21s` | `v13-live-f5-night-spawn-run.mp4` (`cover`) | `whip-up`, Green Flash (`0.58`), `AdvancementToast` (`620×124`, *"Like to save this IP!"*) | `whoosh` pre, `mc-levelup`, `mc-orb` |
| 5 | `7.21–8.59s` | `v13-live-f5-sprint-spawn.mp4` (`cover`) | `ImpactFlash` (`0.70`), `CenterLogoSmash` | `whoosh` pre, `chime`, `user-pop` |
| 6 | `8.59–10.79s` | `v9-live-kit-claim.mp4` (`gui-live`) | Green Flash (`0.50`), `FREE CRYSTAL KIT` plaque | `mc-click`, `mc-orb`, `mc-equip-netherite` |
| 7 | `10.79–12.66s` | `v9-live-kit-edit.mp4` (`gui-live`, `guiShiftX: -95`) | `CUSTOM KIT LAYOUT` plaque (`edit-kit.png`) | `whoosh` pre, `mc-click`, `user-pop` |
| 8a | `12.66–13.88s` | `v9-live-order.mp4` (`gui-live`) | `whip-left` live `/order` hover | `whoosh` pre, `mc-click` |
| 8b | `13.88–15.18s` | `v9-live-sell.mp4` (`gui-live`) | Gold Flash (`0.50`), `AUTO-SELL ORDERS` plaque (`+$4.96K`) | `cash-zing`, `mc-orb` |
| 9 | `15.18–17.05s` | `v9-live-duels.mp4` (`gui-live`, `1.4x`) | Green Flash (`0.50`), `CRYSTAL SWORD MACE` plaque | `whoosh` pre, `mc-click`, `mc-orb` |
| 10 | `17.05–17.75s` | `v10-fb-crystal-totem.mp4` (`cover`, `flipX`) | Subtle `ImpactFlash` (`0.38`) | `whoosh` (`0.36`), `mc-orb` (`0.34`) |
| 11 | `17.75–19.92s` | `v13-live-f5-night-spawn-run.mp4` (`cover`, blur `16`) | `drive-blur-cta` (`IP: CPVPNETWORK.NET` / `PORT: 19132`) | `user-riser` pre, `chime`, `user-pop` |
