// SPDX-License-Identifier: MIT
#pragma once

#include <stddef.h>
#include <stdint.h>

enum PurifierState {
  STATE_IDLE = 0,
  STATE_UV_WARMUP = 1,
  STATE_DISPENSING = 2,
  STATE_LOCKOUT = 3,
};

// Fault bitmask constants (docs/TELEMETRY.md)
static const uint16_t FAULT_NONE = 0x00;
static const uint16_t FAULT_UV_CURRENT = 0x01;
static const uint16_t FAULT_OVERFLOW = 0x02;
static const uint16_t FAULT_LOW_DOSE = 0x04;
static const uint16_t FAULT_TURBIDITY = 0x08;
static const uint16_t FAULT_FROST = 0x10;
static const uint16_t FAULT_LOW_BATT = 0x20;
static const uint16_t FAULT_FILTER_DUE = 0x40;

struct PurifierConfig {
  float uv_warmup_s;
  float min_uv_ma;
  float max_uv_ma;
  float nominal_uv_ma;
  float max_flow_lpm;
  float min_dose_mj_cm2;
  float rated_dose_at_1lpm;
  float max_turb_ntu;
  float min_water_c;
  float min_batt_v;
  float filter_service_l;
};

struct PurifierInputs {
  bool dispense_req;
  float uv_ma;
  float flow_lpm;
  float turb_ntu;
  float water_c;
  float batt_v;
  float dt_s;
};

struct PurifierOutputs {
  PurifierState state;
  bool uv_on;
  bool valve_open;
  float dose_mj_cm2;
  float total_liters;
  uint16_t fault_mask;
};

class WaterPurifierController {
 public:
  explicit WaterPurifierController(const PurifierConfig& cfg);

  PurifierOutputs step(const PurifierInputs& in);
  void set_total_liters(float liters) { total_liters_ = liters >= 0.0f ? liters : 0.0f; }
  float total_liters() const { return total_liters_; }

  static float estimate_dose_mj_cm2(const PurifierConfig& cfg, float uv_ma, float flow_lpm, float turb_ntu);
  static const char* state_name(PurifierState s);
  static int format_telemetry(char* buf, size_t len, uint32_t uptime_ms,
                              const PurifierInputs& in, const PurifierOutputs& out);

 private:
  PurifierConfig cfg_;
  float warmup_elapsed_s_;
  float total_liters_;
};
