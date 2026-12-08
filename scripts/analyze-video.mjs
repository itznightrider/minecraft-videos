import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = path.resolve(import.meta.dirname, "..");

function parseArgs(argv) {
  let filePath = "";
  let jsonMode = false;
  for (const arg of argv) {
    if (arg === "--json") jsonMode = true;
    else if (!arg.startsWith("-") && !filePath) filePath = arg;
  }
  if (!filePath) {
    console.error("Usage: node scripts/analyze-video.mjs <path/to/video.mp4> [--json]");
    process.exit(1);
  }
  return { filePath: path.resolve(process.cwd(), filePath), jsonMode };
}

function resolveTool(name) {
  const candidates = [
    name,
    path.join(process.env.LOCALAPPDATA || "", "Microsoft", "WinGet", "Links", `${name}.exe`),
  ];
  for (const c of candidates) {
    try {
      execFileSync(c, ["-version"], { stdio: "ignore" });
      return c;
    } catch {
      // continue
    }
  }
  throw new Error(`${name} not found on PATH or WinGet Links.`);
}

function parseFps(str) {
  if (!str) return null;
  const parts = String(str).split("/");
  if (parts.length === 2) {
    const n = Number(parts[0]);
    const d = Number(parts[1]);
    if (Number.isFinite(n) && Number.isFinite(d) && d > 0) return Number((n / d).toFixed(2));
  }
  const v = Number(str);
  return Number.isFinite(v) ? Number(v.toFixed(2)) : null;
}

function runFfmpegStderr(ffmpeg, args) {
  const res = spawnSync(ffmpeg, args, { encoding: "utf8", maxBuffer: 20 * 1024 * 1024 });
  return `${res.stdout || ""}\n${res.stderr || ""}`;
}

