# Start Here: Complete Beginner's Guide (Open 12 V Solar Rainwater Purifier)

**Never built plumbing or solar electronics before? You are in the right place.**

This kit runs strictly on **safe 12 V solar power** (like a small car battery)—**zero household wall electricity**. Follow each calm, bite-sized step below from roof to clean tap!

> **Important Safety Rule:** Read [`SAFETY.md`](SAFETY.md) ([Español](SAFETY.es.md) · [Français](SAFETY.fr.md)) first. Never power an open UV-C LED, never bypass the 2 pre-filters, and **always run a Coliform / *E. coli* water test before drinking**.

---

## Can I Build This With Zero Experience?

- **Time needed:** 1 weekend afternoon (about 3–5 hours).
- **What you will make:** An off-grid 12 V solar rainwater drinking station that shuts off automatically if anything fails.
- **Tools you need at home:** Adjustable wrench, Phillips (`+`) and flat (`−`) screwdrivers, wire stripper or scissors, bucket, timer/phone, and white plumber's tape.
- **Honest Skill & Help Badges:**
  - 🟢 **Anyone Can Do This:** Mounting the 2 filter canisters, wrapping plumber's tape, clicking lever wire nuts, and flashing the \$5 brain over USB.
  - 🟡 **Ask a Local Plumber / Hardware Shop:** Check if your roof is safe for drinking water. Ask for help sizing the First-Flush pipe and testing leaks.
  - 🔴 **Mandatory Public-Health Check (DO NOT SKIP):** Run a **Coliform / *E. coli* water test** before drinking the first glass, and repeat every 6 months.

---

## The Whole Purifier in 5 Simple Pieces

![5-Piece Overview of the Open 12 V Solar Rainwater UV-LED Purifier](docs/images/water-5-pieces-overview.jpg)

1. **Roof Catch + First-Flush Pipe:** Throws away the first dusty bucket of rain before clean rain enters your storage tank.
2. **2 Clear Filter Canisters (`5 µm` Dirt + `1 µm` Carbon):** Turns cloudy rainwater crystal-clear and removes odor and taste. *(UV light cannot kill germs hiding behind mud!)*
3. **Sealed Stainless UV-C LED Tube (`265–275 nm`):** Shines invisible sterilizing UV light through flowing water inside a sealed metal tube—zero toxic mercury glass!
4. **Safety Shutoff Valve + Flow Spinner:** A spring-loaded valve **slams shut** automatically if the UV light fails, flow runs too fast, or battery power drops.
5. **The \$5 Brain + 12 V Solar Box:** An ESP32 or Raspberry Pi Pico 2 runs on a small 20 W solar panel and sealed 12 V battery.

---

## The 4 Golden Safety Rules (Never Break These)

1. **NEVER look at a lit UV-C LED:** Direct UV-C light burns eyes ("welder's flash") and skin within seconds. Keep the LED sealed inside its metal tube before turning on power.
2. **NEVER skip the 2 pre-filters:** Even slightly cloudy water (`> 1 NTU`) lets germs hide in the shadow of dirt particles.
3. **BATTERY FIRST, SOLAR SECOND:** Connect the 12 V battery to the solar controller *before* connecting the solar panel. Put one **10 A fuse** on the **RED `+`** battery wire.
4. **TEST THE WATER BEFORE DRINKING:** Sensors measure electricity and flow speed, not live bacteria. Always pass a Coliform / *E. coli* test first!

---

## Step-by-Step Visual Cheat Sheet (Print or Save to Phone)

![4-Step Safe Assembly Guide for the Solar Rainwater Purifier](docs/images/water-step-by-step-guide.jpg)

---

## Step 0: Where Do I Buy Parts?

Skip the technical spreadsheet for now.
Open **[`SHOPPING-GUIDE.md`](SHOPPING-GUIDE.md)** on your phone or print it out.

- Every item is grouped into 4 real neighborhood stores (Plumbing/Hardware, Solar/Electronics, Pharmacy/Water Lab, and 3D Print Shop).
- Each card includes English, Español, and Français clerk scripts plus **"❌ DO NOT BUY IF..."** mistake warnings.

---

## Step 1: Your 10-Minute "First Win" (Before Touching Pipes!) 🟢

