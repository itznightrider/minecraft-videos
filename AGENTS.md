# AI Agent Onboarding — `minecraft-videos`

Welcome! This repository is an automated short-form Minecraft advertising video factory (`1080×1920`, `30fps` TikTok/Shorts/Reels).

## Immediate Reading Order
1. Read `.agents/skills/cpvp-ad-factory/SKILL.md` for the complete end-to-end production loop.
2. Read `vault/10-Lessons-Learned.md` for hard-won Video 01 rules (Solo-Only Filming Rule, hands-free Minecraft MCP configs, camera distance, VO/BGM mix, and swarm SOP).
3. Read `src/config/brand.ts` to verify target server branding (`CPVP Network`, IP `cpvpnetwork.net`, Bedrock port `19132`, Discord `discord.gg/cpvpnetwork`).
4. Browse `vault/` (Obsidian vault) for reference benchmarks (`07-TikTok-Reference-Brief.md`), viral scripts (`03-Viral-Hooks-and-Scripts.md`, `08-Video-01-Script-and-Shotlist.md`), and Flashback shot recipes (`04-Flashback-Shot-Recipes.md`).

## Non-Negotiable Rules
1. **Solo-Only Filming Rule:** NEVER write scripts or shotlists that require other players (no sparring partners, staged 1v1 opponents, or second accounts). Every shot must be 100% solo-filmable on one account.
2. **Hands-Free Minecraft Configs:** In Prism Launcher (`<instance>/minecraft/config/`), ensure:
   - `flashback/flashback.json`: `"automaticallyStart": true`, `"automaticallyFinish": true`
   - `flashback-director-mcp.json`: `{"autoStart": true}`
   - `mcpfabric.config.json`: `"enableUiControl": true`, `"enableMenuUiControl": true`, `"enableSupervisedControl": true`
   - In-game: windowed mode (`F11`) + `F3 + P` (Pause on Lost Focus: OFF).
3. **Always Run a Strict Reviewer Pass:** Audit finished MP4s on all 6 criteria in `vault/07-TikTok-Reference-Brief.md` (`>= 8.0/10` per criterion) before delivering.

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
4. **`editor`** → Generates SFX (`node scripts/generate-sfx.mjs`), `128 BPM` BGM (`node scripts/generate-bgm.mjs`), energetic VO (`node scripts/generate-voice.mjs --rate "+24%" --pitch "+2Hz"`), wires Remotion (`Video01Ad` / `CustomScriptAd`), and renders on Windows with `--gl=angle`.
5. **`reviewer`** → Read-only audit of the rendered MP4 via `read_file` against benchmarks; rejects any criterion `< 8/10` back to `filmer`/`editor` until approved.
