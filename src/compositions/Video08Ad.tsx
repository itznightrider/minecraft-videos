import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND, WordTiming } from "../config/brand";
import { useBundledFonts } from "../config/fonts";
import video08Script from "../config/video-08-script.json";
import { BackdropLayer } from "../components/BackdropLayer";
import { CleanCtaOverlay } from "../components/CleanCtaOverlay";
import { SceneTransition, TransitionStyle, useSequenceDuration } from "../components/SceneTransition";
import { WordCaptions } from "../components/WordCaptions";

export interface Video08ExtraSfx {
  src: string;
  delaySec: number;
  durationSec?: number;
  volume?: number;
}

export interface Video08SceneConfig {
  id: string;
  startSec: number;
  durationSec: number;
  footage: string;
  framing: "cover" | "gui-live";
  startFromSec?: number;
  playbackRate?: number;
  filter?: string;
  flipX?: boolean;
  blurPx?: number;
  dim?: number;
  zoomFrom?: number;
  zoomAmount?: number;
  objectPosition?: string;
  guiShiftX?: number;
  guiScaleWidth?: number;
  guiCropHeight?: number;
  transition?: TransitionStyle | "cut";
  flashColor?: string;
  sfx?: string;
  sfxVolume?: number;
  preLapSfx?: string;
  preLapFrames?: number;
  preLapDurationFrames?: number;
  preLapVolume?: number;
  extraSfx?: Video08ExtraSfx[];
  overlay?: "none" | "top-logo" | "drive-blur-cta";
  logoStartSec?: number;
  logoEndSec?: number;
  ctaPrimary?: string;
  ctaSecondary?: string;
}

export interface Video08AdProps {
  audioPath?: string;
  hasAudio?: boolean;
  words?: WordTiming[];
  scenes?: Video08SceneConfig[];
}

const CTA_START_SEC = 13.58;
const IMPACT_SILENCE_START_SEC = 13.38;
const IMPACT_SILENCE_END_SEC = 13.58;

/**
 * Video 08 ("Mythic Tools & Crate Keys Without Mining"):
 * Grayscale strip-mining hook -> /spawn brand reveal -> /afk Shard typing ->
 * live 60fps OBS /shardshop -> Shard Shop > Tools -> /ah flip showcase ->
 * Crystal PvP blast blur into mandatory IP + Port outro.
 */
export const VIDEO_08_SCENES: Video08SceneConfig[] = [
  {
    id: "grayscale-grind-hook-a",
    startSec: 0.0,
    durationSec: 1.85,
    footage: "footage/v2-shot-1.mp4",
    framing: "cover",
    startFromSec: 0.2,
    playbackRate: 1.0,
    filter: "grayscale(1) contrast(1.08)",
    dim: 0.14,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    sfx: "sfx/user-pop.wav",
    sfxVolume: 0.34,
    overlay: "none",
  },
  {
    id: "grayscale-grind-hook-b",
    startSec: 1.85,
    durationSec: 1.56,
    footage: "footage/v2-shot-4.mp4",
    framing: "cover",
    startFromSec: 0.35,
    playbackRate: 1.0,
    filter: "grayscale(1) contrast(1.08)",
    dim: 0.14,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "whip",
    sfx: "sfx/whoosh.wav",
    sfxVolume: 0.26,
    overlay: "none",
  },
  {
    id: "spawn-brand-reveal",
    startSec: 3.41,
    durationSec: 2.49,
    footage: "footage/v2-shot-3.mp4",
    framing: "cover",
    startFromSec: 0.2,
    playbackRate: 1.0,
    dim: 0.08,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "whip",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 8,
    preLapVolume: 0.26,
    sfx: "sfx/user-pop.wav",
    sfxVolume: 0.34,
    overlay: "top-logo",
    logoStartSec: 0.15,
    logoEndSec: 1.35,
  },
  {
    id: "afk-shard-beat",
    startSec: 5.9,
    durationSec: 2.92,
    footage: "footage/v2-shot-6.mp4",
    framing: "cover",
    startFromSec: 0.2,
    playbackRate: 1.0,
    dim: 0.06,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "whip",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 8,
    preLapVolume: 0.24,
    extraSfx: [
      { src: "sfx/user-typing.wav", delaySec: 0.22, durationSec: 0.82, volume: 0.28 },
      { src: "sfx/mc-levelup.wav", delaySec: 1.5, durationSec: 0.85, volume: 0.32 },
    ],
    overlay: "none",
  },
  {
    id: "live-shardshop",
    startSec: 8.82,
    durationSec: 2.05,
    footage: "footage/v8-live-shardshop.mp4",
    framing: "gui-live",
    startFromSec: 0.25,
    playbackRate: 1.0,
    guiShiftX: 0,
    guiScaleWidth: 2420,
    guiCropHeight: 1180,
    zoomFrom: 1.0,
    zoomAmount: 0.03,
    transition: "whip",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 8,
    preLapVolume: 0.28,
    sfx: "sfx/mc-click.wav",
    sfxVolume: 0.36,
    extraSfx: [{ src: "sfx/mc-click.wav", delaySec: 1.25, durationSec: 0.55, volume: 0.38 }],
    overlay: "none",
  },
  {
    id: "live-mythic-tools",
    startSec: 10.87,
    durationSec: 1.32,
    footage: "footage/v8-live-tools.mp4",
    framing: "gui-live",
    startFromSec: 0.25,
    playbackRate: 1.0,
    guiShiftX: 0,
    guiScaleWidth: 2420,
    guiCropHeight: 1180,
    zoomFrom: 1.02,
    zoomAmount: 0.03,
    transition: "slam",
    sfx: "sfx/mc-levelup.wav",
    sfxVolume: 0.36,
    overlay: "none",
  },
  {
    id: "live-ah-flip",
    startSec: 12.19,
    durationSec: 1.39,
    footage: "footage/v8-live-ah.mp4",
    framing: "gui-live",
    startFromSec: 0.3,
    playbackRate: 1.0,
    guiShiftX: 0,
    guiScaleWidth: 2420,
    guiCropHeight: 1180,
    zoomFrom: 1.0,
    zoomAmount: 0.03,
    transition: "whip",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 8,
    preLapVolume: 0.26,
    sfx: "sfx/mc-click.wav",
    sfxVolume: 0.34,
    extraSfx: [{ src: "sfx/user-pop.wav", delaySec: 0.52, durationSec: 0.65, volume: 0.32 }],
    overlay: "none",
  },
  {
    id: "crystal-blur-ip-cta",
    startSec: CTA_START_SEC,
    durationSec: 1.97,
    footage: "footage/v2-shot-5.mp4",
    framing: "cover",
    startFromSec: 0.32,
    playbackRate: 1.0,
    blurPx: 11,
    dim: 0.3,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "flash",
    flashColor: "#FFE28A",
    preLapSfx: "sfx/user-riser.wav",
    preLapFrames: 36,
    preLapDurationFrames: 64,
    preLapVolume: 0.22,
    sfx: "sfx/impact.wav",
    sfxVolume: 0.36,
    extraSfx: [{ src: "sfx/chime.wav", delaySec: 0.2, durationSec: 0.9, volume: 0.32 }],
    overlay: "drive-blur-cta",
    ctaPrimary: "IP: CPVPNETWORK.NET",
    ctaSecondary: "PORT: 19132",
  },
];

