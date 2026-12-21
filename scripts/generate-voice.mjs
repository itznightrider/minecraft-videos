import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { GoogleGenAI, Modality } from "@google/genai";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const rootDir = path.resolve(import.meta.dirname, "..");

function loadDotEnv() {
  for (const filename of [".env", ".env.local"]) {
    const filePath = path.join(rootDir, filename);
    if (!fs.existsSync(filePath)) continue;
    const raw = fs.readFileSync(filePath, "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if ((val.startsWith("\"") && val.endsWith("\"")) || (val.startsWith("'") && val.endsWith("'"))) {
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
    text: "",
    out: "public/audio/voice",
    voice: "",
    engine: "auto",
    rate: "+8%",
    pitch: "+0Hz",
    profileId: "",
    language: "English",
    speed: "1.0",
    instruct: "",
    seed: "",
    engineId: "omnivoice",
    raw: false,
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
    else if (key === "--engine-id" && val !== undefined) { args.engineId = val; i++; }
    else if (key === "--rate" && val !== undefined) { args.rate = val; i++; }
    else if (key === "--pitch" && val !== undefined) { args.pitch = val; i++; }
    else if (key === "--profile" && val !== undefined) { args.profileId = val; i++; }
    else if (key === "--language" && val !== undefined) { args.language = val; i++; }
    else if (key === "--speed" && val !== undefined) { args.speed = val; i++; }
    else if (key === "--instruct" && val !== undefined) { args.instruct = val; i++; }
    else if (key === "--seed" && val !== undefined) { args.seed = val; i++; }
    else if (key === "--raw") { args.raw = true; }
    else if (key === "--transcribe-language" && val !== undefined) { args.transcribeLanguage = val; i++; }
  }
  if (!args.text) {
    console.error("Usage: node scripts/generate-voice.mjs --text \"...\" --out public/audio/my-ad [--voice \"Puck\"] [--engine auto|gemini-live|gemini|kokoro|voicestudio|edge] [--engine-id omnivoice] [--language English] [--speed 1.08] [--instruct \"...\"] [--seed 42] [--raw]");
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

function resolveKokoroPython() {
  const kokoroPy = path.join(os.homedir(), ".cache", "kokoro-onnx", ".venv", "Scripts", "python.exe");
  return fs.existsSync(kokoroPy) ? kokoroPy : null;
}

function writePcm24kMonoWav(pcmBuffer, outPath) {
  const numChannels = 1;
  const sampleRate = 24000;
  const bitsPerSample = 16;
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcmBuffer.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcmBuffer.length, 40);
  fs.writeFileSync(outPath, Buffer.concat([header, pcmBuffer]));
}

