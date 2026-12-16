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
import video06Script from "../config/video-06-script.json";
import { BackdropLayer } from "../components/BackdropLayer";
import { CleanCtaOverlay } from "../components/CleanCtaOverlay";
import { SceneTransition, TransitionStyle, useSequenceDuration } from "../components/SceneTransition";
import { WordCaptions } from "../components/WordCaptions";

export interface Video06ExtraSfx {
  src: string;
  delaySec: number;
  volume?: number;
}

export interface Video06SceneConfig {
  id: string;
  startSec: number;
  durationSec: number;
  footage: string;
  framing: "cover" | "gui-live";
  startFromSec?: number;
  playbackRate?: number;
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
  extraSfx?: Video06ExtraSfx[];
  overlay?: "none" | "transparent-logo" | "drive-blur-cta";
  logoStartSec?: number;
  logoEndSec?: number;
  ctaPrimary?: string;
  ctaSecondary?: string;
}

export interface Video06AdProps {
  audioPath?: string;
  hasAudio?: boolean;
  words?: WordTiming[];
  scenes?: Video06SceneConfig[];
}

const BRAND_LOGO_PAUSE_WINDOW = { startSec: 3.1, endSec: 4.13 };
const CTA_START_SEC = 17.16;
const IMPACT_SILENCE_START_SEC = 16.2;
const IMPACT_SILENCE_END_SEC = 16.4;

/**
 * 13-beat 100%-live 60fps Shorts ad rebuilt around real OBS mouse & gameplay footage:
 * `/kit` hover & claim -> inventory gear inspect -> Spawn RTP Globe -> Overworld GUI hover & click ->
 * Diamond Sword bamboo farm slice -> `/sell` deposit + live `+$4.86K` popup -> Netherite & Crystal PvP climax -> blur IP/Port CTA.
 */
