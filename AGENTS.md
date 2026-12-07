# AI Agent Onboarding — `minecraft-videos`

Welcome! This repository is an automated short-form Minecraft advertising video factory.

## Immediate Reading Order
1. Read `.agents/skills/cpvp-ad-factory/SKILL.md` for the complete end-to-end production loop.
2. Read `src/config/brand.ts` to verify target server branding (`CPVP Network`, IP `cpvpnetwork.net`, Bedrock port `19132`, Discord `discord.gg/cpvpnetwork`).
3. Browse `vault/` (Obsidian vault) for viral hooks (`vault/03-Viral-Hooks-and-Scripts.md`) and Flashback shot recipes (`vault/04-Flashback-Shot-Recipes.md`).

## First-Time Machine Setup
If `mods-26.3/*.jar`, `mcp/flashback/flashback-director-mcp.mjs`, or `node_modules/` are missing (they are gitignored), run:
```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1
```
Then merge the printed `flashback-director` and `mcpfabric` entries into the user's MCP config.

## Standard Video Generation Workflow
1. Write a 15–25 second hook-first script (or pick a template from `vault/03-Viral-Hooks-and-Scripts.md`).
2. Capture gameplay with `mcpfabric` + Flashback mod -> compose 9:16 vertical shots and export MP4s into `public/footage/` using `flashback-director`.
3. Synthesize voiceover + word timings:
   ```powershell
   node scripts/generate-voice.mjs --text "..." --out public/audio/<slug>
   ```
4. Ensure SFX exist (`node scripts/generate-sfx.mjs`).
5. Update `src/config/custom-script.json` (or render `HowToJoinAd`, `TierListAd`, `ProgressionAd`) and run on Windows with `--gl=angle`:
   ```powershell
   npx remotion render HowToJoinAd out/<slug>.mp4 --gl=angle
   ```
6. Visually inspect rendered frames before delivering.
