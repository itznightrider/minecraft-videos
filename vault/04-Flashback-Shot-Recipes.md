# 04 — Flashback Shot Recipes (9:16 Vertical)

Always load the `flashback-director` skill before calling `director_*` tools, and keep Minecraft in **windowed mode (`F11`)**.

## Recommended Render Settings
- **Aspect Ratio:** `9:16` (`1080x1920`, `60fps` export -> Remotion composites at `30fps`)
- **Shaders (Iris + Sodium):** Complementary Unbound or BSL on medium-high (keep RTX 3050 Ti GPU temps/FPS smooth)
- **FOV:** `65–75` for cinematic flyovers, `85` for close crystal combat parallax

## 5 Core Shot Archetypes
1. **Spawn Reveal Orbit (`hook.mp4`, 3s):**
   - `director_create_shot` orbit/dolly-out around the CPVP Network spawn center or End Crystal monument.
   - Hide noisy hologram/NPC nametags with `director_configure_entities`.
2. **Crystal Pop Impact Freeze (`crystal-freeze.mp4`, 3s):**
   - Scan replay with `director_scan_highlights` for sudden velocity/damage spikes.
   - Use speed ramp `1.0x -> 0.15x` at the exact crystal explosion frame, then `CAMERA_ORBIT` 60° around the victim's totem pop.
3. **Follow Parallax (`duel-chase.mp4`, 4s):**
   - `TRACK_ENTITY` + lateral offset dolly while player pearls and places obsidian + crystal.
   - Always validate with `director_check_path` so the camera never clips into obsidian/terrain.
4. **Menu / GUI Action (`gui-showcase.mp4`, 3s):**
   - Use `mcpfabric` to run `/kit`, `/duel`, or `/ah` and take a clean screenshot, or render Remotion's `GuiPopupCard` over blurred motion footage.
5. **Slow Hero Dolly Outro (`outro.mp4`, 4s):**
   - Slow crane up looking over the arena skyline; Remotion blurs it slightly behind `IpCtaBanner`.
