# Analýza nákladov a úžitku (CUA)

CUA je analýza nákladovej efektívnosti s **generickým výsledkom váženým preferenciami** — takmer vždy [QALY](../rok-života-upravený-o-kvalitu/) (alebo odvráteným [DALY](../rok-života-upravený-o-postihnutie/)). Keďže jednotka výsledku je univerzálna, CUA dokáže porovnávať intervencie naprieč úplne odlišnými chorobami.

## Prečo na tom záleží

Národná zdravotná služba si musí z jedného rozpočtu vybrať medzi onkologickým liekom, aplikáciou pre duševné zdravie a chirurgickým robotom. Prirodzené jednotky ich neporovnajú; QALY áno. CUA je preto metódou referenčného prípadu v NICE a väčšine orgánov HTA: jej výstup — náklady na QALY posúdené voči [prahu](../prahy-ochoty-platiť/) — je najbližšie k univerzálnemu výmennému kurzu, aký zdravotná politika má. Ak chcete, aby váš softvér dostal peniaze *namiesto niečoho iného*, CUA je aréna.

## Matematika

```
ICUR = ΔCost / ΔQALYs      (the ICER with QALYs as the effect unit)

ΔQALYs = Σ (duration_i × utility_i)_new − Σ (duration_i × utility_i)_old
```

Úžitky z validovaných nástrojov ([EQ-5D](../eq-5d/)); náklady aj QALY sú [diskontované](../diskontovanie-a-časová-preferencia/) sadzbou 3,5 % (referenčný prípad NICE); neistota cez [PSA](../pravdepodobnostná-analýza-citlivosti/).

## Riešený príklad

Aplikácia kognitívno-behaviorálnej terapie pri stredne ťažkej úzkosti oproti čakacej listine na osobnú terapiu, na pacienta:

```
Costs:  app licence + support        £250
        therapy displaced            −£680   (40% of users no longer need it)
        ΔC = 250 − 680 = −£430 (saves money)

QALYs:  6 months at utility 0.76 instead of 0.68 while waiting
        ΔE = 0.5 × (0.76 − 0.68) = +0.04 QALYs
```

ΔC &lt; 0 a ΔE > 0: aplikácia **dominuje** — lepšia a lacnejšia, pomer netreba. Keby bol predpoklad o nahradení terapie len 10 %, ΔC = 250 − 170 = +80 £ a ICUR = 80 / 0,04 = **2 000 £/QALY** — stále hlboko pod 20 000 £. Prípad obstojí aj po drastickom osekaní kľúčového predpokladu: takto vyzerá robustná CUA (a [tornádový diagram](../analýza-citlivosti/) to dokazuje).

## Súvislosť so softvérovým inžinierstvom

Hlboká myšlienka CUA — *jedna zložená jednotka vážená preferenciami na porovnávanie neporovnateľného* — je vzorom pre porovnávanie nesúrodých inžinierskych investícií (bezpečnosť oproti vývojárskej skúsenosti oproti spoľahlivosti). Poctivé možnosti sú buď obhájiteľná zložená jednotka (zriedka), alebo výslovná [tabuľka nákladov a dôsledkov](../analýza-nákladov-a-dôsledkov/) (obvykle). CUA varuje pred falošnou zloženinou: váženým „skóre dopadu“, ktorého váhy sa dodatočne ladili, aby vyhrala preferovaná možnosť. Zdravotnícka ekonómia desaťročia štandardizovala zisťovanie úžitku práve preto, aby váhy predchádzali porovnaniu.

## Úskalia

- **Zisky úžitku pod citlivosťou nástroja** (pozri minimálny klinicky významný rozdiel vo [výsledkoch hlásených pacientmi](../výsledky-hlásené-pacientmi/)) — drobná ΔE krát veľké populácie je klasický trik prania čísel.
- **Chýbajúce nahradenie starostlivosti komparátora** — najväčšou nákladovou položkou digitálnych produktov je často to, čo nahrádzajú.
- **Prevod nepreferenčných skóre na úžitky** neoverenými prevodníkmi.

## Zdroje

- York Health Economics Consortium glossary: cost-utility analysis. <https://yhec.co.uk/glossary/cost-utility-analysis/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
