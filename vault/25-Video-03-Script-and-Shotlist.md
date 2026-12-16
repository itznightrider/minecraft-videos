# 25 — Video 03 Production Blueprint: Free Crate Keys & Spawners While AFK (`/afk` → `/shardshop`)

- **Server:** `CPVP Network`
- **IP (Java & Bedrock):** `cpvpnetwork.net`
- **Bedrock / Console Port:** `19132`
- **Platforms:** `Java & Bedrock • Port 19132`
- **Config File:** `src/config/video-03-script.json`
- **Target Composition:** `Video03Ad` (`src/compositions/Video03Ad.tsx`)
- **Format:** `1080×1920` (9:16), `30fps` Remotion output
- **Target Runtime:** **`16.25s`** (`16.0–17.5s` window, **Seamless Loop** ending `~0.25–0.35s` after the final word)
- **Algorithm Target:** **Saves + Replays (`110%+` Watch Time)** & **Shares**
- **Single Idea (`vault/21`):** *You don't need to spend a dollar for Crate Keys or Spawners on CPVP Network—just run `/afk` to stack Shards every 60 seconds and spend them in `/shardshop`.*
- **Verified Commands Guardrail:** Uses ONLY live-verified commands (`/afk`, `/shardshop`, `/tools`, `/ah`, `cpvpnetwork.net`, `19132`). **Zero** non-existent commands (`/warp`, `/warp ffa`, `/koth`, `/queue`).

---

## 1. Spoken Voiceover Script (`VoxCPM2` `"The Neighbor"`, 45 Display Words, Seamless Loop)

> **Exact Phonetic TTS Input (`--text` for `VoxCPM2` — CRITICAL):**
> `Free Crate Keys and Spawners just by going A-F-K. On C-P-V-P Network, type A-F-K and stack Shards every sixty seconds. Open shard shop for Crate Keys, Spawners, and Mythic Tools, flip loot on auction house, then drop straight into Crystal fights. Join cpvpnetwork dot net, port one nine one three two, to grab`

> **Normalized Display Captions (45 words, natural sentence case):**
> `Free Crate Keys and Spawners just by going /afk. On CPVP Network, type /afk and stack Shards every sixty seconds. Open /shardshop for Crate Keys, Spawners, and Mythic Tools, flip loot on /ah, then drop straight into Crystal fights. Join cpvpnetwork.net, port 19132, to grab`

- **Why `"to grab"`?** Forms a **Seamless Loop** directly back into Beat 1 (`"...to grab" → [0.28s breath] → "Free Crate Keys and Spawners just by going /afk."`). *(Note for `@editor`: if VoxCPM2 clips or trails awkwardly on `"to grab"`, swap the final two words to `"right now."` or `"today."` after listening to `public/audio/video-03.mp3` via `read_file`.)*

### Voice Generation Command (`@editor`)
```powershell
node scripts/generate-voice.mjs --text "Free Crate Keys and Spawners just by going A-F-K. On C-P-V-P Network, type A-F-K and stack Shards every sixty seconds. Open shard shop for Crate Keys, Spawners, and Mythic Tools, flip loot on auction house, then drop straight into Crystal fights. Join cpvpnetwork dot net, port one nine one three two, to grab" --out public/audio/video-03 --voice "The Neighbor" --engine-id voxcpm2 --speed 1.06 --instruct "energetic, confident young American creator, upbeat pacing, crisp studio microphone"
```
- **Phonetic Guardrail:** NEVER pass raw `"19132"` to `VoxCPM2` (it reads *"nineteen thousand one hundred and thirty-two"*). Always pass `"port one nine one three two"`, `"C-P-V-P Network"`, `"A-F-K"`, `"shard shop"`, `"auction house"`, and `"cpvpnetwork dot net"`.
- **Caption Display Normalization (`public/audio/video-03.timings.json`):**
  - `"A-F-K"` / `"A F K"` → `"/afk"` (keep trailing `.` on Beat 1)
  - `"C-P-V-P"` / `"C P V P"` → `"CPVP"`
  - `"shard shop"` → `"/shardshop"`
  - `"auction house"` → `"/ah,"`
  - `"cpvpnetwork dot net"` → `"cpvpnetwork.net,"`
  - `"one nine one three two"` → `"19132,"`

