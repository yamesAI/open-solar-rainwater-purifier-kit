#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Telemetry parser, UV-C dose auditor, and SDG 6 exporter for Open Solar Rainwater Purifier ($SRW,1)."""

from __future__ import annotations

import argparse
import json
import sys
from dataclasses import dataclass
from typing import Iterable, List, Optional

FAULT_NAMES = {
    0x01: "UV_CURRENT_FAULT",
    0x02: "OVERFLOW_LOCKOUT",
    0x04: "LOW_UV_DOSE",
    0x08: "HIGH_TURBIDITY",
    0x10: "FROST_LOCKOUT",
    0x20: "LOW_BATTERY",
    0x40: "FILTER_SERVICE_DUE",
}


@dataclass(frozen=True)
class WaterFrame:
    uptime_ms: int
    state: str
    dispense_req: bool
    uv_on: bool
    valve_open: bool
    uv_ma: float
    flow_lpm: float
    dose_mj_cm2: float
    turb_ntu: float
    water_c: float
    batt_v: float
    total_liters: float
    fault_mask: int

    @property
    def active_faults(self) -> List[str]:
        return [name for bit, name in FAULT_NAMES.items() if self.fault_mask & bit]


def parse_srw_line(line: str) -> Optional[WaterFrame]:
    text = line.strip()
    if not text.startswith("$SRW,"):
        return None
    parts = text.split(",")
    if len(parts) != 15 or parts[1] != "1":
        return None
    try:
        return WaterFrame(
            uptime_ms=int(parts[2]),
            state=parts[3],
            dispense_req=parts[4] == "1",
            uv_on=parts[5] == "1",
            valve_open=parts[6] == "1",
            uv_ma=float(parts[7]),
            flow_lpm=float(parts[8]),
            dose_mj_cm2=float(parts[9]),
            turb_ntu=float(parts[10]),
            water_c=float(parts[11]),
            batt_v=float(parts[12]),
            total_liters=float(parts[13]),
            fault_mask=int(parts[14]),
        )
    except ValueError:
        return None


def build_sdg_impact_report(frames: Iterable[WaterFrame]) -> dict:
    frame_list = list(frames)
    safe_liters = max((f.total_liters for f in frame_list), default=0.0)
    dispensing_frames = [f for f in frame_list if f.valve_open]
    min_dose = min((f.dose_mj_cm2 for f in dispensing_frames), default=0.0)
    lockout_count = sum(1 for f in frame_list if f.state == "LOCKOUT")

    # Modeled educational estimates (~0.075 Wh/L UV-C + solenoid energy)
    uv_energy_wh = round(safe_liters * 0.075, 2)
    pet_bottles_avoided = int(round(safe_liters))
    co2_vs_lpg_boil = round(safe_liters * 0.018, 3)
    co2_vs_bottled_pet = round(safe_liters * 0.083, 3)

    return {
        "schema": "sdg-impact-v1",
        "kit": "open-solar-rainwater-purifier-kit",
        "methodology": "modeled_estimate",
        "verified": False,
        "safe_liters_dispensed": round(safe_liters, 2),
        "min_dispensing_dose_mj_cm2": round(min_dose, 1),
        "lockout_events": lockout_count,
        "uv_energy_wh_est": uv_energy_wh,
        "pet_bottles_1l_avoided_est": pet_bottles_avoided,
        "co2e_kg_avoided_vs_boiling_lpg_est": co2_vs_lpg_boil,
        "co2e_kg_avoided_vs_bottled_pet_est": co2_vs_bottled_pet,
        "sdg_tags": ["SDG-6", "SDG-7", "SDG-12", "SDG-13"],
        "notes": "Unverified educational estimate. Verify potability with Coliform/E. coli water tests.",
    }


def main(argv: Optional[List[str]] = None) -> int:
    parser = argparse.ArgumentParser(description="Parse $SRW,1 rainwater purifier telemetry and export SDG 6 summary.")
    parser.add_argument("--input", "-i", help="Log file path (defaults to stdin)")
    parser.add_argument("--export-sdg", action="store_true", help="Print sdg-impact-v1 JSON report")
    args = parser.parse_args(argv)

    stream = open(args.input, "r", encoding="utf-8") if args.input else sys.stdin
    try:
        frames = [f for line in stream if (f := parse_srw_line(line)) is not None]
    finally:
        if args.input:
            stream.close()

    if args.export_sdg:
        print(json.dumps(build_sdg_impact_report(frames), indent=2))
    else:
        for f in frames:
            faults = ",".join(f.active_faults) or "OK"
            print(
                f"[{f.uptime_ms/1000:6.1f}s] {f.state:<10} UV={'ON' if f.uv_on else 'OFF':<3} "
                f"VALVE={'OPEN' if f.valve_open else 'SHUT':<4} {f.uv_ma:5.1f}mA "
                f"{f.flow_lpm:4.2f}L/m dose={f.dose_mj_cm2:5.1f}mJ/cm2 "
                f"turb={f.turb_ntu:4.2f}NTU {f.batt_v:4.2f}V tot={f.total_liters:6.2f}L [{faults}]"
            )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
