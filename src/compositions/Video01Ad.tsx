import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { BRAND, WordTiming } from "../config/brand";
import video01Script from "../config/video-01-script.json";
import { CustomScene, CustomScriptAd } from "./CustomScriptAd";

export interface Video01AdProps {
  audioPath?: string;
  hasAudio?: boolean;
  words?: WordTiming[];
  scenes?: CustomScene[];
  captionsBottomPx?: number;
}

// Synced to public/audio/video-01.timings.json (18.192s VO, 44 words, last word ends 17.893s)
const SCENE_OVERRIDES: Record<string, Partial<CustomScene>> = {
  "hook-crystal": {
    startSec: 0.0,
    durationSec: 1.82,
    startFromSec: 0.95,
    playbackRate: 1.0,
    blurPx: 0,
    dim: 0.14,
    overlay: "hook-badge",
    title: "0 HRS GRIND",
    subtitle: "INSTANT CRYSTAL PVP",
    sfxVolume: 0.72,
  },
  "brand-reveal": {
    startSec: 1.82,
    durationSec: 2.53,
    startFromSec: 0.0,
    playbackRate: 1.0,
    blurPx: 0,
    dim: 0.18,
    overlay: "banner",
    logoMaxWidth: 540,
    subtitle: "INSTANT CRYSTAL PVP",
  },
  "kit-proof": {
    startSec: 4.35,
    durationSec: 2.25,
    startFromSec: 0.15,
    playbackRate: 1.0,
    blurPx: 0,
    dim: 0.18,
    cardAlign: "top",
    items: [
      { label: "Armor", value: "Diamond P4", color: "#38BDF8" },
      { label: "Explosives", value: "Crystals + Anchors", color: "#FF2AEF" },
      { label: "Offhand", value: "Totems", color: "#FACC15" },
      { label: "Cost", value: "FREE", color: "#22C55E" },
    ],
  },
  "ffa-combo": {
    startSec: 6.6,
    durationSec: 1.62,
    startFromSec: 0.85,
    playbackRate: 1.2,
    blurPx: 0,
    dim: 0.14,
  },
  "duel-totem-pop": {
    startSec: 8.22,
    durationSec: 1.33,
    startFromSec: 0.0,
    playbackRate: 1.0,
    blurPx: 0,
    dim: 0.14,
    sfxVolume: 0.72,
  },
  "elo-climb": {
    startSec: 9.55,
    durationSec: 1.6,
    startFromSec: 1.35,
    playbackRate: 1.0,
    blurPx: 0,
    dim: 0.18,
  },
  "crossplay-proof": {
    startSec: 11.15,
    durationSec: 3.35,
    startFromSec: 0.25,
    playbackRate: 1.0,
    blurPx: 0,
    dim: 0.12,
    overlay: "crossplay-badges",
    title: "FULL CROSSPLAY • 24/7 LIVE",
  },
  "cta-outro": {
    startSec: 14.5,
    durationSec: 3.7,
    startFromSec: 0.4,
    playbackRate: 1.0,
    blurPx: 3,
    dim: 0.28,
    sfxVolume: 0.65,
  },
};

export const VIDEO_01_SCENES: CustomScene[] = (video01Script.scenes as CustomScene[]).map(
  (scene) => ({
    ...scene,
    ...(SCENE_OVERRIDES[scene.id] ?? {}),
  })
);

export const Video01Ad: React.FC<Video01AdProps> = ({
  audioPath = video01Script.audioPath,
  hasAudio = false,
  words = [],
  scenes = VIDEO_01_SCENES,
  captionsBottomPx = video01Script.captionsBottomPx ?? 340,
}) => {
  const { durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill>
      <CustomScriptAd
        audioPath={audioPath}
        hasAudio={hasAudio}
        words={words}
        scenes={scenes}
        captionsBottomPx={captionsBottomPx}
      />
      {/* Upbeat 128 BPM electronic trap-lite BGM ducked cleanly under VO */}
      <Audio
        src={staticFile("audio/bgm-128.mp3")}
        volume={(f) => {
          const fadeOutStart = Math.max(0, durationInFrames - 12);
          if (f >= fadeOutStart) {
            return Math.max(0, 0.28 * (1 - (f - fadeOutStart) / 12));
          }
          return 0.28;
        }}
      />
      {/* Sub-bass impact accents on hook slam, totem pop, and CTA drop */}
      <Sequence from={0} durationInFrames={20}>
        <Audio src={BRAND.sfx.impact} volume={0.7} />
      </Sequence>
      <Sequence from={Math.round(8.22 * 30)} durationInFrames={20}>
        <Audio src={BRAND.sfx.impact} volume={0.62} />
      </Sequence>
      <Sequence from={Math.round(14.5 * 30)} durationInFrames={20}>
        <Audio src={BRAND.sfx.impact} volume={0.65} />
      </Sequence>
    </AbsoluteFill>
  );
};