const LiveGuiVideoLayer: React.FC<{
  footage: string;
  startFromSec: number;
  zoomFrom: number;
  zoomAmount: number;
  guiShiftX: number;
  guiScaleWidth: number;
  guiCropHeight: number;
}> = ({
  footage,
  startFromSec,
  zoomFrom,
  zoomAmount,
  guiShiftX,
  guiScaleWidth,
  guiCropHeight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const durationInFrames = useSequenceDuration();
  const startFrom = Math.max(0, Math.round(startFromSec * fps));
  const scale = interpolate(frame, [0, durationInFrames], [zoomFrom, zoomFrom + zoomAmount], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const guiScaleHeight = Math.round((guiScaleWidth * 1080) / 1920);
  const src = staticFile(footage);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0B0810" }}>
      <AbsoluteFill style={{ filter: "blur(14px) brightness(0.42)" }}>
        <OffthreadVideo
          src={src}
          startFrom={startFrom}
          playbackRate={1.0}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${scale})`,
          transformOrigin: "center center",
        }}
      >
        <div
          style={{
            width: 1080,
            height: guiCropHeight,
            overflow: "hidden",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <OffthreadVideo
            src={src}
            startFrom={startFrom}
            playbackRate={1.0}
            style={{
              width: guiScaleWidth,
              height: guiScaleHeight,
              maxWidth: "none",
              transform: `translateX(${guiShiftX}px)`,
            }}
            muted
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const TopLogoPop: React.FC<{ startSec: number; endSec: number }> = ({ startSec, endSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = Math.round(startSec * fps);
  const endFrame = Math.round(endSec * fps);
  if (frame < startFrame || frame >= endFrame) {
    return null;
  }
  const activeFrame = frame - startFrame;
  const pop = spring({
    frame: activeFrame,
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.55 },
  });
  const scale = interpolate(pop, [0, 1], [0.8, 1]);
  const opacity = Math.min(1, activeFrame / 4);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 290,
        pointerEvents: "none",
      }}
    >
      <Img
        src={BRAND.assets.logo}
        style={{
          width: 540,
          height: "auto",
          transform: `scale(${scale})`,
          opacity,
          filter: "drop-shadow(0 14px 36px rgba(0,0,0,0.75))",
        }}
      />
    </AbsoluteFill>
  );
};

export const Video08Ad: React.FC<Video08AdProps> = ({
  audioPath = video08Script.audioPath,
  hasAudio = false,
  words = [],
  scenes = VIDEO_08_SCENES,
}) => {
  useBundledFonts();
  const { fps, durationInFrames } = useVideoConfig();
  const silenceStartFrame = Math.round(IMPACT_SILENCE_START_SEC * fps);
  const silenceEndFrame = Math.round(IMPACT_SILENCE_END_SEC * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0810" }}>
      {hasAudio && audioPath ? <Audio src={staticFile(audioPath)} volume={1.34} /> : null}

      {/* Uncopyrighted Gossip Talk beat starting cleanly at its 10.8s groove drop, with 200ms impact cut */}
      <Audio
        src={staticFile("audio/bgm-gossip-talk.mp3")}
        startFrom={Math.round(10.8 * fps)}
        volume={(f) => {
          const base = 0.16;
          if (f >= silenceStartFrame && f < silenceEndFrame) {
            return 0;
          }
          if (f >= silenceStartFrame - 3 && f < silenceStartFrame) {
            return base * ((silenceStartFrame - f) / 3);
          }
          const fadeOutStart = Math.max(0, durationInFrames - 16);
          if (f >= fadeOutStart) {
            return Math.max(0, base * (1 - (f - fadeOutStart) / 16));
          }
          return base;
        }}
      />

      {scenes.map((scene) => {
        const from = Math.round(scene.startSec * fps);
        const seqDuration = Math.max(20, Math.round(scene.durationSec * fps));
        const transitionStyle: TransitionStyle =
          scene.transition === "cut" || !scene.transition ? "none" : scene.transition;

        return (
          <React.Fragment key={scene.id}>
            {scene.preLapSfx && scene.preLapFrames ? (
              <Sequence
                from={Math.max(0, from - scene.preLapFrames)}
                durationInFrames={scene.preLapDurationFrames ?? 28}
              >
                <Audio src={staticFile(scene.preLapSfx)} volume={scene.preLapVolume ?? 0.28} />
              </Sequence>
            ) : null}

            <Sequence from={from} durationInFrames={seqDuration}>
              <SceneTransition
                durationInFrames={seqDuration}
                style={transitionStyle}
                flashColor={scene.flashColor ?? "#FFFFFF"}
                flashOpacity={0.52}
                beatPulse={false}
                exitZoom={false}
              >
                {scene.framing === "gui-live" ? (
                  <LiveGuiVideoLayer
                    footage={scene.footage}
                    startFromSec={scene.startFromSec ?? 0}
                    zoomFrom={scene.zoomFrom ?? 1.0}
                    zoomAmount={scene.zoomAmount ?? 0.03}
                    guiShiftX={scene.guiShiftX ?? 0}
                    guiScaleWidth={scene.guiScaleWidth ?? 2420}
                    guiCropHeight={scene.guiCropHeight ?? 1180}
                  />
                ) : (
                  <BackdropLayer
                    footage={scene.footage}
                    mediaType="video"
                    startFromSec={scene.startFromSec ?? 0}
                    playbackRate={scene.playbackRate ?? 1.0}
                    filter={scene.filter}
                    flipX={scene.flipX ?? false}
                    blurPx={scene.blurPx ?? 0}
                    dim={scene.dim ?? 0.08}
                    zoomFrom={scene.zoomFrom ?? 1}
                    zoomAmount={scene.zoomAmount ?? 0.04}
                    objectPosition={scene.objectPosition ?? "center center"}
                  />
                )}

                {scene.overlay === "top-logo" ? (
                  <TopLogoPop
                    startSec={scene.logoStartSec ?? 0.15}
                    endSec={scene.logoEndSec ?? 1.35}
                  />
                ) : null}

                {scene.overlay === "drive-blur-cta" ? (
                  <CleanCtaOverlay
                    variant="drive-blur"
                    primary={scene.ctaPrimary ?? "IP: CPVPNETWORK.NET"}
                    secondary={scene.ctaSecondary ?? "PORT: 19132"}
                    showPrimaryAfterSec={0.14}
                  />
                ) : null}
              </SceneTransition>

              {scene.sfx ? (
                <Audio src={staticFile(scene.sfx)} volume={scene.sfxVolume ?? 0.34} />
              ) : null}
            </Sequence>

            {scene.extraSfx?.map((fx, idx) => (
              <Sequence
                key={`${scene.id}-extra-${idx}`}
                from={from + Math.round(fx.delaySec * fps)}
                durationInFrames={fx.durationSec ? Math.round(fx.durationSec * fps) : 96}
              >
                <Audio src={staticFile(fx.src)} volume={fx.volume ?? 0.34} />
              </Sequence>
            ))}
          </React.Fragment>
        );
      })}

      {words.length > 0 ? (
        <WordCaptions words={words} mode="reference-center" hideAfterSec={CTA_START_SEC} />
      ) : null}
    </AbsoluteFill>
  );
};
