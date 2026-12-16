import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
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
import video09Script from "../config/video-09-script.json";
import { BackdropLayer } from "../components/BackdropLayer";
import { CleanCtaOverlay } from "../components/CleanCtaOverlay";
import { SmoothCrossStyle, SmoothCrossWrapper } from "../components/SmoothTransition";
import { WordCaptions } from "../components/WordCaptions";

export interface Video09ExtraSfx {
  src: string;
  delaySec: number;
  durationSec?: number;
  volume?: number;
}

export interface Video09ReasonBadge {
  number: string;
  label: string;
  accent: string;
}

export interface Video09SceneConfig {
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
  introDropZoom?: boolean;
  focusAtSec?: number;
  focusScale?: number;
  focusOrigin?: string;
  objectPosition?: string;
  guiShiftX?: number;
  guiScaleWidth?: number;
  guiCropHeight?: number;
  enterStyle?: SmoothCrossStyle;
  exitStyle?: SmoothCrossStyle;
  impactShake?: boolean;
  sfx?: string;
  sfxVolume?: number;
  preLapSfx?: string;
  preLapFrames?: number;
  preLapDurationFrames?: number;
  preLapVolume?: number;
  extraSfx?: Video09ExtraSfx[];
  reasonBadge?: Video09ReasonBadge;
  overlay?: "none" | "top-logo" | "drive-blur-cta";
  logoStartSec?: number;
  logoEndSec?: number;
  ctaPrimary?: string;
  ctaSecondary?: string;
}

export interface Video09AdProps {
  audioPath?: string;
  hasAudio?: boolean;
  words?: WordTiming[];
  scenes?: Video09SceneConfig[];
}

const OVERLAP_FRAMES = 10; // 167ms kinetic whip-blur overlap @ 60fps
const CTA_START_SEC = 18.28;
const IMPACT_SILENCE_START_SEC = 18.08;
const IMPACT_SILENCE_END_SEC = 18.28;

/**
 * Video 09 ("3 Reasons CPVP Network is the Best Minecraft Server"):
 * Upgraded with Gemini 4 Live native human voiceover, kinetic whip-blur &
 * zoom-punch transitions, active cursor/tooltip target focus zooms, and
 * animated #1/#2/#3 reason pills for maximum retention.
 */
