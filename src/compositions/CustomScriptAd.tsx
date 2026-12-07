import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { BRAND, WordTiming } from "../config/brand";
import { BackdropLayer } from "../components/BackdropLayer";
import { LogoPopIn } from "../components/LogoPopIn";
import { ServerJoinOverlay } from "../components/ServerJoinOverlay";
import { TierListOverlay } from "../components/TierListOverlay";
import { MoneyCounter } from "../components/MoneyCounter";
import { GuiPopupCard, GuiPopupItem } from "../components/GuiPopupCard";
import { IpCtaBanner } from "../components/IpCtaBanner";
import { WordCaptions } from "../components/WordCaptions";
import { HookBadge } from "../components/HookBadge";
import { CrossplayBadges } from "../components/CrossplayBadges";
import { SceneTransition, TransitionStyle } from "../components/SceneTransition";

export type SfxName = keyof typeof BRAND.sfx;

export interface CustomScene {
  id: string;
  startSec: number;
  durationSec: number;
  footage?: string;
  startFromSec?: number;
  playbackRate?: number;
  blurPx?: number;
  dim?: number;
  zoomAmount?: number;
  transition?: TransitionStyle;
  flashColor?: string;
  beatPulse?: boolean;
  sfx?: SfxName;
  sfxVolume?: number;
  overlay?:
    | "none"
    | "logo"
    | "banner"
    | "hook-badge"
    | "crossplay-badges"
    | "server-join"
    | "tier-list"
    | "money-counter"
    | "gui-card"
    | "cta";
  title?: string;
  subtitle?: string;
  logoMaxWidth?: number;
  badge?: string;
  items?: GuiPopupItem[];
  cardAlign?: "center" | "top";
  dropMode?: "intro" | "s-tier";
  showLogo?: boolean;
  counterFrom?: number;
  counterTo?: number;
  counterPrefix?: string;
  counterSuffix?: string;
}

export interface CustomScriptAdProps {
  audioPath?: string;
  hasAudio?: boolean;
  words?: WordTiming[];
  scenes: CustomScene[];
  captionsBottomPx?: number;
}

export const CustomScriptAd: React.FC<CustomScriptAdProps> = ({
  audioPath = "audio/how-to-join.mp3",
  hasAudio = false,
  words = [],
  scenes = [],
  captionsBottomPx = 180,
}) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.colors.bgDark }}>
      {hasAudio && audioPath ? <Audio src={staticFile(audioPath)} /> : null}

      {scenes.map((scene, idx) => {
        const from = Math.round(scene.startSec * fps);
        const durationInFrames = Math.max(15, Math.round(scene.durationSec * fps));
        const defaultBlur =
          scene.overlay === "server-join" || scene.overlay === "tier-list" || scene.overlay === "cta"
            ? 7
            : 0;
        const blur = scene.blurPx ?? defaultBlur;
        const dim = scene.dim ?? 0.3;
        const transition: TransitionStyle =
          scene.transition ?? (idx === 0 ? "slam" : idx % 2 === 0 ? "whip" : "flash");

        return (
          <Sequence key={scene.id} from={from} durationInFrames={durationInFrames}>
            <SceneTransition
              durationInFrames={durationInFrames}
              style={transition}
              flashColor={scene.flashColor ?? (idx === 0 ? BRAND.colors.primary : "#FFFFFF")}
              flashOpacity={idx === 0 ? 0.35 : 0.42}
              beatPulse={scene.beatPulse ?? true}
            >
              <BackdropLayer
                footage={scene.footage}
                startFromSec={scene.startFromSec ?? 0}
                playbackRate={scene.playbackRate ?? 1}
                blurPx={blur}
                dim={dim}
                zoomAmount={scene.zoomAmount ?? 0.09}
              />
              {scene.overlay === "logo" ? (
                <LogoPopIn
                  variant="logo"
                  subtitle={scene.subtitle}
                  maxWidth={scene.logoMaxWidth ?? 520}
                />
              ) : null}
              {scene.overlay === "banner" ? (
                <LogoPopIn
                  variant="banner"
                  subtitle={scene.subtitle}
                  maxWidth={scene.logoMaxWidth ?? 560}
                />
              ) : null}
              {scene.overlay === "hook-badge" ? (
                <HookBadge title={scene.title} subtitle={scene.subtitle} />
              ) : null}
              {scene.overlay === "crossplay-badges" ? (
                <CrossplayBadges title={scene.title} />
              ) : null}
              {scene.overlay === "server-join" ? <ServerJoinOverlay /> : null}
              {scene.overlay === "tier-list" ? (
                <TierListOverlay dropMode={scene.dropMode ?? "s-tier"} />
              ) : null}
              {scene.overlay === "money-counter" ? (
                <MoneyCounter
                  from={scene.counterFrom ?? 0}
                  to={scene.counterTo ?? 2450}
                  prefix={scene.counterPrefix ?? ""}
                  suffix={scene.counterSuffix ?? ""}
                  label={scene.title}
                />
              ) : null}
              {scene.overlay === "gui-card" ? (
                <GuiPopupCard
                  title={scene.title || BRAND.serverName}
                  subtitle={scene.subtitle}
                  badge={scene.badge}
                  items={scene.items}
                  verticalAlign={scene.cardAlign ?? "center"}
                />
              ) : null}
              {scene.overlay === "cta" ? (
                <IpCtaBanner
                  showLogo={scene.showLogo ?? true}
                  topHint={scene.title || "JOIN NOW"}
                />
              ) : null}
            </SceneTransition>
            {scene.sfx && BRAND.sfx[scene.sfx] ? (
              <Audio src={BRAND.sfx[scene.sfx]} volume={scene.sfxVolume ?? 0.48} />
            ) : null}
          </Sequence>
        );
      })}

      {words.length > 0 ? <WordCaptions words={words} bottomOffsetPx={captionsBottomPx} /> : null}
    </AbsoluteFill>
  );
};
