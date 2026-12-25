// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import test from 'node:test';
import { simulatePurifier, type PurifierSimInput } from './waterPhysics.ts';

const baseInput: PurifierSimInput = {
  flowLpm: 1.5,
  turbidityNtu: 0.2,
  uvCurrentMa: 450,
  waterTempC: 20,
  dailyLiters: 40,
  peakSunHours: 4.5,
  panelWatts: 20,
  batteryAh: 10,
  roofAreaM2: 40,
  monthlyRainMm: 80,
};

test('nominal 1.5 L/min clear rainwater exceeds 40 mJ/cm2 and opens NC valve', () => {
  const res = simulatePurifier(baseInput);
  assert.equal(res.valveStatus, 'OPEN (SAFE)');
  assert.equal(res.targetDoseMet, true);
  assert.ok(res.uvDoseMjCm2 >= 50, `Expected >=50 mJ/cm2, got ${res.uvDoseMjCm2}`);
  assert.ok(res.solarHarvestWh > res.dailyEnergyWh);
  assert.ok(res.batteryAutonomyDays >= 4.0);
});

test('cloudy water (>1.0 NTU) forces LOCKOUT (SHUT)', () => {
  const res = simulatePurifier({ ...baseInput, turbidityNtu: 1.5 });
  assert.equal(res.valveStatus, 'LOCKOUT (SHUT)');
  assert.equal(res.targetDoseMet, false);
  assert.ok(res.lockoutReasons.some((r) => r.includes('turbidity')));
});

test('over-flow (>2.0 L/min) or dead UV-C LED forces LOCKOUT (SHUT)', () => {
  const fast = simulatePurifier({ ...baseInput, flowLpm: 2.4 });
  assert.equal(fast.valveStatus, 'LOCKOUT (SHUT)');
  assert.ok(fast.lockoutReasons.some((r) => r.includes('Over-flow')));

  const deadUv = simulatePurifier({ ...baseInput, uvCurrentMa: 0 });
  assert.equal(deadUv.valveStatus, 'LOCKOUT (SHUT)');
  assert.equal(deadUv.uvDoseMjCm2, 0);
});

test('frost (<2 C) locks out valve to protect quartz sleeve', () => {
  const cold = simulatePurifier({ ...baseInput, waterTempC: 1.0 });
  assert.equal(cold.valveStatus, 'LOCKOUT (SHUT)');
  assert.ok(cold.lockoutReasons.some((r) => r.includes('Frost')));
});
