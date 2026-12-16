# Video 10 — "I Joined This Minecraft Server With $0" (`Video10Ad`)

- **Composition:** `Video10Ad` ([Video10Ad.tsx](file:///C:/Users/loren/.gemini/antigravity/scratch/minecraft-videos/src/compositions/Video10Ad.tsx))
- **Output:** [video-10-final.mp4](file:///C:/Users/loren/.gemini/antigravity/scratch/minecraft-videos/out/video-10-final.mp4) (`1080x1920 @ 60fps`, `17.94s`, `28.38 MB`, `13.27 Mbps`)
- **Voiceover:** **Gemini 4 Live** (`gemini-4-live`, `Puck`, `en-US`, `--speed 1.08` + `acompressor`/`loudnorm` mastering -> [video-10.mp3](file:///C:/Users/loren/.gemini/antigravity/scratch/minecraft-videos/public/audio/video-10.mp3), `15.90s`, 47 phrase-anchored display tokens in [video-10.timings.json](file:///C:/Users/loren/.gemini/antigravity/scratch/minecraft-videos/public/audio/video-10.timings.json))
- **Music:** Brand-new upbeat funk-rock breakbeat track [bgm-funk-breakbeat.mp3](file:///C:/Users/loren/.gemini/antigravity/scratch/minecraft-videos/public/audio/bgm-funk-breakbeat.mp3) (from Desktop `alexguz-funk-amp-breakbeat-541097.mp3`, vocal-pocket EQ `-3.5 dB @ 2.6 kHz`, started on `15.0s` drop, `180ms` pre-Totem duck at `13.16–13.34s`, `12f` fade-out for `0s` tail silence)
- **SFX & VFX Upgrades ([ReferenceVfx.tsx](file:///C:/Users/loren/.gemini/antigravity/scratch/minecraft-videos/src/components/ReferenceVfx.tsx)):**
  - Authentic Minecraft vanilla `.ogg` foley extracted from PrismLauncher assets into `public/sfx/` (`mc-totem.wav`, `mc-explode.wav`, `mc-orb.wav`, `mc-equip-netherite.wav`, `mc-glass.wav`), layered with `mc-click.wav`, `mc-levelup.wav`, `whoosh.wav` (pre-lapped `-5f`), `snap.wav`, `user-pop.wav`, `chime.wav`, `user-shutter.wav`, `user-riser.wav`, and `impact.wav`.
  - `CenterLogoSmash` centered `CPVP NETWORK` 3D pop with radial glow burst (`4.74s–5.94s`) while `WordCaptions` pauses via `hideWindows` (`4.72–5.96s`) so zero captions collide with the logo.
  - `ImpactFlashOverlay` (6-frame warm golden-white flash on End Crystal / Totem detonation) + `6f` damped `impactShake`.
  - `RadialWarpBlurEntry` radial zoom-streak ramping into `16px` blur for `IP: CPVPNETWORK.NET` / `PORT: 19132` (`CleanCtaOverlay` `variant="drive-blur"`).

## Normalized Voiceover Script

> "I joined this Minecraft server with $0, and got rich in 60 seconds. On CPVP Network, right-click any free /kit to lock your custom loadout, slice bamboo to auto-fill the highest player buy /order in /sell, then pop totems in ranked Crystal Duels. Join free right now."

## 10-Scene Shotlist (100% Brand-New `v10-*` Clips)

| # | Scene ID | Window (s) | Dur (s) | Source Clip (`public/footage/`) | Capture Method | Framing & VFX / Transition (`6f` overlap) | Layer SFX |
|---|---|---|---|---|---|---|---|
| 1 | `s1-hook` | `0.00–2.56` | `2.56` | `v10-fb-hook.mp4` | Flashback 9:16 60fps | `cover` + `IntroDropZoom` (`cut -> whip-left`) | `user-pop.wav`, `whoosh.wav` |
| 2 | `s2-spawn-npc` | `2.56–4.72` | `2.16` | `v10-fb-spawn-npc.mp4` | Flashback 9:16 60fps | `cover` sunlit Spawn stairs (`whip-left -> whip-up`) | pre-lap `whoosh.wav`, `mc-orb.wav` |
| 3 | `s3-topdown-logo` | `4.72–5.96` | `1.24` | `v10-fb-topdown-spawn.mp4` | Flashback 9:16 60fps | Top-down courtyard + `CenterLogoSmash` (`whip-up -> zoom-punch`) | pre-lap `whoosh.wav`, `chime.wav`, `user-pop.wav` |
| 4 | `s4-live-kit` | `5.96–8.80` | `2.84` | `v10-live-kit.mp4` | OBS 1080p60 + mouse | `gui-live` (`2140px`, `-95px` shift) Member Kit -> Kit Editor (`zoom-punch -> whip-left`) | `mc-click.wav` (x2), `mc-equip-netherite.wav` |
| 5 | `s5-live-bamboo` | `8.80–10.35` | `1.55` | `v10-live-bamboo.mp4` | OBS 1080p60 action | `cover` bright-graded Sword 1-tick bamboo slice (`whip-left -> whip-right`) | pre-lap `whoosh.wav`, `snap.wav`, `mc-orb.wav` |
| 6 | `s6-live-order` | `10.35–11.88` | `1.53` | `v10-live-order.mp4` | OBS 1080p60 + mouse | `gui-live` (`2040px`, `-110px` shift) `$500K` buy order tooltip (`whip-right -> whip-left`) | pre-lap `whoosh.wav`, `user-pop.wav` |
| 7 | `s7-live-sell` | `11.88–12.80` | `0.92` | `v10-live-sell.mp4` | OBS 1080p60 + mouse | `gui-live` (`2240px`) shift-click Bamboo in `/sell` (`whip-left -> zoom-punch`) | `mc-click.wav`, `mc-orb.wav`, `mc-levelup.wav` |
| 8 | `s8-crystal-totem` | `12.80–14.22` | `1.42` | `v10-fb-crystal-totem.mp4` | Flashback 9:16 60fps | `cover` solo End Crystal + golden Totem pop + `ImpactFlashOverlay` + `impactShake` (`zoom-punch -> whip-up`) | `mc-explode.wav`, `mc-totem.wav`, `impact.wav` |
| 9 | `s9-live-duel` | `14.22–15.92` | `1.70` | `v10-live-duel.mp4` | OBS 1080p60 + mouse | `gui-live` (`2140px`, `-95px` shift) `CRYSTAL PVP` tooltip (`whip-up -> zoom-pull`) | pre-lap `whoosh.wav`, `mc-click.wav`, `user-shutter.wav` |
| 10 | `s10-outro-cta` | `15.92–17.92` | `2.00` | `v10-fb-outro-crane.mp4` | Flashback 9:16 60fps | `RadialWarpBlurEntry` (`16px`) + `CleanCtaOverlay` (`IP: CPVPNETWORK.NET` / `PORT: 19132`) | pre-lap `user-riser.wav`, `chime.wav`, `user-pop.wav` |

## Verification Metrics (`node scripts/analyze-video.mjs out/video-10-final.mp4`)

- **Vertical 9:16:** `1080x1920 @ 60fps` — **PASS**
- **Duration Window:** `17.94s` (`28.38 MB`, `13.27 Mbps`) — **PASS**
- **Loudness:** `mean -17.2 dB`, `peak -1.0 dB` (`48000Hz 2ch`) — **PASS**
- **Trailing Silence:** `0s` — **PASS**
- **Cut Cadence (`scdet`):** `9` visual cuts (`avg 1.79s`, `max gap 4.09s`) — **PASS** (`5/5` clean)