export const VIDEO_09_SCENES: Video09SceneConfig[] = [
  {
    id: "spawn-hook",
    startSec: 0.0,
    durationSec: 3.48,
    footage: "footage/v2-shot-3.mp4",
    framing: "cover",
    startFromSec: 0.0,
    playbackRate: 0.85,
    dim: 0.14,
    zoomFrom: 1.02,
    zoomAmount: 0.05,
    introDropZoom: true,
    enterStyle: "cut",
    exitStyle: "whip-left",
    sfx: "sfx/user-pop.wav",
    sfxVolume: 0.34,
    extraSfx: [{ src: "sfx/whoosh.wav", delaySec: 0.04, durationSec: 0.35, volume: 0.24 }],
    overlay: "top-logo",
    logoStartSec: 0.18,
    logoEndSec: 1.85,
  },
  {
    id: "live-sell-drop",
    startSec: 3.48,
    durationSec: 1.92,
    footage: "footage/v9-live-sell.mp4",
    framing: "gui-live",
    startFromSec: 0.0,
    playbackRate: 1.0,
    guiScaleWidth: 2420,
    guiCropHeight: 1180,
    guiShiftX: -36,
    zoomFrom: 1.0,
    zoomAmount: 0.03,
    focusAtSec: 0.8,
    focusScale: 1.08,
    focusOrigin: "78% 52%",
    enterStyle: "whip-left",
    exitStyle: "whip-left",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 5,
    preLapVolume: 0.32,
    sfx: "sfx/snap.wav",
    sfxVolume: 0.22,
    extraSfx: [{ src: "sfx/mc-click.wav", delaySec: 0.52, durationSec: 0.35, volume: 0.34 }],
    reasonBadge: { number: "#1", label: "AUTO ORDER SELL", accent: "#34D399" },
    overlay: "none",
  },
  {
    id: "live-order-hover",
    startSec: 5.4,
    durationSec: 1.88,
    footage: "footage/v9-live-order.mp4",
    framing: "gui-live",
    startFromSec: 0.55,
    playbackRate: 1.35,
    guiScaleWidth: 2420,
    guiCropHeight: 1180,
    guiShiftX: -72,
    zoomFrom: 1.0,
    zoomAmount: 0.03,
    focusAtSec: 0.55,
    focusScale: 1.09,
    focusOrigin: "84% 50%",
    enterStyle: "whip-left",
    exitStyle: "zoom-punch",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 5,
    preLapVolume: 0.32,
    sfx: "sfx/user-pop.wav",
    sfxVolume: 0.28,
    reasonBadge: { number: "#1", label: "AUTO ORDER SELL", accent: "#34D399" },
    overlay: "none",
  },
  {
    id: "live-sell-payout",
    startSec: 7.28,
    durationSec: 1.94,
    footage: "footage/v9-live-sell.mp4",
    framing: "cover",
    startFromSec: 2.05,
    playbackRate: 1.0,
    objectPosition: "55% 50%",
    dim: 0.06,
    zoomFrom: 1.02,
    zoomAmount: 0.06,
    enterStyle: "zoom-punch",
    exitStyle: "whip-up",
    impactShake: true,
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 5,
    preLapVolume: 0.34,
    sfx: "sfx/user-pop.wav",
    sfxVolume: 0.24,
    extraSfx: [{ src: "sfx/mc-levelup.wav", delaySec: 0.85, durationSec: 0.85, volume: 0.36 }],
    reasonBadge: { number: "#1", label: "AUTO ORDER SELL", accent: "#34D399" },
    overlay: "none",
  },
  {
    id: "live-kit-edit",
    startSec: 9.22,
    durationSec: 2.83,
    footage: "footage/v9-live-kit-edit.mp4",
    framing: "gui-live",
    startFromSec: 0.9,
    playbackRate: 2.05,
    guiScaleWidth: 2420,
    guiCropHeight: 1180,
    guiShiftX: -96,
    zoomFrom: 1.0,
    zoomAmount: 0.03,
    focusAtSec: 0.45,
    focusScale: 1.04,
    focusOrigin: "84% 48%",
    enterStyle: "whip-up",
    exitStyle: "whip-left",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 5,
    preLapVolume: 0.34,
    extraSfx: [
      { src: "sfx/mc-click.wav", delaySec: 0.42, durationSec: 0.35, volume: 0.34 },
      { src: "sfx/mc-click.wav", delaySec: 1.35, durationSec: 0.35, volume: 0.34 },
      { src: "sfx/chime.wav", delaySec: 2.25, durationSec: 0.45, volume: 0.3 },
    ],
    reasonBadge: { number: "#2", label: "CUSTOM KIT EDITOR", accent: "#C084FC" },
    overlay: "none",
  },
  {
    id: "live-kit-claim-click",
    startSec: 12.05,
    durationSec: 0.93,
    footage: "footage/v9-live-kit-claim.mp4",
    framing: "gui-live",
    startFromSec: 0.15,
    playbackRate: 1.0,
    guiScaleWidth: 2420,
    guiCropHeight: 1180,
    guiShiftX: -72,
    zoomFrom: 1.0,
    zoomAmount: 0.02,
    focusAtSec: 0.32,
    focusScale: 1.09,
    focusOrigin: "84% 52%",
    enterStyle: "whip-left",
    exitStyle: "zoom-punch",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 5,
    preLapVolume: 0.3,
    extraSfx: [{ src: "sfx/mc-click.wav", delaySec: 0.68, durationSec: 0.32, volume: 0.36 }],
    reasonBadge: { number: "#2", label: "CUSTOM KIT EDITOR", accent: "#C084FC" },
    overlay: "none",
  },
  {
    id: "live-kit-claim-hud",
    startSec: 12.98,
    durationSec: 1.1,
    footage: "footage/v9-live-kit-claim.mp4",
    framing: "cover",
    startFromSec: 1.25,
    playbackRate: 0.85,
    objectPosition: "50% 60%",
    dim: 0.06,
    zoomFrom: 1.02,
    zoomAmount: 0.05,
    enterStyle: "zoom-punch",
    exitStyle: "whip-right",
    impactShake: true,
    preLapSfx: "sfx/user-pop.wav",
    preLapFrames: 4,
    preLapVolume: 0.3,
    sfx: "sfx/mc-levelup.wav",
    sfxVolume: 0.34,
    reasonBadge: { number: "#2", label: "CUSTOM KIT EDITOR", accent: "#C084FC" },
    overlay: "none",
  },
  {
    id: "live-duels-modes",
    startSec: 14.08,
    durationSec: 1.97,
    footage: "footage/v9-live-duels.mp4",
    framing: "gui-live",
    startFromSec: 1.0,
    playbackRate: 1.55,
    guiScaleWidth: 2420,
    guiCropHeight: 1180,
    guiShiftX: -72,
    zoomFrom: 1.0,
    zoomAmount: 0.03,
    focusAtSec: 0.55,
    focusScale: 1.09,
    focusOrigin: "84% 50%",
    enterStyle: "whip-right",
    exitStyle: "zoom-pull",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 5,
    preLapVolume: 0.34,
    extraSfx: [{ src: "sfx/mc-click.wav", delaySec: 0.92, durationSec: 0.32, volume: 0.34 }],
    reasonBadge: { number: "#3", label: "RANKED ELO DUELS", accent: "#38BDF8" },
    overlay: "none",
  },
  {
    id: "live-duels-elo",
    startSec: 16.05,
    durationSec: 2.23,
    footage: "footage/v9-live-duels.mp4",
    framing: "gui-live",
    startFromSec: 4.8,
    playbackRate: 1.5,
    guiScaleWidth: 2420,
    guiCropHeight: 1180,
    guiShiftX: -72,
    zoomFrom: 1.0,
    zoomAmount: 0.03,
    focusAtSec: 0.65,
    focusScale: 1.09,
    focusOrigin: "84% 54%",
    enterStyle: "zoom-pull",
    exitStyle: "zoom-punch",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 5,
    preLapVolume: 0.32,
    extraSfx: [{ src: "sfx/mc-levelup.wav", delaySec: 0.85, durationSec: 0.8, volume: 0.32 }],
    reasonBadge: { number: "#3", label: "RANKED ELO DUELS", accent: "#38BDF8" },
    overlay: "none",
  },
  {
    id: "blur-ip-cta",
    startSec: 18.28,
    durationSec: 2.4,
    footage: "footage/v2-shot-8.mp4",
    framing: "cover",
    startFromSec: 0.4,
    playbackRate: 1.0,
    blurPx: 14,
    dim: 0.34,
    zoomFrom: 1.02,
    zoomAmount: 0.04,
    enterStyle: "zoom-punch",
    exitStyle: "cut",
    impactShake: true,
    preLapSfx: "sfx/user-riser.wav",
    preLapFrames: 36,
    preLapDurationFrames: 64,
    preLapVolume: 0.22,
    sfx: "sfx/impact.wav",
    sfxVolume: 0.38,
    extraSfx: [{ src: "sfx/chime.wav", delaySec: 0.18, durationSec: 0.85, volume: 0.32 }],
    overlay: "drive-blur-cta",
    ctaPrimary: "IP: CPVPNETWORK.NET",
    ctaSecondary: "PORT: 19132",
  },
];

