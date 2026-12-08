import React from "react";
import { AbsoluteFill } from "remotion";

interface SafeZoneGuideProps {
  enabled?: boolean;
}

/**
 * Optional TikTok / YouTube Shorts UI dead-zone overlay for Remotion Studio checks.
 * Defaults to disabled so final renders are never affected unless explicitly toggled on.
 */
export const SafeZoneGuide: React.FC<SafeZoneGuideProps> = ({ enabled = false }) => {
  if (!enabled) return null;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 999 }}>
      {/* Top 12% status/search bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "12%",
          background: "rgba(239, 68, 68, 0.24)",
          borderBottom: "2px dashed #EF4444",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingBottom: 8,
          color: "#FCA5A5",
          fontFamily: "monospace",
          fontSize: 22,
        }}
      >
        TOP UNSAFE ZONE (12%)
      </div>

      {/* Right 13% action stack */}
      <div
        style={{
          position: "absolute",
          top: "38%",
          right: 0,
          width: "13%",
          height: "40%",
          background: "rgba(239, 68, 68, 0.24)",
          borderLeft: "2px dashed #EF4444",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#FCA5A5",
          fontFamily: "monospace",
          fontSize: 20,
          writingMode: "vertical-rl",
        }}
      >
        RIGHT UI (13%)
      </div>

      {/* Bottom 22% caption/description area */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: "22%",
          background: "rgba(239, 68, 68, 0.24)",
          borderTop: "2px dashed #EF4444",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          paddingTop: 8,
          color: "#FCA5A5",
          fontFamily: "monospace",
          fontSize: 22,
        }}
      >
        BOTTOM UNSAFE ZONE (22%)
      </div>
    </AbsoluteFill>
  );
};
