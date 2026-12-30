# Manual de Seguridad y Salud Pública — Purificador Solar de Agua de Lluvia UV-LED de 12 V

> Traducción asistida por máquina, necesita revisión por un hablante nativo. La versión de
> referencia es [SAFETY.md](SAFETY.md) (inglés); si hay diferencias, vale la versión en inglés. · [Français](SAFETY.fr.md)

> **AVISO CRÍTICO — HARDWARE DE CÓDIGO ABIERTO NO CERTIFICADO**
> Este proyecto **NO** cuenta con certificación NSF/ANSI 55 (Clase A ni Clase B), Esquema OMS/WHO, UL, CE ni FCC. No se ofrece ninguna garantía expresa ni implícita de potabilidad ni de cumplimiento normativo. **Los sistemas de agua mal construidos o mal mantenidos pueden causar enfermedades graves transmitidas por el agua.** Lea cada regla a continuación antes de construir el sistema o beber el agua.

---

## 1. Límites microbiológicos (qué puede y qué no puede hacer la luz UV-C)

| Contaminante | ¿Eliminado por 5 µm + Carbón 1 µm + UV-C? | Salvaguarda obligatoria |
|---|---|---|
| Bacterias (*E. coli*, *Salmonella*, *Vibrio*), virus, *Giardia*/*Cryptosporidium* | **Inactivados por UV-C SOLO cuando la dosis es ≥ 40 mJ/cm² Y la turbidez es < 1 NTU** | Prefiltro obligatorio de sedimentos de 5 µm + carbón de 1 µm, restrictor mecánico de flujo `≤ 1,5 L/min`, bloqueos de firmware de corriente UV y flujo, Y verificación de laboratorio/kit de coliformes y *E. coli*. |
| Tierra, lodo, taninos, color de algas (`> 1 NTU`) | **¡Bloquean la luz UV-C!** | Nunca pase agua turbia de estanques o ríos directamente por el reactor UV-C. Reemplace el cartucho de sedimentos de 5 µm cuando disminuya el flujo o se torne marrón. |
| Metales pesados disueltos (plomo, arsénico, cobre), nitratos, fluoruro, sal, PFAS | **NO los elimina la luz UV-C** | Recolecte agua de lluvia **únicamente** de techos limpios y aptos para alimentos (metal sin pintar o con recubrimiento de grado alimentario, o teja) con canaletas sin plomo; **NUNCA** de techos de asbesto-cemento (amianto), con remates de plomo, tratados con cobre ni de alquitrán/betún fresco. Use solo tuberías y accesorios de grado alimentario **NSF-61 sin plomo**. |
| Excrementos de aves, polen, polvo del techo | Reducidos por el desviador de primeras lluvias y prefiltros | Instale un **desviador de primeras lluvias (*First-Flush*)** (~1–2 L descartados por m² de techo) + malla de acero inoxidable para hojas antes del tanque de almacenamiento. |

---

## 2. Peligro de radiación UV-C (`265–275 nm`)

- **Riesgo grave de lesiones oculares y cutáneas:** La exposición directa a luz UV-C de `265–275 nm` provoca dolorosa fotoqueratitis ("golpe de arco" o *welder's flash*) y quemaduras en la piel en cuestión de segundos, aunque la luz UV-C sea casi invisible para el ojo humano.
- **Regla estricta:** **NUNCA** energice una placa LED UV-C abierta o desmontada. Energice el módulo UV-C únicamente cuando esté completamente sellado dentro de su reactor opaco de acero inoxidable/PTFE con las conexiones de agua instaladas.
- **Cuidado con los LED UV-A falsos:** Los LED violetas UV-A de `365–405 nm` **NO** desinfectan el agua. Verifique en la ficha técnica que la longitud de onda sea **UV-C de `265–275 nm`** y compruebe el agua tratada con un kit de coliformes/*E. coli*.

---

## 3. Bloqueos mecánicos y de firmware a prueba de fallos (*fail-safe*) — Nunca los puentee

El sistema emplea defensa en profundidad para que ningún fallo único pueda dispensar agua sin tratar:
1. **Electroválvula de 12 V de grado alimentario Normalmente Cerrada (`NC`):** Un resorte la cierra automáticamente ante pérdida de energía, cable roto o fallo del firmware.
2. **Restrictor mecánico de flujo de `1,5 L/min`:** Respaldo físico que limita el caudal incluso si falla el sensor de flujo.
3. **Monitor de corriente LED UV-C en tiempo real (`INA219`):** Si el LED UV-C se quema (circuito abierto, `< 80 mA`) o entra en cortocircuito (`> 1200 mA`), el firmware cierra inmediatamente la válvula `NC`.
4. **Bloqueo por sobreflujo y baja dosis:** Si el caudal supera `2,0 L/min` o la fluencia calculada cae por debajo de `40 mJ/cm²`, el firmware cierra la válvula `NC`.
5. **Bloqueos por turbidez (`> 1,0 NTU`), helada (`< 2,0 °C`) y batería baja (`< 11,5 V`):** Evitan intentar desinfectar agua turbia, congelar/agrietar la funda de cuarzo UV o provocar golpeteo de la válvula por subtensión.
6. **Perro guardián (*watchdog*) de hardware (5 s):** Si el microcontrolador se bloquea, se reinicia y baja la compuerta del MOSFET para que la válvula `NC` se cierre automáticamente.

---

## 4. Separación eléctrica y de agua (12 V Solar CC)

- Monte la caja impermeable de electrónica (**IP65**) **físicamente POR ENCIMA** de todos los filtros, válvulas y tuberías de agua, y forme **lazos de goteo (*drip loops*)** en forma de U en cada cable de sensor o válvula para que la condensación nunca pueda filtrarse hacia la caja.
- Coloque un único **fusible de cuchilla de 10 A** en el cable **ROJO `+`** de la batería a menos de 15 cm del borne de la batería.
- Conecte un **diodo volante (*flyback*) 1N4007** directamente en paralelo con la bobina de la electroválvula de 12 V (franja plateada hacia `+12 V`) para absorber los picos inductivos de tensión.
- Conecte **Batería primero → Panel solar segundo** al controlador de carga solar. Utilice una batería sellada de **LiFePO₄ de 12 V** con BMS integrado (y corte de carga por baja temperatura si las temperaturas caen por debajo de `0 °C`).

---

## 5. Puesta en marcha y mantenimiento obligatorios

1. Enjuague los cartuchos nuevos de sedimentos y carbón durante **10 minutos** (10–15 L) hacia desagüe antes de conectarlos al reactor UV-C (evita que el polvo de carbón ensucie la ventana de cuarzo).
2. Realice una **prueba de presencia/ausencia de coliformes y *E. coli*** en el agua tratada del grifo antes de que nadie beba de un montaje nuevo.
3. Limpie la ventana de cuarzo cada 6 meses (paño suave con vinagre si hay sarro) y reemplace los prefiltros cada 6 meses o 2.000 L (lo que ocurra primero), repitiendo la prueba de coliformes/*E. coli* cada 6 meses.
4. **Regla de respaldo:** Si se enciende el LED rojo `LOCKOUT`, **NO puentee la válvula**; hierva el agua para beber durante 1 minuto completo (3 minutos por encima de 2.000 m de altitud) hasta reparar y volver a analizar el sistema.