function polishWavToMp3(ffmpeg, wavPath, mp3Path, raw, gentle = false, speed = 1.0) {
  const numericSpeed = Number.parseFloat(String(speed || "1.0"));
  const tempoPrefix =
    Number.isFinite(numericSpeed) && Math.abs(numericSpeed - 1.0) >= 0.02 && numericSpeed >= 0.5 && numericSpeed <= 2.0
      ? `atempo=${numericSpeed.toFixed(3)},`
      : "";
  let audioFilter;
  if (raw) {
    audioFilter = `${tempoPrefix}loudnorm=I=-16.0:TP=-2.0:LRA=6`;
  } else if (gentle) {
    audioFilter =
      `highpass=f=65,${tempoPrefix}silenceremove=start_periods=1:start_silence=0.04:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_silence=0.06:start_threshold=-42dB,areverse,loudnorm=I=-16.0:TP=-1.5:LRA=8`;
  } else {
    audioFilter =
      `highpass=f=80,${tempoPrefix}equalizer=f=3200:t=q:w=1.2:g=2.5,treble=g=1.5:f=9000,acompressor=threshold=-20dB:ratio=3:attack=5:release=60,silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB:stop_periods=-1:stop_duration=0.22:stop_threshold=-45dB,loudnorm=I=-16.0:TP=-2.0:LRA=6`;
  }
  execFileSync(
    ffmpeg,
    [
      "-y", "-i", wavPath,
      "-af", audioFilter,
      "-ar", "48000",
      "-c:a", "libmp3lame", "-b:a", "256k",
      mp3Path,
    ],
    { stdio: "pipe" }
  );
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
  const voiceName = args.profileId || args.voice || "GenZ Creator";

  const buildSpeakArgs = (voiceArg, useEngineId = true) => {
    const speakArgs = [
      "speak",
      "--voice", voiceArg,
      "--language", args.language || "English",
      "--speed", String(args.speed || "1.0"),
      "-o", wavPath,
      "--overwrite",
    ];
    if (useEngineId && args.engineId && args.engineId !== "auto") speakArgs.push("--engine", args.engineId);
    if (args.instruct) speakArgs.push("--instruct", args.instruct);
    if (args.seed !== "") speakArgs.push("--seed", String(args.seed));
    speakArgs.push(args.text);
    return speakArgs;
  };

  console.log(`VoiceStudio CLI (${voiceName}, lang=${args.language}, speed=${args.speed}${args.engineId ? `, engine=${args.engineId}` : ""}) -> synthesizing...`);
  try {
    execFileSync(cliPath, buildSpeakArgs(voiceName, true), { stdio: "inherit" });
  } catch (err) {
    if (args.engineId && args.engineId !== "auto") {
      console.warn(`Engine "${args.engineId}" failed (${err.message}); retrying with VoiceStudio active default engine...`);
      try {
        execFileSync(cliPath, buildSpeakArgs(voiceName, false), { stdio: "inherit" });
      } catch (err2) {
        if (voiceName === "The Neighbor") {
          execFileSync(cliPath, buildSpeakArgs("fba1e89e", false), { stdio: "inherit" });
        } else {
          throw err2;
        }
      }
    } else if (voiceName === "The Neighbor") {
      console.warn(`Voice "The Neighbor" failed (${err.message}); retrying with id fba1e89e...`);
      execFileSync(cliPath, buildSpeakArgs("fba1e89e", true), { stdio: "inherit" });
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
    polishWavToMp3(ffmpeg, wavPath, mp3Path, args.raw, true, args.speed);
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

async function generateWithGemini(args, outBase) {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY not found in environment or .env. Get a free key at https://aistudio.google.com/apikey");
  }
  const client = new GoogleGenAI({ apiKey, httpOptions: { apiVersion: "v1beta" } });
  const wavPath = `${outBase}.wav`;
  const mp3Path = `${outBase}.mp3`;
  const voiceName = args.voice || "Puck";
  const style =
    args.instruct ||
    "high-energy, punchy, genuinely hyped young American Minecraft TikTok/Shorts creator; explosive excited opening hook, fast engaging delivery, authentic excitement (never flat or sleepy)";

  console.log(`Gemini 3.8 Flash TTS (${voiceName}) -> synthesizing...`);
  const interaction = await client.interactions.create({
    model: "gemini-3.8-flash-tts",
    input: [
      {
        type: "user_input",
        content: [
          {
            type: "text",
            text: args.text,
            annotations: [{ type: "speech_metadata", style }],
          },
        ],
      },
    ],
    response_format: { type: "audio" },
    generation_config: {
      speech_config: [{ voice: voiceName }],
    },
  });

  if (!interaction.output_audio?.data) {
    throw new Error("Gemini TTS response contained no output_audio.data");
  }
  fs.writeFileSync(wavPath, Buffer.from(interaction.output_audio.data, "base64"));

  const ffmpeg = resolveTool("ffmpeg");
  if (ffmpeg) {
    polishWavToMp3(ffmpeg, wavPath, mp3Path, args.raw, true, args.speed);
  }

  const finalPath = ffmpeg ? mp3Path : wavPath;
  const durationSec =
    getAudioDurationSec(finalPath) ||
    getAudioDurationSec(wavPath) ||
    Math.max(2, args.text.split(/\s+/).length * 0.36);

  return {
    engine: "gemini-3.8-flash-tts",
    voice: voiceName,
    audioFile: path.basename(finalPath),
    durationSec: Number(durationSec.toFixed(3)),
    words: estimateWordTimings(args.text, durationSec),
  };
}

async function generateWithGeminiLive(args, outBase) {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY not found in environment or .env. Get a free key at https://aistudio.google.com/apikey");
  }
  const client = new GoogleGenAI({ apiKey, httpOptions: { apiVersion: "v1beta" } });
  const wavPath = `${outBase}.wav`;
  const mp3Path = `${outBase}.mp3`;
  const voiceName = args.voice || "Puck";
  const langLower = String(args.language || "English").toLowerCase();
  const languageCode = langLower.startsWith("de")
    ? "de-DE"
    : langLower.includes("-")
    ? args.language
    : "en-US";
  const targetLangName = languageCode.startsWith("de") ? "German" : "English";
  const defaultDelivery =
    "High-energy, punchy, genuinely hyped young American Minecraft TikTok/Shorts creator. Start IMMEDIATELY on the very first words with explosive scroll-stopping energy, urgency, and bright vocal punch! Maintain fast, upbeat, lively inflection and authentic human excitement throughout—never flat, sleepy, or monotone, and never cheesy radio-announcer.";
  const systemText = [
    `LANGUAGE LOCK: Speak strictly in ${targetLangName} (${languageCode}). Never switch languages.`,
    "You are a natural, genuinely human creator recording a short-form voiceover.",
    "Speak with authentic human rhythm, punchy creator energy, and bright vocal warmth—never robotic or scripted-sounding.",
    "CRITICAL: Read ONLY the exact script text the user sends, word for word, starting immediately on the first word.",
    "Do NOT translate, paraphrase, add greetings, or add commentary before or after the script.",
    `Delivery style guidance: ${args.instruct || defaultDelivery}`,
  ].filter(Boolean).join(" ");

  const config = {
    responseModalities: [Modality.AUDIO],
    systemInstruction: { parts: [{ text: systemText }] },
    outputAudioTranscription: {},
    speechConfig: {
      languageCode,
      voiceConfig: {
        prebuiltVoiceConfig: { voiceName },
      },
    },
  };

  console.log(`Gemini 4 Live (gemini-4-live, voice=${voiceName}, lang=${languageCode}) -> streaming native audio...`);
  const audioChunks = [];
  let spokenTranscript = "";
  let doneResolve;
  let doneReject;
  let drainTimer = null;
  let safetyTimer = null;

  const donePromise = new Promise((resolve, reject) => {
    doneResolve = resolve;
    doneReject = reject;
  });

  const finishSoon = (delayMs = 200) => {
    if (drainTimer) return;
    drainTimer = setTimeout(() => doneResolve(), delayMs);
  };

  safetyTimer = setTimeout(() => {
    if (audioChunks.length > 0) {
      doneResolve();
    } else {
      doneReject(new Error("Timed out waiting for Gemini 4 Live audio chunks (35s)"));
    }
  }, 35000);

  const session = await client.live.connect({
    model: "gemini-4-live",
    config,
    callbacks: {
      onmessage: (msg) => {
        const sc = msg?.serverContent;
        if (!sc) return;
        if (sc.modelTurn?.parts) {
          for (const part of sc.modelTurn.parts) {
            if (part?.inlineData?.data) {
              audioChunks.push(Buffer.from(part.inlineData.data, "base64"));
            }
          }
        }
        if (sc.outputTranscription?.text) {
          spokenTranscript += sc.outputTranscription.text;
        }
        if (sc.turnComplete === true) {
          finishSoon(150);
        } else if (sc.generationComplete === true) {
          finishSoon(400);
        }
      },
      onerror: (err) => {
        doneReject(err instanceof Error ? err : new Error(String(err?.message || err)));
      },
      onclose: (ev) => {
        if (audioChunks.length > 0) {
          finishSoon(50);
        } else {
          doneReject(new Error(`Gemini 4 Live WebSocket closed before audio (${ev?.code || ""} ${ev?.reason || ""})`));
        }
      },
    },
  });

  try {
    session.sendClientContent({
      turns: [
        {
          role: "user",
          parts: [
            {
              text: `Read this exact script out loud with high energy, punchy excitement right from the very first word, and fast engaging Shorts pacing—word for word, starting immediately with zero preamble or extra words:\n\n${args.text}`,
            },
          ],
        },
      ],
      turnComplete: true,
    });
    await donePromise;
  } finally {
    if (drainTimer) clearTimeout(drainTimer);
    if (safetyTimer) clearTimeout(safetyTimer);
    try {
      session.close();
    } catch {
      // ignore close errors
    }
  }

  const pcmBuffer = Buffer.concat(audioChunks);
  if (pcmBuffer.length === 0) {
    throw new Error("Gemini 4 Live returned zero audio bytes");
  }
  writePcm24kMonoWav(pcmBuffer, wavPath);

  const ffmpeg = resolveTool("ffmpeg");
  if (ffmpeg) {
    polishWavToMp3(ffmpeg, wavPath, mp3Path, args.raw, true, args.speed);
  }

  const finalPath = ffmpeg ? mp3Path : wavPath;
  const durationSec =
    getAudioDurationSec(finalPath) ||
    getAudioDurationSec(wavPath) ||
    Math.max(2, pcmBuffer.length / (24000 * 2));

  const transcriptClean = spokenTranscript.trim();
  if (transcriptClean) {
    console.log(`Live transcript: ${transcriptClean}`);
  }

  let words = [];
  const transcribePath = `${outBase}.transcribe.json`;
  const cliPath = resolveVoiceStudioCli();
  if (cliPath && (await isVoiceStudioAlive())) {
    try {
      execFileSync(
        cliPath,
        [
          "transcribe",
          "--format", "verbose_json",
          "--language", args.transcribeLanguage || "en",
          "--overwrite",
          "-o", transcribePath,
          finalPath,
        ],
        { stdio: "inherit", timeout: 45000 }
      );
      if (fs.existsSync(transcribePath)) {
        const parsed = JSON.parse(fs.readFileSync(transcribePath, "utf8"));
        words = extractWordsFromVerboseJson(parsed);
      }
    } catch (err) {
      console.warn(`VoiceStudio transcribe failed (${err.message}); using weighted word timings fallback.`);
    }
  }
  if (words.length === 0) {
    words = estimateWordTimings(args.text, durationSec);
  }

  return {
    engine: "gemini-4-live",
    voice: voiceName,
    spokenTranscript: transcriptClean || undefined,
    audioFile: path.basename(finalPath),
    durationSec: Number(durationSec.toFixed(3)),
    words,
  };
}

async function generateWithKokoro(args, outBase) {
  const kokoroPython = resolveKokoroPython();
  if (!kokoroPython) {
    throw new Error("Kokoro Python venv not found at ~/.cache/kokoro-onnx/.venv/Scripts/python.exe");
  }
  const wavPath = `${outBase}.wav`;
  const mp3Path = `${outBase}.mp3`;
  const voiceName = args.voice || "am_michael";
  const lang = args.language?.toLowerCase().startsWith("en")
    ? "en-us"
    : (args.language || "en-us");

  execFileSync(
    kokoroPython,
    [
      path.join(rootDir, "scripts", "kokoro-tts.py"),
      "--text", args.text,
      "--out", wavPath,
      "--voice", voiceName,
      "--speed", String(args.speed || "1.08"),
      "--lang", lang,
    ],
    { stdio: "inherit" }
  );

  const ffmpeg = resolveTool("ffmpeg");
  if (ffmpeg) {
    polishWavToMp3(ffmpeg, wavPath, mp3Path, args.raw, true, args.speed);
  }

  const finalPath = ffmpeg ? mp3Path : wavPath;
  const durationSec =
    getAudioDurationSec(finalPath) ||
    getAudioDurationSec(wavPath) ||
    Math.max(2, args.text.split(/\s+/).length * 0.36);

  return {
    engine: "kokoro-onnx",
    voice: voiceName,
    audioFile: path.basename(finalPath),
    durationSec: Number(durationSec.toFixed(3)),
    words: estimateWordTimings(args.text, durationSec),
  };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const outBase = path.resolve(rootDir, args.out.replace(/\.(mp3|wav|json)$/i, ""));
  fs.mkdirSync(path.dirname(outBase), { recursive: true });

  let result;
  if (args.engine === "gemini-live") {
    result = await generateWithGeminiLive(args, outBase);
  } else if (args.engine === "gemini") {
    result = await generateWithGemini(args, outBase);
  } else if (args.engine === "kokoro") {
    result = await generateWithKokoro(args, outBase);
  } else if (args.engine === "voicestudio") {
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
