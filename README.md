# Open 12 V Off-Grid Solar Rainwater UV-LED Purifier Kit (Kit 05)

> **⚠️ SAFETY & PUBLIC HEALTH NOTICE — NOT CERTIFIED**
> These are free, MIT-licensed open-source educational hardware blueprints and firmware. They are **NOT** NSF/ANSI 55, WHO, UL, CE, or FCC certified, and **no physical kits are sold here**. UV-C disinfection ONLY works on **clear, pre-filtered water (`< 1 NTU`)** and does **NOT** remove dissolved heavy metals, lead, asbestos, nitrates, or PFAS. Always read [`SAFETY.md`](SAFETY.md) and verify treated water with a **Coliform / *E. coli* water test kit or local public-health lab** before drinking!

- **Live UV-C Dose & Solar Simulator + Shopkeeper Cards:** https://open-solar-rainwater-purifier-kit.yamesai.workers.dev/
- **Unified Ecosystem Hub (1-Click Browser Flasher & All Kits):** https://open-alternative-energy.yamesai.workers.dev/
- **New to hardware or plumbing?** Start with **[`START-HERE.md`](START-HERE.md)** and **[`SHOPPING-GUIDE.md`](SHOPPING-GUIDE.md)** (includes English / Español / Français Shopkeeper Cards).

---

## Why This Kit Exists (SDG 6 · Clean Water & Sanitation)

Commercial off-grid solar UV purifiers cost \$1,200–\$3,500+ and lock communities into proprietary mercury UV bulbs and sealed electronics. This kit builds a **12 V extra-low-voltage, mercury-free UV-C LED rainwater drinking station** for **~\$165–\$290 in generic local parts**:

1. **First-Flush Roof Diverter + 2-Stage Pre-Filtration** (`5 µm` polypropylene sediment + `1 µm` coconut-shell activated carbon block) to clear silt, bird droppings, color, and taste so UV-C light can penetrate.
2. **Sealed Stainless-Steel 265–275 nm UV-C LED Flow Reactor** (zero toxic mercury glass tubes, instant-on with zero warm-up wait, ~5,000–10,000 h LED life).
3. **Hard Fail-Safe Normally-Closed (`NC`) 12 V Food-Grade Solenoid Valve + Flow Restrictor (`≤ 1.5 L/min`)** controlled by the same **\$5 ESP32 or Raspberry Pi Pico 2** brain used across all OpenSourceAlternativeEnergy kits.
   - If UV-C LED current drops outside its healthy window → **Valve snaps CLOSED** (zero untreated water reaches the tap).
   - If flow exceeds rated `2.0 L/min` (which would drop UV dose below `40 mJ/cm²`) → **Valve snaps CLOSED**.
   - If turbidity rises above `1.0 NTU`, battery drops below `11.5 V`, or pipe temperature drops below `2.0 °C` (freeze risk) → **Valve snaps CLOSED**.

---

## Illustrated Beginner Posters

| Diagram A · 5-Piece Overview | Diagram B · 4-Step Mistake-Proof Assembly |
|---|---|
| ![5-Piece Overview](docs/images/water-5-pieces-overview.jpg) | ![4-Step Safe Assembly](docs/images/water-step-by-step-guide.jpg) |

---

## Repository Structure

| Path | What's Inside |
|---|---|
| [`START-HERE.md`](START-HERE.md) | Plain-English beginner walkthrough + 🟢/🟡/🔴 skill badges + phone photo safety prompt |
| [`SHOPPING-GUIDE.md`](SHOPPING-GUIDE.md) | Printable "Show This to the Shopkeeper" cards (EN / ES / FR) + mistake guards |
| [`SAFETY.md`](SAFETY.md) | Microbiology limits, UV-C eye safety, roof-runoff bans, fail-safe interlocks & water testing |
| [`BUILD-GUIDE.md`](BUILD-GUIDE.md) | Step-by-step plumbing, dry-bench electronics test, filter flush & commissioning |
| [`BOM.csv`](BOM.csv) | 16-item × 15-column circularity Bill of Materials (local equivalents, repair, salvage, EOL) |
| [`docs/`](docs/) | `WIRING.md`, `TELEMETRY.md` (`$SRW,1`), `SDG-IMPACT.md`, `WATER-TESTING.md` |
| [`cad/`](cad/) | Parametric OpenSCAD weatherproof brain enclosure, UV reactor saddle & flow bracket |
| [`firmware/`](firmware/) | C++11 `water_core` fail-safe controller + PlatformIO native Unity tests + ESP32/Pico 2 builds |
| [`dashboard/`](dashboard/) | Python `$SRW,1` serial telemetry parser, UV dose auditor & SDG 6 JSON exporter (`pytest`) |
| [`sim/`](sim/) | Live browser UV-C Fluence (`mJ/cm²`), Filter Life & 12 V Solar Autonomy simulator (Vite + TS) |

---

## Quick Verification Commands

```bash
# 1. Native C++11 firmware safety interlock tests
cd firmware && pio test -e native

# 2. Python telemetry & SDG 6 exporter tests
PYTHONPATH=dashboard pytest dashboard

# 3. Browser UV-C dose simulator tests & build
cd sim && npm ci && npm test && npm run build
```

MIT License — see [`LICENSE`](LICENSE).
