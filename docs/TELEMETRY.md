# Serial Telemetry Protocol (`$SRW,1` — Solar Rainwater UV-LED Purifier)

The ESP32 / Raspberry Pi Pico 2 emits one ASCII CSV line per second over USB Serial at `115200 baud` (`8N1`).

## Line Format

```text
$SRW,1,<uptime_ms>,<state>,<dispense_req>,<uv_on>,<valve_open>,<uv_ma>,<flow_lpm>,<dose_mj_cm2>,<turb_ntu>,<water_c>,<batt_v>,<total_liters>,<fault_mask>
```

### Field Reference

| Index | Field | Type | Description |
|---:|---|---|---|
| 0 | `header` | string | Fixed `$SRW` (Solar Rainwater) |
| 1 | `ver` | int | Schema version `1` |
| 2 | `uptime_ms` | uint32 | Milliseconds since boot |
| 3 | `state` | string | `IDLE`, `UV_WARMUP`, `DISPENSING`, `LOCKOUT` |
| 4 | `dispense_req` | 0/1 | `1` while user holds the Dispense button |
| 5 | `uv_on` | 0/1 | `1` when UV-C LED MOSFET is energized |
| 6 | `valve_open` | 0/1 | `1` ONLY when all safety checks pass and NC solenoid is open |
| 7 | `uv_ma` | float | Measured UV-C LED current from INA219 (`mA`) |
| 8 | `flow_lpm` | float | Instantaneous flow rate (`L/min`) |
| 9 | `dose_mj_cm2` | float | Estimated UV-C fluence dose (`mJ/cm²`, target ≥ `40.0`) |
| 10 | `turb_ntu` | float | Measured turbidity (`NTU`, lockout > `1.0`) |
| 11 | `water_c` | float | Water/pipe temperature (`°C`, frost lockout < `2.0`) |
| 12 | `batt_v` | float | 12 V LiFePO4 bus voltage (`V`, lockout < `11.5`) |
| 13 | `total_liters` | float | Cumulative safe-dispensed liters (`L`) for filter replacement tracking |
| 14 | `fault_mask` | uint16 | Bitmask of active safety lockouts (see below) |

### Fault Bitmask (`fault_mask`)

| Bit | Hex | Flag | Meaning |
|---:|---|---|---|
| 0 | `0x01` | `FAULT_UV_CURRENT` | UV-C LED current `< 80 mA` (open/dead) or `> 1200 mA` (short) |
| 1 | `0x02` | `FAULT_OVERFLOW` | Flow rate `> 2.0 L/min` (contact time too short) |
| 2 | `0x04` | `FAULT_LOW_DOSE` | Estimated UV-C fluence `< 40.0 mJ/cm²` |
| 3 | `0x08` | `FAULT_TURBIDITY` | Turbidity `> 1.0 NTU` (water too cloudy for UV-C) |
| 4 | `0x10` | `FAULT_FROST` | Pipe temperature `< 2.0 °C` (freeze damage risk) |
| 5 | `0x20` | `FAULT_LOW_BATT` | 12 V battery `< 11.5 V` |
| 6 | `0x40` | `FAULT_FILTER_DUE` | Cumulative volume `≥ 2000 L` (advisory/service reminder; pre-filters due) |
