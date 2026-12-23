import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = path.resolve(import.meta.dirname, "..");
const sfxDir = path.join(rootDir, "public", "sfx");
fs.mkdirSync(sfxDir, { recursive: true });

function resolveFfmpeg() {
  const candidates = [
    "ffmpeg",
    path.join(process.env.LOCALAPPDATA || "", "Microsoft", "WinGet", "Links", "ffmpeg.exe"),
  ];
  for (const candidate of candidates) {
    try {
      execFileSync(candidate, ["-version"], { stdio: "ignore" });
      return candidate;
    } catch {
      // try next
    }
  }
  throw new Error("ffmpeg not found on PATH or WinGet Links. Install Gyan.FFmpeg first.");
}

const ffmpeg = resolveFfmpeg();

const sounds = [
  {
    name: "click.wav",
    // Crisp UI click (short percussive sine burst)
    args: [
      "-f", "lavfi", "-i", "sine=frequency=1150:duration=0.045",
      "-af", "afade=t=in:ss=0:d=0.003,afade=t=out:st=0.015:d=0.030,volume=0.8",
    ],
  },
  {
    name: "type.wav",
    // Mechanical key tap
    args: [
      "-f", "lavfi", "-i", "anoisesrc=color=white:duration=0.035",
      "-af", "highpass=f=1800,lowpass=f=5500,afade=t=out:st=0.008:d=0.027,volume=0.55",
    ],
  },
  {
    name: "whoosh.wav",
    // Smooth filtered transition sweep
    args: [
      "-f", "lavfi", "-i", "anoisesrc=color=pink:duration=0.35",
      "-af", "bandpass=f=700:width_type=h:w=900,afade=t=in:ss=0:d=0.08,afade=t=out:st=0.14:d=0.21,volume=0.7",
    ],
  },
  {
    name: "pop.wav",
    // Bubble pop for logo/counter/tier snap
    args: [
      "-f", "lavfi", "-i", "sine=frequency=580:duration=0.09",
      "-af", "asetrate=44100*1.35,aresample=44100,afade=t=in:ss=0:d=0.005,afade=t=out:st=0.02:d=0.06,volume=0.75",
    ],
  },
  {
    name: "chime.wav",
    // Bright two-note reward/CTA chime
    args: [
      "-f", "lavfi", "-i", "sine=frequency=880:duration=0.18",
      "-f", "lavfi", "-i", "sine=frequency=1318.5:duration=0.28",
      "-filter_complex", "[0:a]afade=t=out:st=0.06:d=0.12[a0];[1:a]adelay=90|90,afade=t=out:st=0.12:d=0.16[a1];[a0][a1]amix=inputs=2:normalize=0,volume=0.55",
    ],
  },
  {
    name: "impact.wav",
    // Punchy sub-bass drop + crystal transient for hook/totem-pop slams
    args: [
      "-f", "lavfi", "-i", "sine=frequency=130:duration=0.45",
      "-f", "lavfi", "-i", "anoisesrc=color=pink:duration=0.22",
      "-filter_complex",
      "[0:a]asetrate=44100*0.58,aresample=44100,afade=t=in:ss=0:d=0.005,afade=t=out:st=0.08:d=0.36,volume=0.85[sub];[1:a]bandpass=f=1800:width_type=h:w=1200,afade=t=out:st=0.02:d=0.20,volume=0.35[air];[sub][air]amix=inputs=2:normalize=0",
    ],
  },
  {
    name: "riser.wav",
    // 0.45s filtered upward tension swell for pre-lapping 3-5 frames before hard cuts
    args: [
      "-f", "lavfi", "-i", "anoisesrc=color=pink:duration=0.45",
      "-f", "lavfi", "-i", "sine=frequency=320:duration=0.45",
      "-filter_complex",
      "[0:a]bandpass=f=1400:width_type=h:w=1400,afade=t=in:ss=0:d=0.36,afade=t=out:st=0.39:d=0.06,volume=0.55[air];[1:a]asetrate=44100*1.45,aresample=44100,afade=t=in:ss=0:d=0.32,afade=t=out:st=0.38:d=0.07,volume=0.35[tone];[air][tone]amix=inputs=2:normalize=0",
    ],
  },
  {
    name: "bassdrop.wav",
    // 0.55s deep clean sub-drop for cold-open hooks
    args: [
      "-f", "lavfi", "-i", "sine=frequency=110:duration=0.55",
      "-af", "asetrate=44100*0.48,aresample=44100,afade=t=in:ss=0:d=0.008,afade=t=out:st=0.14:d=0.40,volume=0.9",
    ],
  },
  {
    name: "error-buzz.wav",
    // Two short low buzzes for a wrong answer
    args: [
      "-f", "lavfi", "-i", "aevalsrc='0.35*sgn(sin(2*PI*140*t))*(lt(t,0.14)+gt(t,0.19))':d=0.38",
      "-af", "lowpass=f=1800,afade=t=out:st=0.3:d=0.08",
    ],
  },
];

for (const s of sounds) {
  const outFile = path.join(sfxDir, s.name);
  if (fs.existsSync(outFile)) continue; // keep the user's own version
  execFileSync(
    ffmpeg,
    ["-y", ...s.args, "-ar", "44100", "-ac", "1", "-c:a", "pcm_s16le", outFile],
    { stdio: "pipe" }
  );
  console.log(`Generated ${path.relative(rootDir, outFile)}`);
}
