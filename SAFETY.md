# Safety & Public Health Manual — Open 12 V Solar Rainwater UV-LED Purifier

> **CRITICAL DISCLAIMER — UNCERTIFIED OPEN-SOURCE HARDWARE**
> This project is **NOT** NSF/ANSI 55 (Class A or Class B), WHO Scheme, UL, CE, or FCC certified. No warranty of potability or regulatory compliance is expressed or implied. **Improperly built or maintained water systems can cause severe waterborne illness.** Read every rule below before building or drinking any water.

---

## 1. Microbiological Limits (What UV-C Can and Cannot Do)

| Contaminant | Removed by 5 µm + 1 µm Carbon + UV-C? | Mandatory Safeguard |
|---|---|---|
| Bacteria (*E. coli*, *Salmonella*, *Vibrio*), Viruses, *Giardia*/*Cryptosporidium* | **Inactivated by UV-C ONLY when dose ≥ 40 mJ/cm² AND turbidity < 1 NTU** | Mandatory 5 µm sediment + 1 µm carbon pre-filter, `≤ 1.5 L/min` mechanical flow restrictor, firmware UV current & flow interlocks, AND Coliform/*E. coli* lab verification. |
| Dirt, mud, tannins, algae color (`> 1 NTU`) | **Blocks UV-C light!** | Never run cloudy pond/river water straight into UV-C. Replace 5 µm sediment cartridge whenever flow slows or cartridge browns. |
| Dissolved heavy metals (lead, arsenic, copper), nitrates, fluoride, salt, PFAS | **NOT removed by UV-C** | Collect rainwater **only** from clean, food-safe metal (unpainted/food-grade coated steel/aluminum) or tile roofs with lead-free gutters—**NEVER** asbestos cement, lead-flashed, copper-treated, or fresh tar/bitumen roofs. |
| Bird droppings, pollen, roof dust | Reduced by First-Flush + pre-filters | Install a **First-Flush Diverter** (~1–2 L discarded per m² of roof) + stainless leaf screen before the storage tank. |

---

## 2. UV-C Radiation Hazard (`265–275 nm`)

- **Severe Eye & Skin Injury Risk:** Direct exposure to `265–275 nm` UV-C light causes painful photokeratitis ("welder's flash") and skin burns within seconds—even though UV-C is nearly invisible to human eyes.
- **Hard Rule:** **NEVER** power on an unmounted or open UV-C LED board. Only energize the UV-C module when it is fully sealed inside its opaque stainless-steel/PTFE flow reactor with water connections attached.
- **Watch out for fake UV-A LEDs:** Purple `365–405 nm` UV-A LEDs do **NOT** disinfect water. Verify `265–275 nm` UV-C datasheet specs and test treated water with a Coliform/*E. coli* kit.

---

## 3. Fail-Safe Mechanical & Firmware Interlocks (Never Bypass)

The system uses defense-in-depth so no single failure can dispense untreated water:
1. **Normally-Closed (`NC`) 12 V Food-Grade Solenoid Valve:** Spring-loaded shut when power is lost, wire breaks, or firmware faults.
2. **Mechanical `1.5 L/min` Flow Restrictor:** Physical backup capping flow speed even if the flow sensor fails.
3. **Real-Time UV-C LED Current Monitor (`INA219`):** If the UV-C LED burns out (open circuit, `< 80 mA`) or shorts (`> 1200 mA`), firmware immediately shuts the `NC` valve.
4. **Over-Flow & Low-Dose Lockout:** If flow exceeds `2.0 L/min` or calculated fluence drops below `40 mJ/cm²`, firmware shuts the `NC` valve.
5. **Turbidity (`> 1.0 NTU`), Frost (`< 2.0 °C`), & Low-Battery (`< 11.5 V`) Lockouts:** Prevents disinfecting cloudy water, freezing/cracking the quartz UV sleeve, or brownout valve chatter.
6. **Hardware Watchdog (5 s):** If the MCU hangs, it reboots and drops the MOSFET gate so the `NC` valve closes automatically.

---

## 4. Electrical & Water Separation (12 V Solar DC)

- Mount the waterproof electronics enclosure **physically ABOVE** all water filters, valves, and tubing, and form U-shaped **drip loops** on every sensor/valve cable so condensation can never wick into the box.
- Place a single **10 A blade fuse** on the **RED `+`** battery cable within 15 cm of the battery terminal.
- Wire a **1N4007 flyback diode** directly across the 12 V solenoid valve coil (silver stripe toward `+12 V`) to clamp inductive voltage spikes.
- Connect **Battery First → Solar Panel Second** to the solar charge controller. Use a sealed LiFePO4 battery with built-in BMS (and low-temp charge cutoff if temperatures drop below `0 °C`).

---

## 5. Mandatory Commissioning & Ongoing Maintenance

1. Flush new sediment and carbon cartridges for **10 minutes** to waste before routing into the UV-C reactor (prevents carbon dust from fouling the quartz window).
2. Run a **Coliform / *E. coli* presence-absence test** on treated tap water before anyone drinks from a new build.
3. Clean the quartz window every 6 months (gentle vinegar wipe if hard-water scale appears) and replace pre-filters every 6 months or 2,000 L (whichever comes first).
4. **Backup rule:** If the red `LOCKOUT` LED lights up, **do NOT bypass the valve**—boil drinking water for 1 full minute (3 minutes above 2,000 m elevation) until repaired and re-tested.
