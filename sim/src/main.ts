// SPDX-License-Identifier: MIT
import './style.css';
import { renderWaterLiveSvg } from './liveVisual.ts';
import { simulatePurifier, type PurifierSimInput } from './waterPhysics.ts';

type Lang = 'en' | 'es' | 'fr';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

const PHOTO_PROMPT = `I am a beginner building an off-grid 12 V solar rainwater UV-C LED purifier. Please inspect this photo before I insert the 10 A battery fuse:
1. Is the 10 A fuse strictly on the RED (+) battery wire?
2. Is the 1N4007 flyback diode silver stripe pointing toward +12 V across the solenoid valve?
3. Are all water pipes mounted BELOW the dry electronics box with U-shaped cable drip loops?
4. Do the plumbing parts follow the exact order: Tank -> 5um Sediment -> 1um Carbon Block -> 1.5 L/min Flow Limiter -> Sealed UV-C Tube -> NC Valve -> Clean Tap?
Point out any safety issue in plain English.`;

const SHOP_CARDS: Record<Lang, Array<{ title: string; items: string[]; avoid: string }>> = {
  en: [
    {
      title: '1. Plumbing & Hardware Store',
      items: [
        'Two standard 10-inch food-grade filter housings + bracket & wrench',
        'One 5-micron sediment cartridge + one 1-micron solid coconut carbon block (CTO)',
        'Food-grade drinking-water tubing + push-fit fittings + white PTFE tape',
        '1.5 L/min mechanical flow restrictor + PVC First-Flush Diverter parts',
        'Lead-free stainless steel drinking faucet',
      ],
      avoid: 'DO NOT BUY IF: hose is regular garden PVC, brass contains lead, or carbon is loose granular instead of a 1 µm solid block.',
    },
    {
      title: '2. Solar & Electronics Shop',
      items: [
        '20–30 W 12 V solar panel + 10 A LiFePO4 solar charge controller',
        'Sealed 12 V 10–12 Ah LiFePO4 battery with internal BMS (never loose raw cells)',
        '10 A inline blade fuse + WAGO 221 lever nuts + 1N4007 flyback diode',
        '12 V Normally-Closed (NC) food-grade solenoid valve + YF-S201 flow sensor + INA219 + DS18B20',
        'Sealed 12 V 265–275 nm UV-C LED stainless flow reactor + ESP32 or Pico 2',
      ],
      avoid: 'DO NOT BUY IF: UV LED is purple 365–405 nm UV-A (does NOT kill germs!) or valve is Normally-Open (NO).',
    },
    {
      title: '3. Pharmacy / Water-Testing Lab',
      items: [
        'Coliform & E. coli presence/absence test vials (3-pack: commissioning + 6-month checks)',
        'Optional annual roof-runoff strip check (pH, TDS, lead)',
      ],
      avoid: 'DO NOT SKIP: Clear water can still hide invisible bacteria. Always pass a Coliform / E. coli test before drinking!',
    },
  ],
  es: [
    {
      title: '1. Ferretería y Plomería',
      items: [
        'Dos portafiltros estándar de 10 pulgadas (grado alimenticio) con soporte y llave',
        'Cartucho de sedimentos de 5 micras + cartucho de carbón activado en bloque de 1 micra (CTO)',
        'Manguera grado alimenticio para agua potable + conectores rápidos + cinta teflón (PTFE)',
        'Restrictor de flujo 1.5 L/min + piezas PVC para desviador de primeras lluvias',
        'Grifo / llave de acero inoxidable sin plomo',
      ],
      avoid: 'NO COMPRAR SI: es manguera común de jardín, latón con plomo o carbón granulado suelto en vez de bloque sólido de 1 µm.',
    },
    {
      title: '2. Tienda Solar y Electrónica',
      items: [
        'Panel solar 12 V 20–30 W + controlador solar 10 A modo LiFePO4',
        'Batería sellada 12 V 10–12 Ah LiFePO4 con BMS integrado',
        'Portafusible 10 A + conectores WAGO 221 + diodo 1N4007',
        'Electroválvula 12 V Normalmente Cerrada (NC) alimentaria + sensor flujo YF-S201 + INA219 + DS18B20',
        'Reactor sellado LED UV-C 265–275 nm en acero inoxidable + placa ESP32 o Pico 2',
      ],
      avoid: 'NO COMPRAR SI: el LED es UV-A violeta (365–405 nm, ¡NO desinfecta!) o la válvula es Normalmente Abierta (NA).',
    },
    {
      title: '3. Farmacia / Laboratorio de Agua',
      items: [
        'Pruebas de Coliformes y E. coli (paquete de 3: arranque y revisión cada 6 meses)',
        'Tiras opcionales de pH, TDS y plomo para revisar escorrentía del techo',
      ],
      avoid: 'NO OMITIR: El agua transparente puede tener bacterias invisibles. ¡Haz siempre la prueba de Coliformes/E. coli antes de beber!',
    },
  ],
  fr: [
    {
      title: '1. Quincaillerie & Plomberie',
      items: [
        'Deux porte-filtres standards 10 pouces (qualité alimentaire) avec équerre et clé',
        'Cartouche sédiments 5 microns + cartouche charbon actif bloc 1 micron (CTO)',
        'Tuyau eau potable qualité alimentaire + raccords rapides + ruban PTFE',
        'Limiteur de débit 1,5 L/min + kit PVC déviateur de premières pluies',
        'Robinet eau potable en acier inoxydable sans plomb',
      ],
      avoid: 'NE PAS ACHETER SI : tuyau d’arrosage ordinaire, laiton au plomb ou charbon en vrac au lieu d’un bloc solide 1 µm.',
    },
    {
      title: '2. Magasin Solaire & Électronique',
      items: [
        'Panneau solaire 12 V 20–30 W + régulateur solaire 10 A profil LiFePO4',
        'Batterie scellée 12 V 10–12 Ah LiFePO4 avec BMS intégré',
        'Porte-fusible 10 A + bornes WAGO 221 + diode 1N4007',
        'Électrovanne 12 V Normalement Fermée (NF/NC) alimentaire + débitmètre YF-S201 + INA219 + DS18B20',
        'Réacteur inox scellé LED UV-C 265–275 nm + carte ESP32 ou Raspberry Pi Pico 2',
      ],
      avoid: 'NE PAS ACHETER SI : LED UV-A violette (365–405 nm, NE désinfecte PAS !) ou vanne Normalement Ouverte (NO).',
    },
    {
      title: '3. Pharmacie / Laboratoire d’Eau',
      items: [
        'Flacons test Coliformes & E. coli (lot de 3 : mise en service + contrôle tous les 6 mois)',
        'Bandelettes pH / TDS / plomb optionnelles une fois par an',
      ],
      avoid: 'NE PAS SAUTER : Une eau claire peut cacher des bactéries invisibles. Validez toujours par un test Coliformes / E. coli avant de boire !',
    },
  ],
};

