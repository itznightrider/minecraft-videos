import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const rootDir = path.resolve(import.meta.dirname, "..");

function parseArgs(argv) {
  const args = {
    text: "",
    out: "public/audio/voice",
    voice: "",
    engine: "auto",
    rate: "+8%",
    pitch: "+0Hz",
    profileId: "",
    language: "English",
    speed: "1.0",
    transcribeLanguage: "en",
  };
  for (let i = 0; i < argv.length; i++) {
    const key = argv[i];
    const val = argv[i + 1];
    if (key === "--text" && val !== undefined) { args.text = val; i++; }
    else if (key === "--text-file" && val !== undefined) { args.text = fs.readFileSync(val, "utf8").trim(); i++; }
    else if (key === "--out" && val !== undefined) { args.out = val; i++; }
    else if (key === "--voice" && val !== undefined) { args.voice = val; i++; }
    else if (key === "--engine" && val !== undefined) { args.engine = val; i++; }
    else if (key === "--rate" && val !== undefined) { args.rate = val; i++; }
    else if (key === "--pitch" && val !== undefined) { args.pitch = val; i++; }
    else if (key === "--profile" && val !== undefined) { args.profileId = val; i++; }
    else if (key === "--language" && val !== undefined) { args.language = val; i++; }
    else if (key === "--speed" && val !== undefined) { args.speed = val; i++; }
    else if (key === "--transcribe-language" && val !== undefined) { args.transcribeLanguage = val; i++; }
  }
  if (!args.text) {
    console.error("Usage: node scripts/generate-voice.mjs --text \"...\" --out public/audio/my-ad [--voice nightrider] [--engine auto|voicestudio|edge] [--language English] [--speed 1.06]");
    process.exit(1);
  }
  return args;
}

function resolveTool(name) {
  const candidates = [
    name,
    path.join(process.env.LOCALAPPDATA || "", "Microsoft", "WinGet", "Links", `${name}.exe`),
  ];
  const wingetPkgs = path.join(process.env.LOCALAPPDATA || "", "Microsoft", "WinGet", "Packages");
  if (fs.existsSync(wingetPkgs)) {
    for (const pkg of fs.readdirSync(wingetPkgs)) {
      if (pkg.toLowerCase().includes("ffmpeg")) {
        const pkgDir = path.join(wingetPkgs, pkg);
        for (const sub of fs.readdirSync(pkgDir)) {
          candidates.push(path.join(pkgDir, sub, "bin", `${name}.exe`));
        }
      }
    }
  }
  for (const c of candidates) {
    try {
      execFileSync(c, ["-version"], { stdio: "ignore" });
      return c;
    } catch {
      // continue
    }
  }
  return null;
}

function resolveVoiceStudioCli() {
  const candidates = [
    path.join(process.env.LOCALAPPDATA || "", "Programs", "VoiceStudio", "resources", "cli", "voicestudio.exe"),
    "voicestudio",
  ];
  for (const c of candidates) {
    if (c === "voicestudio" || fs.existsSync(c)) {
      try {
        execFileSync(c, ["--version"], { stdio: "ignore", timeout: 8000 });
        return c;
      } catch {
        // continue
      }
    }
  }
  return null;
}

function getAudioDurationSec(filePath) {
  const ffprobe = resolveTool("ffprobe");
  if (!ffprobe) return null;
  try {
    const out = execFileSync(ffprobe, [
      "-v", "error",
      "-show_entries", "format=duration",
      "-of", "default=noprint_wrappers=1:nokey=1",
      filePath,
    ], { encoding: "utf8" });
    const parsed = Number.parseFloat(out.trim());
    return Number.isFinite(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function estimateWordTimings(text, durationSec) {
  const tokens = text.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];
  const weights = tokens.map((t) => Math.max(2, t.replace(/[^a-zA-Z0-9]/g, "").length));
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  let cursor = 0.05;
  const usable = Math.max(0.5, durationSec - 0.12);
  return tokens.map((word, idx) => {
    const slice = (weights[idx] / totalWeight) * usable;
    const startSec = Number(cursor.toFixed(3));
    const endSec = Number((cursor + slice).toFixed(3));
    cursor += slice;
    return { word, startSec, endSec };
  });
}

async function isVoiceStudioAlive() {
  const urls = ["http://127.0.0.1:3900/health", "http://127.0.0.1:3900/v1/models"];
  for (const url of urls) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(1500) });
      if (res.ok) return true;
    } catch {
      // ignore
    }
  }
  return false;
}

