import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { WordTiming } from "../config/brand";
import { useBundledFonts } from "../config/fonts";
import video10Script from "../config/video-10-script.json";
import { BackdropLayer } from "../components/BackdropLayer";
import { CleanCtaOverlay } from "../components/CleanCtaOverlay";
import { CenterLogoSmash, ImpactFlashOverlay, RadialWarpBlurEntry } from "../components/ReferenceVfx";
import { SmoothCrossStyle, SmoothCrossWrapper } from "../components/SmoothTransition";
import { WordCaptions } from "../components/WordCaptions";

export interface Video10ExtraSfx {
  src: string;
  delaySec: number;
  durationSec?: number;
  volume?: number;
}

export interface Video10SceneConfig {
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
  extraSfx?: Video10ExtraSfx[];
  overlay?: "none" | "center-logo" | "drive-blur-cta";
  logoStartSec?: number;
  logoEndSec?: number;
  ctaPrimary?: string;
  ctaSecondary?: string;
}

export interface Video10AdProps {
  audioPath?: string;
  hasAudio?: boolean;
  words?: WordTiming[];
  scenes?: Video10SceneConfig[];
}

const OVERLAP_FRAMES = 6; // 100ms snappy kinetic whip-blur overlap @ 60fps
const CTA_START_SEC = video10Script.ctaStartSec;
const LOGO_HIDE_START = video10Script.logoWindow.startSec;
const LOGO_HIDE_END = video10Script.logoWindow.endSec;
const IMPACT_TRIGGER_SEC = 13.48;
const IMPACT_SILENCE_START_SEC = 13.28;
const IMPACT_SILENCE_END_SEC = 13.48;

/**
 * Video 10 ("I Joined This Server With $0"):
 * 100% brand-new 60fps footage blending golden-hour 3D Flashback shots, live OBS
 * mouse-hovered GUI proof + 1-tick Bamboo slicing, top-down 3D logo smash,
 * Totem shockwave flash + authentic Minecraft foley, funk-breakbeat BGM,
 * and Gemini 4 Live human voiceover.
 */
