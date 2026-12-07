import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { BRAND, WordTiming } from "../config/brand";
import { BackdropLayer } from "../components/BackdropLayer";
import { LogoPopIn } from "../components/LogoPopIn";
import { ServerJoinOverlay } from "../components/ServerJoinOverlay";
import { TierListOverlay } from "../components/TierListOverlay";
import { MoneyCounter } from "../components/MoneyCounter";
import { GuiPopupCard } from "../components/GuiPopupCard";
import { IpCtaBanner } from "../components/IpCtaBanner";
import { WordCaptions } from "../components/WordCaptions";

export interface CustomScene {
  id: string;
  startSec: number;
  durationSec: number;
  footage?: string;
  overlay?: "none" | "logo" | "banner" | "server-join" | "tier-list" | "money-counter" | "gui-card" | "cta";
  title?: string;
  subtitle?: string;
  counterFrom?: number;
  counterTo?: number;
  counterPrefix?: string;
}

export interface CustomScriptAdProps {
  audioPath?: string;
  hasAudio?: boolean;
  words?: WordTiming[];
  scenes: CustomScene[];
}

export const CustomScriptAd: React.FC<CustomScriptAdProps> = ({
  audioPath = "audio/how-to-join.mp3",
  hasAudio = false,
  words = [],
  scenes = [],
}) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.colors.bgDark }}>
      {hasAudio && audioPath ? <Audio src={staticFile(audioPath)} /> : null}

      {scenes.map((scene) => {
        const from = Math.round(scene.startSec * fps);
        const durationInFrames = Math.max(15, Math.round(scene.durationSec * fps));
        const blur = scene.overlay === "server-join" || scene.overlay === "tier-list" || scene.overlay === "cta" ? 7 : 0;

        return (
          <Sequence key={scene.id} from={from} durationInFrames={durationInFrames}>
            <BackdropLayer footage={scene.footage} blurPx={blur} dim={0.32} />
            {scene.overlay === "logo" ? <LogoPopIn variant="logo" subtitle={scene.subtitle} /> : null}
            {scene.overlay === "banner" ? <LogoPopIn variant="banner" subtitle={scene.subtitle} /> : null}
            {scene.overlay === "server-join" ? <ServerJoinOverlay /> : null}
            {scene.overlay === "tier-list" ? <TierListOverlay dropMode="s-tier" /> : null}
            {scene.overlay === "money-counter" ? (
              <MoneyCounter
                from={scene.counterFrom ?? 0}
                to={scene.counterTo ?? 2450}
                prefix={scene.counterPrefix ?? ""}
                label={scene.title}
              />
            ) : null}
            {scene.overlay === "gui-card" ? (
              <GuiPopupCard title={scene.title || BRAND.serverName} subtitle={scene.subtitle} />
            ) : null}
            {scene.overlay === "cta" ? <IpCtaBanner showLogo topHint={scene.title || "JOIN NOW"} /> : null}
          </Sequence>
        );
      })}

      {words.length > 0 ? <WordCaptions words={words} bottomOffsetPx={160} /> : null}
    </AbsoluteFill>
  );
};
