# Video 09 — 3 Reasons CPVP Network Is the Best Minecraft Server (Rebuilt)

- **Composition:** `Video09Ad` (`src/compositions/Video09Ad.tsx`)
- **Output:** `out/video-09-final.mp4` (`1080x1920 @ 60fps`, `20.69s`, `27.88 MB`, `11.30 Mbps`)
- **Voiceover:** **Gemini 4 Live** (`gemini-4-live`, `Puck`, `en-US`, pitch-preserving `atempo=1.12` + `loudnorm I=-14.0 TP=-3.2` breath-preserving mastering -> `public/audio/video-09.mp3`, `20.491s`, `64` phrase-aligned display words in `public/audio/video-09.timings.json`)
- **Music:** `public/audio/bgm-infraction-rock.mp3` (started at `7.8s` drop, `volume: 0.20`, `200ms` pre-CTA impact silence at `18.08–18.28s`, 16f fade-out)
- **Transitions & Retention:** `SmoothCrossWrapper` (`src/components/SmoothTransition.tsx`, `overlapFrames = 10` / `167ms @ 60fps`) featuring kinetic `whip-left`, `whip-right`, `whip-up`, `zoom-punch` (with 6f damped impact micro-shake), and `zoom-pull` blur-sweeps, `IntroDropZoom`, active cursor/tooltip target focus zooms, `#1`/`#2`/`#3` animated `ReasonBadge` pills, and transition SFX on every cut.

## Normalized Voiceover Script

> "Three reasons CPVP Network is the best Minecraft server. First, drop items in /sell, and if a player order pays higher than worth, it automatically sells to the highest bidder. Second, right-click any kit to edit your exact layout. Claim it and every item lands where you want. Third, zero-lag ranked Duels with live ELO leaderboards and instant rematches. Java and Bedrock, port 19132."

## 10-Scene Shotlist & Audio Sync

| # | Scene ID | Window (s) | Dur (s) | Source Clip | Framing / Badge | Enter -> Exit (`10f` overlap) | Transition & Action SFX |
|---|---|---|---|---|---|---|---|
| 1 | `spawn-hook` | `0.00–3.48` | `3.48` | `v2-shot-3.mp4` (`0.85x`) | `cover` + `IntroDropZoom` + `TopLogoPop` | `cut` -> `whip-left` | `user-pop.wav` + `whoosh.wav` (`+0.04s`) |
| 2 | `live-sell-drop` | `3.48–5.40` | `1.92` | `v9-live-sell.mp4` (`0.0s`) | `gui-live` (`#1 AUTO ORDER SELL`, `focusScale: 1.08`) | `whip-left` -> `whip-left` | pre-lap `whoosh.wav` (`-5f`) + `snap.wav` + `mc-click.wav` (`+0.52s`) |
| 3 | `live-order-hover` | `5.40–7.28` | `1.88` | `v9-live-order.mp4` (`0.55s`, `1.35x`) | `gui-live` (`#1 AUTO ORDER SELL`, `focusScale: 1.09`) | `whip-left` -> `zoom-punch` | pre-lap `whoosh.wav` (`-5f`) + `user-pop.wav` |
| 4 | `live-sell-payout` | `7.28–9.22` | `1.94` | `v9-live-sell.mp4` (`2.05s`) | `cover` (`#1 AUTO ORDER SELL`, `55% 50%` `+$4.96K`) | `zoom-punch` (shake) -> `whip-up` | pre-lap `whoosh.wav` (`-5f`) + `user-pop.wav` + `mc-levelup.wav` (`+0.85s`) |
| 5 | `live-kit-edit` | `9.22–12.05` | `2.83` | `v9-live-kit-edit.mp4` (`0.9s`, `2.05x`) | `gui-live` (`#2 CUSTOM KIT EDITOR`, `-96px`, `focusScale: 1.04`) | `whip-up` -> `whip-left` | pre-lap `whoosh.wav` (`-5f`) + `mc-click.wav` (`+0.42s`, `+1.35s`) + `chime.wav` (`+2.25s`) |
| 6 | `live-kit-claim-click` | `12.05–12.98` | `0.93` | `v9-live-kit-claim.mp4` (`0.15s`) | `gui-live` (`#2 CUSTOM KIT EDITOR`, `focusScale: 1.09`) | `whip-left` -> `zoom-punch` | pre-lap `whoosh.wav` (`-5f`) + `mc-click.wav` (`+0.68s`) |
| 7 | `live-kit-claim-hud` | `12.98–14.08` | `1.10` | `v9-live-kit-claim.mp4` (`1.25s`, `0.85x`) | `cover` (`#2 CUSTOM KIT EDITOR`, `50% 60%`) | `zoom-punch` (shake) -> `whip-right` | pre-lap `user-pop.wav` (`-4f`) + `mc-levelup.wav` |
| 8 | `live-duels-modes` | `14.08–16.05` | `1.97` | `v9-live-duels.mp4` (`1.0s`, `1.55x`) | `gui-live` (`#3 RANKED ELO DUELS`, `focusScale: 1.09`) | `whip-right` -> `zoom-pull` | pre-lap `whoosh.wav` (`-5f`) + `mc-click.wav` (`+0.92s`) |
| 9 | `live-duels-elo` | `16.05–18.28` | `2.23` | `v9-live-duels.mp4` (`4.8s`, `1.50x`) | `gui-live` (`#3 RANKED ELO DUELS`, `focusScale: 1.09`) | `zoom-pull` -> `zoom-punch` | pre-lap `whoosh.wav` (`-5f`) + `mc-levelup.wav` (`+0.85s`) |
| 10 | `blur-ip-cta` | `18.28–20.68` | `2.40` | `v2-shot-8.mp4` (`0.4s`, blur `14px`) | `cover` + `CleanCtaOverlay` (`drive-blur`) | `zoom-punch` (shake) -> `cut` | pre-lap `user-riser.wav` (`-36f`) + `impact.wav` + `chime.wav` (`+0.18s`) |

## Verification Metrics (`node scripts/analyze-video.mjs out/video-09-final.mp4`)

- **Vertical 9:16:** `1080x1920 @ 60fps` — **PASS**
- **Duration Window:** `20.69s` — **PASS**
- **Loudness:** `mean -17.3 dB`, `peak -1.5 dB` (`48000Hz 2ch`) — **PASS**
- **Trailing Silence:** `0s` — **PASS**
- **Cut Cadence (`scdet`):** `2` hard cuts detected at `8.08s, 14.1s` (`avg 6.9s`) — **WARN** (expected because `SmoothCrossWrapper` intentionally spreads transitions over `10` overlapping frames = `167ms` whip-blur / zoom-punch sweeps rather than abrupt single-frame cuts; true editorial pacing is 10 scenes averaging `2.07s`).
- **Visual & Audio QA:** Inspected verification PNGs (`1.2s`–`19.6s`, plus `11.6s`) and the full rendered `out/video-09-final.mp4` — confirmed warm, natural `gemini-4-live` narration, punchy kinetic whip-blur/zoom transitions with SFX on every cut, readable tooltips, crisp `#1`/`#2`/`#3` pills, and uncluttered `IP: CPVPNETWORK.NET` / `PORT: 19132` outro.
