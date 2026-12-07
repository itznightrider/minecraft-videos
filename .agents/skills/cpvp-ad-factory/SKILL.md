---
name: cpvp-ad-factory
description: >-
  End-to-end automated pipeline for producing vertical 9:16 Minecraft server
  advertising videos for CPVP Network (cpvpnetwork.net, port 19132) using
  MCP Fabric gameplay capture, Flashback Director MCP cinematography,
  VoiceStudio / Edge TTS voiceovers, FFmpeg BGM/SFX, and Remotion rendering.
---

# CPVP Network Ad Factory (`minecraft-videos`)

Use this skill whenever the user asks to create, batch-generate, or iterate on short-form Minecraft advertising videos (TikTok / YouTube Shorts / Instagram Reels, `1080×1920`, `30fps`). Read `vault/10-Lessons-Learned.md` alongside this skill.

## 1. Brand & Workspace
- **Repo Path:** `C:\Users\loren\.gemini\antigravity\scratch\minecraft-videos`
- **Server Name:** `CPVP Network`
- **Java & Bedrock IP:** `cpvpnetwork.net`
- **Bedrock / Console Port:** `19132`
- **Discord:** `discord.gg/cpvpnetwork`
- **Brand Assets:** `public/brand/logo.png` and `public/brand/banner.png` (`src/config/brand.ts`)
- **Primary Palette:** `#FF2AEF` (End Crystal magenta), `#C026D3`, `#7E22CE`, `#140624`, `#FACC15` (Gold), `#22C55E` (Green)

## 2. Non-Negotiable Rules (Learned on Video 01)
1. **Solo-Only Filming Rule:** NEVER write scripts or shotlists requiring other players (no sparring partners, staged 1v1 opponents, or alt accounts). Every shot must be 100% solo-filmable on one account (solo `/kit`, solo obsidian+crystal self-detonation/totem pop, solo flyovers, solo GUIs, ambient spawn players only).
2. **Hands-Free Minecraft Configs (`<instance>/minecraft/config/`):**
   - `flashback/flashback.json`: `"automaticallyStart": true`, `"automaticallyFinish": true`
   - `flashback-director-mcp.json`: `{"autoStart": true}`
   - `mcpfabric.config.json`: `"enableUiControl": true`, `"enableMenuUiControl": true`, `"enableSupervisedControl": true`
   - Windowed mode (`F11`) + `F3 + P` (**Pause on Lost Focus: OFF**).
   - If MC closes before saving, chunks survive in `flashback/temp/recording/<uuid>/` and recover on relaunch.

## 3. Production Pipeline (Step-by-Step)

### Step A — Hook & Script (`17–19s` sweet spot, `38–55` words)
Pick or adapt a proven archetype (`vault/03-Viral-Hooks-and-Scripts.md`, `vault/08-Video-01-Script-and-Shotlist.md`):
1. **Zero-Grind Crystal PvP (`Video01Ad`):** Glowing crystal pre-detonation hook (`HookBadge` `"0 HRS GRIND"`) -> sharp Spawn `banner.png` reveal -> `/kit` gear-up -> `/warp ffa` combo -> wide totem-pop shockwave -> `0 -> 2,400 ELO` counter -> sharp `CrossplayBadges` flyover -> `IpCtaBanner`.
2. **How-To-Join (`HowToJoinAd`)**: Pain hook -> `ServerJoinOverlay` typing `cpvpnetwork.net` & `19132` -> mode showcase -> IP CTA.
3. **Tier List (`TierListAd`)**: S-to-F ranking hook -> CPVP proof -> drag to S-tier -> IP CTA.
4. **Zero-to-Hero (`ProgressionAd`)** & **JSON-driven (`CustomScriptAd`)**.

### Step B — Capture Solo Gameplay (`mcpfabric` + Flashback)
1. Ensure Minecraft 26.3 Fabric is running via Prism Launcher with the 6 JARs from `mods-26.3/` and **MCP: ON**.
2. Use `mcpfabric` to join `cpvpnetwork.net`, run solo commands (`/kit`, `/warp ffa`, `/duel`, `/spawn`), place obsidian + End Crystals + detonate/pop totems, and disconnect to auto-save the Flashback `.zip` replay.

### Step C — Direct & Export 9:16 Shots (`flashback-director`)
1. Load `flashback-director` skill before calling `director_*` tools.
2. Scan highlights (`director_scan_highlights`), validate paths (`director_check_path`), and export `1080×1920 60fps` MP4 clips into `public/footage/`.
3. **Proven Framing Rules:**
   - **Explosion Orbits:** Stay **4.8–5.5 blocks away and +1.2–1.5 blocks elevated** so white blast particles never hide the player or Totem pop.
   - **Hook Timing:** Include `~0.6s` of the glowing End Crystal *before* detonation so the explosion lands right on the spoken hook impact.
   - **Shader Sharpness:** Keep Spawn & flyover clips crisp (`blurPx: 0`, `dim: 0.12–0.18`); only lightly blur (`blurPx: 3`) behind the final `IpCtaBanner`.

### Step D — Voiceover + BGM + SFX
1. Generate SFX & 128 BPM electronic trap-lite BGM:
   ```powershell
   node scripts/generate-sfx.mjs
   node scripts/generate-bgm.mjs
   ```
2. Synthesize urgent, high-energy VO + word-boundary `.timings.json`:
   ```powershell
   node scripts/generate-voice.mjs --text "..." --out public/audio/<slug> --rate "+24%" --pitch "+2Hz"
   ```
   - `--engine auto` uses local **VoiceStudio** (`http://127.0.0.1:3900`) if open, else free `msedge-tts`.

### Step E — Compose, Render & Viral Audit
- Keep `WordCaptions` at **`bottomOffsetPx: 340`** (above TikTok description UI), cut every `1.3–2.4s`, mix audio to **`-16` to `-17 dB` mean / `<= -1.5 dB` peak**, and end **`~0.3s`** after the final word.
- Always pass `--gl=angle` on Windows:
  ```powershell
  npx.cmd remotion render Video01Ad out/video-01-final.mp4 --gl=angle
  ```
- Inspect the rendered MP4 via `read_file` and score all 6 criteria from `vault/07-TikTok-Reference-Brief.md` (`>= 8.0/10` on every criterion before shipping).

## 4. Recommended 5-Agent `/swarm` Pipeline
Run `/swarm` with strict non-overlapping ownership and `@mention` handoffs:
- `researcher` -> `vault/07-TikTok-Reference-Brief.md`
- `scripter` -> `vault/08-...md` + `src/config/...json`
- `filmer` -> `public/footage/*` (MCP capture + Flashback export)
- `editor` -> `src/*`, `scripts/*`, `public/audio/*`, `public/sfx/*`, `out/*`
- `reviewer` -> read-only audit into `vault/09-...md` (rejects `< 8/10` back to `filmer`/`editor`)
