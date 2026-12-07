# AI Updates & Selective Sync Log

**Latest Update ID:** `2026-12-07-v2`

> **For any AI agent (Antigravity, Claude Code, Cursor, Codex) starting on another machine (e.g. your laptop):**
> Run `-Check` first to see what changed without touching local files, then run `sync-updates.ps1` to pull **only important repo updates** (skills, Obsidian vault, AI rules, scripts, Remotion `src/`, `public/fonts/`, `package*.json`) while leaving your local `public/footage/`, `public/audio/`, `out/`, and `mods-26.3/` completely untouched!

```powershell
# 1. Inspect new updates without modifying local files
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -Check

# 2. Pull ONLY important updates (skills, vault, rules, scripts, src, fonts, package*.json)
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1

# 3. Pull ONLY skills + Obsidian vault + AI rules (zero code edits)
powershell -ExecutionPolicy Bypass -File .\scripts\sync-updates.ps1 -SkillsAndVaultOnly
```

---

## [2026-12-07-v2] `@itznightrider` Reference Style, VoiceStudio `"The Neighbor"`, Zero Pulse & Selective Sync

### Key New Rules & Learnings
1. **Zero Pulsating / Beat-Zoom Rule (`SceneTransition.tsx`, `IpCtaBanner.tsx`, `Video02Ad.tsx`):**
   - Disabled `beatPulse` (`beatScale`) and `exitZoom` by default in `src/components/SceneTransition.tsx`, removed `beatKick` scale/glow pulsing in `src/components/IpCtaBanner.tsx`, and removed `MicroShake` wobble from `Video02Ad.tsx`.
2. **VoiceStudio Local CLI + `"The Neighbor"` Default (`scripts/generate-voice.mjs`):**
   - Calls local `voicestudio.exe speak` + `voicestudio.exe transcribe --format verbose_json` on CUDA RTX GPU, defaulting to **`"The Neighbor"`** (`id: fba1e89e`, fallback `--language English`) instead of sped-up Edge TTS.
   - Tip: if using a custom cloned voice whose DB language tag is `German` (like `nightrider`), always pass `--language English`.
3. **Bundled `Montserrat` Font & `@itznightrider` Captions (`public/fonts/`, `src/config/fonts.ts`, `WordCaptions.tsx`):**
   - Bundled `Montserrat-Bold.ttf` & `Montserrat-ExtraBold.ttf` (`useBundledFonts()`) so Headless Chrome never falls back to `Arial Black`.
   - Added `WordCaptions` `mode="reference-center"`: pure `#FFFFFF` white, natural sentence case, `0°` straight, uniform `10px #000000` stroke + drop shadow, 1 word dead-center at 50% Y.
4. **Authentic Minecraft In-Game GUIs & Clean Visuals (`MinecraftGuiScene.tsx`, `CleanCtaOverlay.tsx`):**
   - Replaced neon-purple rounded web cards with real live `/shop` & `/kits` chest GUI captures (`mcpfabric` `screenshot`), grayscale-to-color hook contrast, transparent `public/brand/logo.png` over unblurred `/spawn`, and minimal `cpvpnetwork.net` + `Java & Bedrock • Port 19132` CTA.
5. **Windows MCP & Desktop Reliability (`scripts/setup.ps1`, `vault/10-Lessons-Learned.md`):**
   - Install `mcpfabric-mcp-server` globally (`npm.cmd install -g mcpfabric-mcp-server`) and point `mcp_config.json` directly to `C:\Program Files\nodejs\node.exe` instead of `cmd.exe /c npx`.
   - Launch Prism Launcher visibly from your normal Windows desktop (AI shells run on an isolated `exebox-...` desktop).

### Files Added / Updated in This Release
- **AI Sync & Rules:** `UPDATES.md`, `scripts/sync-updates.ps1`, `.agents/skills/cpvp-ad-factory/SKILL.md`, `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `README.md`, `.gitignore`
- **Obsidian Vault:** `vault/00-Home.md`, `vault/06-Production-Log.md`, `vault/07-TikTok-Reference-Brief.md`, `vault/10-Lessons-Learned.md`, `vault/11-Video-02-Script-and-Shotlist.md`, `vault/12-Video-02-Review.md`
- **Code, Fonts & Scripts:** `scripts/generate-voice.mjs`, `scripts/setup.ps1`, `public/fonts/Montserrat-{Bold,ExtraBold}.ttf`, `src/config/fonts.ts`, `src/config/video-02-script.json`, `src/Root.tsx`, `src/compositions/Video02Ad.tsx`, `src/components/{BackdropLayer,CleanCtaOverlay,GuiPopupCard,IpCtaBanner,MinecraftGuiScene,MotionEffects,PixelCursor,SceneTransition,WordCaptions}.tsx`