function extractWordsFromVerboseJson(json) {
  const raw = [];
  if (Array.isArray(json?.words)) {
    raw.push(...json.words);
  } else if (Array.isArray(json?.segments)) {
    for (const seg of json.segments) {
      if (Array.isArray(seg?.words)) {
        raw.push(...seg.words);
      }
    }
  }
  return raw
    .map((w) => ({
      word: String(w.word || w.text || "").trim(),
      startSec: Number((w.start ?? w.startSec ?? 0).toFixed(3)),
      endSec: Number((w.end ?? w.endSec ?? 0.2).toFixed(3)),
    }))
    .filter((w) => w.word.length > 0);
}

async function generateWithVoiceStudioCli(cliPath, args, outBase) {
  const wavPath = `${outBase}.wav`;
  const transcribePath = `${outBase}.transcribe.json`;
  const mp3Path = `${outBase}.mp3`;
  const voiceName = args.profileId || args.voice || "The Neighbor";

  console.log(`VoiceStudio CLI (${voiceName}, lang=${args.language}, speed=${args.speed}) -> synthesizing...`);
  try {
    execFileSync(
      cliPath,
      [
        "speak",
        "--voice", voiceName,
        "--language", args.language || "English",
        "--speed", String(args.speed || "1.0"),
        "-o", wavPath,
        "--overwrite",
        args.text,
      ],
      { stdio: "inherit" }
    );
  } catch (err) {
    if (voiceName === "The Neighbor") {
      console.warn(`Voice "The Neighbor" failed (${err.message}); retrying with id fba1e89e...`);
      execFileSync(
        cliPath,
        [
          "speak",
          "--voice", "fba1e89e",
          "--language", args.language || "English",
          "--speed", String(args.speed || "1.0"),
          "-o", wavPath,
          "--overwrite",
          args.text,
        ],
        { stdio: "inherit" }
      );
    } else {
      throw err;
    }
  }

  try {
    execFileSync(
      cliPath,
      [
        "transcribe",
        "--format", "verbose_json",
        "--language", args.transcribeLanguage || "en",
        "--overwrite",
        "-o", transcribePath,
        wavPath,
      ],
      { stdio: "inherit" }
    );
  } catch (err) {
    console.warn(`VoiceStudio transcribe failed (${err.message}); using weighted word timings fallback.`);
  }

  const ffmpeg = resolveTool("ffmpeg");
  if (ffmpeg) {
    execFileSync(
      ffmpeg,
      [
        "-y", "-i", wavPath,
        "-af", "loudnorm=I=-16.0:TP=-2.0:LRA=6",
        "-c:a", "libmp3lame", "-b:a", "192k",
        mp3Path,
      ],
      { stdio: "pipe" }
    );
  }

  const durationSec =
    getAudioDurationSec(ffmpeg ? mp3Path : wavPath) ||
    getAudioDurationSec(wavPath) ||
    Math.max(2, args.text.split(/\s+/).length * 0.36);

  let words = [];
  if (fs.existsSync(transcribePath)) {
    try {
      const json = JSON.parse(fs.readFileSync(transcribePath, "utf8"));
      words = extractWordsFromVerboseJson(json);
    } catch {
      // fallback below
    }
  }
  if (words.length === 0) {
    words = estimateWordTimings(args.text, durationSec);
  }

  return {
    engine: "voicestudio-cli",
    voice: voiceName,
    audioFile: path.basename(ffmpeg ? mp3Path : wavPath),
    durationSec: Number(durationSec.toFixed(3)),
    words,
  };
}

