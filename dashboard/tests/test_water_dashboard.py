# SPDX-License-Identifier: MIT
from water_dashboard import build_sdg_impact_report, parse_srw_line


def test_parse_valid_dispensing_line():
    line = "$SRW,1,15000,DISPENSING,1,1,1,455.0,1.25,67.5,0.20,21.5,12.85,12.40,0"
    frame = parse_srw_line(line)
    assert frame is not None
    assert frame.state == "DISPENSING"
    assert frame.uv_on is True
    assert frame.valve_open is True
    assert frame.dose_mj_cm2 == 67.5
    assert frame.total_liters == 12.40
    assert frame.active_faults == []


def test_parse_lockout_fault_flags():
    line = "$SRW,1,22000,LOCKOUT,1,0,0,12.0,0.00,0.0,1.60,18.0,12.70,12.40,9"
    frame = parse_srw_line(line)
    assert frame is not None
    assert frame.valve_open is False
    assert "UV_CURRENT_FAULT" in frame.active_faults
    assert "HIGH_TURBIDITY" in frame.active_faults


def test_sdg_impact_report_honest_unverified():
    lines = [
        "$SRW,1,10000,DISPENSING,1,1,1,450.0,1.40,59.8,0.20,20.0,12.80,100.00,0",
        "$SRW,1,11000,LOCKOUT,1,0,0,0.0,0.00,0.0,1.80,20.0,12.80,100.00,8",
    ]
    frames = [parse_srw_line(l) for l in lines]
    report = build_sdg_impact_report([f for f in frames if f is not None])
    assert report["schema"] == "sdg-impact-v1"
    assert report["verified"] is False
    assert report["methodology"] == "modeled_estimate"
    assert report["safe_liters_dispensed"] == 100.0
    assert report["lockout_events"] == 1
    assert report["pet_bottles_1l_avoided_est"] == 100
    assert "SDG-6" in report["sdg_tags"]
