# 29 — Video 05 Script, Shotlist & QA (*Day-1 Starter Guide*)

- **Composition:** `Video05Ad` (`src/compositions/Video05Ad.tsx`)
- **Output:** `out/video-05-final.mp4` (`1080×1920 @ 60fps`, `20.78s`, `30.90 MB`, `12.47 Mbps`)
- **Hook Archetype:** High-Save Day-1 Starter Blueprint (`/kit` -> `/daily` -> `/rtp` -> Bamboo Farm -> `/shop`)
- **Voiceover:** **Gemini 3.8 Flash TTS (`gemini-3.8-flash-tts`, `Puck`)** via `--engine gemini` (`public/audio/video-05.mp3`, `20.614s`, transcribed post-polish into `public/audio/video-05.timings.json`, 67 display words)
- **BGM & SFX:** User's uncopyrighted `public/audio/bgm-infraction-rock.mp3` (started at the `7.8s` rock beat drop, ducked cleanly under VO) + real Minecraft SFX (`public/sfx/mc-click.wav`, `public/sfx/mc-levelup.wav`, `pop.wav`, `whoosh.wav`, `riser.wav`, `chime.wav`)

---

## 1. Spoken Script (`67` Words)

> *"If you just joined CPVP Network, do these four things in five minutes or fall behind. First, type /kit for free gear and /daily for instant rewards. Next, run /rtp into the wild and build a simple bamboo farm. It grows crazy fast, sells nonstop in /shop, and prints money while you play. Save this so you don't forget. Join with the IP and port on screen."*

---

## 2. 11-Beat 60fps Shotlist (`playbackRate: 1.0`, `<OffthreadVideo>`)

| Beat | Window | Duration | Asset / Component | Spoken Beat & Visual Notes |
| :---: | :--- | :---: | :--- | :--- |
| **1** | `0.00–2.86s` | `2.86s` | `v2-shot-3.mp4` + `TimedLogoPop` | *"If you just joined CPVP Network, do these four things"* (`WordCaptions` paused `0.90–1.82s` for dead-center logo) |
| **2** | `2.86–4.90s` | `2.04s` | `v2-shot-6.mp4` (`startFrom 0.1`) | Netherite player charging spawn — *"in five minutes or fall behind."* |
| **3** | `4.90–7.00s` | `2.10s` | `MinecraftGuiScene` (`v2-gui-kits.png`) | Crisp `/kit` GUI + `mc-click.wav` — *"First, type /kit for free gear"* |
| **4** | `7.00–9.10s` | `2.10s` | `MinecraftGuiScene` (`v5-gui-daily.png`) | Crisp `Daily Rewards` chest crop + `mc-levelup.wav` — *"and /daily for instant rewards."* |
| **5** | `9.10–10.45s` | `1.35s` | `MinecraftGuiScene` (`v5-gui-rtp.png`) | Real `Random Teleport` GUI (`Overworld/Nether/End`) + `mc-click.wav` — *"Next, run /rtp into"* |
| **6** | `10.45–11.75s` | `1.30s` | `v2-shot-4.mp4` (`startFrom 0.0`) | Sunlit birch wild arrival — *"the wild and build"* |
| **7** | `11.75–12.98s` | `1.23s` | `MinecraftGuiScene` (`v5-gui-buy-bamboo.png`) | Real `BUYING Bamboo` shop GUI — *"a simple bamboo farm."* |
| **8** | `12.98–14.30s` | `1.32s` | `v5-bamboo-farm.png` (`zoomFrom 1.55`) | Live planted bamboo grove + `mc-levelup.wav` — *"It grows crazy fast,"* |
| **9** | `14.30–16.10s` | `1.80s` | `MinecraftGuiScene` (`v5-gui-shop-farm.png`) | Real `/shop` `FARM (page 1)` GUI — *"sells nonstop in /shop,"* |
| **10** | `16.10–19.06s` | `2.96s` | `v2-shot-2.mp4` (`startFrom 0.15`) | Full Netherite glow-up — *"and prints money while you play. Save this so you don't forget."* |
| **11** | `19.06–20.80s` | `1.74s` | `v2-shot-8.mp4` (`blurPx: 10`) + `CleanCtaOverlay` | Stacked `drive-blur` outro (`IP: CPVPNETWORK.NET` / `PORT: 19132`) — *"Join with the IP and port on screen."* |

---

## 3. Quantitative QA Scorecard (`node scripts/analyze-video.mjs out/video-05-final.mp4`)
- `[PASS] Vertical 9:16: 1080x1920 @ 60fps` (`12.47 Mbps`)
- `[PASS] Duration Window (13-22s): 20.78s`
- `[PASS] Loudness (-15.0 to -17.8 dB mean, <= -1.0 dB peak): mean -17.3 dB, peak -1.8 dB`
- `[PASS] Trailing Silence (<= 0.50s): 0s`
- `[PASS] Cut Cadence (avg <= 2.6s or overlay-driven): 10 cuts (2.87, 4.9, 7, 9.1, 10.45, 11.75, 12.98, 14.3, 16.1, 19.07), avg 1.89s, max gap 2.97s`