export const VIDEO_06_SCENES: Video06SceneConfig[] = [
  {
    id: "day1-cave-hook",
    startSec: 0.0,
    durationSec: 2.08,
    footage: "footage/v2-shot-4.mp4",
    framing: "cover",
    startFromSec: 0.25,
    playbackRate: 1.0,
    dim: 0.08,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    sfx: "sfx/user-pop.wav",
    sfxVolume: 0.4,
    overlay: "none",
  },
  {
    id: "brand-orbit",
    startSec: 2.08,
    durationSec: 2.22,
    footage: "footage/v2-shot-3.mp4",
    framing: "cover",
    startFromSec: 0.2,
    playbackRate: 1.0,
    dim: 0.1,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "whip",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 8,
    preLapVolume: 0.3,
    extraSfx: [{ src: "sfx/user-pop.wav", delaySec: 1.02, volume: 0.42 }],
    overlay: "transparent-logo",
    logoStartSec: 1.02,
    logoEndSec: 2.05,
  },
  {
    id: "zero-fighting-sprint",
    startSec: 4.3,
    durationSec: 0.98,
    footage: "footage/v2-shot-6.mp4",
    framing: "cover",
    startFromSec: 0.25,
    playbackRate: 1.0,
    dim: 0.08,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "whip",
    sfx: "sfx/mc-levelup.wav",
    sfxVolume: 0.34,
    overlay: "none",
  },
  {
    id: "live-kit-hover-claim",
    startSec: 5.28,
    durationSec: 1.94,
    footage: "footage/v6-live-kit-claim.mp4",
    framing: "gui-live",
    startFromSec: 0.35,
    playbackRate: 1.0,
    guiShiftX: -72,
    guiScaleWidth: 2420,
    guiCropHeight: 1180,
    zoomFrom: 1.0,
    zoomAmount: 0.03,
    transition: "whip",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 8,
    preLapVolume: 0.28,
    sfx: "sfx/user-shutter.wav",
    sfxVolume: 0.36,
    extraSfx: [{ src: "sfx/mc-click.wav", delaySec: 1.45, volume: 0.42 }],
    overlay: "none",
  },
  {
    id: "live-kit-inventory",
    startSec: 7.22,
    durationSec: 1.1,
    footage: "footage/v6-live-kit-claim.mp4",
    framing: "gui-live",
    startFromSec: 3.35,
    playbackRate: 1.0,
    guiShiftX: -20,
    guiScaleWidth: 2420,
    guiCropHeight: 1180,
    zoomFrom: 1.0,
    zoomAmount: 0.03,
    transition: "cut",
    sfx: "sfx/user-pop.wav",
    sfxVolume: 0.4,
    overlay: "none",
  },
  {
    id: "live-rtp-globe",
    startSec: 8.32,
    durationSec: 1.03,
    footage: "footage/v6-live-rtp-overworld.mp4",
    framing: "cover",
    startFromSec: 0.0,
    playbackRate: 1.0,
    dim: 0.06,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "whip",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 6,
    preLapVolume: 0.28,
    sfx: "sfx/mc-click.wav",
    sfxVolume: 0.42,
    overlay: "none",
  },
  {
    id: "live-rtp-overworld-gui",
    startSec: 9.35,
    durationSec: 1.67,
    footage: "footage/v6-live-rtp-overworld.mp4",
    framing: "gui-live",
    startFromSec: 0.9,
    playbackRate: 1.0,
    guiShiftX: -65,
    guiScaleWidth: 2420,
    guiCropHeight: 1180,
    zoomFrom: 1.0,
    zoomAmount: 0.03,
    transition: "cut",
    extraSfx: [{ src: "sfx/mc-click.wav", delaySec: 0.95, volume: 0.42 }],
    overlay: "none",
  },
  {
    id: "live-sword-slice-bamboo",
    startSec: 11.02,
    durationSec: 2.06,
    footage: "footage/v6-live-break-bamboo.mp4",
    framing: "cover",
    startFromSec: 0.35,
    playbackRate: 1.0,
    objectPosition: "62% 50%",
    dim: 0.05,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "slam",
    sfx: "sfx/user-anvil.wav",
    sfxVolume: 0.36,
    extraSfx: [{ src: "sfx/user-pop.wav", delaySec: 1.1, volume: 0.42 }],
    overlay: "none",
  },
  {
    id: "live-sell-deposit",
    startSec: 13.08,
    durationSec: 0.96,
    footage: "footage/v6-live-sell.mp4",
    framing: "gui-live",
    startFromSec: 0.45,
    playbackRate: 1.0,
    guiShiftX: 0,
    guiScaleWidth: 2420,
    guiCropHeight: 1180,
    zoomFrom: 1.0,
    zoomAmount: 0.03,
    transition: "whip",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 6,
    preLapVolume: 0.28,
    sfx: "sfx/mc-click.wav",
    sfxVolume: 0.42,
    extraSfx: [{ src: "sfx/user-typing.wav", delaySec: 0.32, volume: 0.28 }],
    overlay: "none",
  },
  {
    id: "live-sell-cash-popup",
    startSec: 14.04,
    durationSec: 1.06,
    footage: "footage/v6-live-sell.mp4",
    framing: "cover",
    startFromSec: 4.1,
    playbackRate: 1.0,
    objectPosition: "52% 50%",
    dim: 0.05,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "slam",
    sfx: "sfx/mc-levelup.wav",
    sfxVolume: 0.42,
    extraSfx: [{ src: "sfx/user-pop.wav", delaySec: 0.25, volume: 0.4 }],
    overlay: "none",
  },
  {
    id: "netherite-glowup",
    startSec: 15.1,
    durationSec: 0.82,
    footage: "footage/v2-shot-2.mp4",
    framing: "cover",
    startFromSec: 0.4,
    playbackRate: 1.0,
    dim: 0.08,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "whip",
    sfx: "sfx/user-pop.wav",
    sfxVolume: 0.38,
    overlay: "none",
  },
  {
    id: "crystal-pvp-climax",
    startSec: 15.92,
    durationSec: 1.24,
    footage: "footage/v2-shot-5.mp4",
    framing: "cover",
    startFromSec: 0.32,
    playbackRate: 1.0,
    dim: 0.08,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "flash",
    flashColor: "#FFE28A",
    preLapSfx: "sfx/user-riser.wav",
    preLapFrames: 42,
    preLapDurationFrames: 75,
    preLapVolume: 0.28,
    sfx: "sfx/whoosh.wav",
    sfxVolume: 0.32,
    extraSfx: [{ src: "sfx/impact.wav", delaySec: 0.48, volume: 0.46 }],
    overlay: "none",
  },
  {
    id: "blur-ip-cta",
    startSec: CTA_START_SEC,
    durationSec: 1.56,
    footage: "footage/v2-shot-8.mp4",
    framing: "cover",
    startFromSec: 0.5,
    playbackRate: 1.0,
    blurPx: 10,
    dim: 0.24,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "whip",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 8,
    preLapVolume: 0.28,
    sfx: "sfx/chime.wav",
    sfxVolume: 0.42,
    overlay: "drive-blur-cta",
    ctaPrimary: "IP: CPVPNETWORK.NET",
    ctaSecondary: "PORT: 19132",
  },
];

