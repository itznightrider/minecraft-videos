# 28 — Video 04 Script, Shotlist & QA (*Minecraft's Most Family-Friendly Server*)

- **Composition:** `Video04Ad` (`src/compositions/Video04Ad.tsx`)
- **Output:** `out/video-04-final.mp4` (`1080×1920 @ 60fps`, `19.61s`, `45.07 MB`, `19.28 Mbps`)
- **Hook Archetype:** Deadpan Ironic Comedy (informed by Drive references `2.mp4`–`5.mp4` in `[[27-Drive-Reference-Videos-Teardown]]`)
- **Voiceover:** Free local **Kokoro-82M** (`--engine kokoro --voice "am_michael:0.55,am_puck:0.45" --speed 1.12`) -> `public/audio/video-04.mp3` (`19.44s`), transcribed post-polish (`public/audio/video-04.timings.json`, 63 display words)
- **BGM & SFX:** `public/audio/bgm-upbeat.mp3` (`0.34` base volume) + pre-lapped `whoosh.wav` / `riser.wav` + `200ms` Impact Silence (`11.35–11.55s`) right before crystal explosion + `OneFrameFlash` + `impact.wav` (`11.57s`) + `chime.wav` CTA

---

## 1. Spoken Script (`63` Words)

> *"I finally found Minecraft's most family friendly server. It's called CPVP Network. Everyone gets cozy snow builds, free Netherite kits, and super welcoming players who love sharing totally harmless fireworks and giving you free trips back to spawn. Plus it runs on both Java and Bedrock, so the whole family can get blown up together. Join with the IP and port on screen."*

---

## 2. 10-Beat 60fps Shotlist (`playbackRate: 1.0`, `<OffthreadVideo>`)

| Beat | Window | Duration | Asset / Component | Spoken Beat & Visual Notes |
| :---: | :--- | :---: | :--- | :--- |
| **1** | `0.00–2.50s` | `2.50s` | `v2-shot-1.mp4` (`startFrom 0.0`) | Cozy snowy Christmas Spawn dolly w/ Santa NPC — *"I finally found Minecraft's most family friendly..."* |
| **2** | `2.50–4.96s` | `2.46s` | `v2-shot-3.mp4` + `CenteredLogoPop` | *"server. It's called CPVP Network."* Captions pause `3.778–4.96s` via `hideWindows` so logo pops dead-center cleanly |
| **3** | `4.96–6.38s` | `1.42s` | `v2-shot-7.mp4` (`startFrom 0.1`) | Sunny snowy courtyard — *"Everyone gets cozy snow builds,"* |
| **4** | `6.38–7.47s` | `1.09s` | `v2-shot-2.mp4` (`startFrom 0.1`) | Full Netherite + End Crystal gear-up on Sea Lantern — *"free Netherite kits,"* |
| **5** | `7.47–9.00s` | `1.53s` | `v2-shot-6.mp4` (`startFrom 0.1`) | Full-Netherite player charging out of spawn — *"and super welcoming players who love"* |
| **6** | `9.00–10.87s` | `1.87s` | `v2-shot-4.mp4` (`startFrom 0.3`) | Birch forest wildflowers -> places Obsidian & glowing Crystal — *"sharing totally harmless fireworks"* |
| **7** | `10.87–12.80s` | `1.93s` | `v2-shot-5.mp4` + Impact Silence + Flash | End Crystal blast + Totem pop at `11.57s` — *"and giving you free trips back to spawn."* |
| **8** | `12.80–14.73s` | `1.93s` | `MinecraftGuiScene` (`v2-gui-kits.png`) | Crisp full-width `/kits` GUI (`showCursor=false`) — *"Plus it runs on both Java and Bedrock,"* |
| **9** | `14.73–17.12s` | `2.39s` | `v2-shot-7.mp4` (`flipX: true`) | Twilight spawn sweep — *"so the whole family can get blown up together."* |
| **10** | `17.12–19.62s` | `2.50s` | `v2-shot-8.mp4` (`blurPx: 10`) + `CleanCtaOverlay` | Stacked `drive-blur` outro (`IP: CPVPNETWORK.NET` / `PORT: 19132`), `WordCaptions` hidden at `17.12s` — *"Join with the IP and port on screen."* |

---

## 3. Quantitative QA Scorecard (`node scripts/analyze-video.mjs out/video-04-final.mp4`)
- `[PASS] Vertical 9:16: 1080x1920 @ 60fps`
- `[PASS] Duration Window (13-22s): 19.61s`
- `[PASS] Loudness (-15.0 to -17.8 dB mean, <= -1.0 dB peak): mean -16.6 dB, peak -1.7 dB`
- `[PASS] Trailing Silence (<= 0.50s): 0s`
- `[PASS] Cut Cadence (avg <= 2.6s or overlay-driven): 8 cuts (2.5, 4.97, 6.38, 7.47, 11.57, 12.8, 14.73, 17.12), avg 2.18s, max gap 4.1s`
