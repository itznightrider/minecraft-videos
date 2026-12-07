import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

interface MicroShakeProps {
  children: React.ReactNode;
  triggerFrame: number;
  durationFrames?: number;
  intensityPx?: number;
}

/**
 * Deterministic damped camera shake triggered at a specific scene-local frame.
 */
export const MicroShake: React.FC<MicroShakeProps> = ({
  children,
  triggerFrame,
  durationFrames = 9,
  intensityPx = 14,
}) => {
  const frame = useCurrentFrame();
  const elapsed = frame - triggerFrame;

  if (elapsed < 0 || elapsed >= durationFrames) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }

  const decay = 1 - elapsed / durationFrames;
  const amp = intensityPx * decay * decay;
  const dx = Math.sin(elapsed * 2.7) * amp;
  const dy = Math.cos(elapsed * 3.4) * amp * 0.75;
  const rot = Math.sin(elapsed * 2.1) * decay * 1.4;
  const zoom = 1 + decay * 0.035;

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${zoom.toFixed(4)})`,
        transformOrigin: "center center",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

interface OneFrameFlashProps {
  triggerFrame: number;
  durationFrames?: number;
  color?: string;
  peakOpacity?: number;
}

/**
 * Ultra-crisp 1-to-2-frame impact flash for gear-up snaps and crystal detonations.
 */
export const OneFrameFlash: React.FC<OneFrameFlashProps> = ({
  triggerFrame,
  durationFrames = 2,
  color = "#FFFFFF",
  peakOpacity = 0.92,
}) => {
  const frame = useCurrentFrame();
  const elapsed = frame - triggerFrame;

  if (elapsed < 0 || elapsed >= durationFrames) {
    return null;
  }

  const opacity = interpolate(elapsed, [0, durationFrames], [peakOpacity, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        opacity,
        pointerEvents: "none",
        zIndex: 45,
      }}
    />
  );
};
