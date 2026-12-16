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
import video04Script from "../config/video-04-script.json";
import { BackdropLayer } from "../components/BackdropLayer";
import { CleanCtaOverlay } from "../components/CleanCtaOverlay";
import { MinecraftGuiScene } from "../components/MinecraftGuiScene";
import { OneFrameFlash } from "../components/MotionEffects";
import { SceneTransition, TransitionStyle } from "../components/SceneTransition";
import { WordCaptions } from "../components/WordCaptions";

export interface Video04SceneConfig {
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
  backdropFootage?: string;
  backdropStartSec?: number;
  backdropFlipX?: boolean;
  transition?: TransitionStyle | "cut";
  flashColor?: string;
  sfx?: keyof typeof BRAND.sfx | "snap" | "drag" | "riser" | "bassdrop";
  sfxVolume?: number;
  preLapSfx?: "whoosh" | "riser";
  preLapFrames?: number;
  overlay?: "none" | "transparent-logo" | "drive-blur-cta";
  logoDelaySec?: number;
  detonationOffsetSec?: number;
  ctaPrimary?: string;
  ctaSecondary?: string;
}

export interface Video04AdProps {
  audioPath?: string;
  hasAudio?: boolean;
  words?: WordTiming[];
  scenes?: Video04SceneConfig[];
}

const BRAND_LOGO_PAUSE_WINDOW = { startSec: 3.778, endSec: 4.96 };
const CTA_START_SEC = 17.12;

/**
 * 10-beat deadpan ironic comedy timeline ("Minecraft's Most Family-Friendly Server")
 * at 60fps with `<OffthreadVideo>` and `playbackRate: 1.0` across all video clips.
 * Zero pulsating (`beatPulse: false`, `exitZoom: false`), zero fake CSS boxes/cursors,
 * caption-free centered logo pop (`3.778-4.96s`), 200ms Impact Silence on crystal boom,
 * and stacked 2-line blurred CTA (`IP: CPVPNETWORK.NET` / `PORT: 19132`).
 */
export const VIDEO_04_SCENES: Video04SceneConfig[] = [
  {
    id: "wholesome-hook",
    startSec: 0.0,
    durationSec: 2.5,
    footage: "footage/v2-shot-1.mp4",
    mediaType: "video",
    startFromSec: 0.0,
    playbackRate: 1.0,
    flipX: false,
    blurPx: 0,
    dim: 0.06,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    sfx: "pop",
    sfxVolume: 0.5,
    overlay: "none",
  },
  {
    id: "brand-logo-smash",
    startSec: 2.5,
    durationSec: 2.46,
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
    preLapFrames: 6,
    sfx: "pop",
    sfxVolume: 0.52,
    overlay: "transparent-logo",
    logoDelaySec: 1.278,
  },
  {
    id: "cozy-snow-builds",
    startSec: 4.96,
    durationSec: 1.42,
    footage: "footage/v2-shot-7.mp4",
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
    sfx: "whoosh",
    sfxVolume: 0.4,
    overlay: "none",
  },
  {
    id: "free-netherite-kit",
    startSec: 6.38,
    durationSec: 1.09,
    footage: "footage/v2-shot-2.mp4",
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
    preLapFrames: 5,
    sfx: "click",
    sfxVolume: 0.48,
    overlay: "none",
  },
  {
    id: "welcoming-players",
    startSec: 7.47,
    durationSec: 1.53,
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
    preLapFrames: 5,
    sfx: "pop",
    sfxVolume: 0.45,
    overlay: "none",
  },
  {
    id: "harmless-fireworks",
    startSec: 9.0,
    durationSec: 1.87,
    footage: "footage/v2-shot-4.mp4",
    mediaType: "video",
    startFromSec: 0.3,
    playbackRate: 1.0,
    flipX: false,
    blurPx: 0,
    dim: 0.08,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    preLapSfx: "riser",
    preLapFrames: 8,
    sfx: "click",
    sfxVolume: 0.46,
    overlay: "none",
  },
  {
    id: "free-trips-spawn",
    startSec: 10.87,
    durationSec: 1.93,
    footage: "footage/v2-shot-5.mp4",
    mediaType: "video",
    startFromSec: 0.1,
    playbackRate: 1.0,
    flipX: false,
    blurPx: 0,
    dim: 0.08,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    detonationOffsetSec: 0.7,
    transition: "cut",
    preLapSfx: "riser",
    preLapFrames: 8,
    sfx: "pop",
    sfxVolume: 0.54,
    overlay: "none",
  },
  {
    id: "crossplay-kits-proof",
    startSec: 12.8,
    durationSec: 1.93,
    footage: "footage/v2-gui-kits.png",
    mediaType: "image",
    backdropFootage: "footage/v2-shot-3.mp4",
    backdropStartSec: 0.6,
    backdropFlipX: true,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    preLapSfx: "whoosh",
    preLapFrames: 6,
    sfx: "click",
    sfxVolume: 0.5,
    overlay: "none",
  },
  {
    id: "family-twilight",
    startSec: 14.73,
    durationSec: 2.39,
    footage: "footage/v2-shot-7.mp4",
    mediaType: "video",
    startFromSec: 0.3,
    playbackRate: 1.0,
    flipX: true,
    blurPx: 0,
    dim: 0.12,
    zoomFrom: 1.0,
    zoomAmount: 0.04,
    transition: "cut",
    preLapSfx: "whoosh",
    preLapFrames: 6,
    sfx: "whoosh",
    sfxVolume: 0.42,
    overlay: "none",
  },
  {
    id: "blur-ip-cta",
    startSec: CTA_START_SEC,
    durationSec: 2.5,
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
    sfx: "chime",
    sfxVolume: 0.5,
    overlay: "drive-blur-cta",
    ctaPrimary: "IP: CPVPNETWORK.NET",
    ctaSecondary: "PORT: 19132",
  },
];

