# 30 — Video 06 Script & Shotlist (`$0 to Rich / 60-Second Secret Money Method`)

- **Composition ID:** `Video06Ad` (`src/compositions/Video06Ad.tsx`)
- **Output:** `out/video-06-final.mp4` (`1080×1920 @ 60fps`, `18.69s`, `32.45 MB`)
- **Format & User Upgrades:** **100% live 60fps video (zero static PNG screenshots)** recreating the DonutSMP `"$0 to Rich"` progression loop on **CPVP Network** (`cpvpnetwork.net`, Bedrock Port `19132`): live `/kit` mouse hover & click -> Inventory showcase, live Spawn `RANDOM TELEPORT` Earth globe -> `OVERWORLD` mouse hover & click, **Diamond Sword** rapidly slicing sunlit Bamboo Jungle stalks (`54` bamboo harvested), and live `/sell` deposit + **`+$4.86K`** green cash popup.
- **Voiceover:** Gemini 3.8 Flash TTS (`Puck`, `18.528s`) -> VoiceStudio Whisper phrase-aligned word timings (`public/audio/video-06.timings.json`).
- **BGM:** `public/audio/bgm-gossip-talk.mp3` starting at its `10.8s` bounce drop (`base = 0.16`), with a **200ms (`12 frames @ 60fps`) Impact Silence** (`16.20s..16.40s`) before the End Crystal detonation hit.

---

## 1. Live Capture & Rendering Upgrades
1. **Desktop Bridge Fix (`scripts/mc-desktop-bridge.py`):** Patched `find_minecraft_window()` with `_is_java_process(hwnd)` (`QueryFullProcessImageNameW` checking `javaw.exe` / `java.exe`) so non-game windows starting with `"Minecraft"` are ignored.
2. **Full `1920×1080 @ 60fps` Zero-B-Frame Master Clips (`-bf 0 -g 30`):**
   - `public/footage/v6-live-kit-claim.mp4` (`5.20s`): Real mouse cursor gliding onto `MEMBER KIT` (`✓ Ready to claim!`), left-click claiming (`KITS ▶ You claimed the MEMBER KIT (Crystal)!`), and opening Survival Inventory (`E`) showing Full Diamond Armor, Diamond Sword, Totems, Pearls, and End Crystals.
   - `public/footage/v6-live-rtp-overworld.mp4` (`4.47s`): Sparkling Spawn `RANDOM TELEPORT` Earth globe click -> `Random Teleport` GUI -> real mouse cursor hovering `OVERWORLD` (`Teleports you to a random place in the overworld!`) -> teleport into Overworld.
   - `public/footage/v6-live-break-bamboo.mp4` (`4.60s`): Sunlit Bamboo Jungle clear where `Diamond Sword` insta-slices 54 bamboo blocks (`44 -> 162` Bamboo) and scoops up flying drops.
   - `public/footage/v6-live-sell.mp4` (`6.60s`): `SELL MENU` deposit of `64 + 64 + 26` Bamboo (`154` total) closing into a bright green **`+$4.86K`** screen payout popup (`$12k -> $17k`).
3. **Unclipped Live GUI Framing (`LiveGuiVideoLayer`):** Renders `1920×1080` menu-hover clips scaled to `2420px` inside `1080×1180` over a blurred live duplicate backdrop with configurable horizontal centering (`guiShiftX`) so wide tooltips (`MEMBER KIT`, `OVERWORLD`) stay 100% legible without right-edge clipping.
4. **User Desktop SFX Imported (`public/sfx/user-*.wav`):** `user-pop.wav`, `user-riser.wav`, `user-shutter.wav`, `user-anvil.wav`, `user-typing.wav`, `user-vineboom.wav` (all `48 kHz` stereo WAV) layered alongside `mc-click.wav`, `mc-levelup.wav`, `whoosh.wav`, `impact.wav`, and `chime.wav`.

---

## 2. Spoken Script (`57` Display Words)
> "Stop mining caves on Day 1. Get rich fast on CPVP Network with zero fighting. Open `/kit`, click starter kit, and grab free gear. Click the RTP globe at spawn, pick Overworld, then slice a bamboo farm with your sword. Drop it in `/sell` to stack cash for full Netherite and Crystal PvP. IP and port on screen."

---

## 3. 13-Scene All-Video Timeline (`60fps`, `beatPulse: false`, `exitZoom: false`)