const LiveGuiVideoLayer: React.FC<{
  footage: string;
  startFromSec: number;
  playbackRate?: number;
  durationInFrames: number;
  zoomFrom: number;
  zoomAmount: number;
  focusAtSec?: number;
  focusScale?: number;
  focusOrigin?: string;
  guiShiftX: number;
  guiScaleWidth: number;
  guiCropHeight: number;
}> = ({
  footage,
  startFromSec,
  playbackRate = 1.0,
  durationInFrames,
  zoomFrom,
  zoomAmount,
  focusAtSec,
  focusScale = 1.12,
  focusOrigin = "66% 52%",
  guiShiftX,
  guiScaleWidth,
  guiCropHeight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrom = Math.max(0, Math.round(startFromSec * fps));
  const baseScale = interpolate(frame, [0, durationInFrames], [zoomFrom, zoomFrom + zoomAmount], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let extraFocus = 1;
  if (focusAtSec !== undefined) {
    const focusFrame = Math.round(focusAtSec * fps);
    if (frame >= focusFrame) {
      const fSpring = spring({
        frame: frame - focusFrame,
        fps,
        config: { damping: 16, stiffness: 210, mass: 0.65 },
      });
      extraFocus = interpolate(fSpring, [0, 1], [1, focusScale]);
    }
  }

  const guiScaleHeight = Math.round((guiScaleWidth * 1080) / 1920);
  const src = staticFile(footage);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0B0810" }}>
      <AbsoluteFill style={{ filter: "blur(14px) brightness(0.42)" }}>
        <OffthreadVideo
          src={src}
          startFrom={startFrom}
          playbackRate={playbackRate}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${baseScale * extraFocus})`,
          transformOrigin: focusAtSec !== undefined ? focusOrigin : "center center",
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
            playbackRate={playbackRate}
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

const ReasonBadge: React.FC<{ badge: Video09ReasonBadge }> = ({ badge }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 280, mass: 0.45 },
  });
  const translateY = interpolate(pop, [0, 1], [-18, 0]);
  const scale = interpolate(pop, [0, 1], [0.84, 1]);
  const opacity = Math.min(1, frame / 4);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 225,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "11px 24px",
          borderRadius: 999,
          background: "rgba(11, 8, 18, 0.86)",
          border: `2px solid ${badge.accent}`,
          boxShadow: "0 10px 28px rgba(0, 0, 0, 0.55)",
          transform: `translateY(${translateY}px) scale(${scale})`,
          opacity,
        }}
      >
        <span
          style={{
            fontFamily: "Montserrat, sans-serif",
            fontWeight: 900,
            fontSize: 30,
            color: badge.accent,
            letterSpacing: "0.02em",
          }}
        >
          {badge.number}
        </span>
        <span
          style={{
            fontFamily: "Montserrat, sans-serif",
            fontWeight: 800,
            fontSize: 28,
            color: "#FFFFFF",
            letterSpacing: "0.06em",
          }}
        >
          {badge.label}
        </span>
      </div>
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
        paddingTop: 270,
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

const IntroDropZoom: React.FC<{ enabled: boolean; children: React.ReactNode }> = ({
  enabled,
  children,
}) => {
  const frame = useCurrentFrame();
  if (!enabled || frame > 16) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }
  const dropScale = interpolate(frame, [0, 14], [1.16, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.exp),
  });
  return (
    <AbsoluteFill style={{ transform: `scale(${dropScale})`, transformOrigin: "center center" }}>
      {children}
    </AbsoluteFill>
  );
};

export const Video09Ad: React.FC<Video09AdProps> = ({
  audioPath = video09Script.audioPath,
  hasAudio = false,
  words = [],
  scenes = VIDEO_09_SCENES,
}) => {
  useBundledFonts();
  const { fps, durationInFrames } = useVideoConfig();
  const silenceStartFrame = Math.round(IMPACT_SILENCE_START_SEC * fps);
  const silenceEndFrame = Math.round(IMPACT_SILENCE_END_SEC * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0810" }}>
      {hasAudio && audioPath ? <Audio src={staticFile(audioPath)} volume={1.36} /> : null}

      {/* Driving electronic rock groove starting at its 7.8s drop, with 200ms pre-CTA cut */}
      <Audio
        src={staticFile("audio/bgm-infraction-rock.mp3")}
        startFrom={Math.round(7.8 * fps)}
        volume={(f) => {
          const base = 0.2;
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

      {scenes.map((scene, index) => {
        const isLast = index === scenes.length - 1;
        const from = Math.round(scene.startSec * fps);
        const baseDur = Math.max(20, Math.round(scene.durationSec * fps));
        const seqDur = isLast ? baseDur : baseDur + OVERLAP_FRAMES;

        return (
          <React.Fragment key={scene.id}>
            {scene.preLapSfx && scene.preLapFrames ? (
              <Sequence
                from={Math.max(0, from - scene.preLapFrames)}
                durationInFrames={scene.preLapDurationFrames ?? 28}
              >
                <Audio src={staticFile(scene.preLapSfx)} volume={scene.preLapVolume ?? 0.3} />
              </Sequence>
            ) : null}

            <Sequence from={from} durationInFrames={seqDur}>
              <SmoothCrossWrapper
                durationInFrames={seqDur}
                enterStyle={scene.enterStyle ?? "whip-left"}
                exitStyle={isLast ? "cut" : scene.exitStyle ?? "whip-left"}
                overlapFrames={OVERLAP_FRAMES}
                impactShake={scene.impactShake ?? false}
              >
                <IntroDropZoom enabled={scene.introDropZoom ?? false}>
                  {scene.framing === "gui-live" ? (
                    <LiveGuiVideoLayer
                      footage={scene.footage}
                      startFromSec={scene.startFromSec ?? 0}
                      playbackRate={scene.playbackRate ?? 1.0}
                      durationInFrames={seqDur}
                      zoomFrom={scene.zoomFrom ?? 1.0}
                      zoomAmount={scene.zoomAmount ?? 0.03}
                      focusAtSec={scene.focusAtSec}
                      focusScale={scene.focusScale}
                      focusOrigin={scene.focusOrigin}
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

                  {scene.reasonBadge ? <ReasonBadge badge={scene.reasonBadge} /> : null}

                  {scene.overlay === "top-logo" ? (
                    <TopLogoPop
                      startSec={scene.logoStartSec ?? 0.18}
                      endSec={scene.logoEndSec ?? 1.85}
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
                </IntroDropZoom>
              </SmoothCrossWrapper>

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
