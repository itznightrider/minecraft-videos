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
import video02Script from "../config/video-02-script.json";
import { BackdropLayer } from "../components/BackdropLayer";
import { CleanCtaOverlay } from "../components/CleanCtaOverlay";
import { MinecraftGuiScene } from "../components/MinecraftGuiScene";
import { OneFrameFlash } from "../components/MotionEffects";
import { SceneTransition, TransitionStyle } from "../components/SceneTransition";
import { WordCaptions } from "../components/WordCaptions";

export interface Video02SceneConfig {
  id: string;
  startSec: number;
  durationSec: number;
  footage?: string;
  mediaType?: "video" | "image";
  startFromSec?: number;
  playbackRate?: number;
  blurPx?: number;
  dim?: number;
  filter?: string;
  zoomAmount?: number;
  zoomFrom?: number;
  transition?: TransitionStyle | "cut";
  flashColor?: string;
  sfx?: keyof typeof BRAND.sfx | "snap" | "drag";
  sfxVolume?: number;
  overlay?: string;
  cursorMotion?: "hover-shop" | "click-kit";
  oneFrameSnapSec?: number;
  detonationOffsetSec?: number;
  ctaPrimary?: string;
  ctaSecondary?: string;
}

export interface Video02AdProps {
  audioPath?: string;
  hasAudio?: boolean;
  words?: WordTiming[];
  scenes?: Video02SceneConfig[];
}

/**
 * 10-scene timeline synced directly to VoiceStudio `The Neighbor` timings
 * (`public/audio/video-02.timings.json`: 15.827s audio, 45 words, last word ends 15.80s -> 16.12s total).
 * Zero pulsating (`beatPulse: false`, `exitZoom: false`), zero fake purple cards.
 */
