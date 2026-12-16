import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND } from "../config/brand";
import { useSequenceDuration } from "./SceneTransition";

interface BackdropLayerProps {
  footage?: string;
  mediaType?: "video" | "image";
  blurPx?: number;
  dim?: number;
  zoomAmount?: number;
  zoomFrom?: number;
  startFromSec?: number;
  playbackRate?: number;
  filter?: string;
  flipX?: boolean;
  objectPosition?: string;
}

const FloatingCrystal: React.FC<{
  x: number;
  y: number;
  size: number;
  phase: number;
}> = ({ x, y, size, phase }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin((frame + phase) * 0.06) * 26;
  const rot = (frame * 1.4 + phase) % 360;
  const pulse = 0.72 + Math.sin((frame + phase) * 0.09) * 0.28;

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        transform: `translate(-50%, calc(-50% + ${bob}px)) rotate(${rot}deg)`,
        borderRadius: 12,
        border: `4px solid rgba(255, 255, 255, 0.75)`,
        background:
          "linear-gradient(135deg, rgba(255,42,239,0.72) 0%, rgba(126,34,206,0.88) 55%, rgba(255,59,92,0.75) 100%)",
        boxShadow: `0 0 ${48 * pulse}px rgba(255, 42, 239, ${0.75 * pulse}), inset 0 0 24px rgba(255,255,255,0.35)`,
        opacity: 0.75,
      }}
    />
  );
};

export const BackdropLayer: React.FC<BackdropLayerProps> = ({
  footage,
  mediaType = "video",
  blurPx = 0,
  dim = 0.25,
  zoomAmount = 0.08,
  zoomFrom = 1,
  startFromSec = 0,
  playbackRate = 1,
  filter,
  flipX = false,
  objectPosition = "center center",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const durationInFrames = useSequenceDuration();
  const scale = interpolate(frame, [0, durationInFrames], [zoomFrom, zoomFrom + zoomAmount], {
    extrapolateRight: "clamp",
  });
  const gridOffset = (frame * 1.8) % 120;
  const topAlpha = Math.min(0.92, dim + 0.1);
  const midAlpha = Math.min(0.85, dim * 0.55);
  const botAlpha = Math.min(0.95, dim + 0.24);

  if (footage && footage.trim().length > 0) {
    const src = footage.startsWith("http") ? footage : staticFile(footage);
    const startFrom = Math.max(0, Math.round(startFromSec * fps));
    const computedFilter = [
      blurPx > 0 ? `blur(${blurPx}px)` : undefined,
      filter ? filter : blurPx === 0 ? "contrast(1.06) saturate(1.12)" : undefined,
    ]
      .filter(Boolean)
      .join(" ");

    const computedScale = flipX ? `scaleX(-1) scale(${scale})` : `scale(${scale})`;

    return (
      <AbsoluteFill style={{ overflow: "hidden", backgroundColor: BRAND.colors.bgDark }}>
        <AbsoluteFill
          style={{
            transform: computedScale,
            filter: computedFilter || undefined,
          }}
        >
          {mediaType === "image" ? (
            <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition }} />
          ) : (
            <OffthreadVideo
              src={src}
              startFrom={startFrom}
              playbackRate={playbackRate}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition }}
              muted
            />
          )}
        </AbsoluteFill>
        {dim > 0 ? (
          <AbsoluteFill
            style={{
              background: `linear-gradient(180deg, rgba(14,4,28,${topAlpha}) 0%, rgba(14,4,28,${midAlpha}) 48%, rgba(14,4,28,${botAlpha}) 100%)`,
            }}
          />
        ) : null}
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        background: `radial-gradient(circle at 50% 30%, #3b0764 0%, ${BRAND.colors.bgIndigo} 45%, #090312 100%)`,
      }}
    >
      {/* Animated voxel perspective grid */}
      <AbsoluteFill
        style={{
          filter: blurPx > 0 ? `blur(${blurPx}px)` : undefined,
          transform: `scale(${scale})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: -140,
            backgroundImage:
              "linear-gradient(to right, rgba(255,42,239,0.16) 2px, transparent 2px), linear-gradient(to bottom, rgba(192,38,211,0.16) 2px, transparent 2px)",
            backgroundSize: "120px 120px",
            backgroundPosition: `0px ${gridOffset}px`,
            transform: "perspective(800px) rotateX(48deg) translateY(240px)",
          }}
        />
        <FloatingCrystal x={18} y={24} size={94} phase={0} />
        <FloatingCrystal x={82} y={20} size={118} phase={35} />
        <FloatingCrystal x={22} y={76} size={105} phase={70} />
        <FloatingCrystal x={80} y={72} size={86} phase={110} />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(9,3,18,${topAlpha}) 0%, rgba(9,3,18,${midAlpha}) 50%, rgba(9,3,18,${botAlpha}) 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};
