import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND, WordTiming } from "../config/brand";

interface WordCaptionsProps {
  words: WordTiming[];
  bottomOffsetPx?: number;
  uppercase?: boolean;
}

function getWordColor(raw: string): string {
  const clean = raw.trim();
  const alpha = clean.replace(/[^a-z0-9./-]/gi, "").toLowerCase();
  if (
    /^\/[a-z]+/i.test(clean) ||
    /cpvpnetwork|cpvp|19132/i.test(alpha) ||
    /^(crystal|crystals|end|anchor|anchors)$/i.test(alpha)
  ) {
    return BRAND.colors.primary;
  }
  if (
    /^\$?\d[\d,.]*[km+]?$/i.test(clean) ||
    /^(s-tier|ranked|totem|totems|bedrock|java|console|elo|win|insane|zero|lag|ffa|duels|duel|kits|kit)$/i.test(
      alpha
    )
  ) {
    return BRAND.colors.gold;
  }
  if (/^(free|join|play|online|crossplay|now)$/i.test(alpha)) {
    return BRAND.colors.green;
  }
  if (/^(dead|bored|laggy|p2w|pop|pops|exploded|destroy|stop)$/i.test(alpha)) {
    return BRAND.colors.crystalRed;
  }
  return BRAND.colors.white;
}

export const WordCaptions: React.FC<WordCaptionsProps> = ({
  words,
  bottomOffsetPx = 220,
  uppercase = true,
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
  const localFrame = Math.max(0, frame - wordStartFrame);

  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 11, stiffness: 310, mass: 0.45 },
  });

  const scale = interpolate(pop, [0, 1], [0.76, 1.06]);
  const translateY = interpolate(pop, [0, 1], [16, 0]);
  const color = getWordColor(active.word);
  const isAccent = color !== BRAND.colors.white;
  const tiltDeg = isAccent ? (activeIdx % 2 === 0 ? -2.2 : 2.2) : 0;

  const displayWord = uppercase ? active.word.toUpperCase() : active.word;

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
          fontSize: isAccent ? 84 : 78,
          lineHeight: 1.04,
          letterSpacing: "-0.02em",
          textAlign: "center",
          color,
          transform: `translateY(${translateY}px) rotate(${tiltDeg}deg) scale(${scale})`,
          padding: "10px 28px",
          WebkitTextStroke: "16px #090312",
          paintOrder: "stroke fill",
          textShadow: isAccent
            ? `0 0 28px ${color}88, 0 12px 28px rgba(0,0,0,0.92)`
            : "0 12px 28px rgba(0,0,0,0.92)",
          maxWidth: 940,
        }}
      >
        {displayWord}
      </div>
    </AbsoluteFill>
  );
};
