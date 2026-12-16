# 32 — Video 08 Script & Shotlist (`Video08Ad` — "Mythic Tools & Crate Keys Without Mining")

> **Composition:** `Video08Ad` (`src/compositions/Video08Ad.tsx`) · `src/config/video-08-script.json`
> **Render Output:** `out/video-08-final.mp4` (`1080×1920 @ 60fps`, `15.49s`, `28.52 MB`, `15.45 Mbps`)
> **QA (`node scripts/analyze-video.mjs out/video-08-final.mp4`):** **5/5 PASS** (`mean -17.4 dB`, `peak -2.3 dB`, `0s` trailing silence, `7` cuts / `1.94s` avg shot, `2.92s` max gap)

---

## 1. Spoken Script & Voiceover

- **Engine:** Gemini 3.8 Flash TTS (`--engine gemini --voice "Puck"`, `15.326s`, `47` words, `~3.07 wps`)
- **Spoken Script:**
  > *"Still spending hours strip-mining just for decent gear? On C-P-V-P Network, you don't even have to play. Type slash A-F-K, stack Shards every sixty seconds, trade them in Shard Shop for Crate Keys and Mythic Tools, then flip the loot on A-H. Java and Bedrock, port 19132."*
- **Normalized Captions (`public/audio/video-08.timings.json`):** `mode="reference-center"` (`#FFFFFF` Montserrat ExtraBold, `0°` straight, `10px #000000` stroke), with `CPVP`, `/afk,`, `/ah.` normalized cleanly and hidden at `CTA_START_SEC` (`13.58s`).

---

## 2. Beat-by-Beat Visual, Transition & SFX Timeline

| Beat | Window | Visual Clip & Framing | Transitions & Overlays | Selective SFX Cues |
| :--- | :---: | :--- | :--- | :--- |
| 1a. `grayscale-grind-hook-a` | `0.00–1.85s` | `v2-shot-1.mp4` (`cover`, `grayscale(1) contrast(1.08)`) | `cut` | `user-pop.wav` (`0.0s`) |
| 1b. `grayscale-grind-hook-b` | `1.85–3.41s` | `v2-shot-4.mp4` (`cover`, `grayscale(1) contrast(1.08)`) | `whip` | `whoosh.wav` (`0.0s`) |
| 2. `spawn-brand-reveal` | `3.41–5.90s` | `v2-shot-3.mp4` (`cover`, vibrant `/spawn` orbit) | `whip` · `TopLogoPop` (`0.15–1.35s`, `top: 290`, clear of center captions) | Pre-lapped `whoosh.wav` (`8f`), `user-pop.wav` (`0.0s`) |
| 3. `afk-shard-beat` | `5.90–8.82s` | `v2-shot-6.mp4` (`cover`, Netherite player in `/spawn`) | `whip` | Pre-lapped `whoosh.wav` (`8f`), sliced `user-typing.wav` (`0.22–1.04s`), `mc-levelup.wav` (`1.50s`) |
| 4. `live-shardshop` | `8.82–10.87s` | `v8-live-shardshop.mp4` (`LiveGuiVideoLayer`, live shimmering `Shard Shop`, zero banners) | `whip` | Pre-lapped `whoosh.wav` (`8f`), `mc-click.wav` (`0.0s`, `1.25s`) |
| 5. `live-mythic-tools` | `10.87–12.19s` | `v8-live-tools.mp4` (`LiveGuiVideoLayer`, live `Shard Shop ▷ Tools`, zero banners) | `slam` | `mc-levelup.wav` (`0.0s`) |
| 6. `live-ah-flip` | `12.19–13.58s` | `v8-live-ah.mp4` (`LiveGuiVideoLayer`, live `Auction House` stacked with Netherite Maces, Heavy Cores & Spawners) | `whip` | Pre-lapped `whoosh.wav` (`8f`), `mc-click.wav` (`0.0s`), `user-pop.wav` (`0.52s`) |
| 7. `crystal-blur-ip-cta` | `13.58–15.55s` | `v2-shot-5.mp4` (`cover`, `blurPx: 11`, `dim: 0.30`, Crystal PvP detonation) | `flash` (`#FFE28A`) · `CleanCtaOverlay` (`IP: CPVPNETWORK.NET` / `PORT: 19132`) | Pre-lapped `user-riser.wav`, **`200ms` Impact Silence (`13.38–13.58s`)**, `impact.wav` (`0.0s`), `chime.wav` (`0.20s`) |

- **BGM:** `audio/bgm-gossip-talk.mp3` starting at `10.8s` drop (`volume: 0.16`, `200ms` impact silence `13.38–13.58s`, `16f` fade-out). Intentionally skipped `user-shutter.wav` since no snapshot gag belonged here.
- **Bridge Fix Applied:** Updated `find_minecraft_window()` in `scripts/mc-desktop-bridge.py` to sort `"Minecraft"`-prefixed windows ahead of `"OneClient..."` windows on future bridge restarts.
