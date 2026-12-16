# 02 — Server Brand Guide

## CPVP Network Identity
- **Server Name:** `CPVP Network`
- **Primary IP (Java & Bedrock):** `cpvpnetwork.net`
- **Bedrock / Console Port:** `19132`
- **Discord:** `discord.gg/cpvpnetwork` · **Store:** `store.cpvpnetwork.net`
- **Core Modes (Verified Live):** DonutSMP-style **Shop Survival** + **Crystal PvP Arena** (`Arena Cpvp`), with verified commands `/kit`, `/daily`, `/rtp`, `/shop`, `/afk`, `/shardshop`, `/tools`, `/ah`, `/order`, `/advent`, `/cf`, `/spawn` — full live server encyclopedia in [[02b-Server-Encyclopedia]]

## Visual Palette (`src/config/brand.ts`)
- Primary End Crystal Magenta: `#FF2AEF`
- Accent Violet: `#C026D3`
- Deep Purple: `#7E22CE`
- Dark Backdrop: `#140624`
- Highlight Gold: `#FACC15`

## Brand Files
- `public/brand/logo.png` — Square End Crystal + CPVP Network icon (great for `LogoPopIn` and `TierListOverlay` cards)
- `public/brand/banner.png` — Wide CPVP Network banner (great for `IpCtaBanner` outro)

## Reusing This Repo for Another Server
To adapt this factory for a friend's server:
1. Replace `public/brand/logo.png` and `public/brand/banner.png`.
2. Edit `BRAND` in `src/config/brand.ts` (`serverName`, `ip`, `bedrockPort`, `discord`, `colors`).
3. Update script templates in [[03-Viral-Hooks-and-Scripts]].
