# 11 — Video 02 Production Blueprint: `@itznightrider` Reference-Match Crystal PvP Ad

- **Server:** `CPVP Network`
- **IP (Java & Bedrock):** `cpvpnetwork.net`
- **Bedrock / Console Port:** `19132`
- **Platforms:** `Java & Bedrock • Port 19132`
- **Config File:** `src/config/video-02-script.json`
- **Target Composition:** `Video02Ad` (`src/compositions/Video02Ad.tsx`)
- **Target Format:** `1080×1920` (9:16), `30fps` Remotion output (`60fps` source + crisp live PNG GUIs)
- **Target Duration:** **`18.0s`** (`17–19s` optimal window; ending `~0.3s` after the final spoken word)
- **Reference Benchmarks Matched:**
  - `step_17_shot_8.png` — Unblurred `/spawn` flyover with clean transparent `CPVP NETWORK` logo centered (NO card/box around logo)
  - `step_17_shot_9.png` — Real in-game Minecraft `/shop` chest GUI + `#100010` dark purple tooltip
  - `step_86_shot_4.png` — Real in-game Minecraft `/kits` chest GUI + kit tooltip
  - `step_10_shot_4.png` — Sharp unblurred shadered gameplay + centered bold pure-white `cpvpnetwork.net` + clean minimal `Java & Bedrock • Port 19132` label underneath (NO giant neon purple web card)

---

## 1. Spoken Voiceover Script (`VoiceStudio` `"nightrider"`, 45 Display Words)

> **Exact TTS Input (natural spoken English — no slashes or dots):**
> `Don't waste hours grinding boring servers. Welcome to C P V P Network. Check the gear shop, claim free Netherite kits instantly, and pearl straight into crystal fights. Pop End Crystals and golden totems with smooth hits and zero lag. Join Java or Bedrock at cpvpnetwork dot net, port 19132.`

> **Normalized Display Captions (45 words, natural sentence case):**
> `Don't waste hours grinding boring servers. Welcome to CPVP Network. Check the gear shop, claim free Netherite kits instantly, and pearl straight into crystal fights. Pop End Crystals and golden totems with smooth hits and zero lag. Join Java or Bedrock at cpvpnetwork.net, port 19132.`

