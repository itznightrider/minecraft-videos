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
import { REFERENCE_FONT_FAMILY } from "../config/fonts";
import { useBundledFonts } from "../config/fonts";
import video07Script from "../config/video-07-script.json";
import { BackdropLayer } from "../components/BackdropLayer";
import { CleanCtaOverlay } from "../components/CleanCtaOverlay";
import { SceneTransition, TransitionStyle, useSequenceDuration } from "../components/SceneTransition";
import { WordCaptions } from "../components/WordCaptions";

export interface Video07ExtraSfx {
  src: string;
  delaySec: number;
  durationSec?: number;
  volume?: number;
}

export interface Video07SceneConfig {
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
  extraSfx?: Video07ExtraSfx[];
  overlay?: "none" | "top-logo" | "typewriter-ip" | "drive-blur-cta";
  logoStartSec?: number;
  logoEndSec?: number;
  typeText?: string;
  typeStartSec?: number;
  typeEndSec?: number;
  snapFlashSec?: number;
  ctaPrimary?: string;
  ctaSecondary?: string;
}

export interface Video07AdProps {
  audioPath?: string;
  hasAudio?: boolean;
  words?: WordTiming[];
  scenes?: Video07SceneConfig[];
}

const IP_TYPE_CAPTION_HIDE = { startSec: 6.72, endSec: 8.05 };
const CTA_START_SEC = 13.7;
const IMPACT_SILENCE_START_SEC = 12.95;
const IMPACT_SILENCE_END_SEC = 13.15;

/**
 * Video 07 ("How to Join in 10 Seconds — Java & Bedrock Port 19132"):
 * Live 60fps Title -> Multiplayer flow, synced keyboard typing + camera-shutter IP snap,
 * live /kit claim, Sword Bamboo Jungle insta-slice, live /sell +$4.86K pop,
 * Crystal PvP climax with 200ms impact silence, and mandatory IP + Port blur outro.
 */
