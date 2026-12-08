import { staticFile } from "remotion";

export const BRAND = {
  serverName: "CPVP Network",
  shortName: "CPVP",
  ip: "cpvpnetwork.net",
  bedrockPort: "19132",
  discord: "discord.gg/cpvpnetwork",
  platforms: "Java • Bedrock • Console",
  colors: {
    primary: "#FF2AEF",
    accent: "#C026D3",
    deep: "#7E22CE",
    bgDark: "#140624",
    bgIndigo: "#240A42",
    crystalRed: "#FF3B5C",
    gold: "#FACC15",
    green: "#22C55E",
    white: "#FFFFFF",
  },
  assets: {
    logo: staticFile("brand/logo.png"),
    banner: staticFile("brand/banner.png"),
  },
  sfx: {
    click: staticFile("sfx/click.wav"),
    type: staticFile("sfx/type.wav"),
    whoosh: staticFile("sfx/whoosh.wav"),
    pop: staticFile("sfx/pop.wav"),
    chime: staticFile("sfx/chime.wav"),
    impact: staticFile("sfx/impact.wav"),
    riser: staticFile("sfx/riser.wav"),
    bassdrop: staticFile("sfx/bassdrop.wav"),
  },
} as const;

export interface WordTiming {
  word: string;
  startSec: number;
  endSec: number;
}

export interface VoiceTimings {
  text?: string;
  engine?: string;
  audioFile?: string;
  durationSec: number;
  words: WordTiming[];
}
