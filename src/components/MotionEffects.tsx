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

export interface SilenceWindow {
  startSec: number;
  endSec: number;
  duckFactor?: number;
}

/**
 * Deterministic Impact Silence helper: smoothly drops BGM right before a crystal
 * explosion or reveal and recovers cleanly immediately after impact.
 */
export function computeBgmVolume(
  frame: number,
  fps: number,
  baseVolume: number,
  silenceWindows: SilenceWindow[] = []
): number {
  if (silenceWindows.length === 0) return baseVolume;
  const currentSec = frame / fps;
  const fadeSec = Math.max(0.05, 2 / fps);
  let minMultiplier = 1;

  for (const w of silenceWindows) {
    const duck = w.duckFactor ?? 0.05;
    if (currentSec < w.startSec - fadeSec || currentSec > w.endSec + fadeSec) {
      continue;
    }
    if (currentSec >= w.startSec && currentSec <= w.endSec) {
      minMultiplier = Math.min(minMultiplier, duck);
    } else if (currentSec < w.startSec) {
      const t = (currentSec - (w.startSec - fadeSec)) / fadeSec;
      const mult = interpolate(t, [0, 1], [1, duck], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      minMultiplier = Math.min(minMultiplier, mult);
    } else {
      const t = (currentSec - w.endSec) / fadeSec;
      const mult = interpolate(t, [0, 1], [duck, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      minMultiplier = Math.min(minMultiplier, mult);
    }
  }

  return Number((baseVolume * minMultiplier).toFixed(4));
}
