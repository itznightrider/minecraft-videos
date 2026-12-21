# 10 — Lessons Learned & Viral Production Playbook

Everything learned while building, filming, auditing, and shipping **Video 01** (`out/video-01-final.mp4`, **53.0 / 60**, `8.83 / 10` avg) so any future AI or collaborator can execute at peak quality from turn 1.

---

## 1. Solo-Only Filming Rule (MANDATORY)
- **Never** write scripts, storyboards, or shotlists that require other players (no sparring partners, no staged 1v1 opponents, no second accounts).
- Every shot must be **100% solo-filmable on one account**:
  - Solo `/kit` gear-up transformation
  - Solo obsidian + End Crystal placement & self-detonation / Totem pop
  - Solo `/warp ffa` or `/duel` pearl/movement combos
  - Solo spawn & arena flyovers (`director_create_shot`)
  - Solo GUIs (`/kit`, `/ah`, `/shop`) or incidental ambient spawn players only

---

## 2. Hands-Free Minecraft Automation Configs
Enable these in the Prism Launcher Fabric `26.3` instance (`<instance>/minecraft/config/`) so the AI can control menus, connect, record, and auto-save replays without manual clicks:

1. **`config/flashback/flashback.json`:**
   - `"automaticallyStart": true` — starts recording immediately on server join
   - `"automaticallyFinish": true` — auto-saves `.zip` replay on disconnect
2. **`config/flashback-director-mcp.json`:**
   - `{"autoStart": true}` — starts the `flashback-director` MCP bridge automatically at launch
3. **`config/mcpfabric.config.json`:**
   - `"enableUiControl": true`
   - `"enableMenuUiControl": true`
   - `"enableSupervisedControl": true`
   *(Default is `false`; enabling lets the AI click Pause/Multiplayer menus and disconnect cleanly to trigger Flashback auto-save.)*
4. **In-Game Window Settings:**
   - Keep Minecraft in **windowed mode (`F11`)**
   - Press **`F3 + P`** so **Pause on Lost Focus** is **OFF**
5. **Replay Crash/Recovery Trick:**
   - If Minecraft closes before clicking Finish Recording, raw chunks remain safe under `flashback/temp/recording/<uuid>/` and recover automatically into `flashback/replays/` on next launch.

---

## 3. Cinematography & Remotion Viral Tuning (Pass 1 `42.5/60` → Pass 2 `53.0/60`)

| Area | What Failed in Pass 1 | Proven Standard (Pass 2) |
| :--- | :--- | :--- |
| **Crystal Explosion Orbit** | Close orbit hid Totem pop behind white explosion squares (`00:09`). | Keep explosion orbits **4.8–5.5 blocks away, +1.2–1.5 blocks elevated** (`v1-shot-5.mp4`) so crescent shockwave, player, crystal, and Totem stay visible. |
| **0–1.5s Hook** | Starting mid-explosion (`1.55s`) looked like white fog. | Start **~0.6s BEFORE detonation** (`startFromSec: 0.95`) so the glowing End Crystal builds tension, then explode right on the hook word + add top `HookBadge` (`"0 HRS GRIND"`). |
| **Shader Sharpness & Blur** | Blurred Spawn/Crossplay cards hid 40% of the footage. | Keep real shader footage **sharp (`blurPx: 0`, `dim: 0.12–0.18`)** on Spawn reveals and Crossplay flyovers (use compact upper-third `CrossplayBadges`). Use light blur (`blurPx: 3`) only behind the final `IpCtaBanner`. |
| **Pacing & Tail Trim** | `20.25s` felt slow with a `~1.0s` silent captionless tail. | Target **17–19s** total runtime, cut every **1.3–2.4s**, and end **`~0.3s`** after the final spoken word. |
| **VO + BGM + Loudness** | `+8%` VO with no BGM felt flat (`5.5/10`). | Use urgent VO (`--rate "+24%" --pitch "+2Hz"`), layer `128 BPM` electronic trap-lite BGM (`node scripts/generate-bgm.mjs`) ducked under speech, add `impact`/`pop`/`whoosh`/`click`/`chime` SFX, and mix to **`-16` to `-17 dB` mean / `<= -1.5 dB` peak**. |
| **TikTok Safe Zone** | Low captions risk colliding with TikTok description UI. | Keep `WordCaptions` at **`bottomOffsetPx: 340`** and top badges inside the upper-middle safe zone. |