export const VIDEO_10_SCENES: Video10SceneConfig[] = [
  {
    id: "s1-hook",
    startSec: 0.0,
    durationSec: 2.56,
    footage: "footage/v10-fb-hook.mp4",
    framing: "cover",
    startFromSec: 0.0,
    playbackRate: 0.95,
    dim: 0.08,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    introDropZoom: true,
    enterStyle: "cut",
    exitStyle: "whip-left",
    sfx: "sfx/user-pop.wav",
    sfxVolume: 0.22,
    extraSfx: [{ src: "sfx/whoosh.wav", delaySec: 0.03, durationSec: 0.35, volume: 0.22 }],
    overlay: "none",
  },
  {
    id: "s2-spawn-npc",
    startSec: 2.56,
    durationSec: 2.16,
    footage: "footage/v10-fb-spawn-npc.mp4",
    framing: "cover",
    startFromSec: 0.0,
    playbackRate: 1.0,
    dim: 0.06,
    zoomFrom: 1.0,
    zoomAmount: 0.05,
    enterStyle: "whip-left",
    exitStyle: "whip-up",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 5,
    preLapVolume: 0.24,
    sfx: "sfx/mc-orb.wav",
    sfxVolume: 0.24,
    overlay: "none",
  },
  {
    id: "s3-topdown-logo",
    startSec: 4.72,
    durationSec: 1.24,
    footage: "footage/v10-fb-topdown-spawn.mp4",
    framing: "cover",
    startFromSec: 0.2,
    playbackRate: 1.0,
    dim: 0.14,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    enterStyle: "whip-up",
    exitStyle: "zoom-punch",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 5,
    preLapVolume: 0.24,
    sfx: "sfx/chime.wav",
    sfxVolume: 0.26,
    extraSfx: [{ src: "sfx/user-pop.wav", delaySec: 0.02, durationSec: 0.4, volume: 0.2 }],
    overlay: "center-logo",
    logoStartSec: 0.02,
    logoEndSec: 1.22,
  },
  {
    id: "s4-live-kit",
    startSec: 5.96,
    durationSec: 2.84,
    footage: "footage/v10-live-kit.mp4",
    framing: "gui-live",
    startFromSec: 0.15,
    playbackRate: 1.05,
    guiScaleWidth: 2140,
    guiCropHeight: 1000,
    guiShiftX: -95,
    zoomFrom: 1.0,
    zoomAmount: 0.03,
    focusAtSec: 0.55,
    focusScale: 1.05,
    focusOrigin: "64% 48%",
    enterStyle: "zoom-punch",
    exitStyle: "whip-left",
    sfx: "sfx/mc-click.wav",
    sfxVolume: 0.2,
    extraSfx: [
      { src: "sfx/mc-click.wav", delaySec: 1.05, durationSec: 0.4, volume: 0.2 },
      { src: "sfx/mc-equip-netherite.wav", delaySec: 1.12, durationSec: 0.8, volume: 0.28 },
    ],
    overlay: "none",
  },
  {
    id: "s5-live-bamboo",
    startSec: 8.8,
    durationSec: 1.55,
    footage: "footage/v10-live-bamboo.mp4",
    framing: "cover",
    startFromSec: 0.2,
    playbackRate: 1.0,
    filter: "brightness(1.32) contrast(1.08) saturate(1.22)",
    dim: 0.04,
    zoomFrom: 1.02,
    zoomAmount: 0.06,
    enterStyle: "whip-left",
    exitStyle: "whip-right",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 5,
    preLapVolume: 0.22,
    sfx: "sfx/snap.wav",
    sfxVolume: 0.18,
    extraSfx: [{ src: "sfx/mc-orb.wav", delaySec: 0.55, durationSec: 0.5, volume: 0.22 }],
    overlay: "none",
  },
  {
    id: "s6-live-order",
    startSec: 10.35,
    durationSec: 1.53,
    footage: "footage/v10-live-order.mp4",
    framing: "gui-live",
    startFromSec: 0.45,
    playbackRate: 1.08,
    guiScaleWidth: 2040,
    guiCropHeight: 1000,
    guiShiftX: -110,
    zoomFrom: 1.0,
    zoomAmount: 0.02,
    focusAtSec: 0.35,
    focusScale: 1.04,
    focusOrigin: "68% 48%",
    enterStyle: "whip-right",
    exitStyle: "whip-left",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 5,
    preLapVolume: 0.22,
    sfx: "sfx/user-pop.wav",
    sfxVolume: 0.2,
    overlay: "none",
  },
  {
    id: "s7-live-sell",
    startSec: 11.88,
    durationSec: 0.92,
    footage: "footage/v10-live-sell.mp4",
    framing: "gui-live",
    startFromSec: 0.35,
    playbackRate: 1.05,
    guiScaleWidth: 2240,
    guiCropHeight: 1000,
    guiShiftX: 0,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    focusAtSec: 0.25,
    focusScale: 1.05,
    focusOrigin: "54% 72%",
    enterStyle: "whip-left",
    exitStyle: "zoom-punch",
    sfx: "sfx/mc-click.wav",
    sfxVolume: 0.2,
    extraSfx: [
      { src: "sfx/mc-orb.wav", delaySec: 0.38, durationSec: 0.5, volume: 0.24 },
      { src: "sfx/mc-levelup.wav", delaySec: 0.45, durationSec: 0.85, volume: 0.22 },
    ],
    overlay: "none",
  },
  {
    id: "s8-crystal-totem",
    startSec: 12.8,
    durationSec: 1.42,
    footage: "footage/v10-fb-crystal-totem.mp4",
    framing: "cover",
    startFromSec: 0.72,
    playbackRate: 0.95,
    dim: 0.04,
    zoomFrom: 1.0,
    zoomAmount: 0.06,
    enterStyle: "zoom-punch",
    exitStyle: "whip-up",
    impactShake: true,
    sfx: "sfx/mc-explode.wav",
    sfxVolume: 0.22,
    extraSfx: [
      { src: "sfx/mc-totem.wav", delaySec: 0.65, durationSec: 1.35, volume: 0.18 },
      { src: "sfx/impact.wav", delaySec: 0.65, durationSec: 0.75, volume: 0.18 },
    ],
    overlay: "none",
  },
  {
    id: "s9-live-duel",
    startSec: 14.22,
    durationSec: 1.7,
    footage: "footage/v10-live-duel.mp4",
    framing: "gui-live",
    startFromSec: 1.15,
    playbackRate: 1.0,
    guiScaleWidth: 2140,
    guiCropHeight: 1000,
    guiShiftX: -95,
    zoomFrom: 1.0,
    zoomAmount: 0.03,
    focusAtSec: 0.4,
    focusScale: 1.05,
    focusOrigin: "64% 48%",
    enterStyle: "whip-up",
    exitStyle: "zoom-pull",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 5,
    preLapVolume: 0.22,
    sfx: "sfx/mc-click.wav",
    sfxVolume: 0.2,
    extraSfx: [{ src: "sfx/user-shutter.wav", delaySec: 0.42, durationSec: 0.6, volume: 0.18 }],
    overlay: "none",
  },
  {
    id: "s10-outro-cta",
    startSec: 15.92,
    durationSec: 2.0,
    footage: "footage/v10-fb-outro-crane.mp4",
    framing: "cover",
    startFromSec: 0.0,
    playbackRate: 1.0,
    blurPx: 16,
    dim: 0.22,
    zoomFrom: 1.02,
    zoomAmount: 0.05,
    enterStyle: "zoom-pull",
    exitStyle: "cut",
    preLapSfx: "sfx/user-riser.wav",
    preLapFrames: 24,
    preLapDurationFrames: 30,
    preLapVolume: 0.2,
    sfx: "sfx/chime.wav",
    sfxVolume: 0.24,
    extraSfx: [{ src: "sfx/user-pop.wav", delaySec: 0.08, durationSec: 0.45, volume: 0.2 }],
    overlay: "drive-blur-cta",
    ctaPrimary: "IP: CPVPNETWORK.NET",
    ctaSecondary: "PORT: 19132",
  },
];

