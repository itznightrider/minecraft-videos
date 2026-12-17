#!/usr/bin/env node
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function parseArgs(argv) {
  const files = [];
  let sheetDir = path.join("scratch", "ref-sheets");
  let help = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      help = true;
    } else if (arg === "--sheet-dir" && argv[i + 1] !== undefined) {
      sheetDir = argv[i + 1];
      i++;
    } else if (!arg.startsWith("-")) {
      files.push(arg);
    }
  }

  return { files, sheetDir, help };
}

function resolveFfmpeg() {
  const candidates = [
    "ffmpeg",
    path.join(process.env.LOCALAPPDATA || "", "Microsoft", "WinGet", "Links", "ffmpeg.exe"),
  ];
  for (const c of candidates) {
    try {
      execFileSync(c, ["-version"], { stdio: "ignore" });
      return c;
    } catch {
      // continue
    }
  }
  throw new Error("ffmpeg not found on PATH or WinGet Links.");
}

function ingestOne(ffmpeg, videoArg, sheetDirAbs) {
  const videoAbs = path.resolve(ROOT, videoArg);
  if (!fs.existsSync(videoAbs)) {
    console.error(`[ingest-reference] File not found: ${videoAbs}`);
    return false;
  }

  const base = path.basename(videoAbs, path.extname(videoAbs)).replace(/[^a-zA-Z0-9_-]+/g, "-");
  const analyzeRes = spawnSync(process.execPath, [path.join(ROOT, "scripts", "analyze-video.mjs"), videoAbs, "--json"], {
    cwd: ROOT,
    encoding: "utf8",
  });
  if (analyzeRes.status !== 0) {
    console.error(`[ingest-reference] analyze-video failed on ${videoArg}: ${analyzeRes.stderr}`);
    return false;
  }

  const meta = JSON.parse(analyzeRes.stdout);
  const dur = Math.max(2, Number(meta.durationSec || 18));
  const sampleFps = (11.8 / dur).toFixed(4);
  const sheetAbs = path.join(sheetDirAbs, `${base}-sheet.png`);
  const metaAbs = path.join(sheetDirAbs, `${base}-meta.json`);

  const ffRes = spawnSync(
    ffmpeg,
    [
      "-y",
      "-hide_banner",
      "-loglevel",
      "error",
      "-i",
      videoAbs,
      "-vf",
      `fps=${sampleFps},scale=360:-1,tile=4x3`,
      "-frames:v",
      "1",
      sheetAbs,
    ],
    { encoding: "utf8" },
  );
  if (ffRes.status !== 0) {
    console.error(`[ingest-reference] Contact sheet failed on ${videoArg}: ${ffRes.stderr}`);
    return false;
  }

  const enrichedMeta = {
    ...meta,
    contactSheet: path.relative(ROOT, sheetAbs),
    ingestedAt: new Date().toISOString(),
  };
  fs.writeFileSync(metaAbs, JSON.stringify(enrichedMeta, null, 2));

  const cutsList = (meta.visualCuts?.timestamps || []).join(", ");
  console.log(`\n### Reference Teardown Seed: \`${path.basename(videoAbs)}\``);
  console.log(
    `- **Stream:** \`${meta.width}x${meta.height} @ ${meta.fps}fps\` | **Duration:** \`${meta.durationSec}s\` | **Bitrate:** \`${meta.bitrateMbps} Mbps\``,
  );
  if (meta.audio) {
    console.log(
      `- **Audio:** \`${meta.audio.sampleRate}Hz ${meta.audio.channels}ch\` · mean \`${meta.audio.meanVolumeDb} dB\` / peak \`${meta.audio.maxVolumeDb} dB\` / trailing silence \`${meta.audio.trailingSilenceSec}s\``,
    );
  }
  console.log(
    `- **Cuts (${meta.visualCuts?.count ?? 0}):** \`${cutsList || "none"}\` (avg \`${meta.visualCuts?.avgShotSec ?? 0}s\`, max gap \`${meta.visualCuts?.maxGapSec ?? 0}s\`)`,
  );
  console.log(`- **Contact Sheet:** \`${path.relative(ROOT, sheetAbs)}\``);
  console.log(`- **JSON Meta:** \`${path.relative(ROOT, metaAbs)}\``);

  return true;
}

function main() {
  const { files, sheetDir, help } = parseArgs(process.argv.slice(2));
  if (help || files.length === 0) {
    console.log("Usage: node scripts/ingest-reference.mjs <video1.mp4> [video2.mp4 ...] [--sheet-dir scratch/ref-sheets]");
    process.exit(help ? 0 : 1);
  }

  const sheetDirAbs = path.resolve(ROOT, sheetDir);
  fs.mkdirSync(sheetDirAbs, { recursive: true });
  const ffmpeg = resolveFfmpeg();

  let ok = true;
  for (const file of files) {
    if (!ingestOne(ffmpeg, file, sheetDirAbs)) {
      ok = false;
    }
  }
  process.exit(ok ? 0 : 1);
}

main();
