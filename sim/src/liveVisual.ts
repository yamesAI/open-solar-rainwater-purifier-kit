// SPDX-License-Identifier: MIT
// Live interactive SVG plumbing schematic & UV-C dose-vs-flow curve for Kit 05.

import type { PurifierSimInput, PurifierSimOutput } from './waterPhysics.ts';

export function renderWaterLiveSvg(inp: PurifierSimInput, res: PurifierSimOutput): string {
  const isSafe = res.targetDoseMet;
  const uvOn = inp.uvCurrentMa >= 80 && inp.uvCurrentMa <= 1200;
  // Blend water tint from clear cyan (0.1 NTU) to muddy amber (>=1.2 NTU)
  const mudRatio = Math.min(1, Math.max(0, (inp.turbidityNtu - 0.1) / 1.4));
  const rawWaterColor = mudRatio > 0.45 ? '#b45309' : mudRatio > 0.2 ? '#0e7490' : '#0ea5e9';
  const postFilterColor = inp.turbidityNtu > 1.0 ? '#d97706' : '#06b6d4';
  const valveColor = isSafe ? '#16a34a' : '#dc2626';
  const flowAnim = isSafe ? `stroke-dasharray="8 6" class="flow-anim"` : `stroke-dasharray="4 4" opacity="0.45"`;

  // Build UV-C Dose-vs-Flow curve points (0.3 to 2.8 L/min)
  const clarity = Math.max(0.15, Math.min(1, 1 - 0.35 * inp.turbidityNtu));
  const ledFac = uvOn ? Math.max(0, Math.min(1, inp.uvCurrentMa / 450)) : 0;
  const pts: string[] = [];
  for (let i = 0; i <= 25; i++) {
    const f = 0.3 + (i / 25) * 2.5;
    const dose = Math.min(120, (90 / Math.max(0.25, f)) * ledFac * clarity);
    const x = 42 + ((f - 0.3) / 2.5) * 238;
    const y = 112 - (dose / 120) * 86;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const curX = 42 + ((Math.min(2.8, Math.max(0.3, inp.flowLpm)) - 0.3) / 2.5) * 238;
  const curY = 112 - (Math.min(120, res.uvDoseMjCm2) / 120) * 86;
  const y40 = 112 - (40 / 120) * 86;
  const xMaxFlow = 42 + ((2.0 - 0.3) / 2.5) * 238;

  return `
  <div class="live-visual-grid">
    <div class="svg-card">
      <div class="svg-card-head">
        <strong>Live Flow &amp; Fail-Safe Interlock Cutaway</strong>
        <span style="color:${valveColor}; font-weight:800;">${isSafe ? '● FLOWING SAFELY' : '■ NC VALVE LOCKED SHUT'}</span>
      </div>
      <svg viewBox="0 0 560 190" width="100%" role="img" aria-label="Live rainwater UV-C plumbing schematic showing filter clarity, UV-C LED state, and NC valve state">
        <!-- Dry electronics upper band -->
        <rect x="10" y="8" width="540" height="54" rx="10" fill="rgba(11,114,133,0.08)" stroke="currentColor" stroke-opacity="0.18" />
        <text x="22" y="25" font-size="10" font-weight="800" fill="currentColor" opacity="0.72">UPPER DRY ZONE · ${inp.panelWatts}W SOLAR + ${inp.batteryAh}Ah LFP + $5 ESP32/PICO 2</text>
        <rect x="22" y="32" width="142" height="22" rx="6" fill="var(--surface)" stroke="currentColor" stroke-opacity="0.25" />
        <text x="30" y="47" font-size="10.5" font-weight="700" fill="currentColor">INA219 UV: ${inp.uvCurrentMa} mA</text>
        <rect x="176" y="32" width="136" height="22" rx="6" fill="var(--surface)" stroke="currentColor" stroke-opacity="0.25" />
        <text x="184" y="47" font-size="10.5" font-weight="700" fill="currentColor">Turbidity: ${inp.turbidityNtu.toFixed(2)} NTU</text>
        <rect x="324" y="32" width="106" height="22" rx="6" fill="var(--surface)" stroke="currentColor" stroke-opacity="0.25" />
        <text x="332" y="47" font-size="10.5" font-weight="700" fill="currentColor">Temp: ${inp.waterTempC}°C</text>
        <rect x="442" y="32" width="98" height="22" rx="6" fill="${valveColor}" />
        <text x="491" y="47" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">${isSafe ? 'NC OPEN' : 'LOCKOUT'}</text>

        <!-- Dashed drip-loop divider -->
        <line x1="12" y1="74" x2="548" y2="74" stroke="currentColor" stroke-opacity="0.25" stroke-dasharray="5 5" />

        <!-- Lower plumbing flow line -->
        <line x1="65" y1="126" x2="505" y2="126" stroke="${postFilterColor}" stroke-width="10" stroke-linecap="round" opacity="0.28" />
        <line x1="65" y1="126" x2="${isSafe ? 505 : 420}" y2="126" stroke="${postFilterColor}" stroke-width="4.5" stroke-linecap="round" ${flowAnim} />

        <!-- 1. Tank -->
        <rect x="18" y="92" width="52" height="68" rx="8" fill="var(--surface)" stroke="currentColor" stroke-opacity="0.35" stroke-width="2" />
        <rect x="21" y="114" width="46" height="43" rx="5" fill="${rawWaterColor}" opacity="0.55" />
        <text x="44" y="174" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">Tank</text>

        <!-- 2. 5um + 1um Filters -->
        <rect x="92" y="96" width="32" height="58" rx="6" fill="var(--surface)" stroke="currentColor" stroke-opacity="0.4" stroke-width="2" />
        <rect x="97" y="104" width="22" height="42" rx="3" fill="${rawWaterColor}" opacity="0.35" />
        <rect x="132" y="96" width="32" height="58" rx="6" fill="var(--surface)" stroke="currentColor" stroke-opacity="0.4" stroke-width="2" />
        <rect x="137" y="104" width="22" height="42" rx="3" fill="#334155" opacity="0.7" />
        <text x="128" y="174" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">5µm + 1µm</text>

        <!-- 3. Sealed UV-C LED Tube -->
        <rect x="194" y="104" width="132" height="44" rx="12" fill="#1e293b" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" />
        <rect x="206" y="113" width="108" height="26" rx="7" fill="${uvOn ? '#818cf8' : '#7f1d1d'}" opacity="${uvOn ? 0.85 : 0.7}" />
        <text x="260" y="130" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">${uvOn ? 'UV-C 275nm ON' : 'UV-C FAULT!'}</text>
        <text x="260" y="174" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">Sealed UV-C (${res.uvDoseMjCm2.toFixed(0)} mJ/cm²)</text>

        <!-- 4. Flow Sensor -->
        <circle cx="364" cy="126" r="18" fill="var(--surface)" stroke="${inp.flowLpm > 2.0 ? '#dc2626' : '#0b7285'}" stroke-width="2.5" />
        <text x="364" y="130" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">${inp.flowLpm.toFixed(1)}</text>
        <text x="364" y="174" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">L/min</text>

        <!-- 5. Fail-Safe NC Valve -->
        <rect x="404" y="106" width="44" height="40" rx="8" fill="${valveColor}" />
        <line x1="426" y1="112" x2="426" y2="140" stroke="#ffffff" stroke-width="${isSafe ? 2 : 5}" stroke-dasharray="${isSafe ? '3 3' : ''}" />
        <text x="426" y="174" text-anchor="middle" font-size="9.5" font-weight="800" fill="${valveColor}">NC Valve</text>

        <!-- 6. Clean Drinking Tap -->
        <path d="M476 126 L512 126 Q526 126 526 140 L526 150" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" />
        ${
          isSafe
            ? `<line x1="526" y1="154" x2="526" y2="174" stroke="#06b6d4" stroke-width="4" stroke-dasharray="4 4" class="flow-anim" />`
            : `<text x="526" y="168" text-anchor="middle" font-size="11" font-weight="900" fill="#dc2626">✕</text>`
        }
        <text x="506" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">Tap</text>
      </svg>
    </div>

    <div class="svg-card">
      <div class="svg-card-head">
        <strong>UV-C Dose vs. Flow Curve</strong>
        <span style="font-size:0.75rem; color:var(--muted);">Target ≥ 40 mJ/cm²</span>
      </div>
      <svg viewBox="0 0 300 142" width="100%" role="img" aria-label="UV-C fluence dose curve vs water flow rate">
        <rect x="42" y="20" width="238" height="92" fill="var(--surface)" stroke="currentColor" stroke-opacity="0.2" />
        <!-- Unsafe low-dose zone -->
        <rect x="42" y="${y40.toFixed(1)}" width="238" height="${(112 - y40).toFixed(1)}" fill="#dc2626" opacity="0.10" />
        <!-- Over-flow lockout zone (>2.0 L/min) -->
        <rect x="${xMaxFlow.toFixed(1)}" y="20" width="${(280 - xMaxFlow).toFixed(1)}" height="92" fill="#dc2626" opacity="0.14" />
        <line x1="42" y1="${y40.toFixed(1)}" x2="280" y2="${y40.toFixed(1)}" stroke="#e11d48" stroke-dasharray="4 3" stroke-width="1.5" />
        <line x1="${xMaxFlow.toFixed(1)}" y1="20" x2="${xMaxFlow.toFixed(1)}" y2="112" stroke="#dc2626" stroke-dasharray="4 3" stroke-width="1.5" />
        <polyline fill="none" stroke="var(--brand)" stroke-width="2.5" points="${pts.join(' ')}" />
        <circle cx="${curX.toFixed(1)}" cy="${curY.toFixed(1)}" r="5.5" fill="${valveColor}" stroke="#ffffff" stroke-width="2" />
        <text x="46" y="${(y40 - 4).toFixed(1)}" font-size="8.5" font-weight="700" fill="#e11d48">40 mJ/cm² min</text>
        <text x="${(xMaxFlow - 3).toFixed(1)}" y="31" text-anchor="end" font-size="8.5" font-weight="700" fill="#dc2626">2.0 L/m cap</text>
        <text x="160" y="132" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.75">Flow Rate (0.3 – 2.8 L/min)</text>
        <text x="14" y="68" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.75" transform="rotate(-90 14 68)">Dose mJ/cm²</text>
      </svg>
    </div>
  </div>`;
}