interface LiveGuiLayerProps {
  footage: string;
  startFromSec: number;
  playbackRate: number;
  durationInFrames: number;
  zoomFrom: number;
  zoomAmount: number;
  focusAtSec?: number;
  focusScale?: number;
  focusOrigin?: string;
  guiShiftX: number;
  guiScaleWidth: number;
  guiCropHeight: number;
}

const LiveGuiLayer: React.FC<LiveGuiLayerProps> = ({
  footage,
  startFromSec,
  playbackRate,
  durationInFrames,
  zoomFrom,
  zoomAmount,
  focusAtSec,
  focusScale = 1.08,
  focusOrigin = "66% 50%",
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
      <AbsoluteFill style={{ filter: "blur(14px) brightness(0.45)" }}>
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

export const Video10Ad: React.FC<Video10AdProps> = ({
  audioPath = video10Script.audioPath,
  hasAudio = false,
  words = [],
  scenes = VIDEO_10_SCENES,
}) => {
  useBundledFonts();
  const { fps, durationInFrames } = useVideoConfig();
  const duckStart = Math.round(IMPACT_SILENCE_START_SEC * fps);
  const duckEnd = Math.round(IMPACT_SILENCE_END_SEC * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0810" }}>
      {hasAudio && audioPath ? <Audio src={staticFile(audioPath)} volume={0.92} /> : null}

      {/* Brand-new upbeat funk-breakbeat groove starting at its 15.0s drop, with pre-Totem impact duck */}
      <Audio
        src={staticFile(video10Script.bgmPath)}
        startFrom={Math.round(15.0 * fps)}
        volume={(f) => {
          const base = 0.15;
          if (f >= duckStart && f < duckEnd) {
            return 0.02;
          }
          if (f >= duckStart - 3 && f < duckStart) {
            return base * ((duckStart - f) / 3) + 0.02;
          }
          const fadeOutStart = Math.max(0, durationInFrames - 12);
          if (f >= fadeOutStart) {
            return Math.max(0, base * (1 - (f - fadeOutStart) / 12));
          }
          return base;
        }}
      />

      {scenes.map((scene, index) => {
        const isLast = index === scenes.length - 1;
        const from = Math.round(scene.startSec * fps);
        const baseDur = Math.max(20, Math.round(scene.durationSec * fps));
        const seqDur = isLast ? baseDur : baseDur + OVERLAP_FRAMES;

        const mediaNode =
          scene.framing === "gui-live" ? (
            <LiveGuiLayer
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
              guiScaleWidth={scene.guiScaleWidth ?? 2360}
              guiCropHeight={scene.guiCropHeight ?? 1000}
            />
          ) : (
            <BackdropLayer
              footage={scene.footage}
              mediaType="video"
              startFromSec={scene.startFromSec ?? 0}
              playbackRate={scene.playbackRate ?? 1.0}
              filter={scene.filter}
              flipX={scene.flipX ?? false}
              blurPx={scene.overlay === "drive-blur-cta" ? 0 : (scene.blurPx ?? 0)}
              dim={scene.dim ?? 0.08}
              zoomFrom={scene.zoomFrom ?? 1}
              zoomAmount={scene.zoomAmount ?? 0.04}
              objectPosition={scene.objectPosition ?? "center center"}
            />
          );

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
                exitStyle={isLast ? "cut" : (scene.exitStyle ?? "whip-left")}
                overlapFrames={OVERLAP_FRAMES}
                impactShake={scene.impactShake ?? false}
              >
                <IntroDropZoom enabled={scene.introDropZoom ?? false}>
                  {scene.overlay === "drive-blur-cta" ? (
                    <RadialWarpBlurEntry blurPx={scene.blurPx ?? 16} rampFrames={14}>
                      {mediaNode}
                    </RadialWarpBlurEntry>
                  ) : (
                    mediaNode
                  )}

                  {scene.overlay === "center-logo" ? (
                    <CenterLogoSmash
                      startSec={scene.logoStartSec ?? 0.02}
                      endSec={scene.logoEndSec ?? 1.22}
                      width={680}
                    />
                  ) : null}

                  {scene.overlay === "drive-blur-cta" ? (
                    <CleanCtaOverlay
                      variant="drive-blur"
                      primary={scene.ctaPrimary ?? "IP: CPVPNETWORK.NET"}
                      secondary={scene.ctaSecondary ?? "PORT: 19132"}
                      showPrimaryAfterSec={0.1}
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

      <ImpactFlashOverlay triggerSec={IMPACT_TRIGGER_SEC} durationFrames={6} peakOpacity={0.62} />

      {words.length > 0 ? (
        <WordCaptions
          words={words}
          mode="reference-center"
          hideWindows={[{ startSec: LOGO_HIDE_START, endSec: LOGO_HIDE_END }]}
          hideAfterSec={CTA_START_SEC}
        />
      ) : null}
    </AbsoluteFill>
  );
};
