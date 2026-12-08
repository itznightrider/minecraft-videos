# 17 — Footage Library & Reuse-First System

**Rule:** Before launching Minecraft to record new footage, **always** run `node scripts/catalog-footage.mjs` and inspect `public/footage/catalog.json` (plus the library below). Reusing and remixing accumulated clips is encouraged whenever the clip fits the beat—it saves ~10–15 minutes per video and lets us ship variations rapidly.

---

## 1. Reuse-First Decision Tree
1. Run `node scripts/catalog-footage.mjs` to refresh `public/footage/catalog.json` with exact durations, dimensions, and tags of every file currently in `public/footage/`.
2. Map each beat of your new script against existing clips:
   - Does an existing clip match the action (crystal pop, `/kit` gear-up, `/warp ffa`, `/spawn` tour, twilight skyline, `/shop`/`/kits` GUI)?
   - **If YES:** Reuse it and apply **at least 2 remix techniques** below so it feels fresh to viewers.
   - **If NO** (e.g., a brand-new server minigame, custom crate, or specific new arena): Film **only the missing solo shots** using `mcpfabric` + `flashback-director` and add them to `public/footage/`.

---

## 2. Five Pro Remix Techniques (Making Reused Clips Feel Fresh)

1. **Slice Different Windows (`startFromSec`):**
   - A `3.5–4.5s` Flashback export contains multiple distinct moments (approach, placement, detonation, knockback). Slicing `startFromSec: 0.0` vs `startFromSec: 1.4` creates two totally different shots.
2. **Speed-Ramp Flip (`playbackRate`):**
   - Play a slow combat clip at `1.6x–1.85x` for a frantic montage, or slow down a crisp `60fps` clip to `0.35x` for dramatic payoff.
3. **Horizontal Mirror (`flipX: true` in `BackdropLayer`):**
   - Flipping camera motion left-to-right instantly changes viewer eye-tracking and composition.
   - **Safety Rule:** **NEVER** use `flipX: true` on clips containing readable Minecraft GUI text, chat overlays, or spawn signs (`hasText: true` / `canFlipX: false`).
4. **Color & Contrast Recontextualizing (`filter`):**
   - `grayscale(1) contrast(1.08)` turns a normal clip into a *"boring/dead server"* contrast hook (`SplitComparison` top half or `Video02Ad` opener).
5. **Reframing (`zoomFrom`, `zoomAmount`, `objectPosition`):**
   - Punch in (`zoomFrom: 1.15`) on a crystal or player to isolate a new focal point.

---

## 3. Known Accumulated Footage Inventory (`cpvpnetwork.net`, 1080×1920 60fps)

### Video 01 Pool (`v1-shot-1..8.mp4`)
| File | Dur | Action & Framing | Best Reuse Roles | Safe to `flipX`? |
| :--- | :---: | :--- | :--- | :---: |
| `v1-shot-1.mp4` | `3.77s` | Diamond-armored player facing glowing End Crystal (`0.0–1.2s`) → detonation shockwave | Cold-open hooks (`startFromSec: 0.95`), crystal impact, `SplitComparison` bottom | **Yes** |
| `v1-shot-2.mp4` | `3.00s` | Spawn beacon & Christmas tree monument smooth orbit | Brand reveal (`LogoPopIn` / transparent logo), Tier List proof | **Yes** |
| `v1-shot-3.mp4` | `3.00s` | Solo `/kit` empty-to-Diamond armor + sword + totem gear-up | Gear-up snap, "0 to Stacked" transition, `MinecraftChatToast` | **Yes** |
| `v1-shot-4.mp4` | `3.10s` | Arena pearl landing → obsidian → End Crystal combo (`startFromSec: 0.85` centered) | `/warp ffa` montage, fast `1.5x` speed-up action | **Yes** |
| `v1-shot-5.mp4` | `4.03s` | Wide elevated orbit (`5.2–5.5` blocks out, `+1.5` up) crystal blast + crescent shockwave + Totem pop | Climax slow-mo payoff, Impact Silence drop, seamless loop cut | **Yes** |
| `v1-shot-6.mp4` | `3.00s` | Hero sprint with Diamond Sword + Totem (lower-half framed, `startFromSec: 1.35` clears obsidian) | `MoneyCounter` ELO flex, grayscale "boring grind" top half, outro run | **Yes** |
| `v1-shot-7.mp4` | `3.65s` | Spawn plaza tour & ambient players flyover | `CrossplayBadges` flyover, community proof, `TierListAd` | **No** *(check background signs/nametags)* |
| `v1-shot-8.mp4` | `4.45s` | Golden-twilight Spawn skyline crane-up | `CleanCtaOverlay` / `IpCtaBanner` outro backdrop | **Yes** |

### Video 02 Pool (Created on Main PC; run `catalog-footage.mjs` to check on current machine)
- `v2-shot-1.mp4` — Spawn dolly (great for grayscale contrast hooks)
- `v2-shot-3.mp4` — Clean `/spawn` reveal orbit
- `v2-gui-shop.png` (`1920×1009`) — Real `/shop` chest GUI (`canFlipX: false`)
- `v2-gui-kits.png` (`1920×1009`) — Real `/kits` chest GUI (`canFlipX: false`)
- *Note:* Use `v2-shot-2..8.mp4` once synced/present on the active machine.

## Related Notes
- [[15-Viral-Editing-and-Pacing-Craft]]
- [[16-Story-Archetypes-and-Formats]]
- [[04-Flashback-Shot-Recipes]]
