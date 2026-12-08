import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface ChatSegment {
  text: string;
  color?: string;
  bold?: boolean;
}

interface MinecraftChatToastProps {
  segments: ChatSegment[];
  position?: "top" | "bottom";
  offsetPx?: number;
}

/**
 * Authentic Minecraft translucent chat/action-bar toast (no neon web-card glow).
 */
export const MinecraftChatToast: React.FC<MinecraftChatToastProps> = ({
  segments,
  position = "top",
  offsetPx = 220,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 280, mass: 0.5 },
  });
  const translateY = interpolate(pop, [0, 1], [position === "top" ? -16 : 16, 0]);
  const opacity = interpolate(pop, [0, 0.4, 1], [0, 1, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: position === "top" ? "flex-start" : "flex-end",
        alignItems: "center",
        paddingTop: position === "top" ? offsetPx : 0,
        paddingBottom: position === "bottom" ? offsetPx : 0,
        pointerEvents: "none",
        zIndex: 70,
      }}
    >
      <div
        style={{
          background: "rgba(0, 0, 0, 0.72)",
          borderLeft: "5px solid #FF55FF",
          padding: "14px 24px",
          maxWidth: 900,
          transform: `translateY(${translateY}px)`,
          opacity,
          fontFamily: "'Consolas', 'Courier New', monospace",
          fontSize: 30,
          lineHeight: 1.28,
          textShadow: "2px 2px 0 #111111",
          boxShadow: "0 8px 22px rgba(0, 0, 0, 0.5)",
        }}
      >
        {segments.map((seg, idx) => (
          <span
            key={idx}
            style={{
              color: seg.color || "#FFFFFF",
              fontWeight: seg.bold ? 700 : 600,
            }}
          >
            {seg.text}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
