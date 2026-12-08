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

Use this skill alongside `cpvp-ad-factory` whenever creating, scripting, editing, or reviewing Minecraft short-form videos (`1080×1920`, `30fps` TikTok / YouTube Shorts / Reels).

**Knowledge Base (`vault/`):**
- [13-Viral-Minecraft-Shorts-Anatomy.md](../../../vault/13-Viral-Minecraft-Shorts-Anatomy.md) — Algorithm signals & niche teardowns (DonutSMP, Crystal PvP, `@itznightrider`, Console tutorials)
- [14-Hook-Psychology-and-Retention.md](../../../vault/14-Hook-Psychology-and-Retention.md) — 3-Layer Hook Rule, 30+ hook templates, seamless loops, saves/shares
- [15-Viral-Editing-and-Pacing-Craft.md](../../../vault/15-Viral-Editing-and-Pacing-Craft.md) — Cut cadence, 3-tier audio, pre-lapped SFX, Impact Silence, typography & safe zones
- [16-Story-Archetypes-and-Formats.md](../../../vault/16-Story-Archetypes-and-Formats.md) — 10 solo-filmable viral formats
- [17-Footage-Library-and-Reuse.md](../../../vault/17-Footage-Library-and-Reuse.md) — Reuse-First policy & 5 remix techniques
- [18-Algorithm-Metrics-and-Iteration.md](../../../vault/18-Algorithm-Metrics-and-Iteration.md) — Post-publish analytics diagnostic matrix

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
1. **3-Layer Hook Rule (`0.0–1.5s`):** Combine an immediate visual shock/contrast (`SplitComparison`, `grayscale(1)`, or glowing End Crystal pre-detonation) + concise on-screen text (`HookBadge` or `WordCaptions`) + urgent opening VO line + `bassdrop.wav` / `impact.wav`.
2. **Choose the Algorithm Multiplier:**
   - **Saves:** Step-by-step `Port 19132` Console/Bedrock join guides (`ServerJoinOverlay`) or `/kit` + `/warp ffa` command tips (`MinecraftChatToast`).
   - **Shares:** Duo triggers or chaotic Crystal PvP clutches.
   - **Comments:** `TierListAd` rankings or `Java vs Bedrock` `SplitComparison` debates.
   - **Replays (110%+ Watch):** Seamless-loop scripts where the last word flows directly into word 1.
3. **Natural Spoken Input for VoiceStudio `"The Neighbor"`:** Write natural spoken English (`"C P V P Network"`, `"cpvpnetwork dot net"`, `"port 19132"`), then normalize display captions cleanly.

---

## Step 3 — Pro Editing & Sound Craft (Zero AI Slop)
1. **Cut Cadence:** Hook `1.0–1.8s` → GUI proof `0.8–1.3s` → Combat cuts `0.7–1.4s` → Slow-mo payoff `1.4–2.0s` → Minimal CTA `2.8–3.4s`.
2. **Zero Pulsating Rule:** Keep `beatPulse = false` and `exitZoom = false` in `SceneTransition`, no `MicroShake` wobble, and steady CTA glow.
3. **3-Tier Audio + Pre-Lapping + Impact Silence:**
   - Ensure all SFX exist (`node scripts/generate-sfx.mjs` -> includes `riser.wav` & `bassdrop.wav`) and `128 BPM` BGM exists (`node scripts/generate-bgm.mjs`).
   - **Pre-lap `riser.wav` / `whoosh.wav` `3–5` frames BEFORE hard visual cuts** so fast cuts feel connected.
   - Use **`computeBgmVolume`** (`src/components/MotionEffects.tsx`) to drop BGM (`~0.05`) for `150–250ms` right before crystal detonations or hero reveals (**Impact Silence**).
   - Mix to **`-16` to `-17 dB` mean / `<= -1.5 dB` peak**, ending **`~0.3s`** after the final spoken word.
4. **Authentic Minecraft Look:**
   - Use locally bundled `CPVPMontserrat` (`useBundledFonts()`).
   - Prefer real `MinecraftGuiScene` (`/shop`, `/kits`), `MinecraftChatToast`, `SplitComparison`, transparent `public/brand/logo.png`, and `CleanCtaOverlay` over fake neon-purple web cards.
   - Verify placement with `SafeZoneGuide` so nothing hits TikTok's top `12%`, right `13%`, or bottom `22%` UI.

---

## Step 4 — Viral Review Gate & Iteration
1. Listen to the voiceover and watch the full rendered MP4 via `read_file`.
2. Score all 6 criteria from `vault/07-TikTok-Reference-Brief.md` (`>= 8.0/10` hard floor, `>= 8.5/10` target).
3. Log every render in `vault/06-Production-Log.md`, and use `vault/18-Algorithm-Metrics-and-Iteration.md` to diagnose real-world retention/save/share performance.
