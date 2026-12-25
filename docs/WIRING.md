# Wiring & Pinout Guide (`docs/WIRING.md`)

> **Always unplug USB and remove the 10 A battery fuse before wiring.**
> Mount the IP65 electronics enclosure **ABOVE** all plumbing and form U-shaped **drip loops** on every cable entering the box.

## 1. Power Bus (12 V Solar DC — Battery First, Solar Second)

```
[12V 10Ah LiFePO4 Battery]
   RED (+) ──[10A BLADE FUSE (<=15 cm from +)]──► Solar Controller BAT+
   BLK (-) ─────────────────────────────────────► Solar Controller BAT-

[20-30W 12V Solar Panel] (CONNECT SECOND!)
   PV+ ──► Solar Controller PV+
   PV- ──► Solar Controller PV-

Solar Controller LOAD+ (12 V) ──►
   ├─► 12 V -> 5 V Buck Converter ──► MCU 5 V / VIN & GND
   ├─► INA219 VIN+ ──► INA219 VIN- ──► UV-C LED Reactor (+)
   │                                    UV-C LED Reactor (-) ──► MOSFET #1 Drain (Source -> GND)
   └─► 12 V NC Solenoid Valve (+) ◄──[1N4007 Diode CATHODE/Silver Band]
       12 V NC Solenoid Valve (-) ───[1N4007 Diode ANODE]──► MOSFET #2 Drain (Source -> GND)
```

> **Check the diode stripe!** The **silver stripe (cathode)** of the `1N4007` flyback diode MUST point toward `+12 V` across the solenoid coil. Reversing it shorts `+12 V` to ground when the valve energizes.

---

## 2. MCU Pin Assignments (ESP32 DevKit & Raspberry Pi Pico 2)

| Function | ESP32 GPIO | Pico 2 GP | Notes |
|---|---|---|---|
| **UV-C MOSFET Gate** (`UV_OUT`) | `GPIO 25` | `GP 14` | Active-HIGH (with `10 kΩ` pull-down to GND so UV defaults OFF at boot) |
| **NC Solenoid Valve MOSFET Gate** (`VALVE_OUT`) | `GPIO 26` | `GP 15` | Active-HIGH (with `10 kΩ` pull-down to GND so valve defaults CLOSED at boot) |
| **Dispense Pushbutton** (`BTN_DISPENSE`) | `GPIO 27` | `GP 16` | Active-LOW with `INPUT_PULLUP` (wire button between pin & GND) |
| **Flow Sensor Pulse** (`FLOW_PULSE`) | `GPIO 32` | `GP 17` | YF-S201 yellow pulse wire (use `10 kΩ / 20 kΩ` divider if powered from 5 V so MCU sees ≤ 3.3 V!) |
| **DS18B20 Temp Probe** (`ONEWIRE_PIN`) | `GPIO 4` | `GP 18` | `4.7 kΩ` pull-up resistor between Data and `3.3 V` |
| **Optional Turbidity Analog** (`TURB_ADC`) | `GPIO 34` | `GP 26` | `0–3.3 V` analog input; leave disabled/grounded per config if using visual/manual check |
| **I2C SDA (INA219 + Optional OLED)** | `GPIO 21` | `GP 4` | `3.3 V` I2C bus (`INA219` default address `0x40`) |
| **I2C SCL (INA219 + Optional OLED)** | `GPIO 22` | `GP 5` | `3.3 V` I2C bus |
| **Status / Lockout Red LED** (`LED_FAULT`) | `GPIO 2` | `GP 25` | Lights solid when any safety lockout is active |

---

## 3. Fail-Safe Pull-Down Resistors (Mandatory)
Both MOSFET gates (`UV_OUT` and `VALVE_OUT`) **MUST** have a `10 kΩ` resistor from Gate to GND so that during MCU boot, crash, or watchdog reset, both outputs stay strictly `0 V` (UV OFF, NC valve CLOSED).