| # | Window (s) | Dur (s) | Asset & Framing | Transition & SFX |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `0.00–2.08` | `2.08` | `v2-shot-4.mp4` (`cover`, `startFrom: 0.25`) | `cut` · `user-pop.wav` |
| 2 | `2.08–4.30` | `2.22` | `v2-shot-3.mp4` + `TimedLogoPop` (`3.10–4.13s`, captions paused) | `whip` · pre-lap `whoosh.wav` · `user-pop.wav` @ `1.02s` |
| 3 | `4.30–5.28` | `0.98` | `v2-shot-6.mp4` (`cover`, `startFrom: 0.25`) | `whip` · `mc-levelup.wav` |
| 4 | `5.28–7.22` | `1.94` | **`v6-live-kit-claim.mp4`** (`gui-live`, `shiftX: -72`, `startFrom: 0.35`, mouse hover & click `MEMBER KIT`) | `whip` · pre-lap `whoosh.wav` · `user-shutter.wav` + `mc-click.wav` @ `1.45s` |
| 5 | `7.22–8.32` | `1.10` | **`v6-live-kit-claim.mp4`** (`gui-live`, `shiftX: -20`, `startFrom: 3.35`, Inventory `E` w/ Full Diamond Armor & Sword) | `cut` · `user-pop.wav` |
| 6 | `8.32–9.35` | `1.03` | **`v6-live-rtp-overworld.mp4`** (`cover`, `startFrom: 0.0`, Spawn RTP Earth Globe) | `whip` · pre-lap `whoosh.wav` · `mc-click.wav` |
| 7 | `9.35–11.02` | `1.67` | **`v6-live-rtp-overworld.mp4`** (`gui-live`, `shiftX: -65`, `startFrom: 0.90`, mouse hover `OVERWORLD` & click) | `cut` · `mc-click.wav` @ `0.95s` |
| 8 | `11.02–13.08` | `2.06` | **`v6-live-break-bamboo.mp4`** (`cover`, `62% 50%`, `startFrom: 0.35`, Diamond Sword bamboo slice + pickup) | `slam` · `user-anvil.wav` + `user-pop.wav` @ `1.10s` |
| 9 | `13.08–14.04` | `0.96` | **`v6-live-sell.mp4`** (`gui-live`, `shiftX: 0`, `startFrom: 0.45`, `SELL MENU` deposit) | `whip` · pre-lap `whoosh.wav` · `mc-click.wav` + `user-typing.wav` @ `0.32s` |
| 10 | `14.04–15.10` | `1.06` | **`v6-live-sell.mp4`** (`cover`, `52% 50%`, `startFrom: 4.10`, live **`+$4.86K`** popup) | `slam` · `mc-levelup.wav` + `user-pop.wav` @ `0.25s` |
| 11 | `15.10–15.92` | `0.82` | `v2-shot-2.mp4` (`cover`, `startFrom: 0.40`, Full Netherite flex) | `whip` · `user-pop.wav` |
| 12 | `15.92–17.16` | `1.24` | `v2-shot-5.mp4` (`cover`, `startFrom: 0.32`, End Crystal detonation) | `flash` · pre-lap `user-riser.wav` (`-0.70s`) · **200ms BGM Silence (`16.20–16.40s`)** · `impact.wav` @ `0.48s` |
| 13 | `17.16–18.69` | `1.53` | `v2-shot-8.mp4` (`cover`, `blurPx: 10`, `CleanCtaOverlay` `IP: CPVPNETWORK.NET` / `PORT: 19132`) | `whip` · pre-lap `whoosh.wav` · `chime.wav` |

---

## 4. Quantitative QA (`scripts/analyze-video.mjs`)
- **Vertical 9:16:** `1080x1920 @ 60fps` — **PASS**
- **Duration Window (`13–22s`):** `18.69s` — **PASS**
- **Loudness (`-15.0` to `-17.8 dB` mean, `<= -1.0 dB` peak):** `mean -17.2 dB`, `peak -1.7 dB` (`48000Hz 2ch`) — **PASS**
- **Trailing Silence (`<= 0.50s`):** `0s` — **PASS**
- **Cut Cadence (`avg <= 2.6s`):** `13 visual cuts`, `avg 1.34s`, `max gap 2.25s` — **PASS (`5/5 PASS`)**
