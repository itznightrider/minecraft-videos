# 22 — Music, Sound Design & Mood Selection Guide

Audio carries **50% of perceived video quality**—and matching the music mood to the script archetype prevents *"repetitive AI edit"* fatigue.

---

## 1. Why One BGM Track Does Not Fit Every Video
Notice why the 4 CheeseSMP benchmarks felt light, inviting, and native: they paired clean tutorials and tier lists with **bright, bouncy, major-key pop-electronic music**, whereas aggressive Crystal PvP flex edits thrive on **minor-key `128 BPM` trap energy**.

Use `scripts/generate-bgm.mjs` with `--mood` to match the format:

| Flag | Output File | BPM & Key | Best Formats |
| :--- | :--- | :---: | :--- |
| `--mood hype` *(default)* | `public/audio/bgm-128.mp3` | `128 BPM` (C minor trap-lite) | Crystal PvP hooks, zero-grind flexing, clutch montages (`Video01Ad`, `Video02Ad`) |
| `--mood upbeat` | `public/audio/bgm-upbeat.mp3` | `122 BPM` (F major bouncy pop-synth) | How-To-Join (`HowToJoinAd`), Tier List (`TierListAd`), Console Port `19132` guides, friendly hub tours |
| `--mood chill` | `public/audio/bgm-chill.mp3` | `104 BPM` (D minor warm lo-fi synth) | POV stories, Day-1 progression (`ProgressionAd`), *"Why 90% of players lose"* mythbusting |

Generate all 3 tracks at once:
```powershell
node scripts/generate-bgm.mjs --all
```

---

## 2. Three-Tier Audio Mixing Rules
1. **Voiceover First:** Keep VO clear and forward; all generated BGM tracks already include a **`-4 dB` EQ pocket at `2.6 kHz`** so vocal consonants cut through without boosting BGM gain.
2. **Pre-Lapped Transitions (`-3` to `-5` Frames):**
   - Trigger `riser.wav` or `whoosh.wav` `3–5` frames *before* a hard visual cut (`Math.max(0, sceneStartFrame - 4)`) so the viewer's ear anticipates the visual shift.
3. **Impact Silence (`computeBgmVolume` in `src/components/MotionEffects.tsx`):**
   - Drop BGM volume down to `0.05` for `150–250ms` right before a major crystal explosion or reveal, then snap back on `impact.wav` + `OneFrameFlash`.
4. **Target Loudness (Verified by `scripts/analyze-video.mjs`):**
   - **Mean loudness:** `-16.0 dB` to `-17.5 dB`
   - **Max peak:** `-1.4 dB` to `-3.2 dB` (strictly `< -1.0 dB`, zero `0 dB` clipping)
   - **Tail:** Audio & video end `~0.25–0.35s` after the final spoken word.

## Related Notes
- [[15-Viral-Editing-and-Pacing-Craft]]
- [[19-Empirical-Benchmark-Teardown]]
- [[21-Scriptwriting-Voice-and-Anti-Ad-Language]]
- [[35-YouTube-Shorts-Reference-Teardown]]

---

## 3. YouTube Shorts Reference Song, Mood & SFX Discoveries (`vault/35`)

Cross-referencing 8 high-performing YouTube Shorts server promos (`vcQXR9afHvk`, `CRk1BBQJ2VQ`, `qYfCYo_IGZ4`, `h1H-zKlgBt0`, `AcnP7Jr1LZ8`, `o7uU2v3br1I`, `_Bg-qrMdYcY`, `wl4mJwhm95A`) revealed three clear audio tiers:

1. **Dominant Promo Sweet Spot (`5/8` videos): Upbeat Indie Synth-Pop (`115–124 BPM`)**
   - Clean plucky synths + punchy kick/clap (`h1H-zKlgBt0`, `qYfCYo_IGZ4`, `AcnP7Jr1LZ8`, `o7uU2v3br1I`, `wl4mJwhm95A`).
   - Always place a clear **pivot beat drop** (`3.5s`, `7.2–8.0s`, or `9.5–11.4s`) right when flipping from competitor pain points to your server showcase/CTA.
2. **Fast Progression / Elimination Trap (`2/8` videos): `130–135 BPM` Trap Instrumentals**
   - **Verified Official Track (`CRk1BBQJ2VQ`):** *Janice STFU* — **Drake** (`~130 BPM` energetic trap bed, ducked `-15` to `-18 dB` beneath crisp narration).
   - **Rapid Progression Loop (`_Bg-qrMdYcY`):** `~135 BPM` upbeat trap ducked `-18` to `-22 dB` under `1.25s`-cut progression beats (`19 cuts`).
3. **Calm Honest Listicle (`1/8` videos): Chill Lo-Fi Synthwave (`~95 BPM`)**
   - Used in `vcQXR9afHvk` to let a rapid competitor pros/cons voiceover breathe without drum fatigue.

### High-Leverage SFX Triggers From the 8 Shorts
- **Cash Register / Coin Zing / Emerald Pop:** Accent economy proof (`+$`, `/worth`, `$1T` scoreboard zooms, money stacks — `o7uU2v3br1I`, `_Bg-qrMdYcY`, `wl4mJwhm95A`).
- **Minecraft Advancement Chime:** Trigger at `~1.6s` alongside a passive top-right `"Advancement Made!"` toast (`o7uU2v3br1I`).
- **Negative Error Buzz:** Fire with an animated Red `❌` stamp over competitor flaws (`CRk1BBQJ2VQ`).
- **Mouse Click + Bell Ding / Pinned-Comment Highlight:** Pair with subtle `2.6s–5.9s` Sub+Bell overlays or blurred end-card comment highlights (`h1H-zKlgBt0`, `_Bg-qrMdYcY`).
- **Mechanical Year-Counter Ticks & Vanilla TNT Boom:** Pair `0.0s` year counters (`qYfCYo_IGZ4`) or grief/raid hooks (`AcnP7Jr1LZ8`) with crisp foley ticks/impacts.

### Video 12 Audited Reference-Style Local Pick
- **`public/audio/bgm-v12-martini.mp3`** (sourced from `Martini On The Run.mp3`, `startFromSec: 18.0`, `volume: 0.14`): Bright, modern nu-disco / marimba + crisp claps + synth bass groove (`~120 BPM`, zero distracting meme vocals), closely matching the clean upbeat energy of `vault/references/3.mp4`.
