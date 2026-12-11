# SPACE a DevEx

SPACE (spokojnosť a pohoda, výkonnosť, aktivita, komunikácia a spolupráca, efektivita a tok) a DevEx (slučky spätnej väzby, kognitívna záťaž, stav toku) sú rámce na **viacrozmerné** meranie produktivity vývojárov — odpoveď odboru na zistenie, že žiadna jednotlivá metrika neprežije stret s realitou.

## Prečo na tom záleží

Oba rámce nesú to isté ťažko získané poučenie, ku ktorému sa výskum zdravotných výsledkov dopracoval o desaťročia skôr: jediné číslo (riadky kódu; krvný tlak) skresľuje viacrozmernú realitu a jeho optimalizácia vedie k manipulácii, nie k zlepšeniu. SPACE predpisuje kombinovať metriky aspoň z troch rozmerov a miešať telemetriu so sebahodnotením — štrukturálne totožne s tým, ako [EQ-5D](../eq-5d/) profiluje päť rozmerov skôr, než sa vypočíta nejaký index, a prečo popri klinických mierach existujú [PROM](../výsledky-hlásené-pacientmi/). Spokojnosť a pohoda nie sú ani mäkká ozdoba: vstupujú do ekonomiky [udržania pracovníkov](../udržanie-pracovníkov/), kde sa odchody oceňujú v mesiacoch zaťaženého platu.

## Matematika

Ani jeden rámec nie je vzorec; oba sú návrhy merania:

```
SPACE rule: ≥ 3 dimensions, ≥ 1 perceptual (survey) + ≥ 1 system (telemetry) metric

DevEx dimensions and example pairings:
  feedback loops  → CI duration (telemetry) + "waiting feels slow" (survey)
  cognitive load  → docs findability, onboarding time + perceived effort
  flow state      → meeting/interrupt density + self-reported focus

Derived indices (e.g., DX's DXI) map survey composites to time:
vendor claim ≈ 13 min/dev/week per index point — treat as a vendor
benchmark to validate locally, not a constant of nature.
```

## Riešený príklad

Platformový tím zdôvodňuje investíciu do DevEx (zrýchlenie CI + prepracovanie dokumentácie) pre 300 vývojárov:

```
Baseline: CI p75 = 28 min; survey "I lose focus waiting for builds": 62% agree
After:    CI p75 = 9 min;  agreement 24%

Time reclaimed (telemetry): 6 builds/day × 19 min × 0.4 usable = ~45 min/day/dev
Capacity value: 300 × 0.75h × 220d × £60/h ≈ £2.97M/year (non-cash-releasing —
see cash-releasing-vs-non-cash-releasing.md; the 0.4 usability factor is the
fragmentation discount from practitioner-time.md)
Perceptual corroboration is what makes the telemetry claim credible — either
alone is gameable; together they triangulate.
```

## Súvislosť so softvérovým inžinierstvom

Tento dokument *je* softvérová strana; prenos smeruje k zdravotníckej ekonómii. „Kvalitou upravený inžiniersky rok“ — čas vážený štandardizovaným indexom skúsenosti — je konštrukcia [QALY](../rok-života-upravený-o-kvalitu/) uplatnená na inžiniersku kapacitu a preberá pravidlá QALY: váhy z validovaného nástroja (konzistentný prieskum, zverejnené bodovanie), zistené *pred* porovnaním, nikdy neladené tak, aby lichotili obľúbenému nástroju. Platí aj poučenie [SF-6D vs EQ-5D](../eq-5d/): rôzne nástroje dávajú systematicky odlišné čísla, preto indexy DevEx z nástrojov rôznych dodávateľov nikdy neporovnávajte.

## Úskalia

- **Zrútenie do jednej metriky**: panely, ktoré SPACE zredukujú na jedno skóre, znova vytvárajú problém, ktorému má rámec zabrániť.
- **Metriky aktivity ako výsledky**: commity, PR a story pointy sú Aktivita — rozmer, o ktorom SPACE výslovne varuje, že sa najľahšie manipuluje (zdravotnícka obdoba: počítanie výkonov, nie uzdravení).
- **Únava z prieskumov a Hawthornov efekt**: štvrťročné nenáročné nástroje sú lepšie než týždenné vypočúvanie.
- **Porovnávanie tímov**: ako ligové tabuľky nemocníc bez úpravy o zloženie prípadov — dominujú rozdiely kontextu (doména, záťaž starého kódu, pohotovosti).

## Zdroje

- Forsgren N, et al. "The SPACE of Developer Productivity." ACM Queue 2021. <https://queue.acm.org/detail.cfm?id=3454124>
- Noda A, Forsgren N, Storey MA, Greiler M. "DevEx: What Actually Drives Productivity." ACM Queue 2023. <https://queue.acm.org/detail.cfm?id=3595878>
