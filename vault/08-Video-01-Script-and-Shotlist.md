# 08 — Video 01 Production Blueprint: Zero-Grind Crystal PvP

- **Server:** `CPVP Network`
- **IP (Java & Bedrock):** `cpvpnetwork.net`
- **Bedrock / Console Port:** `19132`
- **Discord:** `discord.gg/cpvpnetwork`
- **Platforms:** `Java • Bedrock • Console`
- **Config File:** `src/config/video-01-script.json`
- **Target Format:** `1080×1920` (9:16), `30fps` Remotion output (`60fps` Flashback source)
- **Target Duration:** `19.0s` (within `15–22s` optimal window; adjust scene cuts slightly after TTS timing generation if needed)

---

## 1. Spoken Voiceover Script (44 Words)

> **Exact TTS Input (`--text`):**
> `Stop grinding hours just to fight. On CPVP Network, spawn stacked in seconds. Grab a free /kit with totems and crystals, dominate /warp ffa, and climb ranked /duel to 2,400 ELO. Play on Java, Bedrock, or Console. Join cpvpnetwork.net, Bedrock port 19132, right now!`

### Voice Generation Command (`@editor`)
```powershell
node scripts/generate-voice.mjs --text "Stop grinding hours just to fight. On CPVP Network, spawn stacked in seconds. Grab a free /kit with totems and crystals, dominate /warp ffa, and climb ranked /duel to 2,400 ELO. Play on Java, Bedrock, or Console. Join cpvpnetwork.net, Bedrock port 19132, right now!" --out public/audio/video-01
```
- Listen to `public/audio/video-01.mp3` and inspect `public/audio/video-01.timings.json`.
- If `durationSec` differs from `19.0s`, shift `startSec`/`durationSec` in `src/config/video-01-script.json` (or pass `--rate "+10%"` / `"+12%"`) so every visual cut lands within **±0.15s** of its spoken cue and the final CTA (`Join cpvpnetwork.net...`) holds **2.8–3.5s**.

---

## 2. Second-by-Second Visual Storyboard & Audio/Caption Cues