function main() {
  const { filePath, jsonMode } = parseArgs(process.argv.slice(2));
  if (!fs.existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    process.exit(1);
  }

  const ffprobe = resolveTool("ffprobe");
  const ffmpeg = resolveTool("ffmpeg");
  const nullTarget = process.platform === "win32" ? "NUL" : "/dev/null";

  // 1. Container & stream metadata
  const probeRaw = execFileSync(
    ffprobe,
    ["-v", "error", "-print_format", "json", "-show_format", "-show_streams", filePath],
    { encoding: "utf8" }
  );
  const probe = JSON.parse(probeRaw);
  const vStream = (probe.streams || []).find((s) => s.codec_type === "video") || {};
  const aStream = (probe.streams || []).find((s) => s.codec_type === "audio") || null;

  const durationSec = Number(Number(probe.format?.duration || vStream.duration || 0).toFixed(2));
  const width = Number(vStream.width || 0);
  const height = Number(vStream.height || 0);
  const fps = parseFps(vStream.avg_frame_rate || vStream.r_frame_rate);
  const bitrateMbps = probe.format?.bit_rate
    ? Number((Number(probe.format.bit_rate) / 1_000_000).toFixed(2))
    : null;
  const sizeMB = Number((fs.statSync(filePath).size / (1024 * 1024)).toFixed(2));

  // 2. Loudness + trailing silence check
  let meanVolumeDb = null;
  let maxVolumeDb = null;
  let trailingSilenceSec = 0;

  if (aStream) {
    const volOut = runFfmpegStderr(ffmpeg, [
      "-i", filePath,
      "-af", "volumedetect,silencedetect=noise=-38dB:d=0.35",
      "-f", "null",
      nullTarget,
    ]);
    const meanMatch = volOut.match(/mean_volume:\s*([-\d.]+)\s*dB/i);
    const maxMatch = volOut.match(/max_volume:\s*([-\d.]+)\s*dB/i);
    if (meanMatch) meanVolumeDb = Number(meanMatch[1]);
    if (maxMatch) maxVolumeDb = Number(maxMatch[1]);

    // Check if there is an active silence reaching the end of the file
    const silenceEnds = [...volOut.matchAll(/silence_end:\s*([0-9.]+)\s*\|\s*silence_duration:\s*([0-9.]+)/g)];
    const silenceStarts = [...volOut.matchAll(/silence_start:\s*([0-9.]+)/g)];
    if (silenceEnds.length > 0) {
      const lastEnd = silenceEnds[silenceEnds.length - 1];
      const endSec = Number(lastEnd[1]);
      if (Math.abs(durationSec - endSec) <= 0.15) {
        trailingSilenceSec = Number(Number(lastEnd[2]).toFixed(2));
      }
    } else if (silenceStarts.length > 0) {
      const lastStart = Number(silenceStarts[silenceStarts.length - 1][1]);
      if (durationSec - lastStart > 0.35) {
        trailingSilenceSec = Number((durationSec - lastStart).toFixed(2));
      }
    }
  }

  // 3. Visual scene cut detection (>0.28 delta, 0.25s debounce)
  const cutOut = runFfmpegStderr(ffmpeg, [
    "-i", filePath,
    "-vf", "select='gt(scene,0.28)',showinfo",
    "-f", "null",
    nullTarget,
  ]);
  const cutTimes = [];
  for (const m of cutOut.matchAll(/pts_time:([0-9.]+)/g)) {
    const t = Number(Number(m[1]).toFixed(2));
    if (cutTimes.length === 0 || t - cutTimes[cutTimes.length - 1] >= 0.25) {
      cutTimes.push(t);
    }
  }

  const segments = [];
  let prev = 0;
  for (const ct of cutTimes) {
    segments.push(Number((ct - prev).toFixed(2)));
    prev = ct;
  }
  if (durationSec > prev) {
    segments.push(Number((durationSec - prev).toFixed(2)));
  }

  const avgShotSec = cutTimes.length > 0 ? Number((durationSec / (cutTimes.length + 1)).toFixed(2)) : durationSec;
  const maxGapSec = segments.length > 0 ? Math.max(...segments) : durationSec;

  // 4. Automated Viral QA Checks
  const checks = [];
  const isVertical916 = width > 0 && height > 0 && Math.abs(width / height - 9 / 16) < 0.02;
  checks.push({
    name: "Vertical 9:16",
    pass: isVertical916 && width >= 1080,
    detail: `${width}x${height} @ ${fps ?? "?"}fps`,
  });
  checks.push({
    name: "Duration Window (13-22s)",
    pass: durationSec >= 13 && durationSec <= 22.5,
    detail: `${durationSec}s`,
  });
  if (aStream) {
    checks.push({
      name: "Loudness (-15.0 to -17.8 dB mean, <= -1.0 dB peak)",
      pass:
        meanVolumeDb !== null &&
        maxVolumeDb !== null &&
        meanVolumeDb >= -17.8 &&
        meanVolumeDb <= -15.0 &&
        maxVolumeDb <= -1.0,
      detail: `mean ${meanVolumeDb} dB, peak ${maxVolumeDb} dB`,
    });
    checks.push({
      name: "Trailing Silence (<= 0.50s)",
      pass: trailingSilenceSec <= 0.5,
      detail: `${trailingSilenceSec}s`,
    });
  } else {
    checks.push({ name: "Audio Stream Present", pass: false, detail: "No audio stream" });
  }
  checks.push({
    name: "Cut Cadence (avg <= 2.6s or overlay-driven)",
    pass: avgShotSec <= 2.6,
    detail: `${cutTimes.length} cuts, avg ${avgShotSec}s, max gap ${maxGapSec}s`,
  });

  const result = {
    file: path.relative(rootDir, filePath),
    sizeMB,
    width,
    height,
    fps,
    durationSec,
    bitrateMbps,
    audio: aStream
      ? {
          sampleRate: Number(aStream.sample_rate || 0),
          channels: Number(aStream.channels || 0),
          meanVolumeDb,
          maxVolumeDb,
          trailingSilenceSec,
        }
      : null,
    visualCuts: {
      count: cutTimes.length,
      avgShotSec,
      maxGapSec,
      timestamps: cutTimes,
    },
    checks,
  };

  if (jsonMode) {
    console.log(JSON.stringify(result, null, 2));
    return;
  }

  console.log(`\n=== Video Analysis: ${path.basename(filePath)} (${sizeMB} MB) ===`);
  console.log(`Stream   : ${width}x${height} @ ${fps ?? "?"}fps | ${durationSec}s | ${bitrateMbps ?? "?"} Mbps`);
  if (result.audio) {
    console.log(
      `Audio    : ${result.audio.sampleRate}Hz ${result.audio.channels}ch | mean ${meanVolumeDb} dB | peak ${maxVolumeDb} dB | trailing silence ${trailingSilenceSec}s`
    );
  } else {
    console.log("Audio    : NONE");
  }
  console.log(
    `Pacing   : ${cutTimes.length} visual cuts (>0.28) | avg shot ${avgShotSec}s | longest unbroken gap ${maxGapSec}s`
  );
  if (cutTimes.length > 0) {
    console.log(`Cuts (s) : ${cutTimes.join(", ")}`);
  }
  console.log("\nViral QA Checks:");
  for (const c of checks) {
    console.log(`  [${c.pass ? "PASS" : "WARN"}] ${c.name}: ${c.detail}`);
  }
}

main();
