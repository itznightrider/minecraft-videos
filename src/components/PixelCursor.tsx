import React from "react";
import { interpolate } from "remotion";
import { BRAND } from "../config/brand";

interface PixelCursorProps {
  x: number;
  y: number;
  clicking?: boolean;
  clickProgress?: number;
  grabbing?: boolean;
  scale?: number;
  rippleColor?: string;
}

/**
 * Crisp animated cursor with optional click ripple and grab tilt for UI/Tier-List interactions.
 */
export const PixelCursor: React.FC<PixelCursorProps> = ({
  x,
  y,
  clicking = false,
  clickProgress = 0,
  grabbing = false,
  scale = 1,
  rippleColor = BRAND.colors.primary,
}) => {
  const rippleScale = interpolate(clickProgress, [0, 1], [0.45, 1.75], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rippleOpacity = interpolate(clickProgress, [0, 0.25, 1], [0.95, 0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activeScale = scale * (clicking || grabbing ? 0.86 : 1);
  const tiltDeg = grabbing ? -8 : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 0,
        height: 0,
        pointerEvents: "none",
        zIndex: 60,
      }}
    >
      {clicking && clickProgress > 0 && clickProgress < 1 ? (
        <div
          style={{
            position: "absolute",
            left: -30,
            top: -30,
            width: 60,
            height: 60,
            borderRadius: "50%",
            border: `4px solid ${rippleColor}`,
            boxShadow: `0 0 24px ${rippleColor}`,
            transform: `scale(${rippleScale})`,
            opacity: rippleOpacity,
          }}
        />
      ) : null}

      <svg
        width="58"
        height="58"
        viewBox="0 0 24 24"
        fill="none"
        style={{
          position: "absolute",
          left: -9,
          top: -5,
          transform: `rotate(${tiltDeg}deg) scale(${activeScale})`,
          transformOrigin: "9px 5px",
          filter: "drop-shadow(0 6px 14px rgba(0,0,0,0.75))",
        }}
      >
        <path
          d="M4 2L20 12L12 14L15 21L12 22L9 15L4 19V2Z"
          fill={grabbing ? BRAND.colors.gold : "#FFFFFF"}
          stroke="#090312"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