Load the free brain software on your table first—zero coding required!

**Parts needed right now:** 1× ESP32 (or Raspberry Pi Pico 2) brain board, 1× USB data cable
**Tools needed right now:** Any computer with Chrome or Edge browser

1. Plug the brain board into your computer with a USB data cable (not a charge-only cable).
2. **No-code 1-click install:**
   - **If using an ESP32:** Open the Unified Hub (`https://open-alternative-energy.yamesai.workers.dev/#flasher`) in Chrome or Edge and click **⚡ 1-Click Flash ESP32** (uses **ESP Web Tools**).
   - **If using a Raspberry Pi Pico 2:** Hold the tiny white `BOOTSEL` button while plugging in USB. Release it and drag-and-drop `open-solar-rainwater-purifier-pico2.uf2` onto the `RP2350` drive—just like copying a photo!
3. Leave the USB cable plugged in for 10 seconds and watch the status LED blink calmly.

> **✋ Stop and Check Your Work (30 seconds):**
> - Did the upload finish cleanly with no error popup?
> - If yes, your purifier brain is ready! **Unplug USB now** before touching any wires.

---

## Step 2: Check Your Roof & Fit the First-Flush Pipe 🟡

**Parts needed right now:** Stainless mosquito/leaf mesh, PVC First-Flush pipe kit, shaded food-grade rainwater tank
**Tools needed right now:** Measuring tape, handsaw or PVC cutter (or ask a local plumber)

1. **Check your roof material first:** Only collect rain from clean metal or tile roofs. **Never** use asbestos cement, lead flashing, copper-treated, or fresh tar roofs.
2. Fasten a fine stainless mesh screen over the tank inlet to block leaves and mosquitoes.
3. Fit a vertical PVC First-Flush pipe (`~1–2 L` per m² of roof) with a slow-drip bottom cap. Raise your tank **1.0–1.5 m** above the tap for gravity flow.

> **✋ Stop and Check Your Work (30 seconds):**
> - Pour a bucket of water down the gutter: does it fill the First-Flush pipe first before overflowing into the clean tank?
> - Does the bottom cap drip out slowly so the pipe resets before the next rain?

---

## Step 3: Connect the 2 Filters & Flush 15 Liters First 🟢

**Parts needed right now:** Twin 10-inch filters (`5 µm` + `1 µm`), `1.5 L/min` limiter, flow spinner, UV-C tube, safety valve, tap, tubing, PTFE tape
**Tools needed right now:** Adjustable wrench, filter wrench, 20 L bucket

1. Mount all plumbing on a sturdy board **BELOW** your dry electronics box, in this exact left-to-right flow order:

```text
Tank -> Shutoff Valve -> 5 um Dirt -> 1 um Carbon -> 1.5 L/min Limiter -> Flow Spinner -> UV-C Tube -> Safety Valve -> Clean Tap
```

2. Wrap **3–4 clockwise turns** of white PTFE tape on every male thread. Hand-tighten plastic canisters gently so you do not crack them.
3. **STOP — Mandatory Pre-Flush:** Unhook the tube *before* the UV-C metal tube. Flush **15 liters** into a bucket until all black carbon dust clears, then reconnect UV-C.

> **✋ Stop and Check Your Work (30 seconds):**
> - Wipe every joint with a dry paper towel—any wet spots? Tighten gently or add 1 turn of PTFE tape.
> - Hold a clear glass of flushed water over printed text: can you read the letters crisply?

---

## Step 4: Wire the Dry 12 V Box ABOVE the Pipes 🟢

**STOP — Order Guard:** Keep the **10 A fuse OUT** and USB unplugged while wiring!

**Parts needed right now:** Dry `IP65` box, 12 V solar kit + 10 A fuse, 5 V step-down, 2× switch modules, `1N4007` diode, sensors, button, WAGO nuts
**Tools needed right now:** Small flat screwdriver, wire stripper, zip ties

1. Mount the waterproof electronics box **physically ABOVE** all filters and pipes. Bend a **U-shaped drip loop** in every cable entering the box so water drips down, never inside.
2. Follow [`docs/WIRING.md`](docs/WIRING.md) to wire the 12 V solar controller (**Battery FIRST** with the 10 A fuse holder on RED `+`, **Solar SECOND**). Then connect the 5 V step-down box.
3. Wire the `1N4007` diode across the safety valve with its **silver stripe pointing to `+12 V`**. Confirm both `10 kΩ` safety resistors connect to `GND`.

