import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND, WordTiming } from "../config/brand";
import { REFERENCE_FONT_FAMILY } from "../config/fonts";

interface WordCaptionsProps {
  words: WordTiming[];
  bottomOffsetPx?: number;
  uppercase?: boolean;
  mode?: "default" | "reference-center";
  hideAfterSec?: number;
  hideWindows?: Array<{ startSec: number; endSec: number }>;
}

function getWordColor(raw: string): string {
  const clean = raw.trim();
  const trimmedPunct = clean.replace(/[.,!?;:]+$/g, "");
  const alpha = trimmedPunct.replace(/[^a-z0-9./-]/gi, "").toLowerCase();
  if (
    /^\/[a-z]+/i.test(trimmedPunct) ||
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
  mode = "default",
  hideAfterSec,
  hideWindows,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  if (hideAfterSec !== undefined && currentSec >= hideAfterSec) {
    return null;
  }
  if (hideWindows?.some((w) => currentSec >= w.startSec && currentSec < w.endSec)) {
    return null;
  }

  const activeIdx = words.findIndex(
    (w, i) =>
      currentSec >= w.startSec &&
      (currentSec <= w.endSec + 0.08 || (i < words.length - 1 && currentSec < words[i + 1].startSec))
  );

  if (activeIdx === -1) return null;

  const active = words[activeIdx];
  const wordStartFrame = Math.floor(active.startSec * fps);
  const localFrame = Math.max(0, frame - wordStartFrame);

  if (mode === "reference-center") {
    const cleanWord = active.word.trim().replace(/[.,!?;:]+$/g, "");
    const pop = spring({
      frame: localFrame,
      fps,
      config: { damping: 16, stiffness: 340, mass: 0.4 },
    });
    const scale = interpolate(pop, [0, 1], [0.9, 1]);
    const fontSize = cleanWord.length > 12 ? 68 : 82;

    return (
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          pointerEvents: "none",
          zIndex: 80,
        }}
      >
        <div
          style={{
            fontFamily: REFERENCE_FONT_FAMILY,
            fontWeight: 800,
            fontSize,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            textAlign: "center",
            color: "#FFFFFF",
            transform: `scale(${scale})`,
            padding: "8px 24px",
            WebkitTextStroke: "10px #000000",
            paintOrder: "stroke fill",
            textShadow: "0 6px 18px rgba(0,0,0,0.85)",
            maxWidth: 960,
          }}
        >
          {cleanWord}
        </div>
      </AbsoluteFill>
    );
  }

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
