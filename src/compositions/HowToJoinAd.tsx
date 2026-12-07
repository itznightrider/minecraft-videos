import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { BRAND, WordTiming } from "../config/brand";
import { BackdropLayer } from "../components/BackdropLayer";
import { LogoPopIn } from "../components/LogoPopIn";
import { ServerJoinOverlay } from "../components/ServerJoinOverlay";
import { GuiPopupCard } from "../components/GuiPopupCard";
import { IpCtaBanner } from "../components/IpCtaBanner";
import { WordCaptions } from "../components/WordCaptions";
import { SceneTransition } from "../components/SceneTransition";

export interface AdCompositionProps {
  footageHook?: string;
  footageAction?: string;
  footageOutro?: string;
  audioFile?: string;
  hasAudio?: boolean;
  words?: WordTiming[];
}

export const HOW_TO_JOIN_SCRIPT =
  "Bored of dead PvP servers? Here is how to join CPVP Network. Click Multiplayer, Add Server, type cpvpnetwork.net, and Bedrock port 19132. Hit Done, click Join, and you are in. Practice crystal combos, climb ranked duels, and play on Java, Bedrock, or Console. Join now!";

export const HowToJoinAd: React.FC<AdCompositionProps> = ({
  footageHook = "",
  footageAction = "",
  footageOutro = "",
  audioFile = "audio/how-to-join.mp3",
  hasAudio = false,
  words = [],
}) => {
  const { fps, durationInFrames } = useVideoConfig();

  const introFrames = Math.round(2.3 * fps);
  const joinFrames = Math.round(8.2 * fps);
  const showcaseFrames = Math.max(60, Math.round(4.2 * fps));
  const outroStart = introFrames + joinFrames + showcaseFrames;
  const outroFrames = Math.max(60, durationInFrames - outroStart);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.colors.bgDark }}>
      {hasAudio ? <Audio src={staticFile(audioFile)} /> : null}

      {/* Scene 1: Hook + CPVP Network Logo Pop */}
      <Sequence from={0} durationInFrames={introFrames}>
        <SceneTransition durationInFrames={introFrames} style="slam" flashColor={BRAND.colors.primary} flashOpacity={0.35}>
          <BackdropLayer footage={footageHook} dim={0.3} />
          <LogoPopIn variant="logo" subtitle="CRYSTAL PVP • DUELS • FFA" />
        </SceneTransition>
        <Audio src={BRAND.sfx.pop} volume={0.55} />
      </Sequence>

      {/* Scene 2: Animated Multiplayer + Add Server Typing */}
      <Sequence from={introFrames} durationInFrames={joinFrames}>
        <SceneTransition durationInFrames={joinFrames} style="whip" flashOpacity={0.38} beatPulse={false}>
          <BackdropLayer footage={footageAction} blurPx={8} dim={0.45} />
          <ServerJoinOverlay />
        </SceneTransition>
        <Audio src={BRAND.sfx.whoosh} volume={0.4} />
      </Sequence>
      <Sequence from={introFrames + Math.round(joinFrames * 0.28)}>
        <Audio src={BRAND.sfx.click} volume={0.5} />
      </Sequence>
      <Sequence from={introFrames + Math.round(joinFrames * 0.72)}>
        <Audio src={BRAND.sfx.click} volume={0.55} />
      </Sequence>

      {/* Scene 3: Gameplay / Mode Showcase Card */}
      <Sequence from={introFrames + joinFrames} durationInFrames={showcaseFrames}>
        <SceneTransition durationInFrames={showcaseFrames} style="flash" flashOpacity={0.48}>
          <BackdropLayer footage={footageAction} dim={0.25} />
          <GuiPopupCard
            title="INSTANT CRYSTAL PVP"
            badge="24/7 ONLINE"
            subtitle="Zero lag crystal practice, ranked 1v1 duels & seasonal updates"
            items={[
              { label: "Crystal FFA", value: "/warp ffa", color: BRAND.colors.primary },
              { label: "Ranked Duels", value: "/duel", color: BRAND.colors.gold },
              { label: "Free Kits", value: "/kit", color: BRAND.colors.green },
              { label: "Crossplay", value: "Port 19132", color: "#60A5FA" },
            ]}
          />
        </SceneTransition>
        <Audio src={BRAND.sfx.whoosh} volume={0.4} />
      </Sequence>

      {/* Scene 4: Final IP CTA Banner */}
      <Sequence from={outroStart} durationInFrames={outroFrames}>
        <SceneTransition durationInFrames={outroFrames} style="slam" flashColor={BRAND.colors.primary} flashOpacity={0.45} exitZoom={false}>
          <BackdropLayer footage={footageOutro} blurPx={6} dim={0.4} />
          <IpCtaBanner showLogo topHint="PLAY TODAY" />
        </SceneTransition>
        <Audio src={BRAND.sfx.chime} volume={0.5} />
      </Sequence>

      {/* Word-by-word captions */}
      {words.length > 0 ? <WordCaptions words={words} bottomOffsetPx={160} /> : null}
    </AbsoluteFill>
  );
};
