# Guía de montaje y puesta en marcha paso a paso (`open-solar-rainwater-purifier-kit` v1)

> **Lea [`SAFETY.es.md`](SAFETY.es.md) primero.** **Tiempo estimado de montaje:** 1 tarde de fin de semana (3–5 horas) con llaves básicas, destornillador y pelacables. Revise siempre [`SAFETY.es.md`](SAFETY.es.md) y nuestros 2 pósteres ilustrados (`docs/images/water-5-pieces-overview.jpg` y `docs/images/water-step-by-step-guide.jpg`) antes de comenzar.
>
> Traducción asistida por máquina, bienvenida la revisión por hablantes nativos. Versión de referencia: [BUILD-GUIDE.md](BUILD-GUIDE.md) (inglés) · [Français](BUILD-GUIDE.fr.md).

---

## Paso 1 — 🟡 Verifique el techo e instale el desviador de primeras lluvias (*First-Flush*)

1. Confirme que el material del techo sea seguro para agua potable (metal limpio o teja; nunca asbesto/amianto, remates con plomo ni alquitrán/betún reciente).
2. Instale una malla fina de acero inoxidable contra mosquitos y hojas en la entrada del tanque.
3. Instale un tubo vertical de PVC como **desviador de primeras lluvias** (~1–2 L por m² de superficie de techo) con tapa inferior de purga lenta para que el primer escurrimiento con polvo y excrementos de aves no entre en su tanque limpio.
4. Eleve el tanque opaco y sombreado de grado alimentario al menos **1,0–1,5 m** por encima del purificador para obtener flujo por gravedad (o use una pequeña bomba de diafragma de 12 V de grado alimentario con presostato de 1,5–2,0 bar si el tanque está a nivel del suelo).

---

## Paso 2 — 🟢 Arme la línea de plomería (orden estricto de flujo)

Monte todos los componentes de plomería en un tablero vertical **POR DEBAJO** de la zona seca de electrónica, en esta secuencia **exacta** de izquierda a derecha:

`Tanque de agua de lluvia` → `Válvula de bola de cierre` → `Etapa 1: Portafiltro de sedimentos 5 µm` → `Etapa 2: Bloque de carbón activado 1 µm (CTO)` → `Restrictor de caudal de 1,5 L/min` → `Sensor de flujo Hall (YF-S201)` → `Reactor sellado LED UV-C de acero inoxidable` → `Electroválvula 12 V Normalmente Cerrada (NC)` → `Grifo de agua potable sin plomo`

- Envuelva **3–4 vueltas en sentido horario de cinta blanca de PTFE (teflón)** en cada rosca macho. No apriete en exceso los portafiltros plásticos.
- **Enjuague previo ANTES de conectar el reactor UV-C:** Desconecte la tubería justo antes del reactor UV-C, abra la válvula del tanque y deje correr **10–15 L** de agua en un balde hasta que todo el polvo negro de carbón salga 100 % cristalino. ¡Luego vuelva a conectar al reactor UV-C!

---

## Paso 3 — 🟢 Cargue el firmware y pruebe en banco el cerebro de $5 (sin agua todavía)

1. Cargue el firmware `v1.0.0` **sin programar nada** desde el portal unificado (`https://open-alternative-energy.yamesai.workers.dev/#flasher`):
   - **ESP32:** Conecte un cable USB de datos en Chrome/Edge → haga clic en **⚡ 1-Click Flash ESP32**.
   - **Raspberry Pi Pico 2:** Mantenga presionado `BOOTSEL`, conecte el USB, suelte el botón y arrastre el archivo `open-solar-rainwater-purifier-pico2.uf2` a la unidad `RP2350`.
2. Desconecte el USB antes de cablear la alimentación de 12 V.
3. Siga [`docs/WIRING.md`](docs/WIRING.md) para cablear:
   - Fusible de cuchilla de 10 A en el cable ROJO `+` de la batería → bornes `BAT` del controlador solar (**Batería PRIMERO**).
   - Panel solar de 20–30 W → bornes `PV` del controlador solar (**Panel solar SEGUNDO**).
   - Convertidor reductor (*buck*) de 12 V → 5 V → ESP32/Pico 2.
   - N-MOSFET de nivel lógico #1 → **Reactor LED UV-C de 12 V** (medido a través del sensor de corriente de lado alto `INA219`).
   - N-MOSFET de nivel lógico #2 → **Electroválvula NC de 12 V** con **diodo volante (*flyback*) 1N4007** (franja plateada hacia `+12 V`).
   - Sensor de flujo `YF-S201`, sonda de temperatura de agua `DS18B20`, sensor de turbidez opcional y pulsador momentáneo `Dispense` (Dispensar).
4. Tome una foto cenital de la caja abierta y realice la **Verificación de seguridad de 30 segundos por foto** (`START-HERE.md`) antes de insertar el fusible de 10 A.

---

## Paso 4 — 🟢 Verificación de bloqueos de seguridad y 🔴 Prueba obligatoria de agua

1. Inserte el fusible de 10 A. Mantenga presionado el botón `Dispense`:
   - Verifique que el **reactor LED UV-C se energice primero** (`3 s` de arranque/verificación de corriente), que el `INA219` lea una corriente saludable (normalmente `300–700 mA`) y que SOLO ENTONCES haga clic para abrirse la electroválvula `NC`.
2. **Prueba de simulación de fallos (¡haga las 3!):**
   - **Prueba A (UV-C desconectado):** Desconecte el conector UV-C y presione `Dispense` → la válvula DEBE permanecer **CERRADA** y debe aparecer `UV_FAULT` en la telemetría.
   - **Prueba B (Corte de energía):** Retire el fusible de 10 A mientras dispensa → el flujo de agua DEBE detenerse al instante (demuestra que la válvula es realmente `NC`).
   - **Prueba C (Velocidad de flujo):** Cronometre cuánto tarda en llenarse una botella de 1,0 L → debe tardar **al menos 40 segundos** (`≤ 1,5 L/min`).
3. **🔴 Verificación final de potabilidad:** Recoja una muestra del grifo de agua limpia y realice una **prueba de presencia/ausencia de coliformes y *E. coli*** (vea [`docs/WATER-TESTING.md`](docs/WATER-TESTING.md)). ¡Beba únicamente cuando la prueba dé resultado negativo (cero coliformes / cero *E. coli*)!
