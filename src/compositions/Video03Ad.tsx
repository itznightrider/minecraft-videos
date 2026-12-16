import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND, WordTiming } from "../config/brand";
import { useBundledFonts } from "../config/fonts";
import video03Script from "../config/video-03-script.json";
import { BackdropLayer } from "../components/BackdropLayer";
import { CleanCtaOverlay } from "../components/CleanCtaOverlay";
import { MinecraftGuiScene } from "../components/MinecraftGuiScene";
import { OneFrameFlash, SilenceWindow, computeBgmVolume } from "../components/MotionEffects";
import { SceneTransition, TransitionStyle } from "../components/SceneTransition";
import { WordCaptions } from "../components/WordCaptions";

export interface Video03SceneConfig {
  id: string;
  startSec: number;
  durationSec: number;
  footage: string;
  mediaType: "video" | "image";
  startFromSec?: number;
  playbackRate?: number;
  flipX?: boolean;
  blurPx?: number;
  dim?: number;
  zoomFrom?: number;
  zoomAmount?: number;
  objectPosition?: string;
  backdropFootage?: string;
  backdropStartSec?: number;
  backdropFlipX?: boolean;
  cursorTarget?: { x: number; y: number; fromX?: number; fromY?: number; click?: boolean };
  transition?: TransitionStyle | "cut";
  flashColor?: string;
  sfx?: keyof typeof BRAND.sfx | "snap" | "drag" | "riser" | "bassdrop";
  sfxVolume?: number;
  preLapSfx?: "whoosh" | "riser";
  preLapFrames?: number;
  overlay?: "none" | "transparent-logo" | "minimal-ip-cta";
  detonationOffsetSec?: number;
  ctaPrimary?: string;
  ctaSecondary?: string;
}

export interface Video03AdProps {
  audioPath?: string;
  hasAudio?: boolean;
  words?: WordTiming[];
  scenes?: Video03SceneConfig[];
}

/**
 * 8-beat @itznightrider-aligned timeline synced to OmniVoice "GenZ Creator"
 * (`public/audio/video-03.timings.json`: 16.763s audio, 45 display words -> 17.06s total).
 * All `<OffthreadVideo>` scenes run at `playbackRate: 1.0` (exact 2:1 cadence from 60fps clips, zero seek lag).
 * Zero pulsating (`beatPulse: false`, `exitZoom: false`), zero fake CSS toasts/cursors, 200ms Impact Silence before detonation.
 */