---

## 2. Music, Sound Design & Reference Polish (`@editor`)

- **BGM Mood (`vault/22`):** **`upbeat`** — `public/audio/bgm-upbeat.mp3` (`122 BPM` F major bouncy pop-synth via `node scripts/generate-bgm.mjs --all`). Gives instant sonic freshness after V1 & V2's `hype` trap beats.
- **Pre-Lapped Transitions:** Trigger `whoosh.wav` or `riser.wav` **`3–4` frames BEFORE** hard visual cuts (`Math.max(0, sceneStartFrame - 4)`).
- **200ms Impact Silence (`computeBgmVolume`):** Duck BGM to `0.05` for **`200ms` (`10.35s–10.55s` target)** right before the remixed `v2-shot-5.mp4` crystal detonation, snapping back on `OneFrameFlash` + `impact.wav`.
- **Zero Pulsating (`minecraft-creator` + V2 Standard):** Keep `beatPulse = false`, `exitZoom = false`, and zero `MicroShake` wobble everywhere.
- **Reference Captions (`WordCaptions` `mode="reference-center"`):** Bundled `CPVPMontserrat` ExtraBold, pure `#FFFFFF`, natural sentence case, `0°` straight, `10px #000000` stroke, zero neon glow, 1 word centered at 50% Y.
- **Loudness & Tail (`scripts/analyze-video.mjs`):** `-15.0` to `-17.8 dB` mean (`-16.2 dB` target), `<= -1.4 dB` peak, trailing silence `~0.25–0.35s` after final spoken word.

---

## 3. 7-Beat Acceleration-Curve Storyboard & Reuse/Remix Plan (`16.25s` Target)

