// SPDX-License-Identifier: MIT
#include <unity.h>
#include <string.h>

#include "config.h"
#include "water_core.h"

static PurifierConfig default_cfg() {
  PurifierConfig c = {
      UV_WARMUP_S,     MIN_UV_MA,       MAX_UV_MA,      NOMINAL_UV_MA,
      MAX_FLOW_LPM,    MIN_DOSE_MJ_CM2, RATED_DOSE_AT_1LPM,
      MAX_TURB_NTU,    MIN_WATER_C,     MIN_BATT_V,     FILTER_SERVICE_L,
  };
  return c;
}

void test_idle_keeps_uv_off_and_valve_closed(void) {
  WaterPurifierController ctrl(default_cfg());
  PurifierInputs in = {false, 0.0f, 0.0f, 0.2f, 20.0f, 12.9f, 1.0f};
  PurifierOutputs out = ctrl.step(in);
  TEST_ASSERT_EQUAL(STATE_IDLE, out.state);
  TEST_ASSERT_FALSE(out.uv_on);
  TEST_ASSERT_FALSE(out.valve_open);
  TEST_ASSERT_EQUAL_UINT16(FAULT_NONE, out.fault_mask);
}

void test_uv_warms_up_before_opening_nc_valve(void) {
  WaterPurifierController ctrl(default_cfg());
  PurifierInputs in = {true, 450.0f, 1.2f, 0.2f, 20.0f, 12.9f, 1.0f};

  // Seconds 1, 2, 3: UV-C energizes, valve MUST remain CLOSED during warmup
  for (int i = 0; i < 3; ++i) {
    PurifierOutputs w = ctrl.step(in);
    TEST_ASSERT_EQUAL(STATE_UV_WARMUP, w.state);
    TEST_ASSERT_TRUE(w.uv_on);
    TEST_ASSERT_FALSE(w.valve_open);
  }

  // Second 4: warmup complete, healthy current & >= 40 mJ/cm2 dose -> valve opens
  PurifierOutputs d = ctrl.step(in);
  TEST_ASSERT_EQUAL(STATE_DISPENSING, d.state);
  TEST_ASSERT_TRUE(d.uv_on);
  TEST_ASSERT_TRUE(d.valve_open);
  TEST_ASSERT_TRUE(d.dose_mj_cm2 >= 40.0f);
  TEST_ASSERT_FLOAT_WITHIN(0.005f, 0.02f, d.total_liters); // 1.2 L/min * 1 s = 0.02 L
}

void test_burnt_out_uv_led_locks_valve_closed(void) {
  WaterPurifierController ctrl(default_cfg());
  PurifierInputs in = {true, 10.0f, 1.0f, 0.2f, 20.0f, 12.9f, 1.0f};
  PurifierOutputs out = ctrl.step(in);
  TEST_ASSERT_EQUAL(STATE_LOCKOUT, out.state);
  TEST_ASSERT_FALSE(out.uv_on);
  TEST_ASSERT_FALSE(out.valve_open);
  TEST_ASSERT_TRUE((out.fault_mask & FAULT_UV_CURRENT) != 0);
}

void test_high_turbidity_and_overflow_block_dispense(void) {
  WaterPurifierController ctrl(default_cfg());

  // Cloudy water (>1.0 NTU)
  PurifierInputs cloudy = {true, 450.0f, 1.0f, 2.4f, 20.0f, 12.9f, 1.0f};
  PurifierOutputs r1 = ctrl.step(cloudy);
  TEST_ASSERT_EQUAL(STATE_LOCKOUT, r1.state);
  TEST_ASSERT_FALSE(r1.valve_open);
  TEST_ASSERT_TRUE((r1.fault_mask & FAULT_TURBIDITY) != 0);

  // Over-flow (>2.0 L/min)
  PurifierInputs fast = {true, 450.0f, 2.6f, 0.2f, 20.0f, 12.9f, 1.0f};
  PurifierOutputs r2 = ctrl.step(fast);
  TEST_ASSERT_EQUAL(STATE_LOCKOUT, r2.state);
  TEST_ASSERT_FALSE(r2.valve_open);
  TEST_ASSERT_TRUE((r2.fault_mask & FAULT_OVERFLOW) != 0);
}

void test_frost_and_low_battery_lockout(void) {
  WaterPurifierController ctrl(default_cfg());

  PurifierInputs frost = {true, 450.0f, 1.0f, 0.2f, 1.0f, 12.8f, 1.0f};
  PurifierOutputs r1 = ctrl.step(frost);
  TEST_ASSERT_EQUAL(STATE_LOCKOUT, r1.state);
  TEST_ASSERT_FALSE(r1.valve_open);
  TEST_ASSERT_TRUE((r1.fault_mask & FAULT_FROST) != 0);

  PurifierInputs lowb = {true, 450.0f, 1.0f, 0.2f, 20.0f, 11.1f, 1.0f};
  PurifierOutputs r2 = ctrl.step(lowb);
  TEST_ASSERT_EQUAL(STATE_LOCKOUT, r2.state);
  TEST_ASSERT_FALSE(r2.valve_open);
  TEST_ASSERT_TRUE((r2.fault_mask & FAULT_LOW_BATT) != 0);
}

void test_low_uv_dose_at_dim_current_blocks_valve(void) {
  WaterPurifierController ctrl(default_cfg());
  // Warm up cleanly first
  PurifierInputs ok = {true, 450.0f, 1.5f, 0.2f, 20.0f, 12.8f, 3.5f};
  ctrl.step(ok);

  // Now UV-C dims to 150 mA (still above 80 mA min, but at 1.9 L/min dose drops < 40 mJ/cm2)
  PurifierInputs dim = {true, 150.0f, 1.9f, 0.4f, 20.0f, 12.8f, 1.0f};
  PurifierOutputs r = ctrl.step(dim);
  TEST_ASSERT_EQUAL(STATE_LOCKOUT, r.state);
  TEST_ASSERT_FALSE(r.valve_open);
  TEST_ASSERT_TRUE((r.fault_mask & FAULT_LOW_DOSE) != 0);
}

void test_telemetry_format_and_filter_due_flag(void) {
  WaterPurifierController ctrl(default_cfg());
  ctrl.set_total_liters(2005.0f);
  PurifierInputs in = {false, 0.0f, 0.0f, 0.2f, 20.0f, 12.9f, 1.0f};
  PurifierOutputs out = ctrl.step(in);
  TEST_ASSERT_TRUE((out.fault_mask & FAULT_FILTER_DUE) != 0);

  char buf[220];
  int n = WaterPurifierController::format_telemetry(buf, sizeof(buf), 12000, in, out);
  TEST_ASSERT_TRUE(n > 0);
  TEST_ASSERT_TRUE(strncmp(buf, "$SRW,1,12000,IDLE,", 18) == 0);
}

int main(void) {
  UNITY_BEGIN();
  RUN_TEST(test_idle_keeps_uv_off_and_valve_closed);
  RUN_TEST(test_uv_warms_up_before_opening_nc_valve);
  RUN_TEST(test_burnt_out_uv_led_locks_valve_closed);
  RUN_TEST(test_high_turbidity_and_overflow_block_dispense);
  RUN_TEST(test_frost_and_low_battery_lockout);
  RUN_TEST(test_low_uv_dose_at_dim_current_blocks_valve);
  RUN_TEST(test_telemetry_format_and_filter_due_flag);
  return UNITY_END();
}
