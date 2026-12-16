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
import video05Script from "../config/video-05-script.json";
import { BackdropLayer } from "../components/BackdropLayer";
import { CleanCtaOverlay } from "../components/CleanCtaOverlay";
import { MinecraftGuiScene } from "../components/MinecraftGuiScene";
import { SceneTransition, TransitionStyle } from "../components/SceneTransition";
import { WordCaptions } from "../components/WordCaptions";

export interface Video05SceneConfig {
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
  useCustomGuiCrop?: boolean;
  transition?: TransitionStyle | "cut";
  flashColor?: string;
  sfx?: string;
  sfxVolume?: number;
  preLapSfx?: "whoosh" | "riser";
  preLapFrames?: number;
  overlay?: "none" | "transparent-logo" | "drive-blur-cta";
  logoStartSec?: number;
  logoEndSec?: number;
  ctaPrimary?: string;
  ctaSecondary?: string;
}

export interface Video05AdProps {
  audioPath?: string;
  hasAudio?: boolean;
  words?: WordTiming[];
  scenes?: Video05SceneConfig[];
}

const BRAND_LOGO_PAUSE_WINDOW = { startSec: 0.9, endSec: 1.82 };
const CTA_START_SEC = 19.06;

/**
 * 10-beat Day-1 Starter Guide ("/kit -> /daily -> /rtp -> Bamboo Farm -> /shop")
 * powered by Gemini 3.8 Flash TTS (`Puck`, 20.614s), user's uncopyrighted Infraction rock BGM
 * (starting at its 7.8s main beat drop), real Minecraft SFX, and clean <OffthreadVideo> 60fps visuals.
 */
export const VIDEO_05_SCENES: Video05SceneConfig[] = [
  {
    id: "brand-starter-hook",
    startSec: 0.0,
    durationSec: 2.86,
    footage: "footage/v2-shot-3.mp4",
    mediaType: "video",
    startFromSec: 0.2,
    playbackRate: 1.0,
    flipX: false,
    blurPx: 0,
    dim: 0.1,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    sfx: "sfx/pop.wav",
    sfxVolume: 0.46,
    overlay: "transparent-logo",
    logoStartSec: 0.9,
    logoEndSec: 1.82,
  },
  {
    id: "five-minutes-urgency",
    startSec: 2.86,
    durationSec: 2.04,
    footage: "footage/v2-shot-6.mp4",
    mediaType: "video",
    startFromSec: 0.1,
    playbackRate: 1.0,
    flipX: false,
    blurPx: 0,
    dim: 0.08,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    preLapSfx: "whoosh",
    preLapFrames: 6,
    sfx: "sfx/whoosh.wav",
    sfxVolume: 0.36,
    overlay: "none",
  },
  {
    id: "kit-gear-proof",
    startSec: 4.9,
    durationSec: 2.1,
    footage: "footage/v2-gui-kits.png",
    mediaType: "image",
    backdropFootage: "footage/v2-shot-2.mp4",
    backdropStartSec: 0.2,
    backdropFlipX: false,
    useCustomGuiCrop: false,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    preLapSfx: "whoosh",
    preLapFrames: 6,
    sfx: "sfx/mc-click.wav",
    sfxVolume: 0.45,
    overlay: "none",
  },
  {
    id: "daily-rewards-proof",
    startSec: 7.0,
    durationSec: 2.1,
    footage: "footage/v5-gui-daily.png",
    mediaType: "image",
    backdropFootage: "footage/v2-shot-1.mp4",
    backdropStartSec: 0.1,
    backdropFlipX: false,
    useCustomGuiCrop: true,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    preLapSfx: "whoosh",
    preLapFrames: 6,
    sfx: "sfx/mc-levelup.wav",
    sfxVolume: 0.42,
    overlay: "none",
  },
  {
    id: "rtp-gui-proof",
    startSec: 9.1,
    durationSec: 1.35,
    footage: "footage/v5-gui-rtp.png",
    mediaType: "image",
    backdropFootage: "footage/v2-shot-4.mp4",
    backdropStartSec: 0.0,
    backdropFlipX: false,
    useCustomGuiCrop: true,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    preLapSfx: "whoosh",
    preLapFrames: 5,
    sfx: "sfx/mc-click.wav",
    sfxVolume: 0.45,
    overlay: "none",
  },
  {
    id: "wild-forest-arrival",
    startSec: 10.45,
    durationSec: 1.3,
    footage: "footage/v2-shot-4.mp4",
    mediaType: "video",
    startFromSec: 0.0,
    playbackRate: 1.0,
    flipX: false,
    blurPx: 0,
    dim: 0.06,
    zoomFrom: 1.0,
    zoomAmount: 0.05,
    transition: "cut",
    sfx: "sfx/whoosh.wav",
    sfxVolume: 0.36,
    overlay: "none",
  },
  {
    id: "bamboo-buy-build",
    startSec: 11.75,
    durationSec: 1.23,
    footage: "footage/v5-gui-buy-bamboo.png",
    mediaType: "image",
    backdropFootage: "footage/v2-shot-4.mp4",
    backdropStartSec: 0.8,
    backdropFlipX: false,
    useCustomGuiCrop: true,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    preLapSfx: "whoosh",
    preLapFrames: 5,
    sfx: "sfx/mc-click.wav",
    sfxVolume: 0.45,
    overlay: "none",
  },
  {
    id: "bamboo-farm-grow",
    startSec: 12.98,
    durationSec: 1.32,
    footage: "footage/v5-bamboo-farm.png",
    mediaType: "image",
    blurPx: 0,
    dim: 0.05,
    zoomFrom: 1.55,
    zoomAmount: 0.14,
    objectPosition: "42% 56%",
    transition: "cut",
    preLapSfx: "riser",
    preLapFrames: 6,
    sfx: "sfx/mc-levelup.wav",
    sfxVolume: 0.4,
    overlay: "none",
  },
  {
    id: "shop-sell-proof",
    startSec: 14.3,
    durationSec: 1.8,
    footage: "footage/v5-gui-shop-farm.png",
    mediaType: "image",
    backdropFootage: "footage/v2-shot-7.mp4",
    backdropStartSec: 0.2,
    backdropFlipX: true,
    useCustomGuiCrop: true,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    preLapSfx: "whoosh",
    preLapFrames: 5,
    sfx: "sfx/mc-click.wav",
    sfxVolume: 0.45,
    overlay: "none",
  },
  {
    id: "prints-money-payoff",
    startSec: 16.1,
    durationSec: 2.96,
    footage: "footage/v2-shot-2.mp4",
    mediaType: "video",
    startFromSec: 0.15,
    playbackRate: 1.0,
    flipX: false,
    blurPx: 0,
    dim: 0.08,
    zoomFrom: 1.0,
    zoomAmount: 0.05,
    transition: "cut",
    preLapSfx: "whoosh",
    preLapFrames: 6,
    sfx: "sfx/pop.wav",
    sfxVolume: 0.48,
    overlay: "none",
  },
  {
    id: "blur-ip-cta",
    startSec: CTA_START_SEC,
    durationSec: 1.74,
    footage: "footage/v2-shot-8.mp4",
    mediaType: "video",
    startFromSec: 0.4,
    playbackRate: 1.0,
    flipX: false,
    blurPx: 10,
    dim: 0.24,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    preLapSfx: "whoosh",
    preLapFrames: 6,
    sfx: "sfx/chime.wav",
    sfxVolume: 0.46,
    overlay: "drive-blur-cta",
    ctaPrimary: "IP: CPVPNETWORK.NET",
    ctaSecondary: "PORT: 19132",
  },
];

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

