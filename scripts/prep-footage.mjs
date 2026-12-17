#!/usr/bin/env node
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const VIDEO_EXTS = new Set([".mp4", ".mov", ".mkv", ".webm"]);

function parseArgs(argv) {
  const args = {
    input: "",
    out: "",
    inPlace: false,
    fps: 60,
    gop: 30,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const key = argv[i];
    const val = argv[i + 1];
    if (key === "--help" || key === "-h") {
      args.help = true;
    } else if (key === "--out" && val !== undefined) {
      args.out = val;
      i++;
    } else if (key === "--in-place") {
      args.inPlace = true;
    } else if (key === "--fps" && val !== undefined) {
      args.fps = Number(val) || 60;
      i++;
    } else if (key === "--gop" && val !== undefined) {
      args.gop = Number(val) || 30;
      i++;
    } else if (!key.startsWith("-") && !args.input) {
      args.input = key;
    }
  }

  return args;
}

function printHelp() {
  console.log(`Usage: node scripts/prep-footage.mjs <input.mp4|dir> [options]

Optimizes raw OBS/Flashback footage for fast Remotion <OffthreadVideo> seeking
(constant fps, yuv420p, short GOP, faststart) using h264_nvenc when available.

Options:
  --out <path>   Output file or directory (default: <name>.opt.mp4 or <dir>/opt/)
  --in-place     Replace input clip(s) cleanly via temporary file swap
  --fps <n>      Target constant frame rate (default: 60)
  --gop <n>      Keyframe interval in frames (default: 30 = 0.5s @ 60fps)
  --help, -h     Show this help`);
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

function detectEncoder(ffmpeg) {
  const res = spawnSync(ffmpeg, ["-hide_banner", "-encoders"], { encoding: "utf8" });
  const text = `${res.stdout || ""}\n${res.stderr || ""}`;
  if (/\bh264_nvenc\b/.test(text)) {
    return {
      name: "h264_nvenc",
      args: ["-c:v", "h264_nvenc", "-preset", "p4", "-cq", "19"],
    };
  }
  return {
    name: "libx264",
    args: ["-c:v", "libx264", "-preset", "veryfast", "-crf", "18"],
  };
}

function optimizeClip(ffmpeg, encoder, srcFile, dstFile, fps, gop) {
  fs.mkdirSync(path.dirname(dstFile), { recursive: true });
  const inPlace = path.resolve(srcFile) === path.resolve(dstFile);
  const tmpOut = inPlace
    ? path.join(path.dirname(dstFile), `${path.basename(dstFile, path.extname(dstFile))}.tmp-opt.mp4`)
    : dstFile;

  const args = [
    "-y",
    "-hide_banner",
    "-loglevel",
    "error",
    "-i",
    srcFile,
    ...encoder.args,
    "-pix_fmt",
    "yuv420p",
    "-r",
    String(fps),
    "-g",
    String(gop),
    "-movflags",
    "+faststart",
    "-c:a",
    "aac",
    "-b:a",
    "192k",
    tmpOut,
  ];

  const startedAt = Date.now();
  const res = spawnSync(ffmpeg, args, { stdio: "inherit" });
  if (res.status !== 0) {
    if (fs.existsSync(tmpOut) && inPlace) {
      fs.rmSync(tmpOut, { force: true });
    }
    throw new Error(`ffmpeg failed on ${srcFile} (exit ${res.status ?? 1})`);
  }

  if (inPlace) {
    fs.renameSync(tmpOut, dstFile);
  }

  const sec = ((Date.now() - startedAt) / 1000).toFixed(1);
  console.log(`[prep-footage] ${path.basename(srcFile)} -> ${path.relative(ROOT, dstFile)} (${encoder.name}, ${sec}s)`);
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args.input) {
    printHelp();
    process.exit(args.help ? 0 : 1);
  }

  const inputAbs = path.resolve(ROOT, args.input);
  if (!fs.existsSync(inputAbs)) {
    console.error(`[prep-footage] Input not found: ${inputAbs}`);
    process.exit(1);
  }

  const ffmpeg = resolveTool("ffmpeg");
  const encoder = detectEncoder(ffmpeg);
  console.log(`[prep-footage] Using encoder: ${encoder.name} @ ${args.fps}fps (GOP ${args.gop})`);

  const stat = fs.statSync(inputAbs);
  if (stat.isDirectory()) {
    const files = fs
      .readdirSync(inputAbs)
      .filter((f) => VIDEO_EXTS.has(path.extname(f).toLowerCase()) && !f.endsWith(".opt.mp4"))
      .map((f) => path.join(inputAbs, f));

    if (files.length === 0) {
      console.log("[prep-footage] No video files found in directory.");
      return;
    }

    const outDir = args.inPlace
      ? inputAbs
      : args.out
        ? path.resolve(ROOT, args.out)
        : path.join(inputAbs, "opt");

    for (const file of files) {
      const dst = args.inPlace
        ? file
        : path.join(outDir, `${path.basename(file, path.extname(file))}.opt.mp4`);
      optimizeClip(ffmpeg, encoder, file, dst, args.fps, args.gop);
    }
    return;
  }

  const defaultOut = path.join(
    path.dirname(inputAbs),
    `${path.basename(inputAbs, path.extname(inputAbs))}.opt.mp4`,
  );
  const dstFile = args.inPlace ? inputAbs : args.out ? path.resolve(ROOT, args.out) : defaultOut;
  optimizeClip(ffmpeg, encoder, inputAbs, dstFile, args.fps, args.gop);
}

main();
