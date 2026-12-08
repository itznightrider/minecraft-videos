# 23 — Conversion Funnel & A/B Testing Playbook

Views are a vanity metric unless viewers actually type `cpvpnetwork.net` (`Port 19132`) and stick around on the server.

---

## 1. The TikTok / Shorts → Server Join Funnel
1. **In-Video Visual + Spoken CTA (`2.8–3.4s`):**
   - Both **show** and **say** `cpvpnetwork.net` and `Port 19132` (`Java • Bedrock • Console`).
2. **Pinned Comment IP Template (Post Immediately on Upload):**
   ```text
   ⚔️ IP: cpvpnetwork.net
   📱 Bedrock / Console Port: 19132
   💬 Discord: discord.gg/cpvpnetwork
   Type /kit in lobby for instant Crystal gear — Java & Bedrock 1.7–26.3!
   ```
3. **First-60-Seconds Server Alignment:**
   - Every command promised in the ad (`/kit`, `/warp ffa`, `/duel`, `/shop`) must work cleanly on first join without confusing permissions or dead lobbies—otherwise new TikTok players quit within a minute.

---

## 2. Reused-Footage A/B Testing Matrix (Zero Extra Filming)
Because we already have accumulated `1080×1920 60fps` footage (`public/footage/`), isolate **one variable at a time** across fast test batches:

| Test Batch | Constant (Reused) | Variable Changed | Metric Watched |
| :--- | :--- | :--- | :--- |
| **Hook Test A/B/C** | Same middle `/kit` + `/warp ffa` + CTA body | 3 different `0–1.5s` hooks (`Grayscale`, `SplitComparison`, `Crystal Blast`) | **2-Sec Hold Rate / Viewed vs. Swiped Away** |
| **Audio Mood Test** | Same visuals + VO script | `bgm-128.mp3` (`hype`) vs `bgm-upbeat.mp3` (`upbeat`) | **Completion Rate** |
| **Caption Style Test** | Same video + audio | `WordCaptions` `reference-center` vs lower-third color highlights | **Watch Time % & Saves** |
| **Conversion Test** | Same hook + gameplay | `CleanCtaOverlay` vs `ServerJoinOverlay` typing `19132` | **Saves & Pinned-Comment Clicks/Joins** |

## Related Notes
- [[18-Algorithm-Metrics-and-Iteration]]
- [[17-Footage-Library-and-Reuse]]
- [[16-Story-Archetypes-and-Formats]]
