# CPVP Network Video Factory (`cpvpnetwork.net`, Port `19132`)

Automated pipeline to script, film (Flashback 3D B-roll + live OBS GUI/mouse capture), voice (`gemini-4-live`), composite (Remotion `1080×1920 @ 60fps`), and verify vertical Minecraft TikTok / YouTube Shorts ads for **CPVP Network** (`cpvpnetwork.net:19132`, Java + Bedrock).

If you just cloned this repo, tell your AI assistant:
> **"Read `README.md`, `AGENTS.md`, `UPDATES.md`, and `vault/10-Lessons-Learned.md`, then help me set up this repo and produce my first CPVP Network video."**

---

## Quick Start for New Users (Windows)

### 1. Clone & Bootstrap Software
```powershell
git clone https://github.com/itznightrider/minecraft-videos.git
cd minecraft-videos
powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1
```
`setup.ps1` automates:
- `npm install` + Remotion `tsc` check
- Installing **FFmpeg**, **Prism Launcher**, and **OBS Studio** (`-SkipObs` to skip OBS install)
- Downloading the 6 Fabric 26.3 mods (`fabric-api`, `fabric-language-kotlin`, `flashback`, `flashback-director-mcp`, `mcpfabric`, `ferrite-core`) into `mods-26.3/`
- Verifying Python 3 (needed for the Windows desktop mouse bridge)
- Mirroring `.agents/skills/*` into `~/.gemini/config/skills/`
- Generating synthetic SFX (`public/sfx/`), extracting vanilla Minecraft SFX (`scripts/extract-mc-sfx.mjs`), and generating BGM (`public/sfx/bgm-128bpm.wav`)

### 2. Add Your API Key
```powershell
Copy-Item .env.example .env
# Edit .env and set GEMINI_API_KEY=...
```
Used by `scripts/generate-voice.mjs --engine gemini-live` (Gemini 4 Live WebSocket voiceover) and `scripts/analyze-video.mjs` (Multimodal QA).

### 3. Configure Prism Launcher + Minecraft 26.3
1. Create a **Fabric 26.3** instance in Prism Launcher and copy the JARs from `mods-26.3/` into `<instance>/minecraft/mods/`.
2. Launch Minecraft once so assets download, then run `node scripts/extract-mc-sfx.mjs` so vanilla MC sounds (`mc-totem.wav`, `mc-explode.wav`, `mc-orb.wav`, `mc-equip-netherite.wav`, `mc-glass.wav`) are extracted to `public/sfx/`.
3. Enable hands-free capture in `<instance>/minecraft/config/`:
   - `mcpfabric.config.json`: `"enableUiControl": true`, `"enableMenuUiControl": true`, `"enableSupervisedControl": true`
   - `flashback/flashback.json`: `"automaticallyStart": true`, `"automaticallyFinish": true`
   - `flashback-director-mcp.json`: `{ "autoStart": true }`
4. Open Minecraft in **windowed mode (`F11` off)** and toggle **`F3+P`** (`Pause on Lost Focus: OFF`) so automated capture works even without focus.

### 4. Configure OBS Studio (For Live Chest GUIs & Hover Footage)
OBS WebSocket v5 records live inventory/kit/order GUIs where `mc-mouse.mjs` moves the cursor and shows tooltips:
1. OBS -> **Tools -> WebSocket Server Settings** -> Enable WebSocket on port `4455` (disable auth locally or set `OBS_WS_PASSWORD`).
2. Create a scene named **`record`** with a **Game Capture** source named **`Minecraft`** (`1080×1920` vertical canvas or 16:9 canvas cropped to 9:16 in Remotion).

### 5. Start the Live Bridge & Produce Videos
```powershell
# Terminal 1: Start Windows desktop mouse bridge (127.0.0.1:8787) & verify OBS
.\scripts\start-factory.ps1

# Reuse-first footage check
node scripts/catalog-footage.mjs

# Voiceover (Gemini 4 Live + Whisper word timings)
node scripts/generate-voice.mjs --engine gemini-live --text "..." --out public/audio/video-11

# Render any composition (Video01Ad .. Video10Ad) on Windows
npx.cmd remotion render Video10Ad out/video-10-final.mp4 --gl=angle

# Automated QA check (fps, black frames, loudness, freeze frames, duration)
node scripts/analyze-video.mjs out/video-10-final.mp4
```

---

## Pulling Updates Without Losing Local Footage/Renders
When the upstream repo adds new skills, vault notes, Remotion transitions, or helper scripts, pull only core files without touching `public/footage/`, `public/audio/`, `out/`, `.env`, or `mods-26.3/`:
```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1
```

---

## Project Layout
- `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `UPDATES.md` — AI onboarding rules and changelog
- `.agents/skills/` — `cpvp-ad-factory` & `minecraft-creator` production skills
- `vault/` — Full Obsidian knowledge base (styles, VFX specs, production log `Video 01–10`, lessons learned, SFX inventory)
- `src/` — Remotion compositions (`Video01Ad`–`Video10Ad`), `SmoothTransition.tsx`, `ReferenceVfx.tsx`, `WordCaptions.tsx`, `CleanCtaOverlay.tsx`, `config/fonts.ts`
- `scripts/` — Setup, sync, OBS capture, desktop mouse bridge, Flashback/voice/SFX/BGM generators, and QA verification
- `.env.example` — Template for `GEMINI_API_KEY`
