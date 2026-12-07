# 05 — Multi-Instance Scaling (4 Agents & 4 Instances)

To hit ~15 minutes/video across batches (just like the multi-instance setup):

## 1. Prism Launcher Instance Cloning
1. Build one clean **Minecraft 26.3 Fabric** master instance with the 6 JARs from `mods-26.3/` and your shaderpack.
2. Right-click the instance in Prism Launcher -> **Copy Instance** to create `cpvp-cam-1`, `cpvp-cam-2`, `cpvp-cam-3`, `cpvp-cam-4`.
3. Set each instance's window size to `720x1280` (9:16 preview) or `1280x720` in windowed mode so 4 windows fit cleanly on screen and stay within 4 GB VRAM.

## 2. Parallel Subagent Roles
When batch-producing 4 ads at once:
- **Agent 1 (Lobby & How-To-Join):** Captures server list + spawn flyover clips on `cpvpnetwork.net`.
- **Agent 2 (Crystal FFA Combat):** Queues `/warp ffa` or friendly 1v1 duels with alt account, records Flashback replay, exports `crystal-freeze.mp4` and `duel-chase.mp4`.
- **Agent 3 (Menus & Kits):** Captures `/kit`, `/duel`, and `/ah` screenshots/clips.
- **Coordinator Agent:** Generates 4 unique voiceovers via `scripts/generate-voice.mjs`, assigns clips to `HowToJoinAd`, `TierListAd`, `ProgressionAd`, and `CustomScriptAd`, and renders all 4 MP4s via `remotion render ... --gl=angle`.

## 3. Port / Bridge Note
- `mcpfabric` writes its active bridge port + bearer token to `~/.mcpfabric/bridge.json`.
- `flashback-director-mcp` writes its active bridge to `~/.flashback-director-mcp/bridge.json`.
- When running multiple instances on one machine, toggle **MCP: ON** only on the instance currently being driven, OR assign separate bridge configs per agent workspace.