export const VIDEO_07_SCENES: Video07SceneConfig[] = [
  {
    id: "spawn-hook",
    startSec: 0.0,
    durationSec: 2.5,
    footage: "footage/v2-shot-3.mp4",
    framing: "cover",
    startFromSec: 0.25,
    playbackRate: 1.0,
    dim: 0.08,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    sfx: "sfx/user-pop.wav",
    sfxVolume: 0.38,
    overlay: "top-logo",
    logoStartSec: 0.72,
    logoEndSec: 1.98,
  },
  {
    id: "crystal-pvp-hook",
    startSec: 2.5,
    durationSec: 1.99,
    footage: "footage/v2-shot-2.mp4",
    framing: "cover",
    startFromSec: 0.35,
    playbackRate: 1.0,
    dim: 0.08,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "whip",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 8,
    preLapVolume: 0.24,
    sfx: "sfx/user-pop.wav",
    sfxVolume: 0.32,
    overlay: "none",
  },
  {
    id: "live-multiplayer-open",
    startSec: 4.49,
    durationSec: 2.0,
    footage: "footage/v7-live-multiplayer.mp4",
    framing: "gui-live",
    startFromSec: 0.55,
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
    sfxVolume: 0.4,
    extraSfx: [{ src: "sfx/mc-click.wav", delaySec: 1.38, durationSec: 0.55, volume: 0.42 }],
    overlay: "none",
  },
  {
    id: "live-type-cpvp-ip",
    startSec: 6.49,
    durationSec: 1.91,
    footage: "footage/v7-live-multiplayer.mp4",
    framing: "gui-live",
    startFromSec: 2.55,
    playbackRate: 1.0,
    guiShiftX: 0,
    guiScaleWidth: 2420,
    guiCropHeight: 1180,
    zoomFrom: 1.0,
    zoomAmount: 0.03,
    transition: "cut",
    extraSfx: [
      { src: "sfx/user-typing.wav", delaySec: 0.16, durationSec: 1.15, volume: 0.3 },
      { src: "sfx/user-shutter.wav", delaySec: 1.36, durationSec: 0.42, volume: 0.36 },
    ],
    overlay: "typewriter-ip",
    typeText: "cpvpnetwork.net",
    typeStartSec: 0.18,
    typeEndSec: 1.32,
    snapFlashSec: 1.36,
  },
  {
    id: "live-join-spawn",
    startSec: 8.4,
    durationSec: 0.88,
    footage: "footage/v2-shot-6.mp4",
    framing: "cover",
    startFromSec: 0.25,
    playbackRate: 1.0,
    dim: 0.06,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "whip",
    sfx: "sfx/mc-click.wav",
    sfxVolume: 0.42,
    extraSfx: [{ src: "sfx/user-pop.wav", delaySec: 0.26, durationSec: 0.65, volume: 0.38 }],
    overlay: "none",
  },
  {
    id: "live-kit-hover-claim",
    startSec: 9.28,
    durationSec: 1.32,
    footage: "footage/v6-live-kit-claim.mp4",
    framing: "gui-live",
    startFromSec: 0.45,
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
    extraSfx: [
      { src: "sfx/mc-click.wav", delaySec: 0.62, durationSec: 0.6, volume: 0.42 },
      { src: "sfx/mc-levelup.wav", delaySec: 0.92, durationSec: 0.85, volume: 0.32 },
    ],
    overlay: "none",
  },
  {
    id: "live-sword-bamboo",
    startSec: 10.6,
    durationSec: 1.15,
    footage: "footage/v6-live-break-bamboo.mp4",
    framing: "cover",
    startFromSec: 0.45,
    playbackRate: 1.0,
    objectPosition: "62% 50%",
    dim: 0.05,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "slam",
    sfx: "sfx/user-anvil.wav",
    sfxVolume: 0.34,
    overlay: "none",
  },
  {
    id: "live-sell-cash",
    startSec: 11.75,
    durationSec: 0.85,
    footage: "footage/v6-live-sell.mp4",
    framing: "cover",
    startFromSec: 4.1,
    playbackRate: 1.0,
    objectPosition: "52% 50%",
    dim: 0.05,
    zoomFrom: 1.04,
    zoomAmount: 0.04,
    transition: "slam",
    sfx: "sfx/mc-levelup.wav",
    sfxVolume: 0.35,
    extraSfx: [{ src: "sfx/user-pop.wav", delaySec: 0.2, durationSec: 0.6, volume: 0.3 }],
    overlay: "none",
  },
  {
    id: "crystal-pvp-payoff",
    startSec: 12.6,
    durationSec: 1.1,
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
    preLapFrames: 40,
    preLapDurationFrames: 70,
    preLapVolume: 0.22,
    sfx: "sfx/whoosh.wav",
    sfxVolume: 0.26,
    extraSfx: [{ src: "sfx/impact.wav", delaySec: 0.55, durationSec: 0.75, volume: 0.36 }],
    overlay: "none",
  },
  {
    id: "blur-ip-cta",
    startSec: CTA_START_SEC,
    durationSec: 1.9,
    footage: "footage/v2-shot-3.mp4",
    framing: "cover",
    startFromSec: 0.55,
    playbackRate: 1.0,
    blurPx: 12,
    dim: 0.3,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "whip",
    preLapSfx: "sfx/whoosh.wav",
    preLapFrames: 8,
    preLapVolume: 0.28,
    sfx: "sfx/user-pop.wav",
    sfxVolume: 0.38,
    extraSfx: [{ src: "sfx/chime.wav", delaySec: 0.12, durationSec: 0.9, volume: 0.34 }],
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

const TypewriterIpOverlay: React.FC<{
  text: string;
  startSec: number;
  endSec: number;
  snapFlashSec: number;
}> = ({ text, startSec, endSec, snapFlashSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  if (sec < startSec) return null;

  const progress = interpolate(sec, [startSec, endSec], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const visibleChars = Math.max(1, Math.round(progress * text.length));
  const typed = text.slice(0, visibleChars);
  const completed = sec >= snapFlashSec;
  const snapFrames = Math.max(0, frame - Math.round(snapFlashSec * fps));
  const flashOpacity =
    completed && snapFrames < 8 ? interpolate(snapFrames, [0, 8], [0.55, 0]) : 0;

  return (
    <>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontFamily: REFERENCE_FONT_FAMILY,
            fontWeight: 800,
            fontSize: 70,
            color: completed ? "#22C55E" : "#FFFFFF",
            WebkitTextStroke: "10px #000000",
            paintOrder: "stroke fill",
            textShadow: "0 8px 20px rgba(0,0,0,0.88)",
            letterSpacing: "0.01em",
          }}
        >
          {typed}
          {!completed ? <span style={{ color: "#FACC15" }}>|</span> : null}
        </div>
      </AbsoluteFill>
      {flashOpacity > 0 ? (
        <AbsoluteFill
          style={{
            backgroundColor: `rgba(255,255,255,${flashOpacity})`,
            pointerEvents: "none",
          }}
        />
      ) : null}
    </>
  );
};

export const Video07Ad: React.FC<Video07AdProps> = ({
  audioPath = video07Script.audioPath,
  hasAudio = false,
  words = [],
  scenes = VIDEO_07_SCENES,
}) => {
  useBundledFonts();
  const { fps, durationInFrames } = useVideoConfig();
  const silenceStartFrame = Math.round(IMPACT_SILENCE_START_SEC * fps);
  const silenceEndFrame = Math.round(IMPACT_SILENCE_END_SEC * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0810" }}>
      {hasAudio && audioPath ? <Audio src={staticFile(audioPath)} volume={1.18} /> : null}

      {/* Uncopyrighted Infraction rock beat starting cleanly at its 7.8s groove drop, with 200ms impact cut */}
      <Audio
        src={staticFile("audio/bgm-infraction-rock.mp3")}
        startFrom={Math.round(7.8 * fps)}
        volume={(f) => {
          const base = 0.14;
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
                <Audio src={staticFile(scene.preLapSfx)} volume={scene.preLapVolume ?? 0.3} />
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
                    startSec={scene.logoStartSec ?? 0.72}
                    endSec={scene.logoEndSec ?? 1.98}
                  />
                ) : null}

                {scene.overlay === "typewriter-ip" ? (
                  <TypewriterIpOverlay
                    text={scene.typeText ?? "cpvpnetwork.net"}
                    startSec={scene.typeStartSec ?? 0.24}
                    endSec={scene.typeEndSec ?? 1.46}
                    snapFlashSec={scene.snapFlashSec ?? 1.5}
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
                durationInFrames={fx.durationSec ? Math.round(fx.durationSec * fps) : 96}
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
          hideWindows={[IP_TYPE_CAPTION_HIDE]}
          hideAfterSec={CTA_START_SEC}
        />
      ) : null}
    </AbsoluteFill>
  );
};
