# 38 — Video 12 Script, Scouting & Shotlist

- **Status:** Rendered & Verified (**5/5 `analyze-video.mjs` PASS**)
- **Composition:** `ShortsEngine` (`src/config/video-12.engine.json`)
- **Output:** `out/video-12-final.mp4` (`1080×1920 @ 60fps`, `19.98s` / `1200 frames`, `31.84 MB`, `13.36 Mbps`)
- **Loudness & Pacing:** `mean -17.1 dB`, `peak -1.5 dB`, `0s` trailing silence, `7` visual cuts (`avg 2.5s`)
- **Voiceover:** Gemini 4 Live (`Puck` @ `1.08x`, `19.118s`) -> `public/audio/video-12.mp3` + `public/audio/video-12.timings.json`
- **BGM:** `public/audio/bgm-v12-upbeat.mp3` (from *Figured Out*, `startFromSec: 12.6`, `volume: 0.13`, `180ms` pre-explosion `impactSilence` duck at `17.48–17.66s`)

---

## Stage 1 Live Scouting Upgrades (Zero Unverified Server Claims)

Every visual and spoken claim in Video 12 comes 100% from live scouting on `cpvpnetwork.net` (`19132`) with real OBS 60fps cursor footage — no unverified claims about third-party servers without footage from inside those servers:

1. **Free Instant Respawn Kit (`RESPAWN KIT`):** Players immediately respawn with stacked Crystal PvP loadout (End Crystals, Obsidian, Totems of Undying, Ender Pearls, Netherite/Diamond gear) instead of losing their entire grind (`v12-live-respawn-kit.mp4`).
2. **Shard Shop Tools (`/shardshop` -> Tools):** Hovering real tooltips on `SELL AXE` (`750 Shards`, sells entire chest contents in 1 swing) and `TREE CHOPPER` (`1,500 Shards`) (`v12-live-shard-tools.mp4`).
3. **Player Auction House (`/ah`):** Real live listings hovering `$60,000,000` Elytra and `$20,000,000` Mace (`v12-live-ah-elytra.mp4`).
4. **Christmas Advent Calendar (`/advent`):** Real live GUI hovering `DAY 16 -> Reward: 1x CPVP Crate Key` (`v12-live-advent-key.mp4`).

---

## Voiceover Script (`19.12s`, 59 Normalized Word Tokens)

> *"Most Minecraft servers wipe your whole grind the second you die. Not CPVP Network. Die here, and you instantly respawn with a full Crystal PvP kit. Use shards for a Sell Axe that sells entire chests in one swing, bid on \$60M Elytras in `/ah`, and claim a free Crate Key in `/advent`. Join now on Java or Bedrock."*

---

## Engine VFX & Style Upgrades Added for Video 12

- **Minecraft-Font Advancement Toast (`src/components/ReferenceVfx.tsx`, `src/config/fonts.ts`):** Added `CPVPMinecraft` (`Silkscreen-Regular.ttf` + `Silkscreen-Bold.ttf`) so `"Advancement Made! / Like the video!"` matches authentic Minecraft typography.
- **Green / Red Full-Screen Flashes (`ScreenTintFlash` in `ShortsEngine.tsx`):**
  - Red flash (`1.68s`) + `sfx/error-buzz.wav` + `WIPE GRIND` (`red-x.png` stamp).
  - Green flash (`5.38s`) + `sfx/mc-orb.wav` (XP ding) + `FREE RESPAWN KIT` (`check.png` `CheckmarkStamp`).
  - Green flash (`9.30s`) + `sfx/cash-zing.wav` + `sfx/mc-orb.wav` + `1-SWING CHEST SELL` pill (`money-stack.png`).
  - Green flash (`15.72s`) + `sfx/mc-orb.wav` + `FREE CRATE KEY` (`crate-key.png` `CheckmarkStamp`).
- **Custom Gemini Pixel Emoji (`public/icons/mc-emoji/crate-key.png`):** Generated 16-bit golden crate key with magenta gem matching [[37-Minecraft-Pixel-Icons-and-Emoji-Library]] (`64×64` transparent RGBA PNG).

---

## Scene Breakdown (`video-12.engine.json`)

| Scene | Window | Footage / Visual | SFX & VFX Beats |
| :--- | :--- | :--- | :--- |
| `s1-hook-wipe-danger` | `0.00–1.65s` | `v11-fb-spawn-hero.mp4` | `user-pop`, `whoosh`, Minecraft-font `"Advancement Made! Like the video!"` at `1.15s` + `mc-levelup` |
| `s2-wipe-rejection` | `1.65–3.70s` | `v2-shot-1.mp4` (grayscale) | Red `ScreenTintFlash` (`1.68s`), `error-buzz`, `WIPE GRIND` `RedRejectionStamp` |
| `s3-cpvp-logo-pivot` | `3.70–4.94s` | `v11-fb-spawn-hero.mp4` | Pre-lapped `whoosh`, `chime`, `CenterLogoSmash` |
| `s4-live-respawn-kit` | `4.94–6.80s` | `v10-fb-crystal-totem.mp4` | Green `ScreenTintFlash` (`5.38s`) + `mc-orb` + `FREE RESPAWN KIT` `CheckmarkStamp` |
| `s4b-live-respawn-kit` | `6.80–8.72s` | `v12-live-respawn-kit.mp4` | Live cursor hovering End Crystal & stacked kit + `mc-equip-netherite` |
| `s5-live-sell-axe` | `8.72–10.50s` | `v12-live-shard-tools.mp4` | Green `ScreenTintFlash` (`9.30s`), `SELL AXE` (`750 Shards`), `1-SWING CHEST SELL` + `cash-zing` + `mc-orb` |
| `s5b-tree-chopper` | `10.50–12.30s` | `v12-live-shard-tools.mp4` | Live `Shard Shop ▷ Tools` (`TREE CHOPPER`), `snap` + `cash-zing` |
| `s6-live-ah-elytra` | `12.30–15.15s` | `v12-live-ah-elytra.mp4` | Live `/ah` `$60,000,000` Elytra & Mace hover, `$60M AUCTION HOUSE` pill |
| `s7-live-advent-key` | `15.15–17.45s` | `v12-live-advent-key.mp4` | Live `/advent` Day 16 `1x CPVP Crate Key`, Green flash (`15.72s`), `mc-levelup` + `mc-orb`, `FREE CRATE KEY` (`crate-key.png`) |
| `s8-crystal-climax` | `17.45–18.35s` | `v10-fb-crystal-totem.mp4` | Pre-impact silence (`17.48–17.66s`), `ImpactFlashOverlay` (`17.66s`), `mc-explode` + `mc-totem` |
| `s9-outro-cta` | `18.35–19.95s` | `v10-fb-outro-crane.mp4` | Pre-lapped `user-riser`, `chime`, `IP: CPVPNETWORK.NET` / `PORT: 19132` Blur CTA |
