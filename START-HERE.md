# START HERE — Plain-English Beginner Guide (Open 12 V Solar Rainwater Purifier)

> **Read this first if you have never built plumbing or solar electronics before.**
> You do **NOT** need to be an engineer, plumber, or programmer. This kit runs strictly on **safe 12 V solar DC** (like a car battery) — **zero household AC wall power**.

---

## The Whole Purifier in 5 Simple Pieces

1. **Roof Catch + First-Flush Pipe** — Throws away the first dusty/bird-dropping bucket of rain from your roof before clean rain enters your storage barrel.
2. **2 Clear Filter Canisters (`5 µm` Dirt + `1 µm` Carbon)** — Turns slightly cloudy rainwater crystal-clear and removes odor/taste. *(UV light cannot kill germs hiding behind mud!)*
3. **Sealed Stainless UV-C LED Tube (`265–275 nm`)** — Shines invisible sterilizing UV light through the flowing water inside a sealed metal tube (zero toxic mercury glass!).
4. **Safety Shutoff Valve (`NC` 12 V Solenoid) + Flow Spinner** — A normally-closed spring valve that **automatically slams shut** if the UV light dies, water flows too fast, or the battery runs low.
5. **The \$5 Brain + 12 V Solar Battery Box** — A tiny ESP32 or Raspberry Pi Pico 2 board (flashed in 1 click from your web browser—no coding!) powered by a small 20 W solar panel and sealed 12 V LiFePO4 battery.

---

## Honest Skill & Help Badges

- 🟢 **Do Yourself (Basic Wrenches & Screwdriver):** Mounting the 2 filter canisters, wrapping PTFE plumber's tape on threads, snapping push-fit food-grade tubing, plugging 12 V WAGO lever connectors, flashing the ESP32/Pico 2 via USB.
- 🟡 **Ask a Local Plumber / Hardware Shop:** Checking if your roof material is safe for rainwater drinking (never use lead flashing, asbestos cement, or tar/bitumen roofs!), sizing a First-Flush Diverter for your roof area, and leak-testing threaded brass/stainless fittings.
- 🔴 **Mandatory Public-Health Check (DO NOT SKIP):** Buying a simple **Coliform / *E. coli* presence-absence test vial** (or dropping a sample at your municipal/agricultural water lab) **before drinking the first glass** and every 6 months afterward.

---

## The 4 Golden Safety Rules (Never Break These)

1. **NEVER look at an active UV-C LED** — Even 2 seconds of direct UV-C light can painfully burn your eyes ("welder's flash"). Always keep the UV-C module sealed inside its metal housing before powering on.
2. **NEVER bypass the 2 pre-filters** — If water looks even slightly cloudy (`> 1 NTU`), UV-C germs hide in the shadows of dust particles.
3. **BATTERY FIRST, SOLAR SECOND** — Connect the sealed 12 V LiFePO4 battery to the solar charge controller *before* connecting the solar panel, and place a single **10 A blade fuse** on the **RED `+`** wire right beside the battery.
4. **TEST THE WATER BEFORE DRINKING** — Firmware interlocks check electrical health and flow speed, not live bacteria. Always verify with a Coliform/*E. coli* test!

---

## 30-Second Phone Photo Safety Check Prompt

Before snapping in the 10 A battery fuse for the first time, take **one bright overhead photo** of your open 12 V wiring box and plumbing layout, and paste it with this prompt into Gemini (or text it to a local technician):

> *"I am a beginner building an off-grid 12 V solar rainwater UV-C LED purifier. Please inspect this photo before I insert the 10 A battery fuse: (1) Is the fuse strictly on the RED (+) battery wire? (2) Is the 1N4007 flyback diode silver stripe pointing toward +12 V across the solenoid valve? (3) Are water pipes mounted BELOW and completely separate from the dry electronics box with drip loops? (4) Do the filter canisters run Sediment -> Carbon -> Flow Sensor -> UV-C Reactor -> NC Safety Valve -> Clean Tap in exact order? Point out anything unsafe in plain English."*

Next step: Open [`SHOPPING-GUIDE.md`](SHOPPING-GUIDE.md) to print your local Shopkeeper Cards!
