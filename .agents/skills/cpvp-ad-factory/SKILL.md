---
name: cpvp-ad-factory
description: >-
  End-to-end automated pipeline for producing vertical 9:16 Minecraft server
  advertising videos for CPVP Network (cpvpnetwork.net, port 19132) using
  MCP Fabric gameplay capture, Flashback Director MCP cinematography,
  VoiceStudio / Edge TTS voiceovers, FFmpeg BGM/SFX, and Remotion rendering.
---

# CPVP Network Ad Factory (`minecraft-videos`)

Use this skill whenever the user asks to create, batch-generate, or iterate on short-form Minecraft advertising videos (TikTok / YouTube Shorts / Instagram Reels, `1080×1920`, `30fps`). **Also load the `minecraft-creator` skill** (`.agents/skills/minecraft-creator/SKILL.md`) for viral hook psychology, editing cadence, sound design, and footage reuse rules, and read `vault/10-Lessons-Learned.md`.

## 1. Brand & Workspace
- **Repo Path:** `C:\Users\loren\.gemini\antigravity\scratch\minecraft-videos`
- **Server Name:** `CPVP Network`
- **Java & Bedrock IP:** `cpvpnetwork.net`
- **Bedrock / Console Port:** `19132`
- **Discord:** `discord.gg/cpvpnetwork`
- **Brand Assets:** `public/brand/logo.png` and `public/brand/banner.png` (`src/config/brand.ts`)
- **Primary Palette:** `#FF2AEF` (End Crystal magenta), `#C026D3`, `#7E22CE`, `#140624`, `#FACC15` (Gold), `#22C55E` (Green)