/**
 * Renders live 1920x1080 GUI & tooltip video unclipped over a darkened blurred live backdrop
 * so moving cursors and wide hover tooltips fit cleanly inside 1080x1920.
 */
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

const TimedLogoPop: React.FC<{ startSec: number; endSec: number }> = ({ startSec, endSec }) => {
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
  const scale = interpolate(pop, [0, 1], [0.78, 1]);
  const opacity = Math.min(1, activeFrame / 4);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      <Img
        src={BRAND.assets.logo}
        style={{
          width: 660,
          height: "auto",
          transform: `scale(${scale})`,
          opacity,
          filter: "drop-shadow(0 14px 36px rgba(0,0,0,0.72))",
        }}
      />
    </AbsoluteFill>
  );
};

export const Video06Ad: React.FC<Video06AdProps> = ({
  audioPath = video06Script.audioPath,
  hasAudio = false,
  words = [],
  scenes = VIDEO_06_SCENES,
}) => {
  useBundledFonts();
  const { fps, durationInFrames } = useVideoConfig();
  const silenceStartFrame = Math.round(IMPACT_SILENCE_START_SEC * fps);
  const silenceEndFrame = Math.round(IMPACT_SILENCE_END_SEC * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0810" }}>
      {hasAudio && audioPath ? <Audio src={staticFile(audioPath)} volume={1.34} /> : null}

      {/* Uncopyrighted Gossip Talk beat starting at its 10.8s groove drop, with 200ms impact cut */}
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
          const fadeOutStart = Math.max(0, durationInFrames - 18);
          if (f >= fadeOutStart) {
            return Math.max(0, base * (1 - (f - fadeOutStart) / 18));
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
                <Audio
                  src={staticFile(scene.preLapSfx)}
                  volume={scene.preLapVolume ?? 0.3}
                />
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
                    guiShiftX={scene.guiShiftX ?? -65}
                    guiScaleWidth={scene.guiScaleWidth ?? 2420}
                    guiCropHeight={scene.guiCropHeight ?? 1180}
                  />
                ) : (
                  <BackdropLayer
                    footage={scene.footage}
                    mediaType="video"
                    startFromSec={scene.startFromSec ?? 0}
                    playbackRate={scene.playbackRate ?? 1.0}
                    flipX={scene.flipX ?? false}
                    blurPx={scene.blurPx ?? 0}
                    dim={scene.dim ?? 0.08}
                    zoomFrom={scene.zoomFrom ?? 1}
                    zoomAmount={scene.zoomAmount ?? 0.04}
                    objectPosition={scene.objectPosition ?? "center center"}
                  />
                )}

                {scene.overlay === "transparent-logo" ? (
                  <TimedLogoPop
                    startSec={scene.logoStartSec ?? 1.02}
                    endSec={scene.logoEndSec ?? 2.05}
                  />
                ) : null}

                {scene.overlay === "drive-blur-cta" ? (
                  <CleanCtaOverlay
                    variant="drive-blur"
                    primary={scene.ctaPrimary ?? "IP: CPVPNETWORK.NET"}
                    secondary={scene.ctaSecondary ?? "PORT: 19132"}
                    showPrimaryAfterSec={0}
                  />
                ) : null}
              </SceneTransition>

              {scene.sfx ? (
                <Audio src={staticFile(scene.sfx)} volume={scene.sfxVolume ?? 0.38} />
              ) : null}
            </Sequence>

            {scene.extraSfx?.map((fx, idx) => (
              <Sequence
                key={`${scene.id}-extra-${idx}`}
                from={from + Math.round(fx.delaySec * fps)}
                durationInFrames={96}
              >
                <Audio src={staticFile(fx.src)} volume={fx.volume ?? 0.38} />
              </Sequence>
            ))}
          </React.Fragment>
        );
      })}

      {words.length > 0 ? (
        <WordCaptions
          words={words}
          mode="reference-center"
          hideWindows={[BRAND_LOGO_PAUSE_WINDOW]}
          hideAfterSec={CTA_START_SEC}
        />
      ) : null}
    </AbsoluteFill>
  );
};
