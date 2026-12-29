import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { REFERENCE_FONT_FAMILY, useBundledFonts } from "../config/fonts";

/** 16:9 documentary: clips, real source pages with one line lit up, cards, titles, voice, music and quiet sounds. All times in seconds. */
type Rect = [x: number, y: number, w: number, h: number];
export interface DocShot {
  start: number;
  end: number;
  clip?: string;
  from?: number;
  rate?: number;
  img?: string;
  /** lit lines, in page pixels (page 1280 x 720) */
  rects?: Rect[];
  litAt?: number;
  zoom?: [number, number];
  label?: string;
  title?: string[];
  /** big statement over the darkened clip; `from` counts up or down to `value` */
  card?: { small?: string; big?: string; value?: number; from?: number; sub?: string; color?: string };
  /** damage bars over the darkened clip */
  bars?: { name: string; value: number; color: string; at?: number }[];
  /** crafting grid, nine textures or "" */
  recipe?: { grid: string[]; result: string };
  /** small names over people or things in the clip, x and y in percent, shown from second `at` */
  tags?: { text: string; x: number; y: number; at?: number }[];
  /** subscribe button: slides in at `at` (negative = already there), pressed at `hit` */
  subscribe?: { at: number; hit?: number };
  /** fade from black at the start of a chapter */
  fadeIn?: boolean;
}
export interface DocVideoProps {
  durationSec: number;
  voices: { src: string; at: number }[];
  shots: DocShot[];
  sounds?: { src: string; at: number; volume: number }[];
  music?: { src: string; at: number; end: number; from: number; volume: number; fadeOut?: number }[];
}

const PAGE = 1280;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const glide = { ...clamp, easing: Easing.out(Easing.cubic) };

