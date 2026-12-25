// SPDX-License-Identifier: MIT
// Arduino entrypoint for ESP32 / Raspberry Pi Pico 2 (excluded during native unit tests).
#ifndef UNIT_TEST

#include <Arduino.h>
#if defined(ARDUINO_ARCH_ESP32)
  #include <esp_task_wdt.h>
#endif

#include "config.h"
#include "water_core.h"

static const PurifierConfig kCfg = {
    UV_WARMUP_S,     MIN_UV_MA,        MAX_UV_MA,       NOMINAL_UV_MA,
    MAX_FLOW_LPM,    MIN_DOSE_MJ_CM2,  RATED_DOSE_AT_1LPM,
    MAX_TURB_NTU,    MIN_WATER_C,      MIN_BATT_V,      FILTER_SERVICE_L,
};

static WaterPurifierController g_ctrl(kCfg);
static uint32_t g_last_ms = 0;

void setup() {
  Serial.begin(TELEM_BAUD);
#if defined(ARDUINO_ARCH_ESP32)
  {
    esp_task_wdt_config_t wdt = {
      .timeout_ms = 5000,
      .idle_core_mask = 0,
      .trigger_panic = true,
    };
    if (esp_task_wdt_reconfigure(&wdt) != ESP_OK) esp_task_wdt_init(&wdt);
    esp_task_wdt_add(nullptr);
  }
#elif defined(ARDUINO_ARCH_RP2040)
  rp2040.wdt_begin(5000);
#endif
  g_last_ms = millis();
}

void loop() {
#if defined(ARDUINO_ARCH_ESP32)
  esp_task_wdt_reset();
#elif defined(ARDUINO_ARCH_RP2040)
  rp2040.wdt_reset();
#endif
  const uint32_t now = millis();
  if (now - g_last_ms < 100) return;
  const float dt_s = (now - g_last_ms) / 1000.0f;
  g_last_ms = now;

  // Fail-safe idle default until INA219, YF-S201, DS18B20, and button pins are connected per docs/WIRING.md
  PurifierInputs in = {false, 0.0f, 0.0f, 0.2f, 20.0f, 12.8f, dt_s};
  PurifierOutputs out = g_ctrl.step(in);

  static uint32_t last_log = 0;
  if (now - last_log >= 1000) {
    last_log = now;
    char line[220];
    if (WaterPurifierController::format_telemetry(line, sizeof(line), now, in, out) > 0) {
      Serial.println(line);
    }
  }
}

#endif
