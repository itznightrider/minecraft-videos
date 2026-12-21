# CPVP Network Video Factory (`cpvpnetwork.net`, Port `19132`)

Automated pipeline to script, film (Flashback 3D B-roll + live OBS GUI/mouse capture), voice (`gemini-4-live`), composite (Remotion `1080×1920 @ 60fps`), and verify vertical Minecraft TikTok / YouTube Shorts ads for **CPVP Network** (`cpvpnetwork.net:19132`, Java + Bedrock).

Paste this into your AI assistant (Claude Code, Antigravity, Cursor, Codex, ...). It clones, installs and makes the first video with you:

```text
Set up the CPVP Network Minecraft video factory on my PC and make my first video with me.

1. If I don't have it yet, clone https://github.com/itznightrider/minecraft-videos.git and work inside that folder. If I already have it, update it to the latest version without losing my own files.
2. Read START-HERE.md completely and follow it step by step. It wins over older notes in the repo.
3. Do everything you can yourself. Tell me before you install something, and ask me only what you can't find out. Never ask for my API key in the chat: open the .env file and let me paste it there.
4. Test that Minecraft, OBS, voice and rendering work, and tell me honestly if something doesn't.
5. Then show me 3 video ideas and one finished script. Start filming after I say yes.
6. At the end give me the finished video, a TikTok caption and a YouTube title and description. I upload it myself.

Talk to me in my language. The videos are in English.
```

The full guide the AI follows is [START-HERE.md](START-HERE.md).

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
- Downloading the 6 Fabric 26.3 mods (`fabric-api`, `flashback`, `sodium`, `iris`, `flashback-director-mcp`, `mcpfabric`) into `mods-26.3/`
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
OBS WebSocket v5 records live inventory/kit/order GUIs where the AI moves the real cursor through computer use, so tooltips show:
1. OBS -> **Tools -> WebSocket Server Settings** -> Enable WebSocket on port `4455` (disable auth locally or set `OBS_WS_PASSWORD`).
2. Create a scene named **`record`** with a **Game Capture** source named **`Minecraft`** (`1080×1920` vertical canvas or 16:9 canvas cropped to 9:16 in Remotion).

### 5. Start OBS + Minecraft & Produce Videos
```powershell
# Start OBS and the Prism instance with your account
powershell -ExecutionPolicy Bypass -File .\scripts\start-factory.ps1 -Instance "CPVP-26.3-Fabric" -Account "YourName"

# Reuse-first footage check
node scripts/catalog-footage.mjs

# Voiceover (Gemini 4 Live + Whisper word timings)
node scripts/generate-voice.mjs --engine gemini-live --text "..." --out public/audio/video-17

# Render a video from its JSON config
node scripts/render-fast.mjs --comp ShortsEngine --config src/config/video-17.engine.json --out out/video-17-final.mp4 --final

# Automated QA check (fps, black frames, loudness, freeze frames, duration)
node scripts/analyze-video.mjs out/video-17-final.mp4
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
- `START-HERE.md` — current setup and workflow, wins over older notes
- `local/` — your own settings and log (not in Git, never overwritten)
- `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `UPDATES.md` — AI onboarding rules and changelog
- `.agents/skills/` — `cpvp-ad-factory` & `minecraft-creator` production skills
- `vault/` — Full Obsidian knowledge base (styles, VFX specs, production log `Video 01–10`, lessons learned, SFX inventory)
- `src/` — Remotion compositions (`Video01Ad`–`Video10Ad`), `SmoothTransition.tsx`, `ReferenceVfx.tsx`, `WordCaptions.tsx`, `CleanCtaOverlay.tsx`, `config/fonts.ts`
- `scripts/` — Setup, sync, OBS capture, voice auditions, Flashback/voice/SFX/BGM generators, and QA verification
- `.env.example` — Template for `GEMINI_API_KEY`
