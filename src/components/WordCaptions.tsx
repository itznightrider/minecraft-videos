import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND, WordTiming } from "../config/brand";

interface WordCaptionsProps {
  words: WordTiming[];
  bottomOffsetPx?: number;
}

function getWordColor(raw: string): string {
  const clean = raw.trim();
  if (/^\/[a-z]+/i.test(clean) || /cpvpnetwork\.net|19132/i.test(clean)) {
    return BRAND.colors.primary;
  }
  if (/^\$?\d[\d,.]*[km+]?$/i.test(clean) || /^(s-tier|free|crystal|totem|ranked|now)$/i.test(clean.replace(/[^a-z0-9-]/gi, ""))) {
    return BRAND.colors.gold;
  }
  return BRAND.colors.white;
}

export const WordCaptions: React.FC<WordCaptionsProps> = ({
  words,
  bottomOffsetPx = 220,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeIdx = words.findIndex(
    (w, i) =>
      currentSec >= w.startSec &&
      (currentSec <= w.endSec + 0.08 || (i < words.length - 1 && currentSec < words[i + 1].startSec))
  );

  if (activeIdx === -1) return null;

  const active = words[activeIdx];
  const wordStartFrame = Math.floor(active.startSec * fps);
  const pop = spring({
    frame: Math.max(0, frame - wordStartFrame),
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.5 },
  });

  const scale = 0.84 + pop * 0.2;
  const color = getWordColor(active.word);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: bottomOffsetPx,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: "'Montserrat', 'Arial Black', 'Segoe UI', sans-serif",
          fontWeight: 900,
          fontSize: 78,
          lineHeight: 1.05,
          letterSpacing: "-0.02em",
          textAlign: "center",
          color,
          transform: `scale(${scale})`,
          padding: "8px 26px",
          WebkitTextStroke: "14px #090312",
          paintOrder: "stroke fill",
          textShadow: "0 10px 26px rgba(0,0,0,0.85)",
          maxWidth: 920,
        }}
      >
        {active.word}
      </div>
    </AbsoluteFill>
  );
};
