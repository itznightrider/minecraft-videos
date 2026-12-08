# 18 — Algorithm Metrics & Post-Publish Iteration Loop

Every video is an experiment. Use real TikTok / YouTube Shorts analytics after posting to feed exact improvements back into the next script and edit.

---

## Diagnostic Matrix: Metric → Root Cause → Exact Fix

| Metric Signal | What It Means | Root Cause | Concrete Fix in `minecraft-videos` |
| :--- | :--- | :--- | :--- |
| **Low 2-Second Hold Rate / High Swiped-Away %** | Viewers scroll before understanding or caring. | Hook too slow, dull gray/static spawn frame, or weak opening claim. | Open mid-action (`startFromSec: 0.95` before crystal blast), add `HookBadge` + `bassdrop.wav`, use `SplitComparison` or `grayscale(1)` → color contrast. |
| **Retention Dip Around 3s–8s** | Hook worked, but middle felt repetitive or fake. | Static shot >2s, heavy blur hiding gameplay, or fake purple web cards. | Tighten cuts to `0.9–1.5s`, replace web cards with `MinecraftGuiScene` / `MinecraftChatToast`, add pre-lapped `riser.wav` / `whoosh.wav` `4f` before cut. |
| **Drop-Off Before Final CTA** | Viewers quit as soon as they sense *"ad ending"*. | Long `4s+` static outro or robotic announcement (*"Thank you for watching"*). | Keep CTA clean (`2.8–3.2s` max, `blurPx: 0–3`), delay `CleanCtaOverlay` reveal until last spoken domain cue, or use a **Seamless Loop** ending. |
| **Low Replay / <85% Completion** | Video ends abruptly or feels resolved too early. | Silent tail >0.5s or zero curiosity loop. | Trim tail to `~0.3s` after final word (`Video02Ad` `0.33s` rule), or bridge last word grammatically into word 1. |
| **Low Saves & Shares** | Entertaining, but zero reason to revisit or send to friends. | Missing actionable IP/port utility or duo trigger. | Highlight **`Bedrock Port: 19132`** + **`PS5 / Xbox / Mobile`** + `/kit` commands, or test Format 2 (Console Save-Bait). |
| **Low Comments** | Passive watching; no opinion triggered. | Zero debate or ranking hook. | Test `TierListAd` (*"S-Tier?"*) or `Java vs Bedrock` `SplitComparison` with an open question in voiceover. |
| **High Views, Low Server Joins** | Entertaining clip, weak conversion. | IP unreadable, hidden behind TikTok bottom UI, or onboarding confusion on join. | Verify `SafeZoneGuide` clearance, keep `cpvpnetwork.net` + `Port 19132` crisp on screen for `2.8s+`, and pin IP in top comment. |

---

## Weekly Iteration Cadence
1. **Batch 3–4 Variations** reusing `public/footage/` across 2–3 distinct archetypes from [[16-Story-Archetypes-and-Formats]] (e.g., 1 Contrast Hook, 1 Console Save-Bait, 1 Seamless Loop).
2. **Keep 1 Variable Constant:** Test the *same* middle footage with 2 different 1.5s hooks (`SplitComparison` vs `HookBadge` Crystal) to isolate what drives Hold Rate.
3. **Log Everything** in [[06-Production-Log]] and feed winning patterns back into [[14-Hook-Psychology-and-Retention]].

## Related Notes
- [[13-Viral-Minecraft-Shorts-Anatomy]]
- [[06-Production-Log]]
- [[14-Hook-Psychology-and-Retention]]