export const VIDEO_03_SCENES: Video03SceneConfig[] = [
  {
    id: "hook-gameplay",
    startSec: 0.0,
    durationSec: 2.34,
    footage: "footage/v2-shot-1.mp4",
    mediaType: "video",
    startFromSec: 0.0,
    playbackRate: 1.0,
    flipX: true,
    blurPx: 0,
    dim: 0.08,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    sfx: "pop",
    sfxVolume: 0.56,
    overlay: "none",
  },
  {
    id: "brand-afk-intro",
    startSec: 2.34,
    durationSec: 2.2,
    footage: "footage/v2-shot-3.mp4",
    mediaType: "video",
    startFromSec: 0.2,
    playbackRate: 1.0,
    flipX: false,
    blurPx: 0,
    dim: 0.12,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    preLapSfx: "whoosh",
    preLapFrames: 4,
    sfx: "pop",
    sfxVolume: 0.54,
    overlay: "transparent-logo",
  },
  {
    id: "afk-shard-grind",
    startSec: 4.54,
    durationSec: 2.62,
    footage: "footage/v2-shot-7.mp4",
    mediaType: "video",
    startFromSec: 0.2,
    playbackRate: 1.0,
    flipX: true,
    blurPx: 0,
    dim: 0.1,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    preLapSfx: "riser",
    preLapFrames: 4,
    sfx: "whoosh",
    sfxVolume: 0.44,
    overlay: "none",
  },
  {
    id: "shardshop-gui",
    startSec: 7.16,
    durationSec: 1.69,
    footage: "footage/v3-gui-shardshop.png",
    mediaType: "image",
    backdropFootage: "footage/v2-shot-6.mp4",
    backdropStartSec: 0.2,
    backdropFlipX: false,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    preLapSfx: "whoosh",
    preLapFrames: 3,
    sfx: "click",
    sfxVolume: 0.52,
    overlay: "none",
  },
  {
    id: "tools-gui",
    startSec: 8.85,
    durationSec: 1.19,
    footage: "footage/v3-gui-tools.png",
    mediaType: "image",
    backdropFootage: "footage/v2-shot-2.mp4",
    backdropStartSec: 0.2,
    backdropFlipX: true,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    preLapSfx: "whoosh",
    preLapFrames: 3,
    sfx: "click",
    sfxVolume: 0.52,
    overlay: "none",
  },
  {
    id: "ah-economy-flip",
    startSec: 10.04,
    durationSec: 1.41,
    footage: "footage/v3-gui-ah.png",
    mediaType: "image",
    backdropFootage: "footage/v2-shot-4.mp4",
    backdropStartSec: 0.2,
    backdropFlipX: true,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    preLapSfx: "riser",
    preLapFrames: 4,
    sfx: "pop",
    sfxVolume: 0.52,
    overlay: "none",
  },
  {
    id: "crystal-pvp-payoff",
    startSec: 11.45,
    durationSec: 1.87,
    footage: "footage/v2-shot-5.mp4",
    mediaType: "video",
    startFromSec: 0.12,
    playbackRate: 1.0,
    flipX: true,
    blurPx: 0,
    dim: 0.1,
    zoomFrom: 1.0,
    zoomAmount: 0.03,
    detonationOffsetSec: 0.68,
    transition: "cut",
    preLapSfx: "riser",
    preLapFrames: 4,
    sfx: "pop",
    sfxVolume: 0.56,
    overlay: "none",
  },
  {
    id: "clean-minimal-cta",
    startSec: 13.32,
    durationSec: 3.74,
    footage: "footage/v2-shot-8.mp4",
    mediaType: "video",
    startFromSec: 0.1,
    playbackRate: 1.0,
    flipX: true,
    blurPx: 0,
    dim: 0.16,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    preLapSfx: "whoosh",
    preLapFrames: 4,
    sfx: "chime",
    sfxVolume: 0.52,
    overlay: "minimal-ip-cta",
    ctaPrimary: "cpvpnetwork.net",
    ctaSecondary: "Java & Bedrock • Port 19132",
  },
];

// 200ms Impact Silence right before crystal detonation at 12.13s (11.45 + 0.68)
const IMPACT_SILENCE_WINDOWS: SilenceWindow[] = [
  { startSec: 11.91, endSec: 12.11, duckFactor: 0.05 },
];

const TransparentLogoPop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.55 },
  });
  const scale = interpolate(pop, [0, 1], [0.8, 1]);
  const opacity = Math.min(1, frame / 2);

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      <Img
        src={BRAND.assets.logo}
        style={{
          position: "absolute",
          top: 340,
          width: 500,
          height: "auto",
          transform: `scale(${scale})`,
          opacity,
          filter: "drop-shadow(0 14px 36px rgba(0,0,0,0.72))",
        }}
      />
    </AbsoluteFill>
  );
};

function resolveSfxSrc(name: Video03SceneConfig["sfx"]): string | null {
  if (!name) return null;
  if (name === "snap") return staticFile("sfx/snap.wav");
  if (name === "drag") return staticFile("sfx/drag.wav");
  if (name === "riser") return staticFile("sfx/riser.wav");
  if (name === "bassdrop") return staticFile("sfx/bassdrop.wav");
  return BRAND.sfx[name];
}

