# 26 — Video 03 Viral Review & Scorecard

- **Final Reviewed File (Pass 3):** `out/video-03-final.mp4` (`1080×1920`, `30fps`, `17.07s`, `34.37 MB` / `16.89 Mbps`, AAC LC `48 kHz` stereo, `-16.9 dB` mean / `-1.0 dB` max peak, `0s` trailing silence, zero clipping)
- **Voiceover Engine & Voice:** VoiceStudio `omnivoice` (`voicestudio-cli`, `speed=1.06`) — **`"GenZ Creator"`** (`id: 4dd1ff9f`, `public/audio/video-03.mp3`, `16.763s`, 45 normalized display words mapped onto post-polish MP3 segments in `public/audio/video-03.timings.json`)
- **BGM & Sound Design:** `public/audio/bgm-upbeat.mp3` (`122 BPM` upbeat), pre-lapped `whoosh.wav` / `riser.wav` (`-3f`/`-4f`), `200ms` Impact Silence (`11.91–12.11s`) before `OneFrameFlash` + `impact.wav` (`12.13s`)
- **Reference Docs:** `vault/07-TikTok-Reference-Brief.md`, `vault/24-Video-03-Research-Brief.md`, `vault/25-Video-03-Script-and-Shotlist.md`, `src/config/video-03-script.json`, `public/audio/video-03.timings.json`, `src/compositions/Video03Ad.tsx`
- **Solo-Only & Truthfulness Check:** **PASS** — 100% solo-captured (`v3-gui-shardshop.png`, `v3-gui-tools.png`, `v3-gui-ah.png` + `v2-shot-1/2/3/4/5/6/7/8.mp4`), zero staged opponents, and uses ONLY live-verified commands (`/afk`, `/shardshop`, `/tools`, `/ah`, `cpvpnetwork.net`, `19132`).
- **Uniqueness & Reference Compliance Check:** **PASS** — Pass 3 eliminated background seek lag (`<OffthreadVideo>` + `playbackRate: 1.0`), replaced cheesy announcer VO with natural `"GenZ Creator"` `omnivoice`, removed all fake `MinecraftChatToast` / `PixelCursor` / rounded shadows / static `v3-afk-pool.png`, cleared logo-caption overlap (`top: 340, width: 500`), and hid `WordCaptions` (`hideAfterSec={13.64}`) before centered `CleanCtaOverlay` (`cpvpnetwork.net` + `Java & Bedrock • Port 19132`).

---

## Pass 3 — Final Verified Scorecard (**APPROVED**)

> **Verdict:** **APPROVED (Pass 3)** (`17.07s`, `analyze-video.mjs` 5/5 PASS, direct visual/audio inspection verified). Resolves all 3 user-reported defects from Pass 2 (background lag, announcer voiceover, and off-reference graphics/overlaps).

| # | Criterion | Pass 2 | Pass 3 | Status | Evaluation Notes |
| :- | :--- | :---: | :---: | :---: | :--- |
| **1** | **(a) 0–1.5s Hook & Scroll-Stop Power** | `9.0` | **9.0 / 10** | ✅ Pass | Opens clean (`0.00–2.34s`) on smooth `60fps` full-bleed `v2-shot-1.mp4` via `<OffthreadVideo>` (`playbackRate: 1.0`, zero fake chat box) with centered `#FFFFFF` Montserrat captions (`"Free Crate Keys and Spawners just by"`). |
| **2** | **(b) Visual Proof & Cut Cadence** | `9.5` | **9.5 / 10** | ✅ Pass | `17.07s` 8-beat Acceleration-Curve cadence (`7` visual cuts, avg `2.13s`): `v2-shot-1` (`0.00–2.34s`) → `v2-shot-3` + `TransparentLogoPop` (`2.34–4.54s`) → `v2-shot-7` (`4.54–7.16s`) → full-width `/shardshop` (`7.16–8.85s`) → `/tools` (`8.85–10.04s`) → `/ah` (`10.04–11.45s`) → End Crystal blast (`11.45–13.32s`, `200ms` Impact Silence + flash at `12.13s`) → clean night `/spawn` CTA (`13.32–17.06s`, `~75%` pure moving gameplay). |
| **3** | **(c) Minecraft Footage Quality & Framing** | `8.5` | **9.5 / 10** | ✅ Pass | All backgrounds use deterministic FFmpeg-backed `<OffthreadVideo>` at `playbackRate: 1.0` (`<= clipDuration` verified via `ffprobe`). Zero rounded drop-shadow cards, zero fake cursor, crisp `cropWidth={1080}` GUI overlays over moving 60fps PvP backdrops, and `TransparentLogoPop` (`top: 340, width: 500`) clears centered captions cleanly. |
| **4** | **(d) Caption Sync / Stroke / Readability** | `9.5` | **9.5 / 10** | ✅ Pass | `@itznightrider` reference match: bundled `CPVPMontserrat`, `#FFFFFF` fill, natural sentence case, `0deg`, `10px #000000` stroke, all 45 display words aligned to post-polish MP3 segments, hiding cleanly at `13.64s` (`hideAfterSec`) with zero double-text overlap. |
| **5** | **(e) Voiceover & SFX Energy** | `9.5` | **9.5 / 10** | ✅ Pass | Replaced announcer-style VO with natural VoiceStudio `omnivoice` `"GenZ Creator"` (`16.763s`, no `--instruct`), clean pronunciation rules (`CPVP`, `cpvpnetwork.net`, `19132`), `bgm-upbeat.mp3`, `200ms` Impact Silence (`11.91–12.11s`), `-16.9 dB` mean / `-1.0 dB` max peak, `0s` trailing silence. |
| **6** | **(f) CTA Clarity (`cpvpnetwork.net` + Port `19132`)** | `9.5` | **9.5 / 10** | ✅ Pass | Centered `CleanCtaOverlay` (`cpvpnetwork.net` + `Java & Bedrock • Port 19132`, appearing at `13.64s` over unblurred `v2-shot-8.mp4`) with zero overlap against centered `"Join"` caption (`13.32–13.64s`) or background boxes. |

---

## Automated Quantitative QA (`node scripts/analyze-video.mjs out/video-03-final.mp4` — Pass 3)
- `[PASS] Vertical 9:16: 1080x1920 @ 30fps`
- `[PASS] Duration Window (13-22s): 17.07s`
- `[PASS] Loudness (-15.0 to -17.8 dB mean, <= -1.0 dB peak): mean -16.9 dB, peak -1 dB`
- `[PASS] Trailing Silence (<= 0.50s): 0s`
- `[PASS] Cut Cadence (avg <= 2.6s or overlay-driven): 7 cuts (4.53, 7.17, 8.87, 10.03, 11.43, 12.13, 13.33), avg 2.13s, max gap 4.53s`

---

## Pass 1–2 Revision Log (Resolved)
Pass 1–2 (`18.07s`) were superseded by Pass 3 after user review identified HTML5 `<Video>` seek lag, cheesy announcer-toned VoxCPM2 speech, fake CSS `MinecraftChatToast` / cursor boxes, rounded GUI card shadows, chopped static `v3-afk-pool.png`, and CTA/logo caption overlaps.