> **✋ Stop and Check Your Work (30 seconds):**
> - Gently tug every WAGO lever nut and screw terminal—zero loose wires or stray copper strands.
> - Double-check the diode silver stripe points toward the `+12 V` (RED) valve wire.

---

## Step 5: 📸 30-Second Phone Photo Safety Check (Before Inserting the Fuse!)

Wait before snapping in the 10 A battery fuse! Take **one bright overhead photo** of your open 12 V box and plumbing. Paste it into Gemini (or text a local technician) with this exact prompt:

> *"I am a beginner building an off-grid 12 V solar rainwater UV-C LED purifier. Please inspect this photo before I insert the 10 A battery fuse: (1) Is the fuse strictly on the RED (+) battery wire? (2) Is the 1N4007 diode silver stripe pointing toward +12 V across the safety valve? (3) Are water pipes mounted BELOW and completely separate from the dry electronics box with drip loops? (4) Do the parts run Dirt Filter -> Carbon Block -> Flow Spinner -> UV-C Tube -> Safety Valve -> Clean Tap in exact order? Point out anything unsafe in plain English."*

---

## Step 6: Test Every Safety Shutoff & 🔴 Run the Water Test 🟢 / 🔴

**Parts needed right now:** 10 A blade fuse, 1.0 L bottle, Coliform / *E. coli* test vial
**Tools needed right now:** Phone stopwatch, 70% rubbing alcohol wipe

1. Snap in the **10 A fuse** and hold `Dispense`. The UV-C metal tube turns on for **3 seconds first**, then the safety valve clicks open.
2. **Run all 3 safety checks:**
   - **UV unplugged test:** Unplug the UV-C tube and press `Dispense` → valve MUST stay **SHUT** and the red fault LED lights up.
   - **Power-cut test:** Pull the 10 A fuse while water runs → water MUST stop **instantly**.
   - **Speed test:** Time filling a `1.0 L` bottle → it MUST take **40 seconds or longer** (`≤ 1.5 L/min`).
3. **🔴 Mandatory Drinking Test:** Wipe the tap with alcohol, run water 15 seconds, and fill a **Coliform / *E. coli* test vial** ([`docs/WATER-TESTING.md`](docs/WATER-TESTING.md)). Only drink once the test comes back **negative**!

---

## Plain-English Troubleshooting ("If Something Goes Wrong")

| What You See | Likely Cause | Simple 1-Line Fix |
|---|---|---|
| **Water will not dispense (valve stays closed)** | Safety lockout active or battery under `11.5 V` | Check the red fault LED, confirm the 10 A fuse is seated, and charge the 12 V battery in sunlight. |
| **Very slow trickle from the clean tap** | Clogged `5 µm` dirt cartridge or tank too low | Swap the `5 µm` sediment cartridge, clean the flow limiter screen, or raise the tank to `1.5 m`. |
| **UV fault alarm (`UV_FAULT` / red LED)** | UV-C plug loose, dead LED, or wrong wiring | Unplug power, check UV-C wires and current sensor (`300–700 mA` normal); boil drinking water until fixed! |
| **Freeze lockout (`< 2 °C` cold weather)** | Pipe temperature probe is below `2.0 °C` | Drain the filters and UV-C tube before freezing weather so ice cannot crack the quartz window. |
| **Water looks slightly cloudy or tinted** | Muddy tank or skipped carbon flush | **Do NOT drink!** Check the First-Flush pipe, replace both pre-filters, and flush 15 L before UV-C. |
| **Failed Coliform / *E. coli* test (positive)** | Dirty tank/tap, fake UV-A LED, or flow too fast | **Do NOT drink!** Sanitize tank/pipes (`50 ppm` bleach, then rinse), verify `265–275 nm` UV-C and `≥ 40 s/L`, and re-test until negative. |

*Want to check your solar panel size and UV-C dose online before buying parts? Try the free [Live UV-C Dose & Solar Simulator](https://open-solar-rainwater-purifier-kit.yamesai.workers.dev/)!*
