// SPDX-License-Identifier: MIT
#include "water_core.h"

#include <stdio.h>

static float clampf_val(float v, float lo, float hi) {
  if (v < lo) return lo;
  if (v > hi) return hi;
  return v;
}

WaterPurifierController::WaterPurifierController(const PurifierConfig& cfg)
    : cfg_(cfg), warmup_elapsed_s_(0.0f), total_liters_(0.0f) {}

float WaterPurifierController::estimate_dose_mj_cm2(
    const PurifierConfig& cfg, float uv_ma, float flow_lpm, float turb_ntu) {
  if (uv_ma < cfg.min_uv_ma || uv_ma > cfg.max_uv_ma) return 0.0f;
  const float eff_flow = flow_lpm > 0.25f ? flow_lpm : 0.25f;
  const float led_factor = clampf_val(uv_ma / cfg.nominal_uv_ma, 0.0f, 1.0f);
  const float clarity_factor = clampf_val(1.0f - 0.35f * (turb_ntu > 0.0f ? turb_ntu : 0.0f), 0.15f, 1.0f);
  return (cfg.rated_dose_at_1lpm / eff_flow) * led_factor * clarity_factor;
}

const char* WaterPurifierController::state_name(PurifierState s) {
  switch (s) {
    case STATE_IDLE:
      return "IDLE";
    case STATE_UV_WARMUP:
      return "UV_WARMUP";
    case STATE_DISPENSING:
      return "DISPENSING";
    case STATE_LOCKOUT:
    default:
      return "LOCKOUT";
  }
}

PurifierOutputs WaterPurifierController::step(const PurifierInputs& in) {
  PurifierOutputs out = {STATE_IDLE, false, false, 0.0f, total_liters_, FAULT_NONE};
  const float dt = in.dt_s > 0.0f ? in.dt_s : 0.0f;

  // Advisory filter service reminder
  if (total_liters_ >= cfg_.filter_service_l) {
    out.fault_mask |= FAULT_FILTER_DUE;
  }

  // Hard environmental & battery interlocks always evaluated
  uint16_t hard_faults = FAULT_NONE;
  if (in.batt_v < cfg_.min_batt_v) hard_faults |= FAULT_LOW_BATT;
  if (in.water_c < cfg_.min_water_c) hard_faults |= FAULT_FROST;
  if (in.turb_ntu > cfg_.max_turb_ntu) hard_faults |= FAULT_TURBIDITY;
  if (in.flow_lpm > cfg_.max_flow_lpm) hard_faults |= FAULT_OVERFLOW;

  if (!in.dispense_req) {
    warmup_elapsed_s_ = 0.0f;
    out.fault_mask |= hard_faults;
    out.state = (hard_faults != FAULT_NONE) ? STATE_LOCKOUT : STATE_IDLE;
    out.uv_on = false;
    out.valve_open = false;
    out.dose_mj_cm2 = 0.0f;
    return out;
  }

  // User requested drinking water: verify pre-conditions first
  if (hard_faults != FAULT_NONE) {
    warmup_elapsed_s_ = 0.0f;
    out.fault_mask |= hard_faults;
    out.state = STATE_LOCKOUT;
    out.uv_on = false;
    out.valve_open = false;
    out.dose_mj_cm2 = 0.0f;
    return out;
  }

  // Energize UV-C LED first and check live INA219 current health
  out.uv_on = true;
  const bool uv_healthy = (in.uv_ma >= cfg_.min_uv_ma) && (in.uv_ma <= cfg_.max_uv_ma);

  if (warmup_elapsed_s_ < cfg_.uv_warmup_s) {
    warmup_elapsed_s_ += dt;
    // Allow 0.5 s initial MOSFET turn-on settling before flagging open-circuit UV fault
    if (warmup_elapsed_s_ >= 0.5f && !uv_healthy) {
      out.fault_mask |= FAULT_UV_CURRENT;
      out.state = STATE_LOCKOUT;
      out.uv_on = false;
      out.valve_open = false;
      warmup_elapsed_s_ = 0.0f;
      return out;
    }
    out.state = STATE_UV_WARMUP;
    out.valve_open = false;
    out.dose_mj_cm2 = estimate_dose_mj_cm2(cfg_, in.uv_ma, in.flow_lpm, in.turb_ntu);
    return out;
  }

  // Warmup complete — verify UV-C health and live fluence dose before opening NC valve
  if (!uv_healthy) {
    out.fault_mask |= FAULT_UV_CURRENT;
    out.state = STATE_LOCKOUT;
    out.uv_on = false;
    out.valve_open = false;
    warmup_elapsed_s_ = 0.0f;
    return out;
  }

  const float dose = estimate_dose_mj_cm2(cfg_, in.uv_ma, in.flow_lpm, in.turb_ntu);
  out.dose_mj_cm2 = dose;
  if (dose < cfg_.min_dose_mj_cm2) {
    out.fault_mask |= FAULT_LOW_DOSE;
    out.state = STATE_LOCKOUT;
    out.valve_open = false;
    return out;
  }

  // All safety gates passed -> open NC solenoid valve & integrate treated volume
  out.state = STATE_DISPENSING;
  out.valve_open = true;
  if (in.flow_lpm > 0.0f && dt > 0.0f) {
    total_liters_ += (in.flow_lpm / 60.0f) * dt;
  }
  out.total_liters = total_liters_;
  if (total_liters_ >= cfg_.filter_service_l) {
    out.fault_mask |= FAULT_FILTER_DUE;
  }
  return out;
}

int WaterPurifierController::format_telemetry(
    char* buf, size_t len, uint32_t uptime_ms,
    const PurifierInputs& in, const PurifierOutputs& out) {
  return snprintf(
      buf, len,
      "$SRW,1,%lu,%s,%d,%d,%d,%.1f,%.2f,%.1f,%.2f,%.1f,%.2f,%.2f,%u",
      static_cast<unsigned long>(uptime_ms),
      state_name(out.state),
      in.dispense_req ? 1 : 0,
      out.uv_on ? 1 : 0,
      out.valve_open ? 1 : 0,
      static_cast<double>(in.uv_ma),
      static_cast<double>(in.flow_lpm),
      static_cast<double>(out.dose_mj_cm2),
      static_cast<double>(in.turb_ntu),
      static_cast<double>(in.water_c),
      static_cast<double>(in.batt_v),
      static_cast<double>(out.total_liters),
      static_cast<unsigned>(out.fault_mask));
}
