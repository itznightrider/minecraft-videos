---
name: minecraft-creator
description: >-
  Master Minecraft TikTok & YouTube Shorts creator, scriptwriter, and viral
  video editor skill. Use when analyzing viral Minecraft videos, designing hooks
  or storyboards, reusing/remixing accumulated footage, directing pro-grade
  Remotion edits/sound design, or auditing ads for maximum retention, saves,
  shares, and server joins.
---

# Minecraft Creator — Viral Shorts & TikTok Mastery

Use this skill alongside `cpvp-ad-factory` whenever creating, scripting, editing, or reviewing Minecraft short-form videos (`1080×1920`, `30fps` or `60fps` TikTok / YouTube Shorts / Reels).

**Knowledge Base (`vault/`):**
- [19-Empirical-Benchmark-Teardown.md](../../../vault/19-Empirical-Benchmark-Teardown.md) — Real FFmpeg/FFprobe cut-cadence & loudness benchmarks
- [20-Creator-Case-Studies-Deep-Dive.md](../../../vault/20-Creator-Case-Studies-Deep-Dive.md) — Camman18, DrDonutt/DonutSMP, Wemmbu/Marlowww, Console & `@itznightrider`
- [21-Scriptwriting-Voice-and-Anti-Ad-Language.md](../../../vault/21-Scriptwriting-Voice-and-Anti-Ad-Language.md) — Anti-ad cliché bans & VoiceStudio phrasing
- [22-Music-Sound-Design-and-Mood-Guide.md](../../../vault/22-Music-Sound-Design-and-Mood-Guide.md) — Multi-mood BGM (`hype`, `upbeat`, `chill`), pre-lapped SFX & Impact Silence
- [13-Viral-Minecraft-Shorts-Anatomy.md](../../../vault/13-Viral-Minecraft-Shorts-Anatomy.md) — Algorithm gatekeepers & anti-AI-slop rules
- [14-Hook-Psychology-and-Retention.md](../../../vault/14-Hook-Psychology-and-Retention.md) — 3-Layer Hook Rule, 30+ hooks, seamless loops, saves/shares
- [15-Viral-Editing-and-Pacing-Craft.md](../../../vault/15-Viral-Editing-and-Pacing-Craft.md) — Cut cadence, 3-tier audio, typography & safe zones
- [16-Story-Archetypes-and-Formats.md](../../../vault/16-Story-Archetypes-and-Formats.md) — 10 solo-filmable viral formats
- [17-Footage-Library-and-Reuse.md](../../../vault/17-Footage-Library-and-Reuse.md) — Reuse-First policy & 5 remix techniques
- [18-Algorithm-Metrics-and-Iteration.md](../../../vault/18-Algorithm-Metrics-and-Iteration.md) — Post-publish analytics diagnostic matrix
- [23-Conversion-Funnel-and-AB-Testing.md](../../../vault/23-Conversion-Funnel-and-AB-Testing.md) — Pinned-comment IP funnel & A/B testing

---

## Step 0 — Sync & Context
On any machine, check for repo updates first without overwriting local media:
```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1
```

---

## Step 1 — Reuse-First Footage Audit (MANDATORY Before Filming)
Never launch Minecraft to re-film clips that already exist.
1. Run:
   ```powershell
   node scripts/catalog-footage.mjs
   ```
2. Inspect `public/footage/catalog.json` and `vault/17-Footage-Library-and-Reuse.md`.
3. Reuse accumulated clips whenever they fit the beat, applying **at least 2 remix techniques** so the video feels completely fresh:
   - Slice a new window (`startFromSec`)
   - Flip speed (`playbackRate`: `1.6x–1.85x` fast action vs `0.25x–0.35x` slow-mo payoff)
   - Horizontal mirror (`flipX: true` on `BackdropLayer` — **ONLY** when `canFlipX: true` / no readable text or GUIs)
   - Color/contrast shift (`filter: "grayscale(1) contrast(1.08)"` for boring-grind hooks vs vibrant shaders)
   - New framing (`zoomFrom`, `objectPosition`, or `SplitComparison`)
4. Only spin up `mcpfabric` + `flashback-director` when the script requires truly missing visuals (and keep every new shot **100% solo-filmable**).

---

