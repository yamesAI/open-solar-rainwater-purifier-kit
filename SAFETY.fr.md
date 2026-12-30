# Manuel de Sécurité et de Santé Publique — Purificateur Solaire d'Eau de Pluie UV-LED 12 V

> Traduction assistée par machine, à faire relire par un locuteur natif. La version de référence
> est [SAFETY.md](SAFETY.md) (anglais) ; en cas de différence, la version anglaise prévaut. · [Español](SAFETY.es.md)

> **AVERTISSEMENT CRITIQUE — MATÉRIEL OPEN SOURCE NON CERTIFIÉ**
> Ce projet n'est **PAS** certifié NSF/ANSI 55 (Classe A ou Classe B), OMS/WHO Scheme, UL, CE ni FCC. Aucune garantie expresse ou implicite de potabilité ou de conformité réglementaire n'est donnée. **Un système d'eau mal construit ou mal entretenu peut provoquer des maladies hydriques graves.** Lisez chaque règle ci-dessous avant de construire l'appareil ou de boire l'eau.

---

## 1. Limites microbiologiques (ce que les UV-C peuvent et ne peuvent pas faire)

| Contaminant | Éliminé par 5 µm + Charbon 1 µm + UV-C ? | Mesure de sécurité obligatoire |
|---|---|---|
| Bactéries (*E. coli*, *Salmonella*, *Vibrio*), virus, *Giardia*/*Cryptosporidium* | **Inactivés par UV-C UNIQUEMENT si la dose est ≥ 40 mJ/cm² ET la turbidité < 1 NTU** | Préfiltration obligatoire sédiments 5 µm + charbon 1 µm, limiteur mécanique de débit `≤ 1,5 L/min`, verrouillages firmware de courant UV et de débit, ET vérification par laboratoire ou kit coliformes/*E. coli*. |
| Terre, boue, tanins, coloration d'algues (`> 1 NTU`) | **Bloquent la lumière UV-C !** | N'envoyez jamais d'eau trouble d'étang ou de rivière directement dans les UV-C. Remplacez la cartouche sédiments 5 µm dès que le débit baisse ou qu'elle brunit. |
| Métaux lourds dissous (plomb, arsenic, cuivre), nitrates, fluorures, sel, PFAS | **NON éliminés par les UV-C** | Collectez l'eau de pluie **uniquement** sur une toiture propre de qualité alimentaire (métal non peint ou revêtu alimentaire, ou tuiles) avec gouttières sans plomb — **JAMAIS** de toits en amiante-ciment, avec solins en plomb, traités au cuivre ou goudron/bitume frais. Utilisez exclusivement une plomberie alimentaire **NSF-61 sans plomb**. |
| Fientes d'oiseaux, pollen, poussières de toiture | Réduits par le déviateur de premières pluies + préfiltres | Installez un **déviateur de premières pluies (*First-Flush*)** (~1–2 L rejetés par m² de toit) + crépine inox anti-feuilles avant la cuve de stockage. |

---

## 2. Danger de rayonnement UV-C (`265–275 nm`)

- **Risque grave de brûlures oculaires et cutanées :** L'exposition directe aux UV-C `265–275 nm` provoque une photokératite douloureuse (« coup d'arc » / *welder's flash*) et des brûlures de la peau en quelques secondes — même si les UV-C sont presque invisibles à l'œil nu.
- **Règle absolue :** **N'ALIMENTEZ JAMAIS** une carte LED UV-C ouverte ou non montée. Ne mettez le module UV-C sous tension qu'une fois entièrement scellé dans son réacteur opaque en acier inoxydable/PTFE avec les raccords d'eau en place.
- **Attention aux fausses LED UV-A :** Les LED violettes UV-A `365–405 nm` ne désinfectent **PAS** l'eau. Vérifiez la fiche technique (`265–275 nm` UV-C) et testez l'eau traitée avec un kit coliformes/*E. coli*.

---

## 3. Verrouillages mécaniques et firmware de sécurité intrinsèque (*fail-safe*) — Ne jamais contourner

Le système applique une défense en profondeur afin qu'aucune panne unique ne puisse distribuer d'eau non traitée :
1. **Électrovanne alimentaire 12 V Normalement Fermée (`NF/NC`) :** Fermée par ressort en cas de coupure d'alimentation, de fil coupé ou de défaut du firmware.
2. **Limiteur de débit mécanique `1,5 L/min` :** Sécurité physique plafonnant le débit même en cas de panne du débitmètre.
3. **Surveillance temps réel du courant LED UV-C (`INA219`) :** Si la LED UV-C grille (circuit ouvert, `< 80 mA`) ou court-circuite (`> 1200 mA`), le firmware ferme immédiatement l'électrovanne `NF/NC`.
4. **Verrouillage surdébit et sous-dose :** Si le débit dépasse `2,0 L/min` ou si la fluence calculée tombe sous `40 mJ/cm²`, le firmware ferme l'électrovanne `NF/NC`.
5. **Verrouillages turbidité (`> 1,0 NTU`), gel (`< 2,0 °C`) et batterie basse (`< 11,5 V`) :** Empêchent de désinfecter une eau trouble, de fissurer la fenêtre quartz par le gel ou de faire battre la vanne par sous-tension.
6. **Chien de garde (*watchdog*) matériel (5 s) :** Si le microcontrôleur se fige, il redémarre et abaisse la grille du MOSFET afin que la vanne `NF/NC` se ferme automatiquement.

---

## 4. Séparation électricité et eau (12 V Solaire CC)

- Montez le boîtier électronique étanche (**IP65**) **physiquement AU-DESSUS** de tous les filtres, vannes et tuyaux d'eau, et formez des **boucles d'égouttement (*drip loops*)** en U sur chaque câble de capteur ou de vanne pour que la condensation ne puisse jamais remonter dans le boîtier.
- Placez un unique **fusible à lame 10 A** sur le câble **ROUGE `+`** de la batterie à moins de 15 cm de la borne batterie.
- Câblez une **diode de roue libre 1N4007** directement aux bornes de la bobine de l'électrovanne 12 V (bande argentée côté `+12 V`) pour écrêter les surtensions inductives.
- Branchez **Batterie en premier → Panneau solaire en second** sur le régulateur de charge solaire. Utilisez une batterie scellée **LiFePO₄ 12 V** avec BMS intégré (et coupure de charge basse température si la température descend sous `0 °C`).

---

## 5. Mise en service et maintenance obligatoires

1. Rincez les cartouches neuves sédiments et charbon pendant **10 minutes** (10–15 L) vers l'évacuation avant de les raccorder au réacteur UV-C (évite que la poussière de charbon n'encrasse la fenêtre en quartz).
2. Effectuez un **test présence/absence de coliformes et d'*E. coli*** sur l'eau traitée au robinet avant que quiconque ne boive sur un nouveau montage.
3. Nettoyez la fenêtre en quartz tous les 6 mois (essuyage doux au vinaigre en cas de tartre), remplacez les préfiltres tous les 6 mois ou 2 000 L (au premier terme atteint) et renouvelez le test coliformes/*E. coli* tous les 6 mois.
4. **Règle de secours :** Si la LED rouge `LOCKOUT` s'allume, **ne contournez JAMAIS l'électrovanne** — faites bouillir l'eau potable pendant 1 minute complète (3 minutes au-dessus de 2 000 m d'altitude) jusqu'à réparation et contre-test négatif.
