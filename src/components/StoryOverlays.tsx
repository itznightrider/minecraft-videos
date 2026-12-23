import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { MINECRAFT_FONT_FAMILY, REFERENCE_FONT_FAMILY } from "../config/fonts";
import type { ShortsCommandLabel, ShortsFactBoard, ShortsGuiView, ShortsMoneyTrack, ShortsVerdict } from "../config/shorts-schema";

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

const verdictIcon = (good: boolean) => staticFile(good ? "icons/mc-emoji/check.png" : "icons/mc-emoji/red-x.png");

/** Check or cross that slams into the middle with a shock ring. */
export const Verdict: React.FC<{ verdict: ShortsVerdict }> = ({ verdict }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - Math.round(verdict.triggerSec * fps);
  const total = Math.round((verdict.durationSec ?? 0.7) * fps);
  if (local < 0 || local >= total) return null;
  const slam = spring({ frame: local, fps, config: { damping: 13, stiffness: 260, mass: 0.5 } });
  const out = interpolate(local, [total - 8, total], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const ring = interpolate(local, [3, 22], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const color = verdict.good ? "74,255,130" : "255,60,80";
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: verdict.topPx ?? 700, pointerEvents: "none", zIndex: 74 }}>
      <div style={{ position: "relative", width: 380, height: 380, opacity: Math.min(1, (local + 1) / 3) * (1 - out) }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `${22 * (1 - ring)}px solid rgba(${color},${1 - ring})`, transform: `scale(${0.6 + ring * 1.9})` }} />
        <Img
          src={verdictIcon(verdict.good)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            imageRendering: "pixelated",
            transform: `scale(${2.1 - slam * 1.1 - out * 0.4}) rotate(${(1 - slam) * (verdict.good ? -16 : 16)}deg)`,
            filter: `drop-shadow(0 0 34px rgba(${color},0.75)) drop-shadow(0 14px 22px rgba(0,0,0,0.7))`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/** Keeps the score of a guessing game on screen until the last answer. */
export const FactBoard: React.FC<{ board: ShortsFactBoard }> = ({ board }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  if (sec < board.startSec || sec >= board.endSec) return null;
  const pop = (at: number) => spring({ frame: frame - Math.round(at * fps), fps, config: { damping: 11, stiffness: 300, mass: 0.45 } });
  const out = interpolate(sec, [board.endSec - 0.15, board.endSec], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ flexDirection: "row", justifyContent: "center", gap: 26, paddingTop: board.topPx ?? 250, pointerEvents: "none", zIndex: 73, opacity: out }}>
      {board.facts.map((fact, i) => {
        const shown = sec >= fact.showSec;
        const revealed = sec >= fact.revealSec;
        const scale = (shown ? 0.88 + 0.12 * pop(fact.showSec) : 0.88) * (revealed ? 1.35 - 0.35 * pop(fact.revealSec) : 1);
        const light = revealed ? (fact.good ? "#4ADE80" : "#FF425E") : shown ? "#FFFFFF" : "#8B8B8B";
        return (
          <div
            key={i}
            style={{
              width: 132,
              height: 132,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(40,40,46,0.82)",
              border: `8px solid ${light}`,
              boxShadow: "0 10px 24px rgba(0,0,0,0.55)",
              transform: `scale(${scale})`,
              fontFamily: MINECRAFT_FONT_FAMILY,
              fontWeight: 700,
              fontSize: 84,
              color: light,
            }}
          >
            {revealed ? <Img src={verdictIcon(fact.good)} style={{ width: 92, height: 92, objectFit: "contain", imageRendering: "pixelated" }} /> : shown ? i + 1 : "?"}
          </div>
        );
      })}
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