export const Video03Ad: React.FC<Video03AdProps> = ({
  audioPath = video03Script.audioPath,
  hasAudio = false,
  words = [],
  scenes = VIDEO_03_SCENES,
}) => {
  useBundledFonts();
  const { fps, durationInFrames } = useVideoConfig();

  const crystalScene = scenes.find((s) => s.id === "crystal-pvp-payoff");
  const crystalStartFrame = crystalScene ? Math.round(crystalScene.startSec * fps) : 355;
  const crystalDetOffset = Math.round((crystalScene?.detonationOffsetSec ?? 0.55) * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0810" }}>
      {hasAudio && audioPath ? <Audio src={staticFile(audioPath)} volume={1.36} /> : null}

      {/* Upbeat 122 BPM BGM with 200ms Impact Silence before Crystal detonation + 10-frame tail fade */}
      <Audio
        src={staticFile("audio/bgm-upbeat.mp3")}
        volume={(f) => {
          const base = computeBgmVolume(f, fps, 0.38, IMPACT_SILENCE_WINDOWS);
          const fadeOutStart = Math.max(0, durationInFrames - 10);
          if (f >= fadeOutStart) {
            return Math.max(0, base * (1 - (f - fadeOutStart) / 10));
          }
          return base;
        }}
      />

      {scenes.map((scene) => {
        const from = Math.round(scene.startSec * fps);
        const seqDuration = Math.max(15, Math.round(scene.durationSec * fps));
        const transitionStyle: TransitionStyle =
          scene.transition === "cut" || !scene.transition ? "none" : scene.transition;
        const sfxSrc = resolveSfxSrc(scene.sfx);
        const isGuiOverlay = scene.mediaType === "image";
        const isAhGui = scene.id === "ah-economy-flip";
        const isCrystal = scene.id === "crystal-pvp-payoff";
        const crystalLocalDet = Math.round((scene.detonationOffsetSec ?? 0.55) * fps);

        return (
          <React.Fragment key={scene.id}>
            {scene.preLapSfx && scene.preLapFrames ? (
              <Sequence
                from={Math.max(0, from - scene.preLapFrames)}
                durationInFrames={16}
              >
                <Audio
                  src={staticFile(`sfx/${scene.preLapSfx}.wav`)}
                  volume={scene.preLapSfx === "riser" ? 0.36 : 0.4}
                />
              </Sequence>
            ) : null}

            <Sequence from={from} durationInFrames={seqDuration}>
              <SceneTransition
                durationInFrames={seqDuration}
                style={transitionStyle}
                flashColor={scene.flashColor ?? "#FFFFFF"}
                flashOpacity={0.5}
                beatPulse={false}
                exitZoom={false}
              >
                {isGuiOverlay ? (
                  <MinecraftGuiScene
                    guiImage={scene.footage}
                    backdropVideo={scene.backdropFootage ?? "footage/v2-shot-3.mp4"}
                    backdropStartSec={scene.backdropStartSec ?? 0.5}
                    backdropFlipX={scene.backdropFlipX ?? false}
                    showCursor={false}
                    zoomFrom={scene.zoomFrom ?? 1.0}
                    zoomTo={(scene.zoomFrom ?? 1.0) + (scene.zoomAmount ?? 0.04)}
                    imgWidth={2424}
                    imgHeight={1364}
                    cropWidth={1080}
                    cropHeight={isAhGui ? 1244 : 948}
                  />
                ) : (
                  <BackdropLayer
                    footage={scene.footage}
                    mediaType={scene.mediaType}
                    startFromSec={scene.startFromSec ?? 0}
                    playbackRate={scene.playbackRate ?? 1}
                    flipX={scene.flipX ?? false}
                    blurPx={scene.blurPx ?? 0}
                    dim={scene.dim ?? 0.12}
                    zoomFrom={scene.zoomFrom ?? 1}
                    zoomAmount={scene.zoomAmount ?? 0.06}
                    objectPosition={scene.objectPosition ?? "center center"}
                  />
                )}

                {scene.overlay === "transparent-logo" ? <TransparentLogoPop /> : null}

                {scene.overlay === "minimal-ip-cta" ? (
                  <CleanCtaOverlay
                    primary={scene.ctaPrimary ?? "cpvpnetwork.net"}
                    secondary={scene.ctaSecondary ?? "Java & Bedrock • Port 19132"}
                    showPrimaryAfterSec={0.32}
                  />
                ) : null}

                {isCrystal ? (
                  <OneFrameFlash
                    triggerFrame={crystalLocalDet}
                    durationFrames={2}
                    color="#FFFFFF"
                    peakOpacity={0.62}
                  />
                ) : null}
              </SceneTransition>

              {sfxSrc ? <Audio src={sfxSrc} volume={scene.sfxVolume ?? 0.5} /> : null}
            </Sequence>
          </React.Fragment>
        );
      })}

      {/* Impact sub-bass drop on crystal detonation frame */}
      <Sequence from={crystalStartFrame + crystalDetOffset} durationInFrames={20}>
        <Audio src={BRAND.sfx.impact} volume={0.62} />
      </Sequence>

      {words.length > 0 ? (
        <WordCaptions words={words} mode="reference-center" hideAfterSec={13.64} />
      ) : null}
    </AbsoluteFill>
  );
};
