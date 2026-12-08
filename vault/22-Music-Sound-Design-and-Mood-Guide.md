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