export const Video05Ad: React.FC<Video05AdProps> = ({
  audioPath = video05Script.audioPath,
  hasAudio = false,
  words = [],
  scenes = VIDEO_05_SCENES,
}) => {
  useBundledFonts();
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0810" }}>
      {hasAudio && audioPath ? <Audio src={staticFile(audioPath)} volume={1.34} /> : null}

      {/* User's uncopyrighted Infraction rock beat starting right at the 7.8s main beat drop */}
      <Audio
        src={staticFile("audio/bgm-infraction-rock.mp3")}
        startFrom={Math.round(7.8 * fps)}
        volume={(f) => {
          const base = 0.17;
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
        const isGuiOverlay = scene.mediaType === "image" && Boolean(scene.backdropFootage);

        return (
          <React.Fragment key={scene.id}>
            {scene.preLapSfx && scene.preLapFrames ? (
              <Sequence
                from={Math.max(0, from - scene.preLapFrames)}
                durationInFrames={24}
              >
                <Audio
                  src={staticFile(`sfx/${scene.preLapSfx}.wav`)}
                  volume={scene.preLapSfx === "riser" ? 0.32 : 0.34}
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
                    backdropStartSec={scene.backdropStartSec ?? 0.2}
                    backdropFlipX={scene.backdropFlipX ?? false}
                    showCursor={false}
                    zoomFrom={scene.zoomFrom ?? 1.0}
                    zoomTo={(scene.zoomFrom ?? 1.0) + (scene.zoomAmount ?? 0.04)}
                    imgWidth={scene.useCustomGuiCrop ? 2424 : 2727}
                    imgHeight={scene.useCustomGuiCrop ? 1364 : 1433}
                    cropWidth={1080}
                    cropHeight={scene.useCustomGuiCrop ? 948 : undefined}
                  />
                ) : (
                  <BackdropLayer
                    footage={scene.footage}
                    mediaType={scene.mediaType}
                    startFromSec={scene.startFromSec ?? 0}
                    playbackRate={scene.playbackRate ?? 1}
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
                    startSec={scene.logoStartSec ?? 0.9}
                    endSec={scene.logoEndSec ?? 1.82}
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
                <Audio src={staticFile(scene.sfx)} volume={scene.sfxVolume ?? 0.44} />
              ) : null}
            </Sequence>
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
