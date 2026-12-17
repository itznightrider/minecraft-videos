#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { GoogleGenAI } from "@google/genai";

const ROOT = process.cwd();

function loadDotEnv() {
  for (const filename of [".env", ".env.local"]) {
    const filePath = path.join(ROOT, filename);
    if (!fs.existsSync(filePath)) continue;
    const raw = fs.readFileSync(filePath, "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if (
        (val.startsWith("\"") && val.endsWith("\"")) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!process.env[key] && val) {
        process.env[key] = val;
      }
    }
  }
}

loadDotEnv();

function parseArgs(argv) {
  const args = {
    urls: [],
    outDir: path.join("scratch", "yt-refs"),
    model: "gemini-4-hydrogen",
    fallbackModel: "gemini-3.5-flash-lite",
    concurrency: 3,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = argv[i + 1];
    if (arg === "--help" || arg === "-h") {
      args.help = true;
    } else if (arg === "--out-dir" && next !== undefined) {
      args.outDir = next;
      i++;
    } else if (arg === "--model" && next !== undefined) {
      args.model = next;
      i++;
    } else if (arg === "--fallback-model" && next !== undefined) {
      args.fallbackModel = next;
      i++;
    } else if (arg === "--concurrency" && next !== undefined) {
      args.concurrency = Math.max(1, Number(next) || 3);
      i++;
    } else if (!arg.startsWith("-")) {
      args.urls.push(arg);
    }
  }

  return args;
}

function extractVideoId(raw) {
  const trimmed = raw.trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }
  try {
    const u = new URL(trimmed);
    const vParam = u.searchParams.get("v");
    if (vParam && /^[A-Za-z0-9_-]{11}$/.test(vParam)) return vParam;
    const parts = u.pathname.split("/").filter(Boolean);
    if (u.hostname.includes("youtu.be") && parts[0] && /^[A-Za-z0-9_-]{11}$/.test(parts[0])) {
      return parts[0];
    }
    const idx = parts.findIndex((p) => p === "shorts" || p === "embed" || p === "live");
    if (idx !== -1 && parts[idx + 1] && /^[A-Za-z0-9_-]{11}$/.test(parts[idx + 1])) {
      return parts[idx + 1];
    }
  } catch {
    // ignore URL parse error
  }
  return null;
}

