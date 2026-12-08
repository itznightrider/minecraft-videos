# 15 — Viral Editing & Pacing Craft

Editing turns good solo Minecraft footage into a retention machine. Follow these exact Remotion & audio rules.

---

## 1. Cut Cadence by Beat Type

| Beat Type | Ideal Length | Purpose | Component / Technique |
| :--- | :--- | :--- | :--- |
| **Cold-Open Hook** | `1.0s – 1.8s` | Stop thumb, establish conflict/gap | `BackdropLayer` (`grayscale(1)` or pre-detonation crystal) + `HookBadge` / `SplitComparison` |
| **Brand Reveal** | `1.5s – 2.1s` | Anchor server identity | Unblurred `/spawn` (`blurPx: 0`, `dim: 0.12`) + transparent `public/brand/logo.png` |
| **GUI Proof (`/shop`, `/kits`)** | `0.8s – 1.3s` | Instant visual proof of features | `MinecraftGuiScene` (live `mcpfabric` chest screenshot + `PixelCursor`, zero purple web cards) |
| **1-Frame Gear Snap** | `0.8s – 1.2s` | Dopamine transformation | Naked skin → `OneFrameFlash` (`2f`) → full Netherite/Diamond kit (`0.4s` after entry) |
| **Combat / Combo Montage** | `0.7s – 1.4s` | High-energy kinetic rhythm | `1.5x–1.85x` speed-up on pearl/obsidian → cut on crystal placement |
| **Totem Pop / Blast Payoff** | `1.4s – 2.0s` | Visual climax | `4.8–5.5` block elevated orbit + `0.22x–0.30x` slow-mo + **Impact Silence** |
| **Minimal CTA** | `2.8s – 3.4s` | Convert viewer to player | `CleanCtaOverlay` (`cpvpnetwork.net` + `Java & Bedrock • Port 19132`), ends `~0.3s` after last word |

---

## 2. Three-Tier Audio Architecture

1. **Track 1 — Voiceover (`public/audio/<slug>.mp3`):**
   - Generated via local **VoiceStudio `"The Neighbor"`** (`node scripts/generate-voice.mjs --text "..." --out public/audio/<slug>`).
   - Always listen to the MP3 via `read_file` to verify clean pronunciation before rendering.
2. **Track 2 — Ducked BGM (`public/audio/bgm-128.mp3`) + Impact Silence:**
   - Base volume low enough to keep VO dominant (`~0.16–0.24`), mixed to **`-16` to `-17 dB` mean / `<= -1.5 dB` peak** overall.
   - **Impact Silence (`computeBgmVolume` in `src/components/MotionEffects.tsx`):** Drop BGM to `~5%` for `150–250ms` right before a major crystal detonation or logo reveal, then slam back in on impact.
3. **Track 3 — Tactile & Pre-Lapped SFX (`public/sfx/`):**
   - **Pre-Lapping (3–5 frames BEFORE cut):** Start `riser.wav` or `whoosh.wav` `3–5` frames *before* a scene boundary so the brain anticipates the cut and fast edits feel buttery smooth.
   - **Cold Open:** Trigger `bassdrop.wav` on frame `0` (or `pop.wav`).
   - **Detonations / Slams:** Pair `OneFrameFlash` with `impact.wav` (and zero `MicroShake` wobble unless specifically warranted by a 1-frame hit).
   - **GUI Clicks & Final CTA:** `click.wav` on cursor click frames; `chime.wav` on CTA entry.

---

## 3. Pattern Interrupts Without AI Slop
- **NEVER use `beatPulse` or `exitZoom`** (`SceneTransition` keeps `beatPulse: false`, `exitZoom: false`).
- Instead, create natural contrast using:
  - **Color Grading Flip:** `grayscale(1) contrast(1.08)` hook → crisp saturated shaders (`contrast(1.06) saturate(1.12)`).
  - **Split-Screen Contrast (`SplitComparison`):** Top grayscale boring server vs bottom vibrant CPVP crystal combo.
  - **Speed Contrast:** Fast `1.8x` setup → sudden `0.25x` crystal explosion & Totem pop.
  - **Authentic In-Game HUD (`MinecraftChatToast`):** Clean translucent dark chat toast (`§d[CPVP] §aFree Crystal Kit Equipped!`) instead of chunky web popups.
  - **Remix Framing:** `flipX: true` or shifted `objectPosition` / `startFromSec` when reusing clips.

---

## 4. Typography & Safe Zones
- **Font:** Always call `useBundledFonts()` (`src/config/fonts.ts`) so `CPVPMontserrat` Bold/ExtraBold renders reliably.
- **Caption Modes (`WordCaptions`):**
  - `mode="reference-center"` (`@itznightrider` style): pure `#FFFFFF`, natural sentence case, `0°` straight, `10px #000000` stroke, 1 word dead-center (`50%` Y).
  - `mode="default"` (`Video01Ad` energy style): `bottomOffsetPx: 340` to clear TikTok's bottom UI.
- **Safe Zone Check:** Toggle `<SafeZoneGuide enabled={true} />` in Remotion Studio to verify no captions, logos, or IP text collide with TikTok's top bar (`12%`), right icon stack (`13%`), or bottom description (`22%`).

## Related Notes
- [[13-Viral-Minecraft-Shorts-Anatomy]]
- [[14-Hook-Psychology-and-Retention]]
- [[17-Footage-Library-and-Reuse]]