const CenteredLogoPop: React.FC<{ delaySec: number }> = ({ delaySec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = Math.round(delaySec * fps);
  if (frame < startFrame) {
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

function resolveSfxSrc(name: Video04SceneConfig["sfx"]): string | null {
  if (!name) return null;
  if (name === "snap") return staticFile("sfx/snap.wav");
  if (name === "drag") return staticFile("sfx/drag.wav");
  if (name === "riser") return staticFile("sfx/riser.wav");
  if (name === "bassdrop") return staticFile("sfx/bassdrop.wav");
  return BRAND.sfx[name];
}

export const Video04Ad: React.FC<Video04AdProps> = ({
  audioPath = video04Script.audioPath,
  hasAudio = false,
  words = [],
  scenes = VIDEO_04_SCENES,
}) => {
  useBundledFonts();
  const { fps } = useVideoConfig();

  const crystalScene = scenes.find((s) => s.id === "free-trips-spawn");
  const crystalStartFrame = crystalScene ? Math.round(crystalScene.startSec * fps) : 652;
  const crystalDetOffset = Math.round((crystalScene?.detonationOffsetSec ?? 0.7) * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0810" }}>
      {hasAudio && audioPath ? <Audio src={staticFile(audioPath)} volume={1.32} /> : null}

      {scenes.map((scene) => {
        const from = Math.round(scene.startSec * fps);
        const seqDuration = Math.max(20, Math.round(scene.durationSec * fps));
        const transitionStyle: TransitionStyle =
          scene.transition === "cut" || !scene.transition ? "none" : scene.transition;
        const sfxSrc = resolveSfxSrc(scene.sfx);
        const isGuiOverlay = scene.mediaType === "image";
        const isCrystal = scene.id === "free-trips-spawn";
        const crystalLocalDet = Math.round((scene.detonationOffsetSec ?? 0.7) * fps);

        return (
          <React.Fragment key={scene.id}>
            {scene.preLapSfx && scene.preLapFrames ? (
              <Sequence
                from={Math.max(0, from - scene.preLapFrames)}
                durationInFrames={24}
              >
                <Audio
                  src={staticFile(`sfx/${scene.preLapSfx}.wav`)}
                  volume={scene.preLapSfx === "riser" ? 0.34 : 0.38}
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
                    backdropStartSec={scene.backdropStartSec ?? 0.6}
                    backdropFlipX={scene.backdropFlipX ?? true}
                    showCursor={false}
                    zoomFrom={scene.zoomFrom ?? 1.0}
                    zoomTo={(scene.zoomFrom ?? 1.0) + (scene.zoomAmount ?? 0.04)}
                    cropWidth={1080}
                  />
                ) : (
                  <BackdropLayer
                    footage={scene.footage}
                    mediaType={scene.mediaType}
                    startFromSec={scene.startFromSec ?? 0}
                    playbackRate={scene.playbackRate ?? 1}
                    flipX={scene.flipX ?? false}
                    blurPx={scene.blurPx ?? 0}
                    dim={scene.dim ?? 0.1}
                    zoomFrom={scene.zoomFrom ?? 1}
                    zoomAmount={scene.zoomAmount ?? 0.04}
                  />
                )}

                {scene.overlay === "transparent-logo" ? (
                  <CenteredLogoPop delaySec={scene.logoDelaySec ?? 1.278} />
                ) : null}

                {scene.overlay === "drive-blur-cta" ? (
                  <CleanCtaOverlay
                    variant="drive-blur"
                    primary={scene.ctaPrimary ?? "IP: CPVPNETWORK.NET"}
                    secondary={scene.ctaSecondary ?? "PORT: 19132"}
                    showPrimaryAfterSec={0}
                  />
                ) : null}

                {isCrystal ? (
                  <OneFrameFlash
                    triggerFrame={crystalLocalDet}
                    durationFrames={3}
                    color="#FFFFFF"
                    peakOpacity={0.65}
                  />
                ) : null}
              </SceneTransition>

              {sfxSrc ? <Audio src={sfxSrc} volume={scene.sfxVolume ?? 0.48} /> : null}
            </Sequence>
          </React.Fragment>
        );
      })}

      {/* Impact sub-bass drop on End Crystal detonation frame */}
      <Sequence from={crystalStartFrame + crystalDetOffset} durationInFrames={36}>
        <Audio src={BRAND.sfx.impact} volume={0.56} />
      </Sequence>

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