| Scene ID | Time Window | Dur | Spoken Cue | Visual Proof & Remotion Overlay | Transition & SFX | Caption Highlights (`WordCaptions`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `hook-crystal` | `0.0s – 1.6s` | `1.6s` | *"Stop grinding hours just to fight."* | **Raw `v1-shot-1.mp4`** — Instant End Crystal detonation & magenta shockwave in slow-mo ramp (`overlay: "none"`). Zero fade-in. | `slam` (`#FF2AEF` flash), `sfx: "pop"` (`0.65`) | `STOP` (**#FF3B5C Red**) |
| `brand-reveal` | `1.6s – 4.0s` | `2.4s` | *"On CPVP Network, spawn stacked in seconds."* | **`v1-shot-2.mp4`** — Spawn End Crystal monument orbit + **`LogoPopIn`** (`variant: "logo"`, subtitle `"INSTANT CRYSTAL PVP"`). | `whip`, `sfx: "whoosh"` (`0.50`) | `CPVP` (**#FF2AEF Magenta**) |
| `kit-proof` | `4.0s – 6.4s` | `2.4s` | *"Grab a free /kit with totems and crystals,"* | **`v1-shot-3.mp4`** — Kit equip transformation + **`GuiPopupCard`** (`title: "FREE CRYSTAL KIT"`, `badge: "/KIT"`). | `flash`, `sfx: "click"` (`0.55`) | `FREE` (**#22C55E Green**), `/KIT` (**#FF2AEF**), `TOTEMS` (**#FACC15 Gold**), `CRYSTALS` (**#FF2AEF**) |
| `ffa-combo` | `6.4s – 8.6s` | `2.2s` | *"dominate /warp ffa,"* | **Raw `v1-shot-4.mp4`** — `TRACK_ENTITY` pearl-to-obsidian-to-crystal combo in Crystal FFA (`overlay: "none"`, `zoomAmount: 0.12`). | `whip`, `sfx: "whoosh"` (`0.50`) | `/WARP` (**#FF2AEF**), `FFA` (**#FACC15 Gold**) |
| `duel-totem-pop` | `8.6s – 10.6s` | `2.0s` | *"and climb ranked /duel"* | **Raw `v1-shot-5.mp4`** — Solo crystal/anchor self-totem pop climax with golden Totem of Undying burst in slow-mo ramp (`overlay: "none"`). | `flash` (`#FACC15` flash), `sfx: "pop"` (`0.65`) | `RANKED` (**#FACC15**), `/DUEL` (**#FF2AEF**) |
| `elo-climb` | `10.6s – 13.0s` | `2.4s` | *"to 2,400 ELO."* | **`v1-shot-6.mp4`** — Solo hero sprint/victory orbit + **`MoneyCounter`** (`0 -> 2400`, suffix `" ELO"`, label `"RANKED DUELS ELO"`). | `slam`, `sfx: "chime"` (`0.55`) | `2,400` (**#FACC15**), `ELO` (**#FACC15**) |
| `crossplay-proof` | `13.0s – 15.6s` | `2.6s` | *"Play on Java, Bedrock, or Console."* | **`v1-shot-7.mp4`** — `/spawn` tour & portal/arena flyover + **`GuiPopupCard`** (`title: "FULL CROSSPLAY"`, `badge: "24/7 LIVE"`). | `whip`, `sfx: "pop"` (`0.50`) | `PLAY` (**#22C55E**), `JAVA` / `BEDROCK` / `CONSOLE` (**#FACC15**) |
| `cta-outro` | `15.6s – 19.0s` | `3.4s` | *"Join cpvpnetwork.net, Bedrock port 19132, right now!"* | **`v1-shot-8.mp4`** — Hero crane-up blurred (`blurPx: 6`) behind **`IpCtaBanner`** (`showLogo: true`, `cpvpnetwork.net`, `Bedrock Port: 19132`, `Java • Bedrock • Console`). | `slam` (`#FF2AEF` flash), `sfx: "chime"` (`0.60`) | `JOIN` (**#22C55E**), `CPVPNETWORK.NET` (**#FF2AEF**), `BEDROCK` (**#FACC15**), `19132` (**#FF2AEF**), `NOW` (**#22C55E**) |

---

## 3. Gameplay Actions & Flashback 9:16 Shot Recipes (`@filmer`)

> **Global Capture Rules:**
> - **Solo-Only Filming Rule:** Every shot MUST be 100% solo-filmable on one account (no sparring partners, no staged 1v1 opponents, no second accounts — use solo `/kit`, solo obsidian/crystal placement & self-detonation/totem pop, solo spawn/arena flyovers, solo GUIs, or incidental ambient lobby players only).
> - Load `flashback-director` skill before calling `director_*` tools.
> - Keep Minecraft in **windowed mode (`F11`)**, shaders (Complementary Unbound or BSL medium-high), clean HUD (`F1` during replay export).
> - Export every clip at **`1080×1920` (9:16), `60fps`** into `public/footage/` with ~0.5–1.0s extra tail padding for `@editor` speed/trim control.
> - Keep main action inside the **middle 40–60% vertical safe zone** (avoid top 12% status bar, bottom 25% TikTok caption zone, right 12% icon stack).
> - Run `director_configure_entities` to hide cluttered lobby/NPC nametags where needed, and `director_check_path` on every camera spline before export.

### `public/footage/v1-shot-1.mp4` — Hook: Crystal Explosion Impact (`2.5s` source, `0.0–1.6s` used)
- **Minecraft Setup (`mcpfabric`):** Join `cpvpnetwork.net`, run `/kit` (Crystal kit), enter `/warp ffa`, place obsidian solo in the arena, place an End Crystal, and self-detonate immediately with a sword/punch while holding a totem.
- **Flashback Recipe:**
  1. `director_scan_highlights` to locate exact crystal detonation / velocity spike frame.
  2. `director_create_shot`: tight `CAMERA_ORBIT` (`45°` arc, distance `3.2–4.0` blocks, **FOV `85`**) centered on the End Crystal explosion.
  3. Speed ramp: **`1.0x` (0.0–0.4s) → `0.25x` (0.4–1.3s on explosion burst) → `1.0x`**.
  4. `director_check_path` to confirm zero obsidian/floor clipping.

### `public/footage/v1-shot-2.mp4` — Spawn Monument Reveal (`3.0s` source, `1.6–4.0s` used)
- **Minecraft Setup (`mcpfabric`):** Teleport to `/spawn`, stand centered facing the main CPVP Network End Crystal monument / spawn landmark.
- **Flashback Recipe:**
  1. `director_configure_entities` to hide noisy hologram/floating text tags if overlapping center frame.
  2. `director_create_shot`: smooth `CAMERA_ORBIT` (`60°` arc, gentle crane-up from eye level to `+4` blocks, **FOV `70`**).
  3. Constant `1.0x` smooth motion; `director_check_path` verified.

### `public/footage/v1-shot-3.mp4` — Free `/kit` & Instant Gear-Up (`3.0s` source, `4.0–6.4s` used)
- **Minecraft Setup (`mcpfabric`):** Start with an empty inventory/armor at spawn or safe arena edge, run `/kit`, click/equip the Crystal PvP kit so enchanted Netherite armor + End Crystals/Totem snap onto the player immediately.
- **Flashback Recipe:**
  1. `director_create_shot`: front-3/4 medium tracking dolly (`2.8` blocks out, **FOV `72`**) pushing slightly toward the player as armor equips (`0.8s` mark).
  2. Frame the player in the lower-center third so Remotion's `GuiPopupCard` above/center stays balanced.

### `public/footage/v1-shot-4.mp4` — `/warp ffa` Pearl-Crystal Combo (`3.0s` source, `6.4–8.6s` used)
- **Minecraft Setup (`mcpfabric`):** In `/warp ffa` (solo), pearl aggressively across the arena, place obsidian, and place & self-detonate 1–2 End Crystals in rapid succession.
- **Flashback Recipe:**
  1. `director_create_shot`: `TRACK_ENTITY` following the solo player with a lateral parallax offset (`3.5` blocks side/behind, **FOV `85`**).
  2. Playback speed `1.1x–1.15x` for high kinetic energy; `director_check_path` mandatory to avoid pillars/obsidian walls.

### `public/footage/v1-shot-5.mp4` — Solo Totem Pop Slow-Mo (`3.0s` source, `8.6–10.6s` used)
- **Minecraft Setup (`mcpfabric`):** Solo in arena, trigger a close-range End Crystal or Respawn Anchor self-detonation while holding a Totem of Undying in offhand to produce a golden Totem pop particle burst.
- **Flashback Recipe:**
  1. `director_scan_highlights` to lock onto the exact totem-pop / damage frame.
  2. `director_create_shot`: low-angle `CAMERA_ORBIT` (`50°` sweep, **FOV `80`**) around the player's totem explosion.
  3. Speed ramp: **`1.0x` → `0.2x` on totem particles (0.8s) → `1.0x`**.

### `public/footage/v1-shot-6.mp4` — Hero Sprint / Victory Orbit for `2,400 ELO` Counter (`3.0s` source, `10.6–13.0s` used)
- **Minecraft Setup (`mcpfabric`):** Solo hero sprint/jump across arena high-ground or spawn platform holding an enchanted sword + totem.
- **Flashback Recipe:**
  1. `director_create_shot`: upward crane + `35°` hero orbit (**FOV `72`**) keeping the player in the **middle-lower half (y = 50–72%)** so `MoneyCounter` (`topPx: 190`) sits cleanly over sky above the player's head.

### `public/footage/v1-shot-7.mp4` — `/spawn` Tour & Portal/Arena Flyover (`3.5s` source, `13.0–15.6s` used)
- **Minecraft Setup (`mcpfabric`):** Solo `/spawn` tour sweeping past spawn portals, NPCs, and arena vistas (plus any incidental ambient lobby players naturally present — no staged players).
- **Flashback Recipe:**
  1. `director_create_shot`: smooth aerial flyover (`CAMERA_DOLLY`, **FOV `68`**) gliding 5–7 blocks over the `/spawn` tour and arena portals.
  2. `director_check_path` verified.

### `public/footage/v1-shot-8.mp4` — Hero Skyline Outro (`4.0s` source, `15.6–19.0s` used)
- **Minecraft Setup (`mcpfabric`):** Stand on a scenic spawn vantage point looking across CPVP Network's End Crystal architecture and PvP arenas.
- **Flashback Recipe:**
  1. `director_create_shot`: slow hero crane-up & tilt (**FOV `65`**, speed `0.85x`) for an uncluttered gradient backdrop behind `IpCtaBanner`.

---

## 4. Remotion Polish & Audio Mix Checklist (`@editor`)

1. **Composition Wiring:** Wire `src/config/video-01-script.json` into `src/Root.tsx` (as `Video01Ad` using `CustomScriptAd`, or via `CustomScriptAd` props) rendering `out/video-01-final.mp4` with `--gl=angle`.
2. **TikTok Safe-Zone Captions:** Pass `captionsBottomPx={340}` (read from `video-01-script.json` if supported) so `WordCaptions` sits cleanly above TikTok's bottom ~22% UI dead zone (`y ≈ 420px` from bottom) without colliding with center cards.
3. **Audio & Loudness Target:**
   - Synthesize VO to `public/audio/video-01.mp3` + `public/audio/video-01.timings.json`.
   - If you add energetic background music (ducked well below VO), keep overall integrated loudness around **`-16` to `-17 dB` mean** (peaks `-1.5` to `-3.0 dB`, zero clipping).
   - Verify SFX (`pop`, `whoosh`, `click`, `chime`) land cleanly on every transition boundary without overpowering the VO.
4. **Final Timing Sync:** Adjust scene `startSec` / `durationSec` in `CustomScriptAd` props or config to match exact `video-01.timings.json` word timestamps so no spoken feature lags behind its visual proof.