| Beat | Scene ID | Window | Dur | Visual Asset (`public/footage/`) | Remix / Framing Techniques (`>= 2` per reused clip) | UI Overlay & Audio Cues | Spoken Cue |
| :-: | :--- | :--- | :-: | :--- | :--- | :--- | :--- |
| **1** | `shardshop-hook` | `0.00s – 2.10s` | `2.10s` | **`v3-gui-shardshop.png`** (New PNG) + `v2-shot-3.mp4` BG | Real `/shardshop` chest GUI (`MinecraftGuiScene`, `zoomFrom: 1.00 → 1.06`, `hover-shop` cursor) over remixed `v2-shot-3.mp4` (**`flipX: true` + `startFromSec: 0.70` + darkened blur**) | Top `MinecraftChatToast`: `SHARDS ▶ +1 Shard every 60s` + frame-0 `pop.wav` | *"Free Crate Keys and Spawners just by going `/afk`."* |
| **2** | `brand-spawn-pop` | `2.10s – 4.00s` | `1.90s` | **`v2-shot-7.mp4`** (Reused) | **`startFromSec: 0.75` + `playbackRate: 1.22` + `zoomFrom: 1.08 → 1.14` + `flipX: true`** *(Note: check NPC text; if mirrored text distracts, set `flipX: false` with `contrast(1.06) saturate(1.12)`)* | Transparent `public/brand/logo.png` dead-center (NO box); pre-lapped `whoosh.wav` (`-4f`) + `pop.wav` | *"On CPVP Network, type `/afk`"* |
| **3** | `afk-pool-proof` | `4.00s – 6.25s` | `2.25s` | **`v3-afk-pool.png`** (New PNG) | Live `/afk` (`worlds:afk`) screenshot (`blurPx: 0`, `dim: 0.08`, smooth zoom `1.00 → 1.07`) | Top `MinecraftChatToast`: `SHARDS ▶ Next Shard in 57s`; pre-lapped `riser.wav` (`-4f`) + `click.wav` | *"and stack Shards every sixty seconds."* |
| **4a** | `shardshop-proof` | `6.25s – 7.55s` | `1.30s` | **`v3-gui-shardshop.png`** (New PNG) + `v2-shot-3.mp4` BG | Rapid GUI cut (`1.30s`): `MinecraftGuiScene` (`zoomFrom: 1.01 → 1.07`, `click-kit` cursor onto Crate Key / Spawner slot) over flipped `v2-shot-3.mp4` (`startFromSec: 1.10`) | Pre-lapped `whoosh.wav` (`-3f`) + `click.wav` | *"Open `/shardshop` for Crate Keys, Spawners,"* |
| **4b** | `tools-proof` | `7.55s – 8.80s` | `1.25s` | **`v3-gui-tools.png`** (New PNG) + `v2-shot-7.mp4` BG | Rapid GUI cut (`1.25s`): `MinecraftGuiScene` (`zoomFrom: 1.02 → 1.08`, `hover-shop` cursor over Mythic Tools) over sliced `v2-shot-7.mp4` (`startFromSec: 1.25`) | Pre-lapped `whoosh.wav` (`-3f`) + `click.wav` | *"and Mythic Tools,"* |
| **5** | `ah-economy-flip` | `8.80s – 10.10s` | `1.30s` | **`v3-gui-ah.png`** (New PNG) + `v2-shot-8.mp4` BG | Rapid GUI cut (`1.30s`): `MinecraftGuiScene` (`zoomFrom: 1.00 → 1.06`, `hover-shop` cursor over Spawners/Gapples) over flipped `v2-shot-8.mp4` (`startFromSec: 0.40`) | Top `MinecraftChatToast`: `AUCTION ▶ Balance: $38M`; pre-lapped `riser.wav` (`-4f`) + `pop.wav` | *"flip loot on `/ah`,"* |
| **6** | `crystal-pvp-payoff` | `10.10s – 13.05s` | `2.95s` | **`v2-shot-5.mp4`** (Reused) | **`flipX: true` + `startFromSec: 0.25` + speed ramp (`1.25x` approach → `0.85x` golden Totem pop) + `OneFrameFlash` at detonation** (`blurPx: 0`, `dim: 0.12`) | **`200ms` Impact Silence** (`10.35s–10.55s` via `computeBgmVolume`) + `impact.wav` on blast | *"then drop straight into Crystal fights."* |
| **7** | `clean-minimal-cta` | `13.05s – 16.25s` | `3.20s` | **`v2-shot-8.mp4`** (Reused) | **`flipX: true` + `startFromSec: 0.65` + `playbackRate: 0.95` + `zoomFrom: 1.04 → 1.09`** (`blurPx: 0`, `dim: 0.18`) | `CleanCtaOverlay` (`cpvpnetwork.net` + `Java & Bedrock • Port 19132`); pre-lapped `whoosh.wav` (`-4f`) + `chime.wav`; ends `~0.30s` after `"grab"` | *"Join cpvpnetwork.net, port 19132, to grab"* |

---

## 4. Production Handoff & QA Gate

1. **`@filmer` (`#40`):** Capture & inspect `public/footage/v3-afk-pool.png`, `v3-gui-shardshop.png`, `v3-gui-tools.png`, and `v3-gui-ah.png` (`1920×1009`, menus closed cleanly afterward).
2. **`@editor` (`#41`):** Generate `public/audio/video-03.mp3` + `.timings.json` via VoxCPM2 (`48 kHz`, `64 steps`), listen via `read_file`, normalize display words, build `Video03Ad.tsx` + register in `src/Root.tsx`, align all cuts within `±0.15s`, verify `npx.cmd tsc --noEmit`, render `out/video-03-final.mp4` (`--gl=angle`), run `node scripts/analyze-video.mjs out/video-03-final.mp4`, watch `out/video-03-final.mp4` via `read_file`, and post `@reviewer [done]`.
3. **`@reviewer` (`#42`):** Verify `analyze-video.mjs`, listen to `video-03.mp3`, watch `out/video-03-final.mp4`, audit all 6 criteria (`>= 8.5/10` target), and write `vault/26-Video-03-Review.md`.
