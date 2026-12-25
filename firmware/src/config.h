// SPDX-License-Identifier: MIT
#pragma once

#include <stdint.h>

static const uint32_t TELEM_BAUD = 115200;

// Safety interlock thresholds (never bypass!)
static const float UV_WARMUP_S = 3.0f;           // Energize & verify UV-C current before opening NC valve
static const float MIN_UV_MA = 80.0f;            // Below 80 mA = open circuit / burnt-out UV-C LED
static const float MAX_UV_MA = 1200.0f;          // Above 1200 mA = short circuit / driver fault
static const float NOMINAL_UV_MA = 450.0f;       // Typical 12 V ~5.4 W UV-C LED reactor draw
static const float MAX_FLOW_LPM = 2.0f;          // Hard over-flow shutoff (mechanical restrictor = 1.5 L/min)
static const float MIN_DOSE_MJ_CM2 = 40.0f;      // NSF Class A equivalent target fluence (modeled)
static const float RATED_DOSE_AT_1LPM = 90.0f;   // Reactor optical dose at 1.0 L/min in 100% clear water
static const float MAX_TURB_NTU = 1.0f;          // Cloudy water (>1 NTU) blocks UV-C -> block dispense
static const float MIN_WATER_C = 2.0f;           // Freeze protection lockout for quartz UV sleeve
static const float MIN_BATT_V = 11.5f;           // 12 V LiFePO4 low-voltage protection
static const float FILTER_SERVICE_L = 2000.0f;   // Pre-filter replacement reminder volume (L)
