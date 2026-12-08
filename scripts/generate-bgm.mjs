import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = path.resolve(import.meta.dirname, "..");
const outDir = path.join(rootDir, "public", "audio");
fs.mkdirSync(outDir, { recursive: true });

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
  throw new Error("ffmpeg not found");
}

function parseArgs(argv) {
  let mood = "hype";
  let all = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--all") all = true;
    else if (argv[i] === "--mood" && argv[i + 1]) {
      mood = argv[i + 1].toLowerCase();
      i++;
    }
  }
  return { mood, all };
}

const MOOD_PRESETS = {
  hype: {
    file: "bgm-128.mp3",
    bpm: 128,
    durationSec: 22.5,
    kickSteps: new Set([0, 3, 6, 10, 12]),
    snareSteps: new Set([4, 12]),
    kickGain: 0.62,
    snareGain: 1.0,
    hatGain: 1.0,
    padBrightness: 0.14,
    arpGain: 0.1,
    chords: [
      { bass: 65.41, notes: [130.81, 196.0, 233.08, 311.13] }, // Cm7
      { bass: 51.91, notes: [103.83, 155.56, 207.65, 261.63] }, // Abmaj7
      { bass: 43.65, notes: [87.31, 130.81, 174.61, 207.65] }, // Fm7
      { bass: 49.0, notes: [98.0, 146.83, 196.0, 246.94] }, // G
    ],
  },
  upbeat: {
    file: "bgm-upbeat.mp3",
    bpm: 122,
    durationSec: 24.0,
    // Bouncy 4-on-the-floor pop-electronic groove matching friendly tutorial/tier-list ads
    kickSteps: new Set([0, 4, 8, 12]),
    snareSteps: new Set([4, 12]),
    kickGain: 0.54,
    snareGain: 0.85,
    hatGain: 1.15,
    padBrightness: 0.22,
    arpGain: 0.14,
    chords: [
      { bass: 87.31, notes: [174.61, 220.0, 261.63, 329.63] }, // Fmaj7
      { bass: 98.0, notes: [196.0, 246.94, 293.66, 392.0] }, // G6
      { bass: 110.0, notes: [220.0, 261.63, 329.63, 392.0] }, // Am7
      { bass: 65.41, notes: [130.81, 196.0, 246.94, 329.63] }, // Cmaj7
    ],
  },
  chill: {
    file: "bgm-chill.mp3",
    bpm: 104,
    durationSec: 24.0,
    // Warm laid-back pulse for POV & day-1 story videos
    kickSteps: new Set([0, 6, 8]),
    snareSteps: new Set([4, 12]),
    kickGain: 0.45,
    snareGain: 0.65,
    hatGain: 0.65,
    padBrightness: 0.1,
    arpGain: 0.08,
    chords: [
      { bass: 73.42, notes: [146.83, 174.61, 220.0, 261.63] }, // Dm7
      { bass: 98.0, notes: [196.0, 233.08, 293.66, 349.23] }, // Gm7
      { bass: 65.41, notes: [130.81, 164.81, 196.0, 246.94] }, // Cmaj7
      { bass: 55.0, notes: [110.0, 164.81, 196.0, 261.63] }, // Am7
    ],
  },
};