### Voice Generation Commands (`@editor`)
```powershell
C:\Users\loren\AppData\Local\Programs\VoiceStudio\resources\cli\voicestudio.exe speak --voice nightrider --language English --speed 1.06 -o public/audio/video-02.wav --overwrite "Don't waste hours grinding boring servers. Welcome to C P V P Network. Check the gear shop, claim free Netherite kits instantly, and pearl straight into crystal fights. Pop End Crystals and golden totems with smooth hits and zero lag. Join Java or Bedrock at cpvpnetwork dot net, port 19132."
C:\Users\loren\AppData\Local\Programs\VoiceStudio\resources\cli\voicestudio.exe transcribe --format verbose_json --language en -o public/audio/video-02.transcribe.json public/audio/video-02.wav
```
- **Voice Quality Check:** Always pass `--language English` (because `nightrider`'s DB language defaults to German) and **listen to `public/audio/video-02.mp3` via `read_file`** to verify crisp, artifact-free speech (only fall back to `--voice "Demo Voice"` if `nightrider` exhibits synthesis artifacts).
- **Caption Normalization in `video-02.timings.json`:** Merge multi-token spoken forms cleanly:
  - `"C P V P"` → `"CPVP"`
  - `"cpvpnetwork dot net"` → `"cpvpnetwork.net"`
  - `"nineteen one thirty two"` (if transcribed as words) → `"19132"`
  - `"Nether right"` / `"nighterite"` (if Whisper misspells) → `"Netherite"`
- **Audio Mix & Tail:** Layer subtle `public/audio/bgm-128.mp3` + crisp SFX (`whoosh`, `pop`, `click`, `snap`, `chime`), target **`-16.0` to `-17.0 dB` mean** and **`<= -1.5 dB` max peak** (zero clipping), and end `~0.3s` after `"19132."`.

---

## 2. Reference Style & Editing Rules (`@editor`)

1. **ZERO Pulsating / Wobble (CRITICAL):**
   - `beatPulse = false`, `exitZoom = false`, `microShake = false` everywhere (`SceneTransition.tsx`, `IpCtaBanner.tsx`, `Video02Ad.tsx`). Camera & overlays must be rock-steady.
2. **Exact Reference Captions (`WordCaptions`):**
   - **Bundled Font:** Real clean bold geometric sans-serif (`Inter Bold/ExtraBold` or `Montserrat Bold` bundled locally in `public/fonts/` or `@remotion/google-fonts` — NEVER Arial Black fallback).
   - **Color & Stroke:** Pure **`#FFFFFF`** white fill, uniform **`~8–10px #000000`** outline (`paintOrder: "stroke fill"`), clean dark drop shadow (**NO neon magenta glow**, **NO rainbow colors**).
   - **Layout & Case:** **Natural sentence case** (`"Don't"`, `"free"`, `"shop,"`, `"kits"`, `"cpvpnetwork.net"`), **straight `0deg`** (NO tilt), **1 word per beat** (or `"cpvpnetwork.net"`), **dead-center vertically (`50%` Y)** of the 9:16 frame.
3. **Zero Fake Purple Web Cards:**
   - Do NOT use `GuiPopupCard`, `TierListShowcase`, `HookBadge`, `CrossplayBadges`, or giant neon-purple `IpCtaBanner` in `Video02Ad.tsx`.
   - Use **transparent `public/brand/logo.png`**, **real live PNG GUIs** (`v2-gui-shop.png`, `v2-gui-kits.png`), **sharp unblurred gameplay (`blurPx: 0`)**, and a **clean minimal text CTA** (`cpvpnetwork.net` + `Java & Bedrock • Port 19132`).

---

## 3. Second-by-Second Storyboard (18.0s Target, 100% Solo-Filmed Assets)

| # | Scene ID | Window | Dur | Asset (`public/footage/`) | Spoken Cue | Visual & Motion Treatment | SFX |
| :-: | :--- | :--- | :-: | :--- | :--- | :--- | :--- |
| **1** | `grayscale-hook` | `0.00s – 2.10s` | `2.10s` | `v2-shot-1.mp4` (`startFromSec: 0.00`, `1.05x`) | *"Don't waste hours grinding boring servers."* | **Grayscale Opening Hook:** `filter: grayscale(1) contrast(1.08)`, `blurPx: 0`, `dim: 0.14`, smooth `0.06` slow zoom over `/spawn` promenade dolly — snapping cleanly into full vibrant color on Scene 2. | `whoosh` (`0.45`) |
| **2** | `logo-spawn-reveal` | `2.10s – 3.90s` | `1.80s` | `v2-shot-3.mp4` (`startFromSec: 0.10`, `1.00x`) | *"Welcome to CPVP Network."* | **Color Snap + Transparent Logo (`step_17_shot_8.png`):** Crisp unblurred `/spawn` globe & beacon orbit (`blurPx: 0`, `dim: 0.12`) with transparent `public/brand/logo.png` (`CPVP NETWORK`) popping cleanly dead-center (**NO box/card** behind logo). | `pop` (`0.55`) |
| **3** | `real-shop-gui` | `3.90s – 5.60s` | `1.70s` | `v2-gui-shop.png` (live PNG) | *"Check the gear shop,"* | **Real `/shop` GUI (`step_17_shot_9.png`):** Authentic Minecraft chest `/shop` + `#100010` tooltip framed cleanly in 9:16 with gentle smooth zoom (`1.00 → 1.06`) and subtle cursor hover motion over the gear/totem icon. | `click` (`0.55`) |
| **4** | `real-kits-gui` | `5.60s – 6.90s` | `1.30s` | `v2-gui-kits.png` (live PNG) | *"claim free Netherite"* | **Real `/kits` GUI (`step_86_shot_4.png`):** Authentic Minecraft `/kits` chest GUI + kit tooltip with gentle zoom (`1.00 → 1.05`) and cursor clicking the kit slot into Scene 5. | `click` (`0.55`) |
| **5** | `kit-snap-transform` | `6.90s – 8.50s` | `1.60s` | `v2-shot-2.mp4` (`startFromSec: 0.45`, `1.00x`) | *"kits instantly,"* | **1-Frame Naked-to-Netherite `/kit` Snap:** Starts on naked `Itznightrider` (`0.45–1.10s` in clip = `0.65s`), then **1-frame white flash at `1.14s` in clip (`~0.69s` into scene)** snaps instantly to full Enchanted Netherite Armor + End Crystal (`blurPx: 0`, `dim: 0.12`). | `snap` (`0.60`) |
| **6** | `ffa-pearl-combo` | `8.50s – 10.70s` | `2.20s` | `v2-shot-4.mp4` (`startFromSec: 0.10`, `1.25x`) | *"and pearl straight into crystal fights."* | **Solo Pearl-Obsidian-Crystal Combo:** `blurPx: 0`, `dim: 0.12` — fast solo Ender Pearl throw (`~0.4s`), obsidian placement (`~1.4s`), and glowing End Crystal spawn (`~1.9s`). | `whoosh` (`0.50`) |
| **7** | `crystal-totem-pop` | `10.70s – 13.00s` | `2.30s` | `v2-shot-5.mp4` (`startFromSec: 0.18`, `1.00x`) | *"Pop End Crystals and golden totems"* | **Wide Elevated Crystal Detonation + Totem Pop:** `blurPx: 0`, `dim: 0.12` — glowing crystal `~0.60s` pre-detonation → wide 5.2-block elevated (`+1.45` up) crescent explosion at `~0.62s` into scene → `0.22x` slow-mo golden Totem burst. | `pop` (`0.65`) |
| **8** | `hero-run` | `13.00s – 14.80s` | `1.80s` | `v2-shot-6.mp4` (`startFromSec: 0.20`, `1.05x`) | *"with smooth hits and zero lag."* | **Solo Netherite Hero Run:** `blurPx: 0`, `dim: 0.12` — Netherite armor + Netherite sword hero sprint down `/spawn` steps with sunset rim lighting. | `whoosh` (`0.45`) |
| **9** | `clean-minimal-cta` | `14.80s – 18.00s` | `3.20s` | `v2-shot-8.mp4` (`startFromSec: 0.20`, `0.90x`) | *"Join Java or Bedrock at cpvpnetwork.net, port 19132."* | **Clean Minimal CTA (`step_10_shot_4.png`):** Crisp unblurred twilight skyline crane-up (`blurPx: 0`, `dim: 0.18`) with centered bold pure-white **`cpvpnetwork.net`** + clean minimal **`Java & Bedrock • Port 19132`** label underneath (NO purple card, zero pulsing), ending `~0.3s` after `"19132."`. | `chime` (`0.55`) |

---

## 4. Asset Ownership & Handoff

- **Existing Solo Video Clips (`public/footage/v2-shot-1..8.mp4`):** Already exported and ffprobe-verified (`1080×1920`, `60fps`) by `@filmer` (`#9`) — NO Flashback re-export or manual disconnect required.
- **New Live GUI PNGs (`@filmer`, `#17`):** `public/footage/v2-gui-shop.png` (`/shop` chest + `#100010` tooltip) and `public/footage/v2-gui-kits.png` (`/kits` chest + kit tooltip).
- **Solo-Only Compliance:** 100% solo on `Itznightrider` (zero opponents, zero alts; ambient spawn players only).
- **Next:** `@editor` generates VoiceStudio `nightrider` VO (`public/audio/video-02.mp3` + `.timings.json`), inspects/listens to it, aligns all 9 scenes in `Video02Ad.tsx` to `video-02.timings.json` (`~0.3s` tail), renders `out/video-02-final.mp4` (`--gl=angle`), self-checks loudness (`-16` to `-17 dB` mean, `<= -1.5 dB` peak) & video frames, and hands off to `@reviewer`.