export const VIDEO_02_SCENES: Video02SceneConfig[] = [
  {
    id: "grayscale-hook",
    startSec: 0.0,
    durationSec: 2.12,
    footage: "footage/v2-shot-1.mp4",
    mediaType: "video",
    startFromSec: 0.0,
    playbackRate: 1.05,
    blurPx: 0,
    dim: 0.14,
    filter: "grayscale(1) contrast(1.08)",
    zoomAmount: 0.06,
    transition: "cut",
    sfx: "whoosh",
    sfxVolume: 0.42,
  },
  {
    id: "logo-spawn-reveal",
    startSec: 2.12,
    durationSec: 1.93,
    footage: "footage/v2-shot-3.mp4",
    mediaType: "video",
    startFromSec: 0.1,
    playbackRate: 1.0,
    blurPx: 0,
    dim: 0.12,
    zoomAmount: 0.06,
    transition: "flash",
    flashColor: "#FFFFFF",
    overlay: "transparent-logo",
    sfx: "pop",
    sfxVolume: 0.5,
  },
  {
    id: "real-shop-gui",
    startSec: 4.05,
    durationSec: 1.18,
    footage: "footage/v2-gui-shop.png",
    mediaType: "image",
    zoomFrom: 1.0,
    zoomAmount: 0.05,
    cursorMotion: "hover-shop",
    transition: "cut",
    sfx: "click",
    sfxVolume: 0.5,
  },
  {
    id: "real-kits-gui",
    startSec: 5.23,
    durationSec: 0.85,
    footage: "footage/v2-gui-kits.png",
    mediaType: "image",
    zoomFrom: 1.0,
    zoomAmount: 0.05,
    cursorMotion: "click-kit",
    transition: "cut",
    sfx: "click",
    sfxVolume: 0.5,
  },
  {
    id: "kit-snap-transform",
    startSec: 6.08,
    durationSec: 0.87,
    footage: "footage/v2-shot-2.mp4",
    mediaType: "video",
    startFromSec: 0.75,
    playbackRate: 1.0,
    blurPx: 0,
    dim: 0.12,
    zoomAmount: 0.06,
    oneFrameSnapSec: 0.39,
    transition: "flash",
    flashColor: "#FFFFFF",
    sfx: "snap",
    sfxVolume: 0.58,
  },
  {
    id: "ffa-pearl-combo",
    startSec: 6.95,
    durationSec: 1.33,
    footage: "footage/v2-shot-4.mp4",
    mediaType: "video",
    startFromSec: 0.25,
    playbackRate: 1.85,
    blurPx: 0,
    dim: 0.12,
    zoomAmount: 0.07,
    transition: "cut",
    sfx: "whoosh",
    sfxVolume: 0.45,
  },
  {
    id: "crystal-totem-pop",
    startSec: 8.28,
    durationSec: 1.67,
    footage: "footage/v2-shot-5.mp4",
    mediaType: "video",
    startFromSec: 0.25,
    playbackRate: 1.0,
    blurPx: 0,
    dim: 0.12,
    zoomAmount: 0.06,
    detonationOffsetSec: 0.55,
    transition: "cut",
    sfx: "pop",
    sfxVolume: 0.6,
  },
  {
    id: "hero-run",
    startSec: 9.95,
    durationSec: 1.45,
    footage: "footage/v2-shot-6.mp4",
    mediaType: "video",
    startFromSec: 0.2,
    playbackRate: 1.05,
    blurPx: 0,
    dim: 0.12,
    zoomAmount: 0.06,
    transition: "cut",
    sfx: "whoosh",
    sfxVolume: 0.42,
  },
  {
    id: "crossplay-hub-sweep",
    startSec: 11.4,
    durationSec: 1.48,
    footage: "footage/v2-shot-7.mp4",
    mediaType: "video",
    startFromSec: 0.2,
    playbackRate: 1.0,
    blurPx: 0,
    dim: 0.12,
    zoomAmount: 0.06,
    transition: "cut",
  },
  {
    id: "clean-minimal-cta",
    startSec: 12.88,
    durationSec: 3.24,
    footage: "footage/v2-shot-8.mp4",
    mediaType: "video",
    startFromSec: 0.15,
    playbackRate: 0.9,
    blurPx: 0,
    dim: 0.16,
    zoomAmount: 0.05,
    transition: "cut",
    overlay: "minimal-ip-cta",
    ctaPrimary: "cpvpnetwork.net",
    ctaSecondary: "Java & Bedrock • Port 19132",
    sfx: "chime",
    sfxVolume: 0.52,
  },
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
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: 150,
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

function resolveSfxSrc(name: Video02SceneConfig["sfx"]): string | null {
  if (!name) return null;
  if (name === "snap") return staticFile("sfx/snap.wav");
  if (name === "drag") return staticFile("sfx/drag.wav");
  return BRAND.sfx[name];
}

export const Video02Ad: React.FC<Video02AdProps> = ({
  audioPath = video02Script.audioPath,
  hasAudio = false,
  words = [],
  scenes = VIDEO_02_SCENES,
}) => {
  useBundledFonts();
  const { fps, durationInFrames } = useVideoConfig();

  const kitScene = scenes.find((s) => s.id === "kit-snap-transform");
  const kitStartFrame = kitScene ? Math.round(kitScene.startSec * fps) : 182;
  const kitSnapOffset = Math.round((kitScene?.oneFrameSnapSec ?? 0.39) * fps);

  const totemScene = scenes.find((s) => s.id === "crystal-totem-pop");
  const totemStartFrame = totemScene ? Math.round(totemScene.startSec * fps) : 248;
  const totemDetOffset = Math.round((totemScene?.detonationOffsetSec ?? 0.55) * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0810" }}>
      {hasAudio && audioPath ? <Audio src={staticFile(audioPath)} volume={1.3} /> : null}

      {/* Clean subtle 128 BPM BGM ducked underneath VoiceStudio VO with smooth 10-frame fade-out */}
      <Audio
        src={staticFile("audio/bgm-128.mp3")}
        volume={(f) => {
          const fadeOutStart = Math.max(0, durationInFrames - 10);
          if (f >= fadeOutStart) {
            return Math.max(0, 0.46 * (1 - (f - fadeOutStart) / 10));
          }
          return 0.46;
        }}
      />

      {scenes.map((scene) => {
        const from = Math.round(scene.startSec * fps);
        const seqDuration = Math.max(15, Math.round(scene.durationSec * fps));
        const transitionStyle: TransitionStyle =
          scene.transition === "cut" || !scene.transition ? "none" : scene.transition;
        const sfxSrc = scene.id === "kit-snap-transform" ? null : resolveSfxSrc(scene.sfx);

        const isGuiImage = scene.mediaType === "image" && scene.footage;
        const isKit = scene.id === "kit-snap-transform";
        const kitLocalSnap = Math.round((scene.oneFrameSnapSec ?? 0.44) * fps);

        return (
          <Sequence key={scene.id} from={from} durationInFrames={seqDuration}>
            <SceneTransition
              durationInFrames={seqDuration}
              style={transitionStyle}
              flashColor={scene.flashColor ?? "#FFFFFF"}
              flashOpacity={0.55}
              beatPulse={false}
              exitZoom={false}
            >
              {isGuiImage ? (
                <MinecraftGuiScene
                  guiImage={scene.footage!}
                  cursorMotion={scene.cursorMotion ?? "hover-shop"}
                  zoomFrom={scene.zoomFrom ?? 1.0}
                  zoomTo={(scene.zoomFrom ?? 1.0) + (scene.zoomAmount ?? 0.05)}
                />
              ) : (
                <BackdropLayer
                  footage={scene.footage}
                  mediaType={scene.mediaType ?? "video"}
                  startFromSec={scene.startFromSec ?? 0}
                  playbackRate={scene.playbackRate ?? 1}
                  blurPx={scene.blurPx ?? 0}
                  dim={scene.dim ?? 0.12}
                  zoomFrom={scene.zoomFrom ?? 1}
                  zoomAmount={scene.zoomAmount ?? 0.06}
                  filter={scene.filter}
                />
              )}

              {scene.overlay === "transparent-logo" ? <TransparentLogoPop /> : null}

              {scene.overlay === "minimal-ip-cta" ? (
                <CleanCtaOverlay
                  primary={scene.ctaPrimary ?? "cpvpnetwork.net"}
                  secondary={scene.ctaSecondary ?? "Java & Bedrock • Port 19132"}
                  showPrimaryAfterSec={1.28}
                />
              ) : null}

              {isKit ? (
                <OneFrameFlash
                  triggerFrame={kitLocalSnap}
                  durationFrames={2}
                  color="#FFFFFF"
                  peakOpacity={0.9}
                />
              ) : null}
            </SceneTransition>

            {sfxSrc ? <Audio src={sfxSrc} volume={(scene.sfxVolume ?? 0.5) * 0.85} /> : null}
          </Sequence>
        );
      })}

      {/* 1-frame /kit armor snap SFX */}
      <Sequence from={kitStartFrame + kitSnapOffset} durationInFrames={14}>
        <Audio src={staticFile("sfx/snap.wav")} volume={0.48} />
      </Sequence>

      {/* Crystal detonation impact SFX */}
      <Sequence from={totemStartFrame + totemDetOffset} durationInFrames={20}>
        <Audio src={BRAND.sfx.impact} volume={0.48} />
      </Sequence>

      {words.length > 0 ? <WordCaptions words={words} mode="reference-center" /> : null}
    </AbsoluteFill>
  );
};