const Cards: React.FC<{ shot: DocShot; t: number; len: number }> = ({ shot, t, len }) => {
  const enter = (at: number): React.CSSProperties => ({
    opacity: interpolate(t, [at, at + 0.35], [0, 1], clamp),
    transform: `translateY(${interpolate(t, [at, at + 0.55], [60, 0], glide)}px)`,
  });
  const text: React.CSSProperties = { fontFamily: REFERENCE_FONT_FAMILY, fontWeight: 800, color: "#fff", textShadow: "0 6px 40px rgba(0,0,0,0.7)", lineHeight: 1.1, textAlign: "center" };
  const { card, bars, recipe } = shot;
  const max = Math.max(...(bars ?? []).map((b) => b.value));
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", backgroundColor: `rgba(0,0,0,${interpolate(t, [0, 0.4], [0.2, 0.62], clamp)})` }}>
      {card && (
        <div style={{ ...enter(0.08), scale: String(interpolate(t, [0, len], [1, 1.05], clamp)) }}>
          {card.small && <div style={{ ...text, fontSize: 60, letterSpacing: 4, opacity: 0.9 }}>{card.small}</div>}
          <div style={{ ...text, fontSize: (card.big ?? "").length > 14 ? 130 : 250, color: card.color ?? "#fff" }}>
            {card.value === undefined
              ? card.big
              : Math.round(interpolate(t, [0.15, 1.05], [card.from ?? 0, card.value], glide)).toLocaleString("en-US") + (card.big ?? "")}
          </div>
          {card.sub && <div style={{ ...text, fontSize: 58, fontWeight: 700, opacity: 0.9 }}>{card.sub}</div>}
        </div>
      )}
      {bars && (
        <div style={{ width: 1400, display: "flex", flexDirection: "column", gap: 46 }}>
          {bars.map((b, i) => {
            const at = b.at ?? 0.1 + i * 0.25;
            const grow = interpolate(t, [at + 0.1, at + 1], [0, 1], glide);
            return (
              <div key={b.name} style={enter(at)}>
                <div style={{ ...text, fontSize: 46, textAlign: "left", marginBottom: 12 }}>{b.name}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
                  <div style={{ height: 84, width: (b.value / max) * 1150 * grow, backgroundColor: b.color, borderRadius: 8 }} />
                  <div style={{ ...text, fontSize: 84 }}>{Math.round(b.value * grow)}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
      {recipe && (
        <div style={{ ...enter(0.08), display: "flex", alignItems: "center", gap: 70, padding: 60, backgroundColor: "#c6c6c6", borderRadius: 14, boxShadow: "0 20px 80px rgba(0,0,0,0.6)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 170px)", gap: 8 }}>
            {recipe.grid.map((g, i) => (
              <div key={i} style={{ width: 170, height: 170, backgroundColor: "#8b8b8b", border: "6px solid", borderColor: "#373737 #fff #fff #373737", display: "flex", justifyContent: "center", alignItems: "center" }}>
                {g && <Img src={staticFile(g)} style={{ width: 124, imageRendering: "pixelated", opacity: interpolate(t, [0.4 + i * 0.13, 0.55 + i * 0.13], [0, 1], clamp) }} />}
              </div>
            ))}
          </div>
          <div style={{ ...text, fontSize: 150, color: "#5a5a5a", textShadow: "none" }}>➜</div>
          <div style={{ width: 230, height: 230, backgroundColor: "#8b8b8b", border: "6px solid", borderColor: "#373737 #fff #fff #373737", display: "flex", justifyContent: "center", alignItems: "center" }}>
            <Img src={staticFile(recipe.result)} style={{ width: 170, imageRendering: "pixelated", opacity: interpolate(t, [1.7, 1.95], [0, 1], clamp) }} />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const Source: React.FC<{ shot: DocShot; t: number; len: number }> = ({ shot, t, len }) => {
  const { width, height } = useVideoConfig();
  const rects = shot.rects ?? [];
  const x0 = Math.min(...rects.map((r) => r[0]));
  const x1 = Math.max(...rects.map((r) => r[0] + r[2]));
  const y0 = Math.min(...rects.map((r) => r[1]));
  const y1 = Math.max(...rects.map((r) => r[1] + r[3]));
  const k = width / PAGE;
  const scale = interpolate(t, [0, len], shot.zoom ?? [1.5, 1.62], clamp);
  // keep the page over the whole frame, even when the line sits near an edge
  // the frame is blown up by 1.07 below, so the page may move in sideways by 2 % without showing an edge
  const shift = (mid: number, full: number, pad = 0) => Math.min(pad, Math.max(full - pad - full * scale, full / 2 - mid * k * scale));
  const lit = interpolate(t, [shot.litAt ?? 0.35, (shot.litAt ?? 0.35) + 0.35], [0, 1], clamp);
  const page: React.CSSProperties = { position: "absolute", left: 0, top: 0, width, height };
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
        overflow: "hidden",
        opacity: interpolate(t, [0, 0.2], [0.35, 1], clamp),
        transform: `perspective(2400px) translateY(${interpolate(t, [0, 0.5], [24, 0], glide)}px) rotateY(${interpolate(t, [0, len], [-3.2, 1.2], clamp)}deg) scale(1.07)`,
      }}
    >
      <div
        style={{
          ...page,
          transformOrigin: "0 0",
          transform: `translate(${shift((x0 + x1) / 2, width, width * 0.02)}px, ${shift((y0 + y1) / 2, height)}px) scale(${scale})`,
        }}
      >
        <Img src={staticFile(shot.img!)} style={{ ...page, filter: `brightness(${interpolate(lit, [0, 1], [0.8, 0.3])})` }} />
        {rects.map(([x, y, w, h], i) => (
          <Img
            key={i}
            src={staticFile(shot.img!)}
            style={{
              ...page,
              opacity: lit,
              clipPath: `inset(${(y - 5) * k}px ${width - (x + w + 8) * k}px ${height - (y + h + 5) * k}px ${(x - 8) * k}px round 8px)`,
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Shot: React.FC<{ shot: DocShot }> = ({ shot }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const len = shot.end - shot.start;
  const [za, zb] = shot.zoom ?? [1, 1];
  return (
    <AbsoluteFill>
      {shot.clip ? (
        <AbsoluteFill style={{ transform: `scale(${interpolate(t, [0, len], [za, zb], clamp)})` }}>
          <OffthreadVideo
            muted
            src={staticFile(shot.clip)}
            startFrom={Math.round((shot.from ?? 0) * fps)}
            playbackRate={shot.rate ?? 1}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </AbsoluteFill>
      ) : (
        <Source shot={shot} t={t} len={len} />
      )}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)" }} />
      {(shot.card || shot.bars || shot.recipe) && <Cards shot={shot} t={t} len={len} />}
      {shot.tags?.map((g) => (
        <div
          key={g.text}
          style={{
            position: "absolute",
            left: `${g.x}%`,
            top: `${g.y}%`,
            transform: `translate(-50%, ${interpolate(t, [g.at ?? 0.1, (g.at ?? 0.1) + 0.45], [30, 0], glide)}px)`,
            opacity: interpolate(t, [g.at ?? 0.1, (g.at ?? 0.1) + 0.3], [0, 1], clamp),
            fontFamily: REFERENCE_FONT_FAMILY,
            fontWeight: 800,
            fontSize: 54,
            color: "#fff",
            textShadow: "0 3px 18px rgba(0,0,0,0.95)",
          }}
        >
          {g.text}
        </div>
      ))}
      {shot.title && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: `rgba(0,0,0,${interpolate(t, [0, 0.5], [0, 0.35], clamp)})`,
            opacity: interpolate(t, [0.1, 0.6], [0, 1], clamp),
          }}
        >
          {shot.title.map((line, i) => (
            <div
              key={line}
              style={{
                fontFamily: REFERENCE_FONT_FAMILY,
                fontWeight: 800,
                fontSize: i ? 176 : 72,
                lineHeight: 1.12,
                letterSpacing: interpolate(t, [0, len], i ? [0, 5] : [8, 13], clamp),
                color: "#fff",
                textShadow: "0 6px 40px rgba(0,0,0,0.7)",
              }}
            >
              {line}
            </div>
          ))}
        </AbsoluteFill>
      )}
      {shot.subscribe && (() => {
        const { at, hit = 99 } = shot.subscribe;
        const done = t >= hit;
        return (
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: 130,
              transform: `translate(-50%, ${interpolate(t, [at, at + 0.5], [320, 0], glide)}px) scale(${interpolate(t, [hit - 0.08, hit, hit + 0.12, hit + 0.3], [1, 0.86, 1.08, 1], clamp)})`,
              padding: "26px 64px",
              borderRadius: 999,
              backgroundColor: done ? "#3a3a3a" : "#ff0033",
              color: "#fff",
              fontFamily: REFERENCE_FONT_FAMILY,
              fontWeight: 800,
              fontSize: 72,
              boxShadow: "0 12px 50px rgba(0,0,0,0.55)",
            }}
          >
            {done ? "Subscribed" : "Subscribe"}
          </div>
        );
      })()}
      {shot.label && (
        <div
          style={{
            position: "absolute",
            left: 40,
            bottom: 40,
            fontFamily: REFERENCE_FONT_FAMILY,
            fontWeight: 700,
            fontSize: 30,
            color: "#fff",
            padding: "8px 18px",
            borderRadius: 8,
            backgroundColor: "rgba(0,0,0,0.6)",
            opacity: interpolate(t, [0.1, 0.4], [0, 1], clamp),
          }}
        >
          {shot.label}
        </div>
      )}
      {shot.fadeIn && <AbsoluteFill style={{ backgroundColor: "#000", opacity: interpolate(t, [0, 0.45], [1, 0], clamp) }} />}
    </AbsoluteFill>
  );
};

export const DocVideo: React.FC<DocVideoProps> = ({ durationSec, voices, shots, sounds = [], music = [] }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const f = (sec: number) => Math.round(sec * fps);
  const end = f(durationSec);
  if (!useBundledFonts()) return null;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {shots.map((s, i) => (
        <Sequence key={i} from={f(s.start)} durationInFrames={f(s.end) - f(s.start)}>
          <Shot shot={s} />
        </Sequence>
      ))}
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: interpolate(frame, [end - 30, end - 1], [0, 1], clamp) }} />
      {voices.map((v) => (
        <Sequence key={v.src} from={f(v.at)}>
          <Audio src={staticFile(v.src)} />
        </Sequence>
      ))}
      {sounds.map((s, i) => (
        <Sequence key={`s${i}`} from={f(s.at)}>
          <Audio src={staticFile(s.src)} volume={s.volume} />
        </Sequence>
      ))}
      {music.map((m) => {
        const len = f(m.end) - f(m.at);
        return (
          <Sequence key={m.src + m.at} from={f(m.at)} durationInFrames={len}>
            <Audio
              src={staticFile(m.src)}
              startFrom={f(m.from)}
              volume={(n) => m.volume * interpolate(n, [0, 60, len - f(m.fadeOut ?? 2), len - 1], [0, 1, 1, 0], clamp)}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
