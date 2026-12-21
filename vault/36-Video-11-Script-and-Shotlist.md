# 36 — Video 11 Script, Beat Sheet & Shotlist (`ShortsEngine`)

> **Composition:** `ShortsEngine` (`src/config/video-11.engine.json`)
> **Voiceover:** Gemini 4 Live (`gemini-4-live`, `Puck`, `20.899s`)
> **Music:** `Two Steps Back - Jules Gaia` -> `public/audio/bgm-v11-upbeat.mp3` (`startFromSec: 5.35` so the `16.2s` funk-brass beat drop lands right at `10.85s` *"Instead, try CPVP Network"*)
> **Final Render:** `out/video-11-final.mp4` (`1080×1920 @ 60fps`, `21.46s`, `35.53 MB`, `13.89 Mbps`, `-15.3 dB` mean / `-1.0 dB` peak, `0s` trailing silence, **`5/5 QA PASS`**)

---

## 1. Script & Hook Engineering (`vault/35` Reference Funnel)
- **Hook Archetype:** **2-Rival Elimination Funnel + Year-Typo Bait (`"2027"`)** adapted from `CRk1BBQJ2VQ` (`FluxMC`) & `wl4mJwhm95A` (`FluxMC`), paired with `o7uU2v3br1I` passive `"Advancement Made! Like the video!"` toast at `1.35s`.
- **Spoken TTS Script (`56` normalized caption words):**
  > *"What's the best Minecraft server to join in 2027? You might think DonutSMP, but they removed `/shop` so grinding feels slow. Maybe `2b2t`? Half the server is hackers. Instead, try CPVP Network. Edit your free `/kit` layout, auto-sell bamboo to the highest player `/order`, and pop totems in Crystal Duels. Join now on Java or Bedrock."*

---

## 2. Scene-by-Scene Timeline (`12` Cuts, `~1.79s` Average)

| # | Window | Footage & Capture Source | VFX, Transitions & Semantic Pop | SFX Layer (`0.38–0.50` over `0.13` BGM) |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `0.00–3.02s` | `v11-fb-spawn-hero.mp4` *(Fresh 60fps Flashback flyover)* | `IntroDropZoom` + `"2027?"` red semantic hook + **Advancement Toast (`1.35s`)** | `user-pop.wav` (`0.42`) + `whoosh.wav` (`0.38`) + `mc-levelup.wav` (`0.38`) |
| 2 | `3.02–5.38s` | `v10-fb-spawn-npc.mp4` (`grayscale(0.92)`) | `whip-left` into desaturated NPC stroll | Pre-lap `whoosh.wav` + `user-pop.wav` (`0.38`) |
| 3 | `5.38–8.04s` | `v11-live-shop.mp4` *(Fresh OBS `SHOP` GUI + `GEAR SHOP` hover)* | `zoom-punch` + **`RedRejectionStamp` (`NO /SHOP`)** | `mc-click.wav` (`0.38`) + **`error-buzz.wav` (`0.48`)** |
| 4 | `8.04–9.18s` | `v10-fb-hook.mp4` (`flipX: true`) | `whip-right` fast hero anchor reset | Pre-lap `whoosh.wav` (`0.40`) |
| 5 | `9.18–10.86s` | `v2-shot-1.mp4` (`contrast(1.16) saturate(0.7)`) | `zoom-punch` + **`RedRejectionStamp` (`HACKERS`)** | **`error-buzz.wav` (`0.48`)** |
| 6 | `10.86–12.76s` | `v11-fb-spawn-hero.mp4` *(Top-down courtyard reveal)* | `whip-up` + **`CenterLogoSmash`** (captions paused `11.40–12.76s`) + **BGM brass drop** | Pre-lap `whoosh.wav` (`0.42`) + `chime.wav` (`0.46`) + `user-pop.wav` (`0.42`) |
| 7 | `12.76–14.36s` | `v10-live-kit.mp4` (`gui-live`) | `zoom-punch` + `FloatingMetricPop` (**`CUSTOM /KIT`** `#FACC15`) | `mc-click.wav` (`0.42`) + `mc-equip-netherite.wav` (`0.48`) |
| 8 | `14.36–15.65s` | `v10-live-bamboo.mp4` (vivid color boost) | `whip-left` into 1-tick sword Bamboo slicing | Pre-lap `whoosh.wav` (`0.40`) + `snap.wav` (`0.40`) + `mc-orb.wav` (`0.42`) |
| 9 | `15.65–17.25s` | `v10-live-sell.mp4` (`gui-live`) | `whip-right` + `FloatingMetricPop` (**`+$4.96K AUTO-SELL`** `#4ADE80`) | **`cash-zing.wav` (`0.48`)** + `mc-orb.wav` (`0.42`) |
| 10 | `17.25–18.30s` | `v10-fb-crystal-totem.mp4` (`flipX: true`) | `17.48–17.68s` **Impact Silence** + `ImpactFlashOverlay` + `impactShake` | `mc-explode.wav` (`0.50`) + `mc-totem.wav` (`0.48`) + `impact.wav` (`0.44`) |
| 11 | `18.30–19.15s` | `v10-live-duel.mp4` (`gui-live`) | `whip-up` into `CRYSTAL PVP` live hover tooltip | `mc-click.wav` (`0.42`) + `user-shutter.wav` (`0.40`) |
| 12 | `19.15–21.45s` | `v10-fb-outro-crane.mp4` (`RadialWarpBlurEntry`) | `zoom-pull` + **`IP: CPVPNETWORK.NET` / `PORT: 19132`** (`CleanCtaOverlay`) | Pre-lap `user-riser.wav` (`0.40`) + `chime.wav` (`0.46`) + `user-pop.wav` (`0.42`) |
