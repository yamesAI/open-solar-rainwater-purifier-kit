# Guide de montage et de mise en service étape par étape (`open-solar-rainwater-purifier-kit` v1)

> **Lisez [`SAFETY.fr.md`](SAFETY.fr.md) d'abord.** **Temps de montage estimé :** 1 après-midi de week-end (3–5 heures) avec des clés de base, un tournevis et une pince à dénuder. Consultez toujours [`SAFETY.fr.md`](SAFETY.fr.md) et nos 2 affiches illustrées (`docs/images/water-5-pieces-overview.jpg` et `docs/images/water-step-by-step-guide.jpg`) avant de commencer.
>
> Traduction assistée par machine, relecture par des locuteurs natifs bienvenue. Version de référence : [BUILD-GUIDE.md](BUILD-GUIDE.md) (anglais) · [Español](BUILD-GUIDE.es.md).

---

## Étape 1 — 🟡 Vérifiez la toiture et installez le déviateur de premières pluies (*First-Flush*)

1. Confirmez que le matériau de toiture est adapté à l'eau potable (métal propre ou tuiles ; jamais d'amiante-ciment, de solins en plomb ni de bitume/goudron récent).
2. Posez un tamis fin en acier inoxydable anti-moustiques et anti-feuilles sur l'entrée de la cuve.
3. Installez un tube PVC vertical **déviateur de premières pluies** (~1–2 L par m² de surface de toit) muni d'un bouchon de vidange lente en bas afin que les premières eaux chargées de poussières et fientes d'oiseaux contournent votre cuve propre.
4. Surélevez votre cuve opaque, ombragée et de qualité alimentaire d'au moins **1,0–1,5 m** au-dessus du purificateur pour un écoulement gravitaire (ou utilisez une petite pompe à membrane 12 V alimentaire avec pressostat 1,5–2,0 bar si la cuve est au sol).

---

## Étape 2 — 🟢 Assemblez la ligne de plomberie (ordre d'écoulement strict)

Montez tous les composants de plomberie sur un panneau vertical **EN DESSOUS** de la zone électronique sèche, dans cette séquence **exacte** de gauche à droite :

`Cuve d'eau de pluie` → `Vanne d'arrêt à boisseau sphérique` → `Étape 1 : Porte-filtre sédiments 5 µm` → `Étape 2 : Bloc charbon actif 1 µm (CTO)` → `Limiteur de débit 1,5 L/min` → `Débitmètre à effet Hall (YF-S201)` → `Réacteur étanche LED UV-C en inox` → `Électrovanne 12 V Normalement Fermée (NF/NC)` → `Robinet eau potable sans plomb`

- Enroulez **3–4 tours dans le sens horaire de ruban PTFE (téflon) blanc** sur chaque filetage mâle. Ne serrez pas excessivement les porte-filtres en plastique.
- **Rinçage préalable AVANT de raccorder le réacteur UV-C :** Débranchez le tuyau juste avant le réacteur UV-C, ouvrez la vanne de la cuve et laissez couler **10–15 L** d'eau dans un seau jusqu'à ce que toutes les fines noires de charbon disparaissent et que l'eau soit 100 % limpide. Rebranchez ensuite le réacteur UV-C !

---

## Étape 3 — 🟢 Flashez et testez sur banc le cerveau à 5 $ (sans eau pour l'instant)

1. Flashez le firmware `v1.0.0` **sans coder** depuis le portail unifié (`https://open-alternative-energy.yamesai.workers.dev/#flasher`) :
   - **ESP32 :** Branchez un câble USB de données dans Chrome/Edge → cliquez sur **⚡ 1-Click Flash ESP32**.
   - **Raspberry Pi Pico 2 :** Maintenez `BOOTSEL`, branchez l'USB, relâchez le bouton et glissez-déposez `open-solar-rainwater-purifier-pico2.uf2` sur le lecteur `RP2350`.
2. Débranchez l'USB avant de câbler l'alimentation 12 V.
3. Suivez [`docs/WIRING.md`](docs/WIRING.md) pour câbler :
   - Fusible à lame 10 A sur le fil ROUGE `+` de la batterie → bornes `BAT` du régulateur solaire (**Batterie EN PREMIER**).
   - Panneau solaire 20–30 W → bornes `PV` du régulateur solaire (**Panneau solaire EN SECOND**).
   - Convertisseur abaisseur (*buck*) 12 V → 5 V → ESP32/Pico 2.
   - N-MOSFET logique #1 → **Réacteur LED UV-C 12 V** (mesuré via le capteur de courant côté haut `INA219`).
   - N-MOSFET logique #2 → **Électrovanne NF (NC) 12 V** avec **diode de roue libre 1N4007** (bande argentée vers `+12 V`).
   - Débitmètre `YF-S201`, sonde de température d'eau `DS18B20`, capteur de turbidité optionnel et bouton-poussoir momentané `Dispense` (Distribuer).
4. Prenez une photo de dessus du boîtier ouvert et effectuez la **Vérification photo de sécurité en 30 secondes** (`START-HERE.md`) avant d'insérer le fusible 10 A !

---

## Étape 4 — 🟢 Vérification des verrouillages et 🔴 Test d'eau obligatoire

1. Insérez le fusible 10 A. Maintenez le bouton `Dispense` enfoncé :
   - Vérifiez que le **réacteur LED UV-C s'alimente en premier** (préchauffage/contrôle de courant de `3 s`), que l'`INA219` mesure un courant sain (typiquement `300–700 mA`), et que SEULEMENT ENSUITE l'électrovanne `NF/NC` clique pour s'ouvrir.
2. **Test de simulation de pannes (faites les 3 !) :**
   - **Test A (UV-C débranché) :** Débranchez le connecteur UV-C et appuyez sur `Dispense` → l'électrovanne DOIT rester **FERMÉE** et `UV_FAULT` doit apparaître dans la télémétrie.
   - **Test B (Coupure d'alimentation) :** Retirez le fusible 10 A pendant la distribution → l'écoulement d'eau DOIT s'arrêter instantanément (prouve que la vanne est bien `NF/NC`).
   - **Test C (Contrôle du débit) :** Chronométrez le remplissage d'une bouteille de 1,0 L → cela doit prendre **au moins 40 secondes** (`≤ 1,5 L/min`).
3. **🔴 Contrôle final de potabilité :** Prélevez un échantillon au robinet d'eau potable et effectuez un **test présence/absence de coliformes et d'*E. coli*** (voir [`docs/WATER-TESTING.md`](docs/WATER-TESTING.md)). Ne buvez l'eau qu'après un résultat négatif (zéro coliforme / zéro *E. coli*) !