async function fetchOembed(watchUrl) {
  try {
    const res = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(watchUrl)}&format=json`,
      { headers: { "User-Agent": "Mozilla/5.0" } },
    );
    if (!res.ok) return null;
    const data = await res.json();
    return {
      title: data.title || "",
      authorName: data.author_name || "",
      authorUrl: data.author_url || "",
    };
  } catch {
    return null;
  }
}

async function fetchWatchMusicCredits(watchUrl) {
  const credits = [];
  let pageTitle = "";
  try {
    const res = await fetch(watchUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
      },
    });
    if (!res.ok) return { pageTitle, credits };
    const html = await res.text();

    const titleMatch = html.match(/<title>(.*?)<\/title>/i);
    if (titleMatch) {
      pageTitle = titleMatch[1].replace(/ - YouTube$/i, "").trim();
    }

    const lockupRegex = /"videoAttributeViewModel":\{[^]*?"title":"([^"]+)"[^]*?"subtitle":"([^"]+)"/g;
    for (const m of html.matchAll(lockupRegex)) {
      credits.push({ title: m[1], artist: m[2], source: "videoAttributeViewModel" });
      if (credits.length >= 4) break;
    }

    if (credits.length === 0) {
      const musicTrackRegex = /"musicTrack":\{[^]*?"title":"([^"]+)"[^]*?"artist":"([^"]+)"/g;
      for (const m of html.matchAll(musicTrackRegex)) {
        credits.push({ title: m[1], artist: m[2], source: "musicTrack" });
        if (credits.length >= 4) break;
      }
    }

    if (credits.length === 0 && html.includes("videoDescriptionMusicSectionRenderer")) {
      const idx = html.indexOf("videoDescriptionMusicSectionRenderer");
      const slice = html.slice(idx, idx + 2500);
      const songMatch = slice.match(/"song":\{"runs":\[\{"text":"([^"]+)"/);
      const artistMatch = slice.match(/"artist":\{"runs":\[\{"text":"([^"]+)"/);
      if (songMatch || artistMatch) {
        credits.push({
          title: songMatch ? songMatch[1] : "",
          artist: artistMatch ? artistMatch[1] : "",
          source: "videoDescriptionMusicSectionRenderer",
        });
      }
    }
  } catch {
    // Non-fatal: fall back cleanly to Gemini audio/visual analysis
  }
  return { pageTitle, credits };
}

const ANALYSIS_PROMPT = `You are an elite viral short-form Minecraft editor & creative director analyzing this YouTube Short (video + audio track together) to teach an automated Remotion vertical Shorts factory (CPVP Network — Donut-SMP style shop survival + Crystal PvP + custom kit layouts + solo/duel progression on Java & Bedrock).

Inspect every visual frame, transition, overlay, caption, SFX cue, voiceover cadence, and background music track carefully.

CRITICAL RULE ON SONGS: NEVER guess or fabricate a song title/artist if you are not genuinely sure! If you recognize the exact song/track or see an on-screen audio title, mark confidence "confirmed" or "likely". Otherwise set confidence "style-only" and give exact genre, estimated BPM, mood, instrumentation, drop timestamps, and concrete YouTube/royalty-free search keywords.

Return ONLY valid JSON (no markdown fences, no commentary) matching this exact schema:
{
  "videoId": "string",
  "durationEstimateSec": 0,
  "archetype": "string",
  "topicSummary": "string",
  "hook": {
    "first3SecTranscript": "string",
    "hookType": "string",
    "visualHook": "string",
    "whyItStopsScroll": "string"
  },
  "fullTranscript": "string",
  "endingAndCta": {
    "endingType": "string",
    "loopMechanic": "string",
    "ctaTextOrVisual": "string"
  },
  "musicAndSong": {
    "likelySongTitle": "string",
    "likelyArtist": "string",
    "confidence": "confirmed | likely | style-only",
    "genre": "string",
    "estimatedBpm": 0,
    "mood": "string",
    "instrumentation": "string",
    "dropTimestampsSec": ["0.0s"],
    "duckOrSilenceMoments": ["0.0s reason"],
    "volumeRelativeToVoice": "string",
    "searchKeywords": ["keyword1", "keyword2"]
  },
  "sfxBreakdown": [
    {
      "timestamp": "0.0s",
      "sfxName": "string",
      "category": "minecraft-foley | transition | impact | ui-click | comedy | riser",
      "trigger": "string",
      "loudnessFeel": "subtle | medium | punchy | loud"
    }
  ],
  "vfxAndCamera": {
    "cameraStyles": ["string"],
    "shadersOrColorGrade": "string",
    "transitions": [
      {
        "timestamp": "0.0s",
        "type": "string",
        "detail": "string"
      }
    ],
    "visualEffects": [
      {
        "timestamp": "0.0s",
        "effect": "string",
        "purpose": "string"
      }
    ],
    "guiOrGameplayProof": "string"
  },
  "captions": {
    "present": true,
    "style": "string",
    "fontFeel": "string",
    "colors": "string",
    "wordsPerBeat": "string",
    "position": "string",
    "animation": "string"
  },
  "pacing": {
    "estimatedCutCount": 0,
    "avgShotSec": 0,
    "patternInterrupts": ["string"]
  },
  "cpvpFactoryTakeaways": {
    "soloFilmable": true,
    "adoptIntoShortsEngine": ["string"],
    "newRemotionEffectsToBuild": ["string"],
    "newSfxOrBgmToAdd": ["string"]
  }
}`;

function parseJsonOutput(rawText) {
  let cleaned = (rawText || "").trim();
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
  }
  try {
    return JSON.parse(cleaned);
  } catch {
    const first = cleaned.indexOf("{");
    const last = cleaned.lastIndexOf("}");
    if (first !== -1 && last > first) {
      return JSON.parse(cleaned.slice(first, last + 1));
    }
    throw new Error(`Could not parse JSON from model output: ${cleaned.slice(0, 200)}`);
  }
}

async function analyzeWithModel(ai, model, watchUrl, videoId) {
  const prompt = `${ANALYSIS_PROMPT}\n\nTarget Video ID: ${videoId}\nTarget Watch URL: ${watchUrl}`;
  const interaction = await ai.interactions.create({
    model,
    input: [
      { type: "text", text: prompt },
      { type: "video", uri: watchUrl },
    ],
  });
  const text = interaction.output_text || "";
  if (!text) {
    throw new Error(`Empty output_text from ${model} (status=${interaction.status})`);
  }
  const parsed = parseJsonOutput(text);
  parsed.videoId = parsed.videoId || videoId;
  return parsed;
}

async function processOne(ai, rawInput, args, outDirAbs) {
  const videoId = extractVideoId(rawInput);
  if (!videoId) {
    return { input: rawInput, ok: false, error: "Could not extract 11-character YouTube video ID" };
  }

  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const shortsUrl = `https://www.youtube.com/shorts/${videoId}`;

  const [oembed, watchMeta] = await Promise.all([
    fetchOembed(watchUrl),
    fetchWatchMusicCredits(watchUrl),
  ]);

  let modelUsed = args.model;
  let analysis = null;
  let error = null;

  try {
    console.log(`[yt-refs] Analyzing ${videoId} (${oembed?.title || watchMeta.pageTitle || "untitled"}) with ${args.model}...`);
    analysis = await analyzeWithModel(ai, args.model, watchUrl, videoId);
  } catch (err) {
    const msg = err?.message || String(err);
    if (args.fallbackModel && args.fallbackModel !== args.model) {
      console.warn(`[yt-refs] ${videoId} failed on ${args.model} (${msg}); retrying with ${args.fallbackModel}...`);
      modelUsed = args.fallbackModel;
      try {
        analysis = await analyzeWithModel(ai, args.fallbackModel, watchUrl, videoId);
      } catch (err2) {
        error = err2?.message || String(err2);
      }
    } else {
      error = msg;
    }
  }

  const record = {
    videoId,
    shortsUrl,
    watchUrl,
    modelUsed,
    ok: Boolean(analysis && !error),
    error: error || null,
    youtubeMeta: {
      title: oembed?.title || watchMeta.pageTitle || "",
      authorName: oembed?.authorName || "",
      authorUrl: oembed?.authorUrl || "",
      officialMusicCredits: watchMeta.credits,
    },
    analysis,
    analyzedAt: new Date().toISOString(),
  };

  const outFile = path.join(outDirAbs, `${videoId}.json`);
  fs.writeFileSync(outFile, JSON.stringify(record, null, 2));
  console.log(`[yt-refs] ${record.ok ? "OK" : "FAIL"} ${videoId} -> ${path.relative(ROOT, outFile)}`);
  return record;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || args.urls.length === 0) {
    console.log(
      "Usage: node scripts/analyze-youtube-refs.mjs <url1> [url2 ...] [--out-dir scratch/yt-refs] [--model gemini-4-neon] [--concurrency 3]",
    );
    process.exit(args.help ? 0 : 1);
  }

  if (!process.env.GEMINI_API_KEY) {
    console.error("[yt-refs] GEMINI_API_KEY not found in environment or .env");
    process.exit(1);
  }

  const outDirAbs = path.resolve(ROOT, args.outDir);
  fs.mkdirSync(outDirAbs, { recursive: true });

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const results = new Array(args.urls.length);
  let cursor = 0;

  async function worker() {
    while (cursor < args.urls.length) {
      const idx = cursor++;
      results[idx] = await processOne(ai, args.urls[idx], args, outDirAbs);
    }
  }

  const workers = Array.from({ length: Math.min(args.concurrency, args.urls.length) }, () => worker());
  await Promise.all(workers);

  const indexPath = path.join(outDirAbs, "index.json");
  const okCount = results.filter((r) => r.ok).length;
  fs.writeFileSync(
    indexPath,
    JSON.stringify(
      {
        total: results.length,
        succeeded: okCount,
        failed: results.length - okCount,
        generatedAt: new Date().toISOString(),
        videos: results,
      },
      null,
      2,
    ),
  );

  console.log(`\n[yt-refs] Complete: ${okCount}/${results.length} succeeded -> ${path.relative(ROOT, indexPath)}`);
  if (okCount === 0) {
    process.exit(1);
  }
}

main();
