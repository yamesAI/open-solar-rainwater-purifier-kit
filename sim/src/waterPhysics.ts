// SPDX-License-Identifier: MIT
// Pure TypeScript physics & safety interlock engine for Open 12 V Solar Rainwater UV-LED Purifier (Kit 05).

export interface PurifierSimInput {
  flowLpm: number;           // 0.3 to 2.8 L/min
  turbidityNtu: number;      // 0.05 to 2.5 NTU
  uvCurrentMa: number;       // 0 to 700 mA (nominal 450 mA)
  waterTempC: number;        // -2 to 35 C
  dailyLiters: number;       // 10 to 200 L/day household/community demand
  peakSunHours: number;      // 1.5 to 7.0 h/day
  panelWatts: number;        // 10 to 60 W
  batteryAh: number;         // 6 to 24 Ah (12.8 V LiFePO4)
  roofAreaM2: number;        // 10 to 120 m^2 catchment roof
  monthlyRainMm: number;     // 10 to 300 mm/month
}

export interface PurifierSimOutput {
  uvDoseMjCm2: number;
  targetDoseMet: boolean;
  valveStatus: 'OPEN (SAFE)' | 'LOCKOUT (SHUT)';
  lockoutReasons: string[];
  dailyEnergyWh: number;
  solarHarvestWh: number;
  batteryAutonomyDays: number;
  filterDaysRemaining: number;
  monthlyHarvestLiters: number;
  firstFlushLiters: number;
  petBottlesAvoidedYear: number;
  co2KgAvoidedVsBoilYear: number;
  co2KgAvoidedVsPetYear: number;
}

const NOMINAL_UV_MA = 450;
const MIN_UV_MA = 80;
const MAX_UV_MA = 1200;
const RATED_DOSE_AT_1LPM = 90.0;
const MIN_DOSE_MJ_CM2 = 40.0;
const MAX_FLOW_LPM = 2.0;
const MAX_TURB_NTU = 1.0;
const MIN_WATER_C = 2.0;
const FILTER_CAPACITY_L = 2000;

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

export function simulatePurifier(input: PurifierSimInput): PurifierSimOutput {
  const flow = Math.max(0.1, input.flowLpm);
  const turb = Math.max(0, input.turbidityNtu);
  const uvMa = Math.max(0, input.uvCurrentMa);

  const uvHealthy = uvMa >= MIN_UV_MA && uvMa <= MAX_UV_MA;
  const ledFactor = clamp(uvMa / NOMINAL_UV_MA, 0, 1);
  const clarityFactor = clamp(1 - 0.35 * turb, 0.15, 1);
  const uvDoseMjCm2 = uvHealthy
    ? Number(((RATED_DOSE_AT_1LPM / Math.max(flow, 0.25)) * ledFactor * clarityFactor).toFixed(1))
    : 0;

  const lockoutReasons: string[] = [];
  if (!uvHealthy) lockoutReasons.push('UV-C LED current fault (INA219 outside 80–1200 mA)');
  if (flow > MAX_FLOW_LPM) lockoutReasons.push(`Over-flow (> ${MAX_FLOW_LPM.toFixed(1)} L/min — contact time too short)`);
  if (turb > MAX_TURB_NTU) lockoutReasons.push(`High turbidity (> ${MAX_TURB_NTU.toFixed(1)} NTU — pre-filter needed)`);
  if (input.waterTempC < MIN_WATER_C) lockoutReasons.push('Frost lockout (< 2.0 °C — protect quartz sleeve)');
  if (uvHealthy && uvDoseMjCm2 < MIN_DOSE_MJ_CM2) {
    lockoutReasons.push(`Low UV-C dose (${uvDoseMjCm2} < ${MIN_DOSE_MJ_CM2} mJ/cm²)`);
  }

  const targetDoseMet = lockoutReasons.length === 0 && uvDoseMjCm2 >= MIN_DOSE_MJ_CM2;
  const valveStatus = targetDoseMet ? 'OPEN (SAFE)' : 'LOCKOUT (SHUT)';

  // Power budget:
  // Idle MCU + sensors ~0.45 W * 24h = 10.8 Wh/day
  // Active dispensing: UV-C (12V * uvMa) + NC solenoid (~3.6 W) for (dailyLiters / flow) minutes + 3s warmup bursts (~10% overhead)
  const activeHours = (input.dailyLiters / flow) / 60 * 1.1;
  const activePowerW = (12.8 * (uvMa / 1000)) + 3.6;
  const dailyEnergyWh = Number((10.8 + activeHours * activePowerW).toFixed(1));

  // Solar harvest with 72% real-world MPPT/PWM + wiring + temperature derating
  const solarHarvestWh = Number((input.panelWatts * input.peakSunHours * 0.72).toFixed(1));

  // Usable LiFePO4 energy (80% DoD of 12.8 V * Ah)
  const usableBatteryWh = input.batteryAh * 12.8 * 0.8;
  const batteryAutonomyDays = Number((usableBatteryWh / Math.max(dailyEnergyWh, 1)).toFixed(1));

  // Filter service life (2000 L nominal, accelerated if turbidity > 0.3 NTU)
  const turbidityWear = 1 + Math.max(0, turb - 0.3) * 1.5;
  const effectiveFilterL = FILTER_CAPACITY_L / turbidityWear;
  const filterDaysRemaining = Math.max(1, Math.round(effectiveFilterL / Math.max(input.dailyLiters, 1)));

  // Rainwater catchment: 1 mm rain on 1 m^2 = 1 L * 0.80 runoff efficiency minus first-flush
  const firstFlushLiters = Math.round(input.roofAreaM2 * 1.5);
  const monthlyHarvestLiters = Math.max(0, Math.round(input.roofAreaM2 * input.monthlyRainMm * 0.8 - firstFlushLiters * 4));

  // Honest modeled annual SDG 6 / SDG 12 / SDG 13 estimates (verified: false)
  const annualLiters = input.dailyLiters * 365;
  const petBottlesAvoidedYear = Math.round(annualLiters);
  const co2KgAvoidedVsBoilYear = Number((annualLiters * 0.018).toFixed(1));
  const co2KgAvoidedVsPetYear = Number((annualLiters * 0.083).toFixed(1));

  return {
    uvDoseMjCm2,
    targetDoseMet,
    valveStatus,
    lockoutReasons,
    dailyEnergyWh,
    solarHarvestWh,
    batteryAutonomyDays,
    filterDaysRemaining,
    monthlyHarvestLiters,
    firstFlushLiters,
    petBottlesAvoidedYear,
    co2KgAvoidedVsBoilYear,
    co2KgAvoidedVsPetYear,
  };
}
