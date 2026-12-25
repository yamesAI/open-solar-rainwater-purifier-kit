# Open 12 V Solar Rainwater UV-LED Purifier Simulator (`sim/`)

**Live Portal:** https://open-solar-rainwater-purifier-kit.yamesai.workers.dev/  
**Unified 5-Kit Hub & 1-Click Firmware Flasher:** https://open-alternative-energy.yamesai.workers.dev/

Interactive UV-C disinfection fluence (`mJ/cm²`), fail-safe Normally-Closed (`NC`) valve interlock tester, and 12 V solar rainwater-harvesting simulator for **Kit 05 (`yamesAI/open-solar-rainwater-purifier-kit`)** (UN SDG 6).

![5-Piece Rainwater UV-C Purifier Overview](public/images/water-5-pieces-overview.jpg)

---

## Features

- **Interactive Animated Plumbing & UV-C Flow SVG** — Real-time animated schematic showing water clarity tint (`NTU`), flow speed (`L/min`), sealed 265–275 nm UV-C LED chamber status (`INA219` current health), and the `NC` safety solenoid valve snapping **OPEN (green)** or **LOCKOUT SHUT (red)** instantaneously.
- **Live UV-C Dose-vs-Flow Curve** — Plots disinfection fluence (`mJ/cm²`) against flow rate with the `40 mJ/cm²` safety threshold and `2.0 L/min` hardware/firmware overflow cutoff clearly marked.
- **Safety Interlock & Catchment Engine (`src/waterPhysics.ts`)** — Models UV-C optical fluence, turbidity attenuation, 12 V LiFePO4 cloudy-day autonomy, 2,000 L pre-filter wear, roof catchment + First-Flush diverter sizing, and honest SDG 6 / 12 / 13 estimates (`verified: false`).
- **Multilingual Shopkeeper Cards (`EN / ES / FR`) & Illustrated Posters** — Instant language toggle for English, Español, and Français store cards, plus 2 polarity-verified 16:9 assembly posters.

---

## Quick Start (Local Development)

```bash
cd sim
npm ci
npm run dev      # http://localhost:5173
```

## Verification & Build

```bash
npm test         # Run 4 Node unit tests for UV-C dose & NC valve lockouts
npm run build    # TypeScript strict check + Vite production bundle (dist/)
```

## Deploying to Cloudflare Workers

Configured via [`wrangler.jsonc`](wrangler.jsonc) serving `./dist`:

```bash
npx wrangler deploy
```

> **Public Health & Safety Notice:** NOT NSF/ANSI 55 or WHO certified (`UNVERIFIED`). UV-C requires `< 1 NTU` pre-filtered water and does NOT remove dissolved lead, asbestos, nitrates, or PFAS. Never look at an active UV-C LED, never bypass the NC safety valve, and always pass a Coliform / *E. coli* test before drinking. See [`../SAFETY.md`](../SAFETY.md).
