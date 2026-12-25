# Water Testing & Verification Protocol (`docs/WATER-TESTING.md`)

> **Why this file matters most:** Electronics can measure voltage, LED current, and flow rate—they **cannot** see bacteria. Before anyone drinks water from a newly built or serviced purifier, run a real microbiological test.

---

## 1. When You MUST Test Treated Water
1. **Before first drink** on any new build (commissioning test).
2. **After changing** the UV-C LED module, cleaning the quartz sleeve, or opening the plumbing train.
3. **Every 6 months** (and after heavy storms or long dry-season tank refills).
4. **Immediately** if anyone notices any change in taste, odor, cloudiness, or if a fault lockout occurred.

---

## 2. How to Run a Low-Cost Coliform / *E. coli* Presence-Absence Test
1. Wash hands thoroughly and wipe the clean stainless drinking tap spout with 70% rubbing alcohol (wait 30 seconds).
2. Run the purifier into a discard cup for **15 seconds** to flush the spout.
3. Without touching the inside of the cap or bottle rim, fill the sterile test bottle to the line (`100 mL` for standard vials) and close tightly.
4. Keep the bottle warm (`25–35 °C`, out of direct sunlight) for **24–48 hours** per the test kit label.
5. Read results:
   - **No color change (negative):** Zero detectable Total Coliform / *E. coli* in 100 mL.
   - **Color change / positive:** **DO NOT DRINK.** Shut off the tap, sanitize the tank & downstream tubing with food-grade chlorine bleach (`50 ppm` for 1 hour, then flush clean), inspect the UV-C LED & quartz sleeve, confirm `≤ 1.5 L/min` flow and `< 1 NTU` clarity, and **re-test until negative**.

---

## 3. Annual Roof-Runoff Chemistry Check
Once per year (especially on older buildings), test a tank sample with a basic lab or strip test for:
- **Lead / Copper / Zinc** (must be zero/below WHO drinking limits; confirms roof flashing/paint isn't leaching).
- **pH** (rainwater is slightly acidic `pH 5.5–6.5`; a small limestone/calcite post-filter cartridge can gently remineralize and raise pH to `~7.0`).
- **Turbidity** (must look crystal clear in a tall glass over printed text, `< 1 NTU`).