## 2. Non-Negotiable Rules (Learned on Video 01 & Video 02)
1. **Check & Pull Updates First (Step 0):** Before starting work on any machine (especially your laptop), check `UPDATES.md` and pull **only important repo updates** (never touches local footage, audio, renders, or mods):
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check
   powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1
   ```
2. **Solo-Only Filming Rule:** NEVER write scripts or shotlists requiring other players (no sparring partners, staged 1v1 opponents, or alt accounts). Every shot must be 100% solo-filmable on one account (solo `/kit`, solo obsidian+crystal self-detonation/totem pop, solo flyovers, solo GUIs, ambient spawn players only).
3. **Zero Pulsating Rule:** NEVER apply rhythmic `128 BPM` scale/glow pulsing (`beatPulse`, `beatKick`, `exitZoom`) or `MicroShake` wobble across clips or CTA banners (`SceneTransition` defaults to `beatPulse = false`, `exitZoom = false`).
4. **Hands-Free Minecraft Configs (`<instance>/minecraft/config/`):**
   - `flashback/flashback.json`: `"automaticallyStart": true`, `"automaticallyFinish": true`
   - `flashback-director-mcp.json`: `{"autoStart": true}`
   - `mcpfabric.config.json`: `"enableUiControl": true`, `"enableMenuUiControl": true`, `"enableSupervisedControl": true`
   - Windowed mode (`F11`) + `F3 + P` (**Pause on Lost Focus: OFF**).
   - Launch Prism Launcher visibly from your normal Windows desktop (AI shells run on an isolated `exebox-...` desktop).
   - If MC closes before saving, chunks survive in `flashback/temp/recording/<uuid>/` and recover on relaunch.

## 3. Production Pipeline (Step-by-Step)

### Step A — Hook & Script (`16–19s` sweet spot, `38–50` words)
Pick or adapt a proven archetype (`vault/03-Viral-Hooks-and-Scripts.md`, `vault/08-Video-01-Script-and-Shotlist.md`, `vault/11-Video-02-Script-and-Shotlist.md`):
1. **`@itznightrider` Reference-Match Hybrid (`Video02Ad`, `56.5/60`):** Boring-grind grayscale opening (`grayscale(1)`) -> transparent `public/brand/logo.png` over unblurred `/spawn` -> real live `/shop` & `/kits` Minecraft GUIs (`MinecraftGuiScene`) -> 1-frame naked-to-Netherite `/kit` snap -> solo pearl-obsidian-crystal combo & elevated Totem pop -> minimal `CleanCtaOverlay` (`cpvpnetwork.net` + `Java & Bedrock • Port 19132`).
2. **Zero-Grind Crystal PvP (`Video01Ad`, `53.0/60`):** Glowing crystal pre-detonation hook -> `/kit` gear-up -> `/warp ffa` combo -> wide totem-pop shockwave -> `0 -> 2,400 ELO` counter -> `IpCtaBanner`.
3. **How-To-Join (`HowToJoinAd`)**, **Tier List (`TierListAd`)**, **Zero-to-Hero (`ProgressionAd`)**, and **JSON-driven (`CustomScriptAd`)**.

### Step B — Reuse-First Footage Check & Solo Capture (`catalog-footage` / `mcpfabric` + Flashback)
1. **Check Existing Footage First (MANDATORY):** Run `node scripts/catalog-footage.mjs` and check `public/footage/catalog.json` + `vault/17-Footage-Library-and-Reuse.md`. Reuse & remix existing clips (`startFromSec`, `playbackRate`, `flipX`, `grayscale`, `SplitComparison`) whenever they fit the script—only film new clips for missing visuals.
2. When filming new clips, ensure Minecraft 26.3 Fabric is running visibly via Prism Launcher with the 6 JARs from `mods-26.3/` and **MCP: ON**.
3. Use `mcpfabric` to join `cpvpnetwork.net`, run solo commands (`/kit`, `/warp ffa`, `/duel`, `/spawn`), and capture real `/shop` & `/kits` GUI PNGs hands-free via `screenshot` into `public/footage/`. For Flashback replay recording, disconnect cleanly (`Esc -> Disconnect`) to auto-save the `.zip` replay.

### Step C — Direct & Export 9:16 Shots (`flashback-director`)
1. Load `flashback-director` skill before calling `director_*` tools.
2. Scan highlights (`director_scan_highlights`), validate paths (`director_check_path`), and export `1080×1920 60fps` MP4 clips into `public/footage/`.
3. **Proven Framing Rules:**
   - **Explosion Orbits:** Stay **4.8–5.5 blocks away and +1.2–1.5 blocks elevated** so white blast particles never hide the player or Totem pop.
   - **Hook Timing:** Include `~0.6s` of the glowing End Crystal *before* detonation so the explosion lands right on the spoken hook impact.
   - **Shader Sharpness:** Keep gameplay, `/spawn`, and GUI clips crisp (`blurPx: 0`, `dim: 0.12–0.18`). Avoid fake neon-purple web cards (`GuiPopupCard` / giant purple CTA boxes) when matching `@itznightrider`'s reference style.

### Step D — Voiceover (VoiceStudio `"The Neighbor"` Default) + BGM + SFX
1. Generate SFX & all 3 BGM moods (`hype` `128 BPM`, `upbeat` `122 BPM`, `chill` `104 BPM`):
   ```powershell
   node scripts/generate-sfx.mjs
   node scripts/generate-bgm.mjs --all
   ```
2. Synthesize VO + exact word timestamps via local **VoiceStudio CLI** (`voicestudio.exe speak/transcribe`, defaulting to **`"The Neighbor"`** `fba1e89e`, with `msedge-tts` fallback only if VoiceStudio is unavailable):
   ```powershell
   node scripts/generate-voice.mjs --text "..." --out public/audio/<slug>
   ```
   - Write natural spoken English for TTS (e.g. `"C P V P Network"`, `"cpvpnetwork dot net"`, `"free kits"`), then normalize display captions cleanly. If using a custom cloned voice tagged `German` in VoiceStudio DB (like `nightrider`), pass `--language English`. Listen to the `.mp3` via `read_file` before rendering!

### Step E — Compose, Render & Viral Audit
- Use locally bundled `Montserrat` (`useBundledFonts()` in `src/config/fonts.ts`) so Headless Chrome never falls back to `Arial Black`.
- For `@itznightrider` reference style, set `WordCaptions` `mode="reference-center"`: pure `#FFFFFF` white, natural sentence case, `0°` straight, `10px #000000` stroke, 1 word dead-center (`50%` Y). Keep `bottomOffsetPx: 340` for lower-caption compositions (`Video01Ad`).
- Cut every `1.0–2.2s`, mix audio to **`-16` to `-17 dB` mean / `<= -1.5 dB` peak**, and end **`~0.3s`** after the final word.
- Always pass `--gl=angle` on Windows:
  ```powershell
  npx.cmd remotion render Video02Ad out/video-02-final.mp4 --gl=angle
  ```
- Run quantitative FFmpeg/FFprobe QA before visual inspection:
  ```powershell
  node scripts/analyze-video.mjs out/video-02-final.mp4
  ```
- Inspect the rendered MP4 + audio via `read_file` and score all 6 criteria from `vault/07-TikTok-Reference-Brief.md` (`>= 8.0/10` on every criterion before shipping).

## 4. Recommended 5-Agent `/swarm` Pipeline
Run `/swarm` with strict non-overlapping ownership and `@mention` handoffs:
- `researcher` -> `vault/07-TikTok-Reference-Brief.md`
- `scripter` -> `vault/08-...md` + `src/config/...json`
- `filmer` -> `public/footage/*` (MCP capture + Flashback export)
- `editor` -> `src/*`, `scripts/*`, `public/audio/*`, `public/sfx/*`, `out/*`
- `reviewer` -> read-only audit into `vault/09-...md` (rejects `< 8/10` back to `filmer`/`editor`)
