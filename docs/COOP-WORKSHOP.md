# Community Clean-Water Kiosk, School & Clinic Hub Blueprint (`SDG 3, 5, 6, 8`)

> **Open-Plans Model:** All hardware schematics, firmware, CAD, and documentation in this repository are MIT-licensed and free to build. Local water committees, women-led micro-enterprises, schools, clinics, and plumbers can operate sustainable off-grid clean-water stations or teach paid build workshops—without proprietary mercury bulbs or vendor lock-in.
>
> **Public-Health Reminder:** Read [`SAFETY.md`](../SAFETY.md) ([ES](../SAFETY.es.md) · [FR](../SAFETY.fr.md)) and [`WATER-TESTING.md`](WATER-TESTING.md) first. Treated water MUST pass a **Coliform / *E. coli* presence-absence test** before anyone drinks it, and every 6 months afterward.

---

## 1. Community Clean-Water Kiosk, School & Clinic Hub Model

A single **12 V solar rainwater UV-C LED station** fed by a clean metal school, clinic, or community-hall roof (with a 2,000–10,000 L shaded food-grade storage tank) can safely dispense **40–150+ liters of drinking water per day** on a 20–30 W solar panel:

1. **Unit of service (cooperative kiosk or school/clinic hub):**
   - **Community kiosk:** Households bring clean 10 L–20 L jerrycans and pay a transparent micro-fee per jerrycan (a fraction of bottled water or firewood/LPG boiling cost) that funds replacement 10-inch filter cartridges (`5 µm` sediment + `1 µm` carbon) and 6-month water-lab tests, while paying a local kiosk operator (**SDG 5 & 8**).
   - **School & clinic hub:** Cuts waterborne illness (**SDG 3 & 6**), eliminates hours of daily water collection or firewood gathering, and displaces thousands of single-use PET plastic bottles per year.
2. **Role of open telemetry (`sdg-impact-v1`):**
   - The ESP32 / Pico 2 streams `$SRW,1` serial telemetry ([`TELEMETRY.md`](TELEMETRY.md)), and the companion logger ([`dashboard/water_dashboard.py`](../dashboard/water_dashboard.py)) records **safe liters purified, live UV-C LED current (`mA`), calculated UV fluence dose (`mJ/cm²`), and lockout fault events**.
   - Exporting `sdg-impact-v1` JSON summaries ([`SDG-IMPACT.md`](SDG-IMPACT.md)) gives village water committees, NGOs, and municipal partners auditable proof of daily safe-water output and filter-change compliance (`"verified": false` educational/operational estimate until paired with lab Coliform reports).
3. **Preventive Maintenance & Water-Testing Schedule (local operator job):**
   - **Weekly:** Wipe the stainless drinking spout with 70% alcohol, verify water in a clear glass over printed text is crystal-clear (`< 1 NTU`), check the first-flush leaf screen and bleed cap, and inspect the 12 V battery voltage (`>= 12.2 V` resting) and fault LED.
   - **Monthly:** Brush dust off the 20–30 W solar panel, verify the 1.0 L bottle fill time is still **>= 40 seconds** (`<= 1.5 L/min`), inspect push-fit fittings and drip loops for moisture, and review cumulative liters on `$SRW,1` telemetry.
   - **Every 6 Months (or 2,000 L — whichever comes first):**
     - Replace both 10-inch pre-filter cartridges (`5 µm` sediment + `1 µm` CTO carbon block) and flush **10–15 L** to waste *before* reconnecting the UV-C reactor.
     - Gently clean the UV-C reactor quartz window with dilute white vinegar if mineral scale appears (power OFF!).
     - Run a **mandatory Coliform / *E. coli* presence-absence test** (and an annual roof-runoff lead/copper/pH check) per [`WATER-TESTING.md`](WATER-TESTING.md) and log the dated result on the station clipboard.

---

## 2. Two-Day Local Build Workshop Outline (`SDG 4 & 8`)

Designed for 6–12 participants (youth apprentices, community plumbers, teachers, or cooperative operators) with basic hand tools and zero prior coding experience:

- **Day 1 (Safety, Bench Wiring & Fail-Safe Dry-Run):**
  - Review [`SAFETY.md`](../SAFETY.md): UV-C `265–275 nm` eye/skin burn rules (never energize open; never substitute purple UV-A `365–405 nm`), banned roof materials (no asbestos, lead flashing, or fresh tar/bitumen), NSF-61 food-grade plumbing, and Battery-First / Solar-Second 12 V rules.
  - Flash the ESP32 via **1-click browser ESP Web Tools** (or drag-and-drop the `.uf2` file onto Raspberry Pi Pico 2) — zero IDE setup required.
  - Wire the dry IP65 electronics box on the bench (`10 A` blade fuse on RED `+`, `12 V → 5 V` buck, 2× logic-level N-MOSFETs with `10 kΩ` pull-downs, `INA219`, `1N4007` flyback diode with silver stripe to `+12 V`, `YF-S201`, `DS18B20`, and `Dispense` button).
  - Run the **30-Second Phone Photo Safety Check** ([`START-HERE.md`](../START-HERE.md)) before inserting the `10 A` fuse, then pass dry-run interlock tests (UV unplugged → `UV_FAULT` valve stays closed; fuse pulled → instant spring-shut).
- **Day 2 (Plumbing Train, Carbon Flush & Potability Sign-Off):**
  - Inspect the catchment roof, fit the stainless leaf screen, and assemble the PVC **First-Flush Diverter** (~1–2 L per m² roof).
  - Mount the dry IP65 box **physically ABOVE** the plumbing board with U-shaped cable drip loops, then assemble the twin 10-inch filter housings (`5 µm` sediment → `1 µm` CTO carbon block) with 3–4 turns of PTFE tape and leak-check under tank head.
  - **Flush 15 L** through the new carbon filter into a bucket until 100% crystal-clear *before* attaching the sealed UV-C LED reactor, `NC` solenoid valve, and lead-free tap.
  - Verify `>= 40 s` per 1.0 L bottle (`<= 1.5 L/min`), verify `300–700 mA` UV-C current on `$SRW,1` telemetry, and collect the **mandatory Coliform / *E. coli* commissioning sample** (24–48 h incubation) — sign off drinking access **only** after a negative result!
