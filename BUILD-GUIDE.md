# Step-by-Step Build & Commissioning Guide

> **Estimated build time:** 1 weekend afternoon (3–5 hours) with basic wrenches, screwdriver, and wire stripper.
> Always review [`SAFETY.md`](SAFETY.md) and our 2 illustrated posters (`docs/images/water-5-pieces-overview.jpg` and `docs/images/water-step-by-step-guide.jpg`) before starting.

---

## Step 1 — 🟡 Verify Roof & Install First-Flush Diverter
1. Confirm roof material is food-safe (clean metal or tile—never asbestos, lead-flashed, or fresh bitumen/tar).
2. Fit a fine stainless-steel mosquito/leaf mesh over the tank inlet.
3. Install a vertical PVC **First-Flush Diverter** pipe (~1–2 L per m² of catchment roof) with a slow-drip bottom bleed cap so the first dusty runoff bypasses your clean storage tank.
4. Elevate your shaded, opaque food-grade rainwater tank at least **1.0–1.5 m** above the purifier for gravity flow (or use a small 12 V food-grade diaphragm pump with 1.5–2.0 bar pressure switch if tank is at ground level).

---

## Step 2 — 🟢 Assemble the Plumbing Train (Strict Flow Order)
Mount all plumbing components on a vertical board **BELOW** the dry electronics area in this **exact** left-to-right flow sequence:

`Rainwater Tank` → `Ball Shutoff Valve` → `Stage 1: 5 µm Sediment Housing` → `Stage 2: 1 µm Carbon Block (CTO)` → `1.5 L/min Flow Restrictor` → `Hall Flow Sensor (YF-S201)` → `Sealed UV-C LED Stainless Reactor` → `Normally-Closed (NC) 12 V Solenoid Valve` → `Lead-Free Drinking Tap`

- Wrap **3–4 clockwise turns of white PTFE tape** on every male pipe thread. Do not overtighten plastic housings.
- **Pre-flush BEFORE connecting the UV-C reactor:** Disconnect the tube right before the UV-C reactor, open the tank valve, and flush **10–15 L** of water into a bucket until all black carbon fines run 100% crystal clear. Then reconnect to the UV-C reactor!

---

## Step 3 — 🟢 Flash & Dry-Bench Test the $5 Brain (No Water Yet)
1. Flash `v1.0.0` firmware with **zero coding** from the Unified Hub (`https://open-alternative-energy.yamesai.workers.dev/#flasher`):
   - **ESP32:** Plug USB data cable into Chrome/Edge → click **⚡ 1-Click Flash ESP32**.
   - **Raspberry Pi Pico 2:** Hold `BOOTSEL`, plug USB, release, and drag-and-drop `open-solar-rainwater-purifier-pico2.uf2` onto `RP2350`.
2. Unplug USB before wiring 12 V power.
3. Follow [`docs/WIRING.md`](docs/WIRING.md) to wire:
   - 10 A blade fuse on RED `+` battery wire → Solar Charge Controller `BAT` terminals (**Battery FIRST**).
   - 20–30 W Solar Panel → Solar Charge Controller `PV` terminals (**Solar SECOND**).
   - 12 V → 5 V buck converter → ESP32/Pico 2.
   - Logic-level N-MOSFET #1 → **12 V UV-C LED Reactor** (measured through `INA219` high-side current sensor).
   - Logic-level N-MOSFET #2 → **12 V NC Solenoid Valve** with **1N4007 flyback diode** (silver stripe to `+12 V`).
   - `YF-S201` flow sensor, `DS18B20` water temperature probe, optional turbidity sensor, and `Dispense` momentary button.
4. Snap an overhead photo of the open box and run the **30-Second Phone Photo Safety Check** (`START-HERE.md`) before inserting the 10 A fuse!

---

## Step 4 — 🟢 Interlock Verification & 🔴 Mandatory Water Test
1. Insert the 10 A fuse. Press and hold the `Dispense` button:
   - Verify the **UV-C LED reactor energizes first** (`3 s` warm-up/current check), `INA219` reads healthy current (typically `300–700 mA`), and ONLY THEN does the `NC` solenoid valve click open.
2. **Fault Simulation Test (Do all 3!):**
   - **Test A (UV-C unplugged):** Unplug the UV-C connector and press `Dispense` → valve MUST stay **CLOSED** and `UV_FAULT` must appear in telemetry.
   - **Test B (Power cut):** Pull the 10 A fuse while dispensing → water flow MUST stop instantly (proves valve is truly `NC`).
   - **Test C (Flow speed check):** Time how long it takes to fill a 1.0 L bottle → must take **at least 40 seconds** (`≤ 1.5 L/min`).
3. **🔴 Final Potability Check:** Collect a sample from the clean drinking tap and run a **Coliform / *E. coli* presence-absence test** (see [`docs/WATER-TESTING.md`](docs/WATER-TESTING.md)). Only drink once the test returns negative (zero Coliform / zero *E. coli*)!