let activeLang: Lang = 'en';

function readInputs(): PurifierSimInput {
  return {
    flowLpm: Number($<HTMLInputElement>('in-flow').value),
    turbidityNtu: Number($<HTMLInputElement>('in-turb').value),
    uvCurrentMa: Number($<HTMLInputElement>('in-uvma').value),
    waterTempC: Number($<HTMLInputElement>('in-temp').value),
    dailyLiters: Number($<HTMLInputElement>('in-demand').value),
    peakSunHours: Number($<HTMLInputElement>('in-sun').value),
    panelWatts: Number($<HTMLInputElement>('in-panel').value),
    batteryAh: Number($<HTMLInputElement>('in-batt').value),
    roofAreaM2: Number($<HTMLInputElement>('in-roof').value),
    monthlyRainMm: Number($<HTMLInputElement>('in-rain').value),
  };
}

function updateSim() {
  const inp = readInputs();
  $<HTMLElement>('val-flow').textContent = `${inp.flowLpm.toFixed(1)} L/min`;
  $<HTMLElement>('val-turb').textContent = `${inp.turbidityNtu.toFixed(2)} NTU`;
  $<HTMLElement>('val-uvma').textContent = `${inp.uvCurrentMa} mA`;
  $<HTMLElement>('val-temp').textContent = `${inp.waterTempC} °C`;
  $<HTMLElement>('val-demand').textContent = `${inp.dailyLiters} L/day`;
  $<HTMLElement>('val-sun').textContent = `${inp.peakSunHours.toFixed(1)} h/day`;
  $<HTMLElement>('val-solar').textContent = `${inp.panelWatts} W · ${inp.batteryAh} Ah`;
  $<HTMLElement>('val-rain').textContent = `${inp.roofAreaM2} m² · ${inp.monthlyRainMm} mm/mo`;

  const res = simulatePurifier(inp);
  const banner = $<HTMLElement>('valve-banner');
  banner.className = `valve-banner ${res.targetDoseMet ? 'valve-open' : 'valve-shut'}`;
  $<HTMLElement>('out-valve').textContent = res.valveStatus;
  $<HTMLElement>('out-dose').textContent = res.uvDoseMjCm2.toFixed(1);
  $<HTMLElement>('dose-bar').style.width = `${Math.min(100, Math.max(0, res.uvDoseMjCm2))}%`;

  const lockBox = $<HTMLElement>('lockout-list');
  if (res.lockoutReasons.length > 0) {
    lockBox.hidden = false;
    lockBox.innerHTML = `<strong>🛑 NC Solenoid Valve Forced CLOSED:</strong><ul>${res.lockoutReasons.map((r) => `<li>${r}</li>`).join('')}</ul>`;
  } else {
    lockBox.hidden = true;
    lockBox.innerHTML = '';
  }

  const svgHost = document.getElementById('live-water-svg');
  if (svgHost) svgHost.innerHTML = renderWaterLiveSvg(inp, res);

  $<HTMLElement>('out-energy').textContent = `${res.dailyEnergyWh} / ${res.solarHarvestWh} Wh`;
  $<HTMLElement>('out-autonomy').textContent = `${res.batteryAutonomyDays} days`;
  $<HTMLElement>('out-filter').textContent = `${res.filterDaysRemaining} days`;
  $<HTMLElement>('out-harvest').textContent = `${res.monthlyHarvestLiters.toLocaleString()} L/mo`;
  $<HTMLElement>('out-flush').textContent = `${res.firstFlushLiters} L diverter`;
  $<HTMLElement>('out-sdg').textContent = `${res.petBottlesAvoidedYear.toLocaleString()} × 1L/yr`;
  $<HTMLElement>('out-co2-note').textContent =
    `Modeled annual SDG 13 avoidance (UNVERIFIED): ~${res.co2KgAvoidedVsBoilYear} kg CO₂e vs LPG boiling, or ~${res.co2KgAvoidedVsPetYear} kg CO₂e vs packaged PET bottles.`;
}

