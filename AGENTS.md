# AI Agent Onboarding — `minecraft-videos`

Welcome! This repository is an automated short-form Minecraft advertising video factory (`1080×1920`, `30fps` TikTok/Shorts/Reels).

## Immediate Reading Order
1. **Check Updates First (`UPDATES.md`):** On any existing clone (e.g. your laptop), run:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check
   powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1
   ```
   This pulls **only important updates** (skills, Obsidian vault, AI rules, scripts, `src/`, `public/fonts/`, `package*.json`) without overwriting your local footage, audio, renders, or mods.
2. Read `.agents/skills/minecraft-creator/SKILL.md` (viral hooks, editing craft, footage reuse) AND `.agents/skills/cpvp-ad-factory/SKILL.md` (pipeline & rendering).
3. **Reuse-First Footage Check:** Before launching Minecraft to film new clips, ALWAYS run `node scripts/catalog-footage.mjs` and inspect `public/footage/catalog.json` + `vault/17-Footage-Library-and-Reuse.md`. Reuse/remix accumulated footage whenever it fits the beat.
4. Read `vault/10-Lessons-Learned.md` and `vault/13`–`23` for empirical benchmarks, creator case studies, anti-ad copywriting, multi-mood BGM/SFX, Solo-Only Filming Rule, Zero Pulsating, VoiceStudio `"The Neighbor"` default, bundled Montserrat reference captions, real `/shop` & `/kits` GUIs, and swarm SOP.
5. Read `src/config/brand.ts` to verify target server branding (`CPVP Network`, IP `cpvpnetwork.net`, Bedrock port `19132`, Discord `discord.gg/cpvpnetwork`).
6. Browse `vault/` (Obsidian vault) for reference benchmarks (`07-TikTok-Reference-Brief.md`), viral scripts (`03-Viral-Hooks-and-Scripts.md`, `08-Video-01-Script-and-Shotlist.md`, `11-Video-02-Script-and-Shotlist.md`), and Flashback shot recipes (`04-Flashback-Shot-Recipes.md`).

## Non-Negotiable Rules
1. **Solo-Only Filming Rule:** NEVER write scripts or shotlists that require other players (no sparring partners, staged 1v1 opponents, or second accounts). Every shot must be 100% solo-filmable on one account.
2. **Zero Pulsating & Reference Polish:** Keep `beatPulse = false` and `exitZoom = false` in `SceneTransition`, no `MicroShake` wobble, use locally bundled `Montserrat` (`src/config/fonts.ts`), pure white sentence-case centered captions, real `/shop` & `/kits` GUI screenshots, and VoiceStudio **`"The Neighbor"`** default VO (`scripts/generate-voice.mjs`).
3. **Hands-Free Minecraft Configs:** In Prism Launcher (`<instance>/minecraft/config/`), ensure:
   - `flashback/flashback.json`: `"automaticallyStart": true`, `"automaticallyFinish": true`
   - `flashback-director-mcp.json`: `{"autoStart": true}`
   - `mcpfabric.config.json`: `"enableUiControl": true`, `"enableMenuUiControl": true`, `"enableSupervisedControl": true`
   - In-game: windowed mode (`F11`) + `F3 + P` (Pause on Lost Focus: OFF).
4. **Always Run a Strict Reviewer Pass:** Audit finished MP4s + VO audio via `read_file` on all 6 criteria in `vault/07-TikTok-Reference-Brief.md` (`>= 8.0/10` per criterion) before delivering.

## First-Time Machine Setup
If `mods-26.3/*.jar`, `mcp/flashback/flashback-director-mcp.mjs`, or `node_modules/` are missing (they are gitignored), run:
```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1
```
Then merge the printed `flashback-director` and `mcpfabric` entries into the user's MCP config.

## Standard 5-Agent Swarm Workflow (Proven on Video 01)
1. **`researcher`** → Distills TikTok/benchmark patterns into `vault/` (no `src/` edits).
2. **`scripter`** → Writes 17–20s solo-only VO script + shotlist + `src/config/*.json`.
3. **`filmer`** → Captures solo gameplay via `mcpfabric` + directs collision-checked 9:16 shots via `flashback-director` into `public/footage/` (keep explosion orbits `4.8–5.5` blocks out, `+1.2–1.5` blocks up).
4. **`editor`** → Generates SFX (`node scripts/generate-sfx.mjs`), multi-mood BGM (`node scripts/generate-bgm.mjs --all`), VoiceStudio `"The Neighbor"` VO (`node scripts/generate-voice.mjs --text "..." --out public/audio/<slug>`), wires Remotion (`Video02Ad` / `CustomScriptAd`), renders on Windows with `--gl=angle`, and runs `node scripts/analyze-video.mjs out/<slug>.mp4`.
5. **`reviewer`** → Read-only audit of the rendered MP4 via `read_file` against benchmarks; rejects any criterion `< 8/10` back to `filmer`/`editor` until approved.
