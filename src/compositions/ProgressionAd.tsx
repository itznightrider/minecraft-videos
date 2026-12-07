import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { BRAND } from "../config/brand";
import { BackdropLayer } from "../components/BackdropLayer";
import { LogoPopIn } from "../components/LogoPopIn";
import { MoneyCounter } from "../components/MoneyCounter";
import { GuiPopupCard } from "../components/GuiPopupCard";
import { IpCtaBanner } from "../components/IpCtaBanner";
import { WordCaptions } from "../components/WordCaptions";
import { SceneTransition } from "../components/SceneTransition";
import { AdCompositionProps } from "./HowToJoinAd";

export const PROGRESSION_SCRIPT =
  "Zero ELO. That is how I started on CPVP Network. Here is how far I climbed in one day. Grabbed a free crystal kit, warmed up in FFA, and queued ranked duels. Five straight crystal pops later, zero ELO turned into two thousand four hundred. Join now on cpvpnetwork.net!";

export const ProgressionAd: React.FC<AdCompositionProps> = ({
  footageHook = "",
  footageAction = "",
  footageOutro = "",
  audioFile = "audio/progression.mp3",
  hasAudio = false,
  words = [],
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  const s1 = Math.round(3.0 * fps);
  const s2 = Math.round(3.2 * fps);
  const s3 = Math.round(5.0 * fps);
  const s4 = Math.round(4.6 * fps);
  const s5Start = s1 + s2 + s3 + s4;
  const s5 = Math.max(60, durationInFrames - s5Start);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.colors.bgDark }}>
      {hasAudio ? <Audio src={staticFile(audioFile)} /> : null}

      <Sequence from={0} durationInFrames={s1}>
        <SceneTransition durationInFrames={s1} style="slam" flashColor={BRAND.colors.crystalRed} flashOpacity={0.38}>
          <BackdropLayer footage={footageHook} dim={0.3} />
          <MoneyCounter from={0} to={0} prefix="" suffix=" ELO" label="DAY 1 START" />
        </SceneTransition>
        <Audio src={BRAND.sfx.pop} volume={0.5} />
      </Sequence>

      <Sequence from={s1} durationInFrames={s2}>
        <SceneTransition durationInFrames={s2} style="whip" flashOpacity={0.42}>
          <BackdropLayer footage={footageAction} dim={0.25} />
          <LogoPopIn variant="logo" subtitle="UNRANKED TO #1" />
        </SceneTransition>
        <Audio src={BRAND.sfx.whoosh} volume={0.45} />
      </Sequence>

      <Sequence from={s1 + s2} durationInFrames={s3}>
        <SceneTransition durationInFrames={s3} style="flash" flashOpacity={0.42}>
          <BackdropLayer footage={footageAction} dim={0.28} />
          <GuiPopupCard
            title="CRYSTAL LOADOUT READY"
            badge="/KIT CRYSTAL"
            subtitle="Full Netherite, End Crystals, Totems & Respawn Anchors"
            items={[
              { label: "Warmup", value: "Crystal FFA", color: BRAND.colors.primary },
              { label: "Ranked", value: "1v1 & 2v2", color: BRAND.colors.gold },
            ]}
          />
        </SceneTransition>
        <Audio src={BRAND.sfx.click} volume={0.5} />
      </Sequence>

      <Sequence from={s1 + s2 + s3} durationInFrames={s4}>
        <SceneTransition durationInFrames={s4} style="slam" flashColor={BRAND.colors.gold} flashOpacity={0.45}>
          <BackdropLayer footage={footageAction} dim={0.3} />
          <MoneyCounter from={0} to={2400} prefix="" suffix=" ELO" label="5 WIN STREAK" />
        </SceneTransition>
        <Audio src={BRAND.sfx.chime} volume={0.45} />
      </Sequence>

      <Sequence from={s5Start} durationInFrames={s5}>
        <SceneTransition durationInFrames={s5} style="flash" flashColor={BRAND.colors.primary} flashOpacity={0.48} exitZoom={false}>
          <BackdropLayer footage={footageOutro} blurPx={6} dim={0.38} />
          <IpCtaBanner showLogo topHint="CLIMB THE LEADERBOARD" />
        </SceneTransition>
        <Audio src={BRAND.sfx.chime} volume={0.55} />
      </Sequence>

      {words.length > 0 ? <WordCaptions words={words} bottomOffsetPx={160} /> : null}
    </AbsoluteFill>
  );
};
