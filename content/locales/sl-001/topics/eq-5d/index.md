# EQ-5D

EQ-5D je standardiziran vprašalnik skupine EuroQol za merjenje z zdravjem povezane kakovosti življenja. Je instrument, ki daje uteži koristnosti v večini izračunov [QALY](../leto-življenja-prilagojeno-kakovosti/) — referenčni primer NICE ga navaja kot prednostno mero za odrasle.

## Zakaj je to pomembno

Vsak izdelek digitalnega zdravja, ki želi uveljavljati QALY, potrebuje koristnosti iz validiranega instrumenta, EQ-5D pa je privzeta izbira v Združenem kraljestvu in večjem delu Evrope. Je dovolj kratek, da ga vgradite v aplikacijo (5 vprašanj + vizualna lestvica), kar pomeni, da lahko programski izdelki podatke o izidih v kakovosti HTA zbirajo kot stranski učinek običajne uporabe — strukturna prednost pred zdravili, ki potrebujejo namenske študije.

## Matematika

EQ-5D-5L postavi po eno vprašanje v vsaki od **5 razsežnosti** — pokretnost, skrb zase, običajne dejavnosti, bolečina/nelagodje, tesnoba/potrtost —, na vsako se odgovarja na **5 ravneh** (brez težav … izjemne težave), dodana je še vizualna analogna lestvica 0–100 (EQ VAS).

```
Health state = 5-digit profile, e.g. "21221"
Utility index = value_set(profile)

The value set is country-specific, derived from time-trade-off /
discrete-choice surveys of the general public. Anchors: 1 = full health,
0 = dead; states worse than death are negative (UK 3L set floor: −0.594).
```

Aritmetika QALY nato poteka kot `duration × utility`.

## Praktični primer

Aplikacija za rehabilitacijo mišično-skeletnih težav meri EQ-5D-5L ob vključitvi in po 6 mesecih pri 1.000 uporabnikih, ki so program dokončali.

```
Mean utility at baseline:  0.62
Mean utility at 6 months:  0.71
Gain sustained (assume) 1 year: (0.71 − 0.62) × 1.0 = 0.09 QALYs per user
```

Glede na spremembo v kontrolni skupini 0,03 (naravno okrevanje) je pripisljiva pridobitev 0,06 QALY/uporabnika. Preračunano v denar pri 20.000–30.000 £/QALY: **1.200–1.800 £ zdravstvene vrednosti na uporabnika, ki je program dokončal** — številka, na kateri sloni pogajanje o ceni aplikacije s plačnikom. (Najmanjše klinično pomembne razlike za indeks EQ-5D so običajno v razponu 0,03–0,08, zato je 0,06 verjetna, a mora prestati primerjavo s kontrolo; glejte [izide po poročanju bolnikov](../izidi-o-katerih-poročajo-bolniki/).)

## Povezava s programskim inženirstvom

- **Instrumentirajte.** EQ-5D ob prijavi in ob kasnejših intervalih je nekaj zaslonov vmesnika; izplen so dokazi v kakovosti HTA. Pridobite licenco EuroQol (obvezna, za nekatere namene brezplačna).
- **Uporabite pravi nabor vrednosti** za državo uvedbe — isti odgovori dajo v Združenem kraljestvu, Nemčiji in na Japonskem različne ocene.
- **Nauk za zasnovo**: EQ-5D kaže, kako drobna standardizirana anketa in objavljena funkcija točkovanja dasta primerljiv enotni indeks. Tak je vzorec tudi za vsak verodostojen indeks izkušnje razvijalcev — standardiziran instrument, objavljene uteži, ne priložnostni občutki. Glejte [SPACE in DevEx](../space-in-devex/).

## Pasti

- **Prej/potem brez primerjalnika** — regresija k povprečju in naravno okrevanje napihneta naivne pridobitve.
- **Pristranskost preživelih**: merjenje le uporabnikov, ki so ostali dejavni (glejte [ohranjanje in odliv](../ohranjanje-in-odliv/)).
- **Mešanje različic 3L in 5L ali naborov vrednosti** med študijami — sistematično različne številke.
- **Učinki stropa** v blago prizadetih populacijah: veliko uporabnikov ima že na začetku skoraj 1,0, zato ni prostora za dokaz pridobitve.
- **Obravnavanje nabora vrednosti kot samoumevnega**: številke koristnosti, ki jih vrne nabor vrednosti, so bile same pridobljene od javnosti z anketami časovnega kompromisa (ali sorodnimi anketami na podlagi izbire) — kako, glejte v [ugotavljanju koristnosti s časovnim kompromisom (TTO)](../ugotavljanje-koristnosti-s-časovnim-kompromisom/).

## Viri

- EuroQol: EQ-5D-5L. <https://euroqol.org/information-and-support/euroqol-instruments/eq-5d-5l/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