function renderMood(ffmpeg, moodKey) {
  const preset = MOOD_PRESETS[moodKey];
  if (!preset) {
    throw new Error(`Unknown mood "${moodKey}". Valid moods: ${Object.keys(MOOD_PRESETS).join(", ")}`);
  }

  const SAMPLE_RATE = 44100;
  const DURATION_SEC = preset.durationSec;
  const NUM_SAMPLES = Math.floor(SAMPLE_RATE * DURATION_SEC);
  const BEAT_SEC = 60 / preset.bpm;
  const STEP_SEC = BEAT_SEC / 4;

  let seed = 133742 + moodKey.charCodeAt(0);
  function rand() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed / 0xffffffff) * 2 - 1;
  }

  const left = new Float32Array(NUM_SAMPLES);
  const right = new Float32Array(NUM_SAMPLES);

  let kickPhase = 0;
  let prevNoise = 0;
  let prevNoise2 = 0;
  let lpL = 0;
  let lpR = 0;

  for (let i = 0; i < NUM_SAMPLES; i++) {
    const t = i / SAMPLE_RATE;
    const totalSteps = t / STEP_SEC;
    const stepIdx = Math.floor(totalSteps);
    const stepFrac = totalSteps - stepIdx;
    const stepTime = stepFrac * STEP_SEC;
    const stepInBar = stepIdx % 16;
    const barIdx = Math.floor(stepIdx / 16) % preset.chords.length;
    const chord = preset.chords[barIdx];

    // 1. Kick drum
    let kick = 0;
    let kickEnv = 0;
    if (preset.kickSteps.has(stepInBar)) {
      const dur = stepInBar === 0 || stepInBar === 12 ? 0.24 : 0.16;
      if (stepTime < dur) {
        kickEnv = Math.exp(-stepTime * 16);
        const freq = 46 + 115 * Math.exp(-stepTime * 42);
        kickPhase += (2 * Math.PI * freq) / SAMPLE_RATE;
        kick = Math.tanh(Math.sin(kickPhase) * 1.8) * kickEnv * preset.kickGain;
      }
    } else {
      kickPhase = 0;
    }

    // 2. Crisp trap/pop clap-snare on 2 & 4
    let snare = 0;
    if (preset.snareSteps.has(stepInBar) && stepTime < 0.16) {
      const n = rand();
      const hp = n - prevNoise * 0.82;
      prevNoise = n;
      const env = Math.exp(-stepTime * 26);
      const body = Math.sin(2 * Math.PI * 185 * stepTime) * Math.exp(-stepTime * 38);
      snare = (hp * 0.42 + body * 0.35) * env * preset.snareGain;
    }

    // 3. Driving 8th / 16th hi-hats
    let hat = 0;
    const isRoll = moodKey === "hype" && (stepInBar === 14 || stepInBar === 15);
    if (stepInBar % 2 === 0 || isRoll) {
      const hatDur = isRoll ? 0.045 : 0.065;
      if (stepTime < hatDur) {
        const n = rand();
        const hp = n - 0.92 * prevNoise2;
        prevNoise2 = n;
        const accent = stepInBar % 4 === 2 ? 0.24 : 0.14;
        hat = hp * Math.exp(-stepTime * 55) * accent * preset.hatGain;
      }
    }

    // 4. Warm sub-bass + detuned pad chords with kick sidechain
    const sidechain = 1 - 0.58 * kickEnv;
    const bassWave =
      Math.sin(2 * Math.PI * chord.bass * t) * 0.7 +
      Math.sin(2 * Math.PI * chord.bass * 2 * t) * 0.25;

    let padL = 0;
    let padR = 0;
    for (let nIdx = 0; nIdx < chord.notes.length; nIdx++) {
      const f = chord.notes[nIdx];
      const detune = 1 + (nIdx % 2 === 0 ? 0.003 : -0.003);
      const w1 =
        Math.sin(2 * Math.PI * f * t) +
        0.35 * Math.sin(2 * Math.PI * f * 2 * t) +
        0.12 * Math.sin(2 * Math.PI * f * 3 * t);
      const w2 =
        Math.sin(2 * Math.PI * f * detune * t) +
        0.35 * Math.sin(2 * Math.PI * f * detune * 2 * t);
      padL += w1 * 0.065;
      padR += w2 * 0.065;
    }

    lpL += preset.padBrightness * (padL - lpL);
    lpR += preset.padBrightness * (padR - lpR);

    // 5. Rhythmic melodic arpeggio pluck
    let arp = 0;
    if (stepInBar % 2 === 0 && stepTime < 0.19) {
      const note = chord.notes[(stepInBar / 2) % chord.notes.length] * 2;
      const arpEnv = Math.exp(-stepTime * 18);
      arp = Math.sin(2 * Math.PI * note * t) * arpEnv * preset.arpGain;
    }

    const masterEnv =
      Math.min(1, t / 0.15) * Math.min(1, Math.max(0, (DURATION_SEC - t) / 0.6));

    const hatPan = stepInBar % 4 === 0 ? 0.85 : 1.15;
    const mixL =
      (kick + snare * 0.92 + hat * hatPan + bassWave * 0.24 * sidechain + lpL * sidechain + arp * 0.8) *
      masterEnv;
    const mixR =
      (kick + snare * 1.05 + hat * (2 - hatPan) + bassWave * 0.24 * sidechain + lpR * sidechain + arp * 1.1) *
      masterEnv;

    left[i] = Math.tanh(mixL * 0.9);
    right[i] = Math.tanh(mixR * 0.9);
  }

  const wavPath = path.join(outDir, `bgm-${moodKey}-raw.wav`);
  const mp3Path = path.join(outDir, preset.file);
  const header = Buffer.alloc(44);
  const dataByteLen = NUM_SAMPLES * 4;
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + dataByteLen, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(2, 22);
  header.writeUInt32LE(SAMPLE_RATE, 24);
  header.writeUInt32LE(SAMPLE_RATE * 4, 28);
  header.writeUInt16LE(4, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(dataByteLen, 40);

  const pcm = Buffer.alloc(dataByteLen);
  for (let i = 0; i < NUM_SAMPLES; i++) {
    const sL = Math.max(-1, Math.min(1, left[i]));
    const sR = Math.max(-1, Math.min(1, right[i]));
    pcm.writeInt16LE(Math.round(sL * 32767), i * 4);
    pcm.writeInt16LE(Math.round(sR * 32767), i * 4 + 2);
  }

  fs.writeFileSync(wavPath, Buffer.concat([header, pcm]));

  execFileSync(
    ffmpeg,
    [
      "-y",
      "-i",
      wavPath,
      "-af",
      "equalizer=f=2600:t=q:w=1.2:g=-4,highpass=f=32,lowpass=f=11000,loudnorm=I=-16:TP=-1.5:LRA=7",
      "-c:a",
      "libmp3lame",
      "-b:a",
      "192k",
      mp3Path,
    ],
    { stdio: "pipe" }
  );
  fs.rmSync(wavPath, { force: true });
  console.log(`Generated ${path.relative(rootDir, mp3Path)} (mood=${moodKey}, ${preset.bpm} BPM)`);
}

function main() {
  const { mood, all } = parseArgs(process.argv.slice(2));
  const ffmpeg = resolveFfmpeg();
  const keys = all ? Object.keys(MOOD_PRESETS) : [mood];
  for (const k of keys) {
    renderMood(ffmpeg, k);
  }
}

main();
