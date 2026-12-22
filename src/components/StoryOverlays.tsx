import React from "react";
import { AbsoluteFill, Easing, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { REFERENCE_FONT_FAMILY } from "../config/fonts";
import type { ShortsCommandLabel, ShortsGuiView, ShortsMoneyTrack } from "../config/shorts-schema";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const outlined = (fontSize: number, color: string, stroke: number): React.CSSProperties => ({
  fontFamily: REFERENCE_FONT_FAMILY,
  fontWeight: 800,
  fontSize,
  lineHeight: 1.05,
  color,
  letterSpacing: "-0.02em",
  fontVariantNumeric: "tabular-nums",
  WebkitTextStroke: `${stroke}px #000000`,
  paintOrder: "stroke fill",
  textShadow: "0 8px 22px rgba(0,0,0,0.8)",
  whiteSpace: "nowrap",
});

/** One number that persists across cuts and counts to each step's value. */
export const MoneyTrack: React.FC<{ track: ShortsMoneyTrack }> = ({ track }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  if (sec < track.startSec || sec >= track.endSec) return null;

  let value = track.from;
  let color = track.color ?? "#FF425E";
  let hit = 0;
  for (const step of track.steps) {
    if (sec < step.atSec) break;
    const dur = step.countSec ?? 0.45;
    const t = interpolate(sec, [step.atSec, step.atSec + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
    value = value + (step.to - value) * t;
    color = step.color ?? "#4ADE80";
    hit = interpolate(sec, [step.atSec, step.atSec + 0.08, step.atSec + 0.4], [0, 1, 0], clamp);
  }
  const pop = spring({ frame: frame - Math.round(track.startSec * fps), fps, config: { damping: 15, stiffness: 280, mass: 0.5 } });
  const out = interpolate(sec, [track.endSec - 0.12, track.endSec], [1, 0], clamp);

  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: track.topPx ?? 250, pointerEvents: "none", zIndex: 70 }}>
      {track.label ? <div style={{ ...outlined(40, "#FFFFFF", 9), opacity: out, letterSpacing: "0.02em" }}>{track.label}</div> : null}
      <div style={{ ...outlined(track.fontSize ?? 150, color, 16), opacity: out, transform: `scale(${(0.8 + pop * 0.2) * (1 + hit * 0.14)})` }}>
        ${Math.round(value).toLocaleString("en-US")}
      </div>
    </AbsoluteFill>
  );
};

/** Big quoted command, pops in and flies out of the top. */
export const CommandLabel: React.FC<{ label: ShortsCommandLabel }> = ({ label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - Math.round(label.triggerSec * fps);
  const total = Math.round((label.durationSec ?? 0.8) * fps);
  if (local < 0 || local >= total) return null;
  const pop = label.still ? 1 : spring({ frame: local, fps, config: { damping: 13, stiffness: 320, mass: 0.45 } });
  const exit = label.plain ? 0 : interpolate(local, [total - 9, total], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: label.topPx ?? 230, pointerEvents: "none", zIndex: 75 }}>
      <div style={{ ...outlined(label.fontSize ?? 132, label.color ?? "#FACC15", label.plain ? 10 : 16), transform: `translateY(${-exit * 480}px) scale(${0.6 + pop * 0.4})` }}>
        {label.plain ? label.text : `"${label.text}"`}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Real 1920x1080 GUI capture filling the 9:16 frame: the menu spans ~90% of the
 * width and the game darkened by Minecraft itself is the background.
 * Views are given in source pixels; scale >= 1.78 guarantees no black bars.
 */
export const GuiPushLayer: React.FC<{
  footage: string;
  startFromSec: number;
  playbackRate: number;
  views: ShortsGuiView[];
}> = ({ footage, startFromSec, playbackRate, views }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const at = views.map((v) => v.atSec * fps);
  const pick = (key: "x" | "y" | "scale") =>
    views.length === 1 ? views[0][key] : interpolate(frame, at, views.map((v) => v[key]), { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const scale = Math.max(height / 1080, pick("scale"));
  const halfW = width / 2 / scale;
  const halfH = height / 2 / scale;
  const cx = Math.min(1920 - halfW, Math.max(halfW, pick("x")));
  const cy = Math.min(1080 - halfH, Math.max(halfH, pick("y")));
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0B0810" }}>
      <OffthreadVideo
        src={staticFile(footage)}
        startFrom={Math.round(startFromSec * fps)}
        playbackRate={playbackRate}
        muted
        style={{
          position: "absolute",
          width: 1920 * scale,
          height: 1080 * scale,
          maxWidth: "none",
          left: width / 2 - cx * scale,
          top: height / 2 - cy * scale,
        }}
      />
    </AbsoluteFill>
  );
};

/** Animates saturation (0 = grey, 1 = full colour) across one scene. */
export const SaturationRamp: React.FC<{ from: number; to: number; durationSec: number; brightness?: number; children: React.ReactNode }> = ({ from, to, durationSec, brightness = 1, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = interpolate(frame, [0, Math.max(1, durationSec * fps)], [from, to], clamp);
  return <AbsoluteFill style={{ filter: `brightness(${brightness}) saturate(${s.toFixed(3)})` }}>{children}</AbsoluteFill>;
};