---

## 4. Swarm Multi-Agent Coordination Notes
1. **Strict Non-Overlapping Ownership:**
   - `researcher` → `vault/07-TikTok-Reference-Brief.md`
   - `scripter` → `vault/08-Video-01-Script-and-Shotlist.md` + `src/config/video-01-script.json`
   - `filmer` → `public/footage/*` (via `mcpfabric` + `flashback-director`)
   - `editor` → `src/*` (except scripter's JSON), `scripts/*`, `public/audio/*`, `public/sfx/*`, `out/*`
   - `reviewer` → `vault/09-Video-01-Review.md` (read-only verifier, **rejects if any criterion < 8.0/10**)
2. **Always `@mention` the next peer (or `@coordinator` when blocked on a user click)** — board posts without `@mention` do not wake sleeping agents.
3. **Always run a strict 6-criterion `reviewer` audit** against the benchmark ads before shipping.

---

## 5. Video 02 — `@itznightrider` Reference-Match Overhaul & Tooling Learnings (`56.5 / 60`)

1. **Zero Pulsating / Beat-Zoom Rule (MANDATORY):**
   - Never apply rhythmic `128 BPM` scale/glow pulsing (`beatPulse`, `beatKick`, `exitZoom`) or `MicroShake` wobble across clips or CTA banners — it looks artificial and breaks creator-native flow.
   - `SceneTransition` now defaults to `beatPulse = false` and `exitZoom = false`, and `IpCtaBanner` uses a steady glow.
2. **VoiceStudio Local CLI + `"The Neighbor"` Default (`scripts/generate-voice.mjs`):**
   - Use local `voicestudio.exe speak` + `voicestudio.exe transcribe --format verbose_json` (CUDA-accelerated on RTX GPU) instead of robotic sped-up Edge TTS.
   - Default VoiceStudio voice is **`"The Neighbor"`** (`id: fba1e89e`, `English`).
   - **Gotcha for cloned voices:** If using a custom cloned voice whose VoiceStudio DB language tag is `German` (like `nightrider`), always pass `--language English` to `voicestudio.exe speak` for English scripts.
   - Write natural spoken English in TTS input (e.g. `"C P V P Network"`, `"cpvpnetwork dot net"`, `"free kits"`), then normalize display captions cleanly (`"CPVP"`, `"cpvpnetwork.net"`, `"19132"`).
3. **Bundled Font & `@itznightrider` Reference Captions:**
   - Never rely on uninstalled OS fonts (`Montserrat` was missing on Windows, silently falling back to chunky `Arial Black`). Load locally bundled `public/fonts/Montserrat-Bold.ttf` & `Montserrat-ExtraBold.ttf` via `useBundledFonts()` (`src/config/fonts.ts`).
   - Match the exact `@itznightrider` TikTok style (`WordCaptions` `mode="reference-center"`): **pure `#FFFFFF` white**, **natural sentence case** (no ALL-CAPS), **`0°` straight** (no tilt), uniform **`10px #000000` stroke** + subtle drop shadow (no neon glow), **1 word per beat dead-center (`50%` Y)**.
4. **Authentic Minecraft GUIs & Clean Visuals (No Fake Purple Web Cards):**
   - Replace generic rounded purple web cards with **real live Minecraft chest GUIs** captured via `mcpfabric` `screenshot` (`/shop` and `/kits`, rendered pixel-sharp with `imageRendering: "pixelated"` in `MinecraftGuiScene.tsx`).
   - Open with **grayscale desaturation (`grayscale(1) contrast(1.08)`)** on the boring-grind hook before cutting into vibrant shaders, flash the **transparent `public/brand/logo.png`** dead-center over unblurred `/spawn` (no box), and close with minimal **`CleanCtaOverlay`** (`cpvpnetwork.net` + `Java & Bedrock • Port 19132` over unblurred twilight `/spawn`).
5. **Windows MCP Reliability & Desktop Isolation:**
   - Install `mcpfabric-mcp-server` globally (`npm.cmd install -g mcpfabric-mcp-server`) and point both `flashback-director` and `mcpfabric` in `~/.gemini/config/mcp_config.json` directly to `C:\Program Files\nodejs\node.exe` (prevents `cmd.exe /c npx` timeout/PATH failures).
   - Launch Prism Launcher visibly from your normal Windows desktop (agent shells run on an isolated `exebox-...` desktop and cannot show windows in your taskbar).
   - In multiplayer, `mcpfabric`'s `supervised_leave_world` only supports `sp:` worlds, so saving a Flashback replay still requires clicking `Esc -> Disconnect` in-game — whereas live `mcpfabric` `screenshot` for `/shop` and `/kits` GUI PNGs works 100% hands-free while connected.

---

## 6. Video 03 Pass 3 — Eliminating Background Lag, Announcer VO & Fake UI Clutter

1. **Background Lag Fix (`<OffthreadVideo>` + `playbackRate: 1.0`, MANDATORY):**
   - Never use HTML5 `<Video>` in Remotion compositions (`BackdropLayer.tsx` / `MinecraftGuiScene.tsx`) — Chromium seeks frame-by-frame during multi-thread rendering and stutters visibly. Always use `<OffthreadVideo>` so FFmpeg extracts exact frames deterministically.
   - Keep `playbackRate: 1.0` on `60fps` source clips (exact `2:1` cadence in `30fps` timeline) and always verify `startFromSec + durationSec * playbackRate <= clipDuration` via `ffprobe`.
2. **VoiceStudio VRAM & Voice Quality Rules (`omnivoice` + `"GenZ Creator"` Default):**
   - Never stack generic radio-commercial `--instruct` (`"energetic, confident young American creator..."`) onto an existing VoiceStudio voice profile — `VoxCPM2` overrides the speaker identity with a cheesy announcer voice.
   - On an `8 GB` GPU with Minecraft open (`~3.1 GB` VRAM used), `5 GB` `VoxCPM2` overflows into system RAM and stalls (`40s/it` -> timeout). Use `2.4 GB` `omnivoice` (`--engine-id omnivoice --speed 1.06`) with **`"GenZ Creator"`** (`id: 4dd1ff9f`) as the clean default (~2s synthesis), and run `voicestudio.exe stop` before `remotion render` to free RAM/VRAM.
   - Add phonetic pronunciation rules in VoiceStudio (`cpvpnetwork.net`, `CPVP`, `Netherite`, `19132`, `FFA`, `PvP`, `SMP`, `ELO`, `DonutSMP`) and transcribe the **post-polish `.mp3`** (after FFmpeg `silenceremove`) with `voicestudio.exe transcribe --format verbose_json` before mapping normalized display words.
3. **Strict `@itznightrider` Reference Graphics (Zero Fake CSS Overlays/Overlap):**
   - Never add fake CSS `MinecraftChatToast` boxes, rounded borders/drop-shadows around `MinecraftGuiScene` chest frames (`cropWidth={1080}`, `showCursor={false}`), or static HUD-sliced screenshots (`v3-afk-pool.png`) on `9:16` ads.
   - Keep ~75% clean moving gameplay + brief full-width real chest GUIs + single centered `WordCaptions` (`mode="reference-center"`). Position `TransparentLogoPop` high enough to clear centered captions (`top: 340, width: 500`), and pass `hideAfterSec` to `WordCaptions` right when `CleanCtaOverlay` appears (`showPrimaryAfterSec`) so centered domain text never collides with spoken words.

---

## 7. Google Drive Reference Insights (`2.mp4`–`5.mp4`) & Free Local Kokoro-82M TTS

1. **In-Game Visual Stagecraft Beats CSS Overlays (`vault/27`):**
   - Replace CSS popups/badges with physical Minecraft visual gags recorded cleanly in `1080×1920 @ 60fps` (`38–39 Mbps`): **3-block Iron/Diamond/Gold podiums**, **raining Emerald money/Diamonds/Splash Potions**, **5-Steve lineup** contrasts, and real close-ups of **server NPC / `PRESENT #7` holograms** (`CLICK To Connect`).
2. **Top-Down Plaza Beat for Logo Pops & Clean 2-Line Blur CTA:**
   - Pop the transparent **`CPVP NETWORK` End Crystal logo** on a dedicated `0.8–1.2s` **top-down birds-eye spawn shot** right at the `"CPVP Network"` mention, pausing centered captions briefly so zero text overlaps the logo.
   - End with a smooth fast blur into crisp 2-line centered `IP: CPVPNETWORK.NET` / `PORT: 19132`, and cut with `0s` trailing silence (`20.17–22.50s` total, `avg 1.68–2.25s` per shot, `-17.0` to `-17.7 dB` mean).
3. **1 Shoot -> 4+ Hook Angles (High-Leverage Clip Reuse):**
   - `2.mp4`–`5.mp4` prove one shared pool of ~12–15 60fps clips yields completely distinct high-converting ads simply by swapping the opening hook angle (*Story* `"Assumed he dropped $50"` vs *Owner Joke* `"Forgot how to make money"` vs *Challenge* `"Bet you can't find every present"` vs *Contrarian* `"Have to try to stay broke"`).
4. **Free Unlimited Creator TTS (`Kokoro-82M` `--engine kokoro`):**
   - Installed locally in `C:\Users\loren\.cache\kokoro-onnx\` (Python 3.12 `uv` venv, `kokoro-v1.0.onnx` + `voices-v1.0.bin`, Apache-2.0 commercial-safe, <1s CPU/ONNX synthesis, zero VRAM conflict with Minecraft).
   - Supports weighted voice blending via `scripts/kokoro-tts.py` (e.g., `am_michael:0.55,am_puck:0.45` for calm, conversational American creator delivery at `-16 dB` post-polish, matching the wry tone of `2.mp4`–`5.mp4`).

---

## 8. Continuous Server Learning, Live GUI Navigation & Gemini 3.8 TTS

1. **Grow Server Knowledge Every Video (MANDATORY Loop):**
   - Never treat server knowledge as static: after scouting, filming, or shipping any video, append newly verified `cpvpnetwork.net` commands, GUIs, seasonal events, economy loops, and capture quirks to **`vault/02b-Server-Encyclopedia.md`**, update `vault/10-Lessons-Learned.md`, and sync both `.agents/skills/*/SKILL.md` + `C:\Users\loren\.gemini\config\skills\*/SKILL.md`.
2. **Verified `cpvpnetwork.net` Live Server & `mcpfabric` Quirks:**
   - Core modes are DonutSMP-style **Shop Survival** + **`Arena Cpvp`** (timed resets); never invent unverified commands like `/warp ffa`, `/koth`, or `/queue`.
   - Call `close_screen` before sending GUI commands if `get_screen` reports `screen: "chat"`.
   - Paper/Bukkit chest GUIs (`SHOP` → `FARM (page 1)` → `BUYING Bamboo`, `/daily`, `/rtp`) can be navigated reliably via `container_transfer({ direction: "take", item: "minecraft:...", count: 1 })`.
   - Staff accounts (`Itznightrider`) receive `[AC]` anti-cheat chat alerts — keep `showChat: false`, `showHotbar: false`, `showScoreboard: false` in Flashback exports and tight chest crops (`cropWidth={1080}`) in `MinecraftGuiScene`.
3. **Gemini 3.8 Flash TTS (`--engine gemini`) & Custom Assets:**
   - `--engine gemini` is wired into `scripts/generate-voice.mjs` (`gemini-3.8-flash-tts`, `v1beta` Interactions API, `.env` / `.env.local` gitignored).
   - User-provided uncopyrighted music (`public/audio/bgm-infraction-rock.mp3`) and authentic Minecraft SFX (`public/sfx/mc-click.wav`, `public/sfx/mc-levelup.wav`) are ready at `48 kHz`.

---

## 9. Video 05 Feedback — Richer SFX, Scene Transitions & Full Live Action Loops

1. **Richer SFX & Desktop Creator Asset Library (`C:\Users\loren\Desktop\Videos\`):**
   - Always check `C:\Users\loren\Desktop\Videos\SFX\` (`Button_Plate Click`, `level-up`, `Minecraft Anvil`, `pop-sfx`, `Riser`, `typing-sound-effect`, `camera shutter`, `Vine Boom`, etc.), `Backround Music\`, `Animations\`, and item PNGs for sounds that elevate a video's beats — convert suitable SFX into `public/sfx/*.wav` (`48 kHz` stereo) and layer sound effects generously across UI opens/clicks, typing, pops, gear equips, and punchlines.
2. **Intentional Scene-to-Scene Transitions (`beatPulse: false`, Zero Pulsating):**
   - Avoid leaving every cut as a bare jump cut when the pacing benefits from flow: blend purposeful scene-to-scene transitions in `SceneTransition` (`whip`, `zoom-punch`, `flash` — strictly keeping `beatPulse: false` and `exitZoom: false`, zero pulsating) paired with synced `whoosh.wav`, `riser.wav`, or `camera shutter` SFX.
3. **Act Out Full In-Game Mechanics Live (Action Loops > Static Screenshots):**
   - When explaining a gameplay money loop (e.g., bamboo farming -> selling), capture real live gameplay on the user's account showing the **complete action end-to-end**: physically breaking the bamboo stalks, picking up the dropped items, opening `/sell` (or `/shop`), and actually selling them via `mcpfabric` + `60fps` Flashback export.
4. **Hands-Free Video Factory Kit (AFK Recording, Menu Tooltip Hovers & Flashback Quicksave):**
   - **`flashback.json` (`quicksave: true`):** Auto-saves `.zip` replays on disconnect with no prompt.
   - **`scripts/obs-record.mjs` (OBS WebSocket `127.0.0.1:4455`):** Starts/stops `60fps` live screen recordings (`status`, `scene`, `start`, `stop`, `clip --crop-vertical`) directly into `public/footage/`.
   - **`scripts/mc-desktop-bridge.py` + `scripts/mc-mouse.mjs` (`127.0.0.1:17492`):** Scoped desktop mouse/key companion (only acts when `Minecraft*` is focused, `F9` panic-stop). Smoothly glides the real cursor over Vanilla Chest GUI slots (`hover-slot`) so OBS captures **authentic item tooltips/lore & hover animations**, plus opens Pause menu (`/disconnect`) so `mcpfabric` `click_widget("Disconnect")` saves Flashback replays hands-free.
   - **One-Click Launcher:** Run `scripts/start-factory.ps1` alongside Prism Launcher (`CPVP-26.3-Fabric`) before stepping away.

---

## 10. Video 10 Upgrades — Vanilla Minecraft Foley, `9:16` Flashback Previews & Reference VFX

1. **Authentic Minecraft Vanilla `.ogg` -> `.wav` Foley Pack & Punchier SFX Presence (User Standing Preference):**
   - Extract real game sound objects directly from `%APPDATA%\PrismLauncher\assets\indexes\34.json` + `assets\objects\` via FFmpeg (`48 kHz` stereo WAV) into `public/sfx/`: `mc-totem.wav`, `mc-explode.wav`, `mc-orb.wav`, `mc-equip-netherite.wav`, `mc-glass.wav`.
   - **Next-Video Rule (`Video 11+`):** Keep punchy transition & action SFX **noticeably louder** (`0.34–0.52` on key hits like pops, clicks, whooshes, crystal blasts, and totem pops) instead of turning SFX down to `0.18–0.22` for peak headroom. Protect `max_volume <= -1.5 dB` by ducking BGM (`0.12–0.14` base, `0.02` on impacts) and/or applying a transparent post-render FFmpeg soft-limiter (`alimiter=limit=-1.5dB:attack=2:release=40`) if transient peaks collide with VO.
2. **True `9:16` `director_screenshot` & Clean HUD in OBS Captures:**
   - Call `director_set_visuals({ values: { sizing: "CHANGE_ASPECT_RATIO", changeAspectRatio: "ASPECT_9_16", hideNametags: ["<player-uuid>"], overrideTimeOfDay: 1500, overrideWeatherMode: "CLEAR" } })` so `director_screenshot` previews exact `9:16` unstretched framing and hides only the actor's own nametag while keeping server NPC holograms visible.
   - Maximize the windowed Minecraft client (`1920x1009` on `guiScale: 3`, keeping `fullscreen: false` intact), wait `2.4s` after `mcpfabric` chat commands before `obs.call("StartRecord")`, pass **`containerRows`** (not `rows`) when calling `/hover_slot` HTTP endpoints directly, and wait `500–600ms` after `StopRecord` before FFmpeg transcoding (`moov` atom flush).
3. **Reference-Matched VFX (`src/components/ReferenceVfx.tsx`) & Root Duration Rule:**
   - Pair `CenterLogoSmash` with `WordCaptions` `hideWindows` on the top-down Spawn beat so captions never collide with the logo, add `ImpactFlashOverlay` (`6f`) on End Crystal/Totem pops, and wrap the `drive-blur` CTA background in `RadialWarpBlurEntry` (`6f` `SmoothCrossWrapper` gives tight `1.79s` average cut cadence).
   - Ensure `src/Root.tsx` sets `durationInFrames = Math.max(Math.round(sceneTotal * fps), meta.durationInFrames)` so a `15.9s` VO never truncates a `17.92s` visual CTA outro.

---

## 11. Learnings From the 8 YouTube Shorts References (`vault/35`)

Distilled from multimodal analysis of 8 user-selected YouTube Shorts (`vcQXR9afHvk`, `CRk1BBQJ2VQ`, `qYfCYo_IGZ4`, `h1H-zKlgBt0`, `AcnP7Jr1LZ8`, `o7uU2v3br1I`, `_Bg-qrMdYcY`, `wl4mJwhm95A` — full breakdowns in **`vault/35-YouTube-Shorts-Reference-Teardown.md`**):

1. **Top-Converting Hook Archetypes (100% Solo-Filmable):**
   - **2-Rival Elimination Funnel (`CRk1BBQJ2VQ`, `vcQXR9afHvk`):** Hook on *DonutSMP* / *2b2t* flaws -> Red `❌` stamp / queue proof -> pivot to **CPVP Network** (`cpvpnetwork.net:19132`).
   - **Intentional Year-Typo Bait (`wl4mJwhm95A`):** *"Best Minecraft SMP to join in 2027?"* boosts comments.
   - **Rapid Year Counter + Fake Chat (`qYfCYo_IGZ4`):** `2019 -> 2026` mechanical tick counter + live Multiplayer IP typing in an ultra-tight `11s` loop.
2. **Audio & Music Sweet Spot:**
   - **Upbeat Indie Synth-Pop (`115–124 BPM`, `5/8` videos)** with a mid-video beat drop (`3.5s` / `7.2–8.0s` / `9.5–11.4s`) is the dominant server-promo meta alongside `130–135 BPM` trap (`CRk1BBQJ2VQ` — *Drake: Janice STFU*, `_Bg-qrMdYcY`) and `95 BPM` chill lo-fi listicles (`vcQXR9afHvk`).
   - Add crisp **Cash/Emerald pops**, **Advancement chimes**, **Error buzzes**, **Mouse click + Bell dings**, and **Mechanical ticks** on matching UI beats.
3. **High-Retention Visual Mechanics to Build Into `ShortsEngine`:**
   - **F5 Front-Facing Sprint Anchor:** Cut back to your skin running toward camera 2–3x between B-roll/GUI clips (`CRk1BBQJ2VQ`, `wl4mJwhm95A`).
   - **Semantic Caption Coloring:** Keep base captions pure white, highlighting danger/PvP terms in **Red** and money/perk numbers (`$1T`, `5%`, `Free`) in **Green/Gold/Cyan**.
   - **Non-Intrusive Passive UI & Proof Overlays:** Top-right `"Advancement Made! Like the video!"` toast (`1.6s`), Sub+Bell cursor click (`2.6s–5.9s`), Server-List banner dividers, cropped Scoreboard balance zoom, 2D Emerald/Cash pops, and Blurred Pinned-Comment highlight CTA.

---

## 12. Authentic Minecraft Pixel Icons & UI Style (`vault/37`)

1. **Minecraft-Native Visuals Only (Zero SaaS Pills or Unicode Emojis):**
   - Never render generic Unicode emojis, soft rounded SaaS pills, or non-Minecraft meme PNGs. Every toast, metric card, and stamp in `ShortsEngine` (`ReferenceVfx.tsx`) uses **pixel-art sprites rendered with `imageRendering: "pixelated"`** inside authentic Minecraft chrome (`toast-advancement.png` backing, dark-purple `#5000FF` hover tooltip borders, or crisp pixel-bordered crimson stamps).
2. **Curated Library (`public/icons/mc/` + `public/icons/mc-emoji/`):**
   - `public/icons/mc/` holds 14 official vanilla `minecraft-26.3-client.jar` textures (extracted via `node scripts/extract-mc-icons.mjs`: `toast-advancement.png`, `emerald.png`, `totem.png`, `end-crystal.png`, `diamond-sword.png`, `bamboo.png`, `barrier.png`, etc.).
   - `public/icons/mc-emoji/` holds **only** the 31 clean Minecraft pixel-art icons from the CPVP Discord pack (`money-stack.png`, `edit-kit.png`, `red-x.png`, `warning.png`, `check.png`, `crown.png`, `trophy.png`, `medal-1/2/3.png`, colored crystals, `earth.png`, `gavel.png`, etc.) — all off-style meme/photo tiles intentionally excluded. Only pick icons that genuinely match the beat.
3. **Permanent Quality & Authenticity Rules (Video 12+):**
   - **Real Footage Authenticity Rule:** Never talk about or critique another server (e.g., DonutSMP / 2b2t) unless showing **real footage captured inside that actual server** — otherwise keep 100% of claims and visuals focused on `cpvpnetwork.net`.
   - **Green / Red Screen Flash + SFX Rule:** Whenever a green checkmark / win appears (`CheckmarkStamp`), trigger a brief green `ScreenTintFlash` + Minecraft XP ding (`mc-orb.wav` / `mc-levelup.wav`); whenever a red X / negative callout appears (`RedRejectionStamp`), trigger a brief red `ScreenTintFlash` + `error-buzz.wav`.
   - **Selective Emoji Usage + Custom Gemini Generation:** Use Minecraft pixel emojis sparingly (only where an emoji genuinely elevates the beat — never overuse or use meme emojis). If a needed scene emoji isn't in `public/icons/mc/` or `mc-emoji/`, generate a custom 16-bit Minecraft pixel-art sprite using `image-generator` matching our library style and save it to `public/icons/mc-emoji/`.
   - **Minecraft-Font Toast Banner:** `AdvancementToast` now renders `CPVPMinecraft` (`Silkscreen`, bundled in `public/fonts/Silkscreen-*.ttf`) over `toast-advancement.png` + `emerald.png` for a true in-game look.

---

## 13. Video 13 Upgrades — Explosive Frame-0 Hooks, `F1/F5` Live Clips, Reason to Like & Pass 2 Polish

1. **Flashy First 5 Seconds (`hook-slam` + Multi-Flash Opener):**
   - Never open flat on a distant slow flyover. Use `enterStyle: "hook-slam"` (`scale 1.28→1.0`, `blur 10→0`, `brightness 1.55→1.0` over `10f`, non-periodic single hit) + radial **white camera flash (`0.78`)** + `impactShake` + layered **`user-vineboom` + `whoosh` + `user-shutter`** on Frame 0, followed by gold/green tint flashes across the first 3 rapid beats (`~1.1–1.9s` each) before the `CenterLogoSmash`.
2. **Give Viewers an Explicit Reason to Like & Bigger Mobile-Readable Popups:**
   - Replace passive *"Like the video!"* asks with a value-tied spoken line (*"Like right now so you don't lose this IP."*) synced with `AdvancementToast` (`"Like to save this IP!"`), green `ScreenTintFlash`, and `mc-levelup` + `mc-orb` chimes.
   - Default **`AdvancementToast` to `620×124`** (`72×72` icon, `23px`/`22–25px` `Silkscreen`, `whiteSpace: "nowrap"`) and standalone **`PixelEmojiPop` icons (like `clock.png`) to `160–168px`** so they read cleanly on phones.
3. **Selective Flashback + Player-Centric `F1/F5` Live Clips + Beat-Matched SFX:**
   - Flashback is still valuable for dynamic action/orbit moments — avoid sterile empty distant spawn flyovers where HUD-free `F1/F5` live player clips look more alive.
   - Toggling `F1` hides the HUD, chat, scoreboard, **and** `mcpfabric`'s `"AI has control"` banner during `set_movement`. Never set `flipX: true` over readable world holograms, and use `guiShiftX: -95` on wide right-side tooltips like `SAVE LAYOUT`.
   - **Never fire loud `mc-explode.wav`/`mc-totem.wav` or abrupt BGM cutouts over unrelated narration** (like `"Mace duels"`) — use clean `whoosh.wav` + `mc-orb.wav` bridges instead. Master final audio with `alimiter=limit=0.83:level=false:attack=1:release=40`.
   - **High-Energy Voiceover Default (`2026-12-21-v8`):** `scripts/generate-voice.mjs` (`gemini-live` & `gemini`) now prompts for **high-energy, punchy, genuinely hyped creator delivery starting immediately on syllable 1** (write exclamation-driven hooks like *"Stop scrolling!"* / *"EVERYTHING in sixty seconds!"* — never flat, sleepy, or monotone).
   - Note: Use the `Server Selector` End Crystal (`row 1 col 4`) to join Survival even if the lobby NPC hologram temporarily reads `Maintenance`. Always pass `-update 1` to FFmpeg `9.1` single-frame PNG extraction.

---

## 14. Video 15 — Story Format, New Engine Blocks & Filming Setup

1. **Story over list:** one question, one persistent number (`moneyTracks`), punchline, answer. Grey scenes (`saturation`) return to colour at the payoff.
2. **New `ShortsEngine` JSON options:** `framing: "gui-push"` + `guiViews` (real menu fills the frame, no bars, no blurred copy), `moneyTracks`, `commandLabels`, `saturation` (with `brightness`), `pixelCta`, `ctaFontScale`.
3. **Only show what happened:** a one-time claim can be refused. Check the result on screen before writing it into the script, and never simulate a payout.
4. **Borderless instead of exclusive fullscreen**, otherwise computer use sees a frozen picture and Flashback cannot export.
5. **Flashback export:** hide other players and `minecraft:text_display` (floating name tags) before exporting. Screenshots look stretched in 9:16, exports are correct.
6. **Word timings:** start VoiceStudio before `generate-voice.mjs`; without it the timings are only estimated and drift by up to a second.

## 15. Video 16 (2026-12-21)
- Voice first: no click, whoosh or level-up on the first 0.3s of a key word. A click on the B turned "boom" into "pull". Always transcribe the final mix and compare it with the voice alone.
- Re-encode Flashback exports (`libx264 -g 30 -bf 0`) before Remotion, otherwise "No frame found at position".
- Close Minecraft and OBS before rendering: draft 127s with them open, full final about 80s without.
- New engine options: `captionWordColors`, `captionShifts` (keep captions off menu text), `commandLabels[].plain` (steady IP/PORT line).
- Cut voice pauses over 0.2s to 0.14s instead of speeding up a lot.