function renderShopCards() {
  const cards = SHOP_CARDS[activeLang];
  $<HTMLElement>('shop-cards').innerHTML = cards
    .map(
      (c) => `
      <article class="shop-card">
        <h3>${c.title}</h3>
        <ul>${c.items.map((i) => `<li>${i}</li>`).join('')}</ul>
        <div class="shop-avoid"><strong>❌</strong> ${c.avoid}</div>
      </article>`
    )
    .join('');

  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.lang === activeLang));
  });
}

function applyPreset(name: string) {
  const set = (id: string, val: number) => { $<HTMLInputElement>(id).value = String(val); };
  if (name === 'nominal') {
    set('in-flow', 1.5); set('in-turb', 0.2); set('in-uvma', 450); set('in-temp', 20); set('in-demand', 40); set('in-panel', 20); set('in-batt', 10);
  } else if (name === 'cloudy') {
    set('in-flow', 1.4); set('in-turb', 1.6); set('in-uvma', 450); set('in-temp', 20);
  } else if (name === 'overflow') {
    set('in-flow', 2.5); set('in-turb', 0.2); set('in-uvma', 450); set('in-temp', 20);
  } else if (name === 'deaduv') {
    set('in-flow', 1.2); set('in-turb', 0.2); set('in-uvma', 0); set('in-temp', 20);
  } else if (name === 'clinic') {
    set('in-flow', 1.5); set('in-turb', 0.15); set('in-uvma', 480); set('in-temp', 22); set('in-demand', 150); set('in-panel', 35); set('in-batt', 16);
  }
  updateSim();
}

document.querySelectorAll<HTMLInputElement>('input[type="range"]').forEach((el) => {
  el.addEventListener('input', updateSim);
});

document.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach((btn) => {
  btn.addEventListener('click', () => applyPreset(btn.dataset.preset!));
});

document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeLang = btn.dataset.lang as Lang;
    renderShopCards();
  });
});

$<HTMLButtonElement>('btn-print').addEventListener('click', () => window.print());
$<HTMLButtonElement>('btn-theme').addEventListener('click', () => {
  const r = document.documentElement;
  r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark';
});

$<HTMLButtonElement>('btn-copy-prompt').addEventListener('click', async () => {
  const btn = $<HTMLButtonElement>('btn-copy-prompt');
  try {
    await navigator.clipboard.writeText(PHOTO_PROMPT);
    btn.textContent = '✅ Copied! Paste with photo into Gemini';
    setTimeout(() => { btn.textContent = '📋 Copy Safety Check Prompt'; }, 3000);
  } catch {
    btn.textContent = 'Copy unavailable';
  }
});

const dlg = $<HTMLDialogElement>('zoom-dialog');
document.querySelectorAll<HTMLButtonElement>('.zoom-trigger').forEach((btn) => {
  btn.addEventListener('click', () => {
    $<HTMLElement>('zoom-title').textContent = btn.dataset.title || 'Poster';
    $<HTMLImageElement>('zoom-img').src = btn.dataset.src || '';
    dlg.showModal();
  });
});

if (!('closedBy' in HTMLDialogElement.prototype)) {
  dlg.addEventListener('click', (ev) => {
    if (ev.target !== dlg) return;
    const rect = dlg.getBoundingClientRect();
    if (ev.clientX < rect.left || ev.clientX > rect.right || ev.clientY < rect.top || ev.clientY > rect.bottom) {
      dlg.close();
    }
  });
}

updateSim();
renderShopCards();
