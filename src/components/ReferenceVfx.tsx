import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../config/brand";

interface CenterLogoSmashProps {
  startSec: number;
  endSec: number;
  width?: number;
}

/**
 * Centered 3D-feel logo smash matching vault references (3.mp4 & 5.mp4 at ~00:03):
 * Springs CPVP NETWORK dead-center with a warm radial impact glow sweep while
 * captions pause around the logo window so zero text collides with the emblem.
 */
export const CenterLogoSmash: React.FC<CenterLogoSmashProps> = ({
  startSec,
  endSec,
  width = 680,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = Math.round(startSec * fps);
  const endFrame = Math.round(endSec * fps);

  if (frame < startFrame || frame >= endFrame) {
    return null;
  }

  const localFrame = frame - startFrame;
  const remaining = endFrame - frame;
  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 310, mass: 0.52 },
  });

  const enterScale = interpolate(pop, [0, 1], [0.68, 1.0]);
  const exitScale = remaining < 7 ? interpolate(remaining, [0, 7], [0.88, 1.0]) : 1.0;
  const exitOpacity = remaining < 6 ? interpolate(remaining, [0, 6], [0, 1]) : 1.0;
  const opacity = Math.min(1, localFrame / 3) * exitOpacity;

  const glowIntensity = interpolate(localFrame, [0, 8, 22], [0.25, 0.78, 0.28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 75,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: width * 1.35,
          height: width * 0.72,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(251,191,36,0.45) 0%, rgba(168,85,247,0.30) 45%, transparent 74%)",
          filter: "blur(34px)",
          opacity: glowIntensity * exitOpacity,
          transform: `scale(${0.88 + glowIntensity * 0.18})`,
        }}
      />
      <Img
        src={BRAND.assets.logo}
        style={{
          width,
          height: "auto",
          transform: `scale(${enterScale * exitScale})`,
          opacity,
          filter:
            "drop-shadow(0 18px 40px rgba(0,0,0,0.85)) drop-shadow(0 0 28px rgba(168,85,247,0.45))",
        }}
      />
    </AbsoluteFill>
  );
};

interface ImpactFlashOverlayProps {
  triggerSec: number;
  durationFrames?: number;
  peakOpacity?: number;
}

/**
 * Brief 5-frame warm golden-white radial flash synced to an in-game impact
 * (e.g. End Crystal + Totem explosion). Non-periodic single hit.
 */
export const ImpactFlashOverlay: React.FC<ImpactFlashOverlayProps> = ({
  triggerSec,
  durationFrames = 6,
  peakOpacity = 0.62,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = Math.round(triggerSec * fps);
  const localFrame = frame - startFrame;

  if (localFrame < 0 || localFrame >= durationFrames) {
    return null;
  }

  const opacity = interpolate(localFrame, [0, 1, durationFrames], [0.15, peakOpacity, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 72,
        opacity,
        background:
          "radial-gradient(circle at 50% 48%, rgba(255,248,214,0.95) 0%, rgba(251,191,36,0.48) 46%, rgba(168,85,247,0.16) 78%, transparent 100%)",
      }}
    />
  );
};

interface RadialWarpBlurEntryProps {
  children: React.ReactNode;
  blurPx?: number;
  rampFrames?: number;
}

/**
 * Matches vault/references/5.mp4 00:18 radial speed-warp zoom streak ramping smoothly
 * into heavy backdrop blur right as the final IP/PORT CTA snaps onto center screen.
 */
export const RadialWarpBlurEntry: React.FC<RadialWarpBlurEntryProps> = ({
  children,
  blurPx = 16,
  rampFrames = 14,
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, rampFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.exp),
  });

  const scale = interpolate(t, [0, 1], [1.22, 1.0]);
  const liveBlur = interpolate(t, [0, 1], [3, blurPx]);
  const flashStreakOpacity = interpolate(frame, [0, 4, 12], [0.35, 0.18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
          filter: `blur(${liveBlur.toFixed(1)}px)`,
          transformOrigin: "center center",
        }}
      >
        {children}
      </AbsoluteFill>
      {flashStreakOpacity > 0.01 ? (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            opacity: flashStreakOpacity,
            background:
              "radial-gradient(circle at center, transparent 34%, rgba(255,255,255,0.22) 72%, rgba(168,85,247,0.34) 100%)",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