async function generateWithVoiceStudio(args, outBase) {
  const cliPath = resolveVoiceStudioCli();
  if (cliPath) {
    return generateWithVoiceStudioCli(cliPath, args, outBase);
  }

  const res = await fetch("http://127.0.0.1:3900/v1/audio/speech", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "voicestudio",
      input: args.text,
      voice: args.profileId || args.voice || "default",
      response_format: "wav",
    }),
  });
  if (!res.ok) {
    throw new Error(`VoiceStudio /v1/audio/speech failed (${res.status}): ${await res.text()}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  const audioPath = `${outBase}.wav`;
  fs.writeFileSync(audioPath, buf);

  // Convert WAV -> MP3 if ffmpeg is available so Remotion compositions can consistently load .mp3 or .wav
  const mp3Path = `${outBase}.mp3`;
  const ffmpeg = resolveTool("ffmpeg");
  if (ffmpeg) {
    execFileSync(ffmpeg, ["-y", "-i", audioPath, "-c:a", "libmp3lame", "-b:a", "192k", mp3Path], { stdio: "pipe" });
  }

  let words = [];
  const durationSec = getAudioDurationSec(audioPath) || Math.max(2, args.text.split(/\s+/).length * 0.36);

  // Try VoiceStudio transcription endpoint for exact word timings if supported
  try {
    const form = new FormData();
    form.append("file", new Blob([buf], { type: "audio/wav" }), "voice.wav");
    form.append("response_format", "verbose_json");
    form.append("timestamp_granularities[]", "word");
    const tr = await fetch("http://127.0.0.1:3900/v1/audio/transcriptions", {
      method: "POST",
      body: form,
      signal: AbortSignal.timeout(30000),
    });
    if (tr.ok) {
      const json = await tr.json();
      if (Array.isArray(json.words) && json.words.length > 0) {
        words = json.words.map((w) => ({
          word: String(w.word || w.text || "").trim(),
          startSec: Number((w.start ?? w.startSec ?? 0).toFixed(3)),
          endSec: Number((w.end ?? w.endSec ?? 0.2).toFixed(3)),
        })).filter((w) => w.word.length > 0);
      }
    }
  } catch {
    // fallback to weighted estimation below
  }

  if (words.length === 0) {
    words = estimateWordTimings(args.text, durationSec);
  }

  return {
    engine: "voicestudio",
    audioFile: path.basename(ffmpeg ? mp3Path : audioPath),
    durationSec: Number(durationSec.toFixed(3)),
    words,
  };
}

async function generateWithEdge(args, outBase) {
  const tts = new MsEdgeTTS();
  const edgeVoice =
    args.voice && args.voice !== "The Neighbor" && args.voice !== "fba1e89e"
      ? args.voice
      : "en-US-AndrewNeural";
  await tts.setMetadata(
    edgeVoice,
    OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3,
    { wordBoundaryEnabled: true, sentenceBoundaryEnabled: false }
  );

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cpvp-tts-"));
  try {
    const { audioFilePath, metadataFilePath } = await tts.toFile(tmpDir, args.text, {
      rate: args.rate,
      pitch: args.pitch,
    });
    const finalAudioPath = `${outBase}.mp3`;
    fs.copyFileSync(audioFilePath, finalAudioPath);

    let words = [];
    if (metadataFilePath && fs.existsSync(metadataFilePath)) {
      const raw = JSON.parse(fs.readFileSync(metadataFilePath, "utf8"));
      const items = Array.isArray(raw?.Metadata) ? raw.Metadata : [];
      const rawWords = items
        .filter((item) => item?.Type === "WordBoundary" && item?.Data?.text?.Text)
        .map((item) => {
          const offsetSec = Number(item.Data.Offset || 0) / 10_000_000;
          const durSec = Math.max(0.08, Number(item.Data.Duration || 1_500_000) / 10_000_000);
          return {
            word: String(item.Data.text.Text).trim(),
            startSec: Number(offsetSec.toFixed(3)),
            endSec: Number((offsetSec + durSec).toFixed(3)),
          };
        });
      for (let i = 0; i < rawWords.length; i++) {
        const cur = rawWords[i];
        if (cur.word === "/" && i + 1 < rawWords.length) {
          const next = rawWords[i + 1];
          words.push({
            word: `/${next.word}`,
            startSec: cur.startSec,
            endSec: next.endSec,
          });
          i++;
        } else {
          words.push(cur);
        }
      }
    }

    const probedDuration = getAudioDurationSec(finalAudioPath);
    const lastWordEnd = words.length > 0 ? words[words.length - 1].endSec + 0.25 : 3;
    const durationSec = Number((probedDuration ?? lastWordEnd).toFixed(3));
    if (words.length === 0) {
      words = estimateWordTimings(args.text, durationSec);
    }

    return {
      engine: "edge-tts",
      voice: args.voice,
      audioFile: path.basename(finalAudioPath),
      durationSec,
      words,
    };
  } finally {
    tts.close();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const outBase = path.resolve(rootDir, args.out.replace(/\.(mp3|wav|json)$/i, ""));
  fs.mkdirSync(path.dirname(outBase), { recursive: true });

  let result;
  if (args.engine === "voicestudio") {
    result = await generateWithVoiceStudio(args, outBase);
  } else if (args.engine === "edge") {
    result = await generateWithEdge(args, outBase);
  } else {
    const cliPath = resolveVoiceStudioCli();
    const alive = cliPath ? true : await isVoiceStudioAlive();
    if (alive) {
      try {
        result = await generateWithVoiceStudio(args, outBase);
      } catch (err) {
        console.warn(`VoiceStudio failed (${err.message}); falling back to Edge TTS...`);
        result = await generateWithEdge(args, outBase);
      }
    } else {
      result = await generateWithEdge(args, outBase);
    }
  }

  const timingsPath = `${outBase}.timings.json`;
  fs.writeFileSync(timingsPath, JSON.stringify({
    text: args.text,
    ...result,
  }, null, 2));

  console.log(`Audio: ${path.relative(rootDir, path.join(path.dirname(outBase), result.audioFile))}`);
  console.log(`Timings: ${path.relative(rootDir, timingsPath)} (${result.words.length} words, ${result.durationSec}s)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