## Step 2 — Viral Script & Hook Engineering (`15–19s`, `38–50` Words)
1. **Single-Idea Rule (Camman18) & Anti-Ad Language Filter:** Dedicate each video to **one** clear promise; ban corporate clichés (*"Experience the ultimate..."*, *"thriving community"*, *"Hey guys"*). Write like a player tipping off a friend in Discord (`vault/21`).
2. **3-Layer Hook Rule (`0.0–1.5s`):** Combine an immediate visual shock/contrast (`SplitComparison`, `grayscale(1)`, or glowing End Crystal pre-detonation) + concise on-screen text (`HookBadge` or `WordCaptions`) + urgent opening VO line + `bassdrop.wav` / `impact.wav`.
3. **Choose the Algorithm Multiplier:**
   - **Saves:** Step-by-step `Port 19132` Console/Bedrock join guides (`ServerJoinOverlay`) or `/kit` + `/warp ffa` command tips (`MinecraftChatToast`).
   - **Shares:** Duo triggers or chaotic Crystal PvP clutches.
   - **Comments:** `TierListAd` rankings or `Java vs Bedrock` `SplitComparison` debates.
   - **Replays (110%+ Watch):** Seamless-loop scripts where the last word flows directly into word 1 (and cut immediately after final payoff).
4. **Natural Spoken Input for VoiceStudio `"The Neighbor"`:** Write phonetic English (`"C P V P Network"`, `"cpvpnetwork dot net"`, `"port 19132"`), then normalize display captions cleanly.

---

## Step 3 — Pro Editing, Acceleration Curve & Sound Craft (Zero AI Slop)
1. **Acceleration Curve Pacing (`vault/19`):** Give the hook `1.5–2.2s` to register clearly, **accelerate into `0.6–1.3s` rapid-fire proof bursts** in the middle third, then land on a crisp `2.8–3.4s` minimal CTA (no static frame `> 2.5s` without active UI/motion).
2. **Zero Pulsating Rule:** Keep `beatPulse = false` and `exitZoom = false` in `SceneTransition`, no `MicroShake` wobble, and steady CTA glow.
3. **3-Tier Audio + Mood Matching + Pre-Lapping + Impact Silence (`vault/22`):**
   - Generate all SFX (`node scripts/generate-sfx.mjs`) and BGM tracks (`node scripts/generate-bgm.mjs --all`).
   - Match the mood to the format: `bgm-128.mp3` (`--mood hype`) for Crystal PvP flex; `bgm-upbeat.mp3` (`--mood upbeat`) for How-To-Join, Tier Lists, and Console tutorials; `bgm-chill.mp3` (`--mood chill`) for POV/story formats.
   - **Pre-lap `riser.wav` / `whoosh.wav` `3–5` frames BEFORE hard visual cuts** and use **`computeBgmVolume`** (`src/components/MotionEffects.tsx`) for `150–250ms` **Impact Silence** right before crystal explosions.
   - Mix to **`-16.0` to `-17.5 dB` mean / `<= -1.4 dB` peak**, ending **`~0.3s`** after the final spoken word.
4. **Authentic Minecraft Look:** Use locally bundled `CPVPMontserrat` (`useBundledFonts()`), real `MinecraftGuiScene`, `MinecraftChatToast`, `SplitComparison`, transparent `public/brand/logo.png`, `CleanCtaOverlay`, and verify placement with `SafeZoneGuide`.

---

## Step 4 — Mandatory Quantitative & Visual Viral Review Gate
1. Run our quantitative FFmpeg/FFprobe audit on every finished render:
   ```powershell
   node scripts/analyze-video.mjs out/<slug>.mp4
   ```
   Confirm `PASS` on Vertical `9:16`, Duration Window (`13–22s`), Loudness (`-15.0` to `-17.8 dB` mean, `<= -1.0 dB` peak), Trailing Silence (`<= 0.50s`), and Cut Cadence.
2. Listen to the voiceover and watch the full rendered MP4 via `read_file`.
3. Score all 6 criteria from `vault/07-TikTok-Reference-Brief.md` (`>= 8.0/10` hard floor, `>= 8.5/10` target).
4. Log every render in `vault/06-Production-Log.md` + include the Pinned Comment IP (`vault/23`) when publishing, and iterate via `vault/18-Algorithm-Metrics-and-Iteration.md`.
