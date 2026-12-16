# 31 — Video 07 Script & Shotlist (`Video07Ad` — "How to Join in 10 Seconds")

> **Composition:** `Video07Ad` (`src/compositions/Video07Ad.tsx`) · `src/config/video-07-script.json`
> **Render Output:** `out/video-07-final.mp4` (`1080×1920 @ 60fps`, `15.55s`, `26.63 MB`, `14.37 Mbps`)
> **QA (`node scripts/analyze-video.mjs out/video-07-final.mp4`):** **5/5 PASS** (`mean -17.8 dB`, `peak -2.1 dB`, `0s` trailing silence, `10` cuts / `1.41s` avg shot, `2.82s` max gap)

---

## 1. Spoken Script & Voiceover

- **Engine:** Gemini 3.8 Flash TTS (`--engine gemini --voice "Puck"`, `15.367s`, `45` words, `~2.93 wps`)
- **Spoken Script:**
  > *"Want to play Donut S-M-P style survival plus Crystal P-V-P on Java or Bedrock? Open Multiplayer, hit Add Server, type cpvpnetwork dot net, and click Join. Claim your free Member Kit, slice bamboo for instant cash, or jump into combat. Java and Bedrock, port 19132."*
- **Normalized Captions (`public/audio/video-07.timings.json`):** `mode="reference-center"` (`#FFFFFF` Montserrat ExtraBold, `0°` straight, `10px #000000` stroke), paused during `TypewriterIpOverlay` (`6.72–8.05s`) and hidden cleanly at `CTA_START_SEC` (`13.70s`).

---

## 2. Beat-by-Beat Visual, Transition & SFX Timeline

| Beat | Window | Visual Clip & Framing | Transitions & Overlays | Selective SFX Cues |
| :--- | :---: | :--- | :--- | :--- |
| 1. `spawn-hook` | `0.00–2.50s` | `v2-shot-3.mp4` (`cover`, `/spawn` orbit) | `cut` · `TopLogoPop` (`0.72–1.98s`, `top: 290`, clear of center captions) | `user-pop.wav` (`0.0s`) |
| 2. `crystal-pvp-hook` | `2.50–4.49s` | `v2-shot-2.mp4` (`cover`, Netherite/Crystal flex) | `whip` | Pre-lapped `whoosh.wav` (`8f`), `user-pop.wav` (`0.0s`) |
| 3. `live-multiplayer-open` | `4.49–6.49s` | `v7-live-multiplayer.mp4` (`LiveGuiVideoLayer`, `Title` -> `Play Multiplayer` `CPVP NETWORK 42/500`) | `whip` | Pre-lapped `whoosh.wav` (`8f`), `mc-click.wav` (`0.0s`, `1.38s`) |
| 4. `live-type-cpvp-ip` | `6.49–8.40s` | `v7-live-multiplayer.mp4` (`LiveGuiVideoLayer`) | `cut` · `TypewriterIpOverlay` (`0.18–1.32s`, turns green `#22C55E` + white `flash` at `1.36s`) | Sliced `user-typing.wav` (`0.16–1.31s`), `user-shutter.wav` (`1.36s`) |
| 5. `live-join-spawn` | `8.40–9.28s` | `v2-shot-6.mp4` (`cover`, vibrant `/spawn` arrival) | `whip` | `mc-click.wav` (`0.0s`), `user-pop.wav` (`0.26s`) |
| 6. `live-kit-hover-claim` | `9.28–10.60s` | `v6-live-kit-claim.mp4` (`LiveGuiVideoLayer`, `MEMBER KIT` hover/click) | `whip` | Pre-lapped `whoosh.wav` (`8f`), `mc-click.wav` (`0.62s`), `mc-levelup.wav` (`0.92s`) |
| 7. `live-sword-bamboo` | `10.60–11.75s` | `v6-live-break-bamboo.mp4` (`cover`, `objectPosition: "62% 50%"`, Diamond Sword slice) | `slam` | `user-anvil.wav` (`0.0s`) |
| 8. `live-sell-cash` | `11.75–12.60s` | `v6-live-sell.mp4` (`cover`, `startFromSec: 4.10`, live `+\$4.86K` screen popup) | `slam` | `mc-levelup.wav` (`0.0s`), `user-pop.wav` (`0.20s`) |
| 9. `crystal-pvp-payoff` | `12.60–13.70s` | `v2-shot-5.mp4` (`cover`, Crystal PvP detonation & totem burst) | `flash` (`#FFE28A`) | Pre-lapped `user-riser.wav`, **`200ms` Impact Silence (`12.95–13.15s`)**, `impact.wav` (`0.55s`) |
| 10. `blur-ip-cta` | `13.70–15.55s` | `v2-shot-3.mp4` (`cover`, `blurPx: 12`, `dim: 0.30`) | `whip` · `CleanCtaOverlay` (`IP: CPVPNETWORK.NET` / `PORT: 19132`) | Pre-lapped `whoosh.wav` (`8f`), `user-pop.wav` (`0.0s`), `chime.wav` (`0.12s`) |

- **BGM:** `audio/bgm-infraction-rock.mp3` starting at `7.8s` drop (`volume: 0.14`, `200ms` impact silence `12.95–13.15s`, `16f` fade-out).
- **SFX Imported (`public/sfx/`):** `mc-click.wav`, `mc-levelup.wav`, `user-pop.wav`, `user-typing.wav`, `user-shutter.wav` (all `48 kHz` stereo WAV).
