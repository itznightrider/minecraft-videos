import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { useSequenceDuration } from "./SceneTransition";

export type SmoothCrossStyle =
  | "hook-slam"
  | "whip-left"
  | "whip-right"
  | "whip-up"
  | "zoom-punch"
  | "zoom-pull"
  | "slide-left"
  | "slide-right"
  | "slide-up"
  | "zoom-cross"
  | "push-left"
  | "push-right"
  | "push-up"
  | "spin"
  | "crossfade"
  | "cut";

/** Both shots move together. Use the same style for the exit of one shot and the entry of the next. */
const isMotionStyle = (style: SmoothCrossStyle) => style.startsWith("push-") || style === "spin";

interface SmoothCrossWrapperProps {
  children: React.ReactNode;
  durationInFrames?: number;
  enterStyle?: SmoothCrossStyle;
  exitStyle?: SmoothCrossStyle;
  overlapFrames?: number;
  impactShake?: boolean;
}

/**
 * Smooth GPU-composited overlapping cross-transition wrapper for 60fps scenes.
 * Supports gentle slides/fades as well as kinetic whip-blur pans, zoom-punches,
 * and damped micro-impact settle across `overlapFrames` (default 10 frames = 167ms).
 */
export const SmoothCrossWrapper: React.FC<SmoothCrossWrapperProps> = ({
  children,
  durationInFrames: propDuration,
  enterStyle = "whip-left",
  exitStyle = "whip-left",
  overlapFrames = 10,
  impactShake = false,
}) => {
  const frame = useCurrentFrame();
  const blurId = React.useId().replace(/:/g, "");
  const { fps, durationInFrames: seqDuration } = useVideoConfig();
  const totalFrames = propDuration ?? useSequenceDuration() ?? seqDuration;

  const overlap = Math.max(4, Math.min(overlapFrames, Math.floor(totalFrames / 3)));

  let tx = 0;
  let ty = 0;
  let scale = 1;
  let rotateDeg = 0;
  let blurPx = 0;
  let brightness = 1;
  let opacity = 1;
  let motionBlurX = 0;
  let motionBlurY = 0;

  // Flashy Frame-0 hook slam entry over [0, 10] frames (non-periodic single hit)
  if (enterStyle === "hook-slam" && frame < 10) {
    const t = interpolate(frame, [0, 10], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.exp),
    });
    scale = interpolate(t, [0, 1], [1.28, 1.0]);
    blurPx = interpolate(t, [0, 1], [10, 0]);
    brightness = interpolate(t, [0, 1], [1.55, 1.0]);
  }

  // Camera-like moves: from -1 (still to come) over 0 (in place) to 1 (gone), blurred along the movement
  const motion =
    isMotionStyle(enterStyle) && frame < overlap
      ? { style: enterStyle, t: frame / overlap, offset: -1 }
      : isMotionStyle(exitStyle) && frame > totalFrames - overlap
        ? { style: exitStyle, t: (frame - totalFrames + overlap) / overlap, offset: 0 }
        : null;
  if (motion) {
    const place = Easing.inOut(Easing.cubic)(motion.t) + motion.offset;
    const speed = Math.sin(Math.PI * motion.t);
    // Blurred edges are see-through: overlap both shots a little so no black seam shows
    scale = 1 + speed * 0.12;
    if (motion.style === "push-up") {
      ty = -place * 1920;
      motionBlurY = speed * 46;
    } else if (motion.style === "spin") {
      rotateDeg = place * 50;
      scale = 1 + Math.abs(place) * 0.9;
      blurPx = speed * 9;
      if (motion.offset < 0) opacity = interpolate(motion.t, [0.35, 0.65], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    } else {
      tx = place * 1080 * (motion.style === "push-left" ? -1 : 1);
      motionBlurX = speed * 46;
    }
  }

  // Kinetic entry over [0, overlap]
  if (enterStyle !== "cut" && enterStyle !== "hook-slam" && !isMotionStyle(enterStyle) && frame < overlap) {
    if (enterStyle === "whip-left" || enterStyle === "whip-right" || enterStyle === "whip-up") {
      const t = interpolate(frame, [0, overlap], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.exp),
      });
      opacity = Math.min(1, t * 1.18);
      blurPx = interpolate(t, [0, 1], [9, 0]);
      scale = interpolate(t, [0, 1], [1.07, 1]);
      if (enterStyle === "whip-left") {
        tx = interpolate(t, [0, 1], [320, 0]);
        rotateDeg = interpolate(t, [0, 1], [0.9, 0]);
      } else if (enterStyle === "whip-right") {
        tx = interpolate(t, [0, 1], [-320, 0]);
        rotateDeg = interpolate(t, [0, 1], [-0.9, 0]);
      } else {
        ty = interpolate(t, [0, 1], [320, 0]);
      }
    } else if (enterStyle === "zoom-punch") {
      const settleFrames = Math.min(totalFrames, overlap + 6);
      const t = interpolate(frame, [0, overlap], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
      const pop = spring({
        frame,
        fps,
        config: { damping: 14, stiffness: 320, mass: 0.45 },
      });
      opacity = Math.min(1, t * 1.3);
      blurPx = interpolate(t, [0, 1], [7, 0]);
      scale =
        frame <= overlap
          ? interpolate(t, [0, 1], [0.85, 1.015])
          : interpolate(frame, [overlap, settleFrames], [1.015, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
      if (pop > 1.001) {
        scale = Math.max(scale, 1 + (pop - 1) * 0.03);
      }
    } else if (enterStyle === "zoom-pull") {
      const t = interpolate(frame, [0, overlap], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.exp),
      });
      opacity = Math.min(1, t * 1.2);
      blurPx = interpolate(t, [0, 1], [7, 0]);
      scale = interpolate(t, [0, 1], [1.16, 1]);
    } else {
      const t = interpolate(frame, [0, overlap], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
      opacity = t;
      if (enterStyle === "slide-left") {
        tx = interpolate(t, [0, 1], [160, 0]);
        scale = interpolate(t, [0, 1], [1.03, 1]);
      } else if (enterStyle === "slide-right") {
        tx = interpolate(t, [0, 1], [-160, 0]);
        scale = interpolate(t, [0, 1], [1.03, 1]);
      } else if (enterStyle === "slide-up") {
        ty = interpolate(t, [0, 1], [180, 0]);
        scale = interpolate(t, [0, 1], [1.03, 1]);
      } else if (enterStyle === "zoom-cross") {
        scale = interpolate(t, [0, 1], [0.92, 1]);
      }
    }
  }

  // Optional 6-frame damped micro-impact shake on punch arrivals
  if (impactShake && frame >= 1 && frame <= 6) {
    const decay = 1 - frame / 7;
    const wave = Math.sin(frame * 2.4);
    tx += wave * 4 * decay;
    ty += Math.cos(frame * 3.1) * 2.5 * decay;
  }

  // Kinetic exit over [totalFrames - overlap, totalFrames]
  const exitStart = totalFrames - overlap;
  if (exitStyle !== "cut" && !isMotionStyle(exitStyle) && frame > exitStart) {
    if (exitStyle === "whip-left" || exitStyle === "whip-right" || exitStyle === "whip-up") {
      const t = interpolate(frame, [exitStart, totalFrames], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.in(Easing.exp),
      });
      opacity = Math.min(opacity, 1 - t);
      blurPx = Math.max(blurPx, interpolate(t, [0, 1], [0, 9]));
      scale = interpolate(t, [0, 1], [1, 0.96]);
      if (exitStyle === "whip-left") {
        tx = interpolate(t, [0, 1], [0, -320]);
        rotateDeg = interpolate(t, [0, 1], [0, -0.9]);
      } else if (exitStyle === "whip-right") {
        tx = interpolate(t, [0, 1], [0, 320]);
        rotateDeg = interpolate(t, [0, 1], [0, 0.9]);
      } else {
        ty = interpolate(t, [0, 1], [0, -320]);
      }
    } else if (exitStyle === "zoom-punch") {
      const t = interpolate(frame, [exitStart, totalFrames], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.in(Easing.exp),
      });
      opacity = Math.min(opacity, 1 - t);
      blurPx = Math.max(blurPx, interpolate(t, [0, 1], [0, 8]));
      scale = interpolate(t, [0, 1], [1, 1.24]);
    } else if (exitStyle === "zoom-pull") {
      const t = interpolate(frame, [exitStart, totalFrames], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.in(Easing.cubic),
      });
      opacity = Math.min(opacity, 1 - t);
      blurPx = Math.max(blurPx, interpolate(t, [0, 1], [0, 7]));
      scale = interpolate(t, [0, 1], [1, 0.88]);
    } else {
      const t = interpolate(frame, [exitStart, totalFrames], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.in(Easing.cubic),
      });
      opacity = Math.min(opacity, 1 - t);
      if (exitStyle === "slide-left") {
        tx = interpolate(t, [0, 1], [0, -140]);
        scale = interpolate(t, [0, 1], [1, 0.97]);
      } else if (exitStyle === "slide-right") {
        tx = interpolate(t, [0, 1], [0, 140]);
        scale = interpolate(t, [0, 1], [1, 0.97]);
      } else if (exitStyle === "slide-up") {
        ty = interpolate(t, [0, 1], [0, -140]);
        scale = interpolate(t, [0, 1], [1, 0.97]);
      } else if (exitStyle === "zoom-cross") {
        scale = interpolate(t, [0, 1], [1, 1.07]);
      }
    }
  }

  const filters: string[] = [];
  const directional = motionBlurX > 0.5 || motionBlurY > 0.5;
  if (directional) filters.push(`url(#${blurId})`);
  if (blurPx > 0.2) filters.push(`blur(${blurPx.toFixed(1)}px)`);
  if (brightness > 1.01) filters.push(`brightness(${brightness.toFixed(2)})`);

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        opacity,
        filter: filters.length > 0 ? filters.join(" ") : undefined,
        transform: `translate(${tx}px, ${ty}px) scale(${scale}) rotate(${rotateDeg}deg)`,
        transformOrigin: "center center",
      }}
    >
      {directional ? (
        <svg width={0} height={0} style={{ position: "absolute" }}>
          <filter id={blurId} x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation={`${motionBlurX.toFixed(1)} ${motionBlurY.toFixed(1)}`} />
          </filter>
        </svg>
      ) : null}
      {children}
    </AbsoluteFill>
  );
};
