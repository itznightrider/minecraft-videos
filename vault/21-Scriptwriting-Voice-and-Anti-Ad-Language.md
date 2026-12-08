# 21 — Scriptwriting, Voice & Anti-Ad Language Bible

Viewers spot corporate ad copy in **under 1.5 seconds** and swipe immediately. Write every script like a Minecraft player tipping off a friend in Discord.

---

## 1. Banned Ad Clichés → Natural Creator Replacements

| Never Write This (Ad Slop) | Write This Instead (Creator Native) |
| :--- | :--- |
| *"Experience the ultimate Crystal PvP server!"* | *"Here's why I switched to CPVP Network."* |
| *"Join our thriving community today!"* | *"Hop on and test your ping."* |
| *"Unleash your skills and dominate the battlefield!"* | *"Grab a free kit and pop crystals in 10 seconds."* |
| *"Featuring custom plugins, exciting events, and more!"* | *"Open `/shop`, click `/kits`, and you're stacked."* |
| *"Available across all platforms seamlessly!"* | *"Works on Java, Bedrock, and Console—port 19132."* |
| *"Hey guys, welcome back / today I'm showing you..."* | *(Delete completely—start on the conflict or claim!)* |

---

## 2. Five Scriptwriting Rules for 85%+ Retention
1. **The Single-Idea Rule:** Pick **one** angle per video (e.g., *Zero-Grind Instant Gear*, *Console Port 19132*, or *S-Tier PvP Ranking*). Cut any sentence that wanders off-topic.
2. **4–8 Word Punch Sentences:** Short sentences create natural rhythmic cuts and clean 1-word caption pops.
3. **Concrete Numbers Over Adjectives:** Replace *"super fast"* and *"amazing gear"* with **`0 hours`**, **`1 click`**, **`2,400 ELO`**, **`Port 19132`**.
4. **Target `38–50` Words (`15–19s`):** Gives ~`165–185 WPM` with room for a `0.3s` pre-cut breath and `2.8–3.4s` readable CTA.
5. **Kill the Outro Fluff:** End immediately after `cpvpnetwork.net` / `19132`—or bridge into word 1 for a Seamless Loop.

---

## 3. VoiceStudio `"The Neighbor"` Phrasing & Pronunciation
When passing `--text` to `scripts/generate-voice.mjs`:
- **Phonetic clarity:** Write `"C P V P Network"` (with spaces) and `"cpvpnetwork dot net"` so the voice model pronounces every letter cleanly, then normalize display captions (`"CPVP"`, `"cpvpnetwork.net"`).
- **Natural micro-pauses:** Use a comma or em-dash right before a reveal (`"Zero grinding, just instant Crystal PvP."`).
- **Always listen back** to `public/audio/<slug>.mp3` via `read_file` before rendering—never ship a mispronounced IP or clipped word.

---

## 4. Before → After Rewrite Examples

### Example A (How-To-Join)
- **Weak:** *"Are you looking for an awesome new Minecraft server to play with friends? Check out CPVP Network with amazing PvP and crossplay support!"*
- **Strong (`40` words):** *"Bored of dead PvP servers? Here's how to join C P V P Network in ten seconds. Hit Add Server, type cpvpnetwork dot net, Bedrock port 19132, and click Join. Full free kits, zero lag—see you at spawn."*

### Example B (Contrast / Anti-Grind)
- **Weak:** *"Stop wasting your valuable time on boring SMPs where progression takes forever when you can play here!"*
- **Strong (`39` words):** *"Why are you still mining for four hours just to lose your gear? On C P V P Network, one click gives you full Netherite, totems, and crystals. Jump straight into /warp ffa at cpvpnetwork dot net."*

## Related Notes
- [[20-Creator-Case-Studies-Deep-Dive]]
- [[14-Hook-Psychology-and-Retention]]
- [[22-Music-Sound-Design-and-Mood-Guide]]
