# SPACE in DevEx

SPACE (zadovoljstvo in dobro počutje, uspešnost, dejavnost, komunikacija in sodelovanje, učinkovitost in tok) ter DevEx (povratne zanke, kognitivna obremenitev, stanje toka) sta okvira za **večrazsežno** merjenje produktivnosti razvijalcev — odgovor stroke na odkritje, da nobena posamezna metrika ne preživi stika z resničnostjo.

## Zakaj je to pomembno

Oba okvira zapisujeta isti težko pridobljeni nauk, ki so se ga raziskave zdravstvenih izidov naučile desetletja prej: ena sama številka (vrstice kode; krvni tlak) večrazsežno resničnost prikaže napačno, njena optimizacija pa prinese prirejanje, ne izboljšave. SPACE predpisuje združevanje metrik iz vsaj treh razsežnosti, z mešanjem telemetrije in samoporočanja — strukturno enako temu, kako [EQ-5D](../eq-5d/) profilira pet razsežnosti, preden se izračuna kakršen koli indeks, in zakaj ob kliničnih merah obstajajo [PROM](../izidi-o-katerih-poročajo-bolniki/). Zadovoljstvo in dobro počutje tudi nista mehak okras: napajata ekonomiko [ohranjanja zaposlenih](../ohranjanje-zaposlenih/), kjer se odhodi vrednotijo v mesecih obremenjene plače.

## Matematika

Nobeden od okvirov ni formula; oba sta zasnovi merjenja:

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

## Praktični primer

Platformska ekipa utemelji naložbo v DevEx (pospešitev CI in prenova dokumentacije) za 300 razvijalcev:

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

## Povezava s programskim inženirstvom

Ta zapis *je* programska stran; prenos teče proti zdravstveni ekonomiki. „Kakovosti prilagojeno inženirsko leto“ — čas, utežen s standardiziranim indeksom izkušnje — je konstrukcija [QALY](../leto-življenja-prilagojeno-kakovosti/), uporabljena na inženirski zmogljivosti, in podeduje pravila QALY: uteži iz validiranega instrumenta (dosledna anketa, objavljeno točkovanje), pridobljene *pred* primerjavo in nikoli naravnane tako, da laskajo priljubljenemu orodju. Velja tudi nauk [SF-6D proti EQ-5D](../eq-5d/): različni instrumenti dajejo sistematično različne številke, zato indeksov DevEx različnih dobaviteljevih instrumentov nikoli ne primerjajte.

## Pasti

- **Sesutje v eno metriko**: nadzorne plošče, ki SPACE skrčijo v eno oceno, poustvarijo problem, ki ga okvir želi preprečiti.
- **Metrike dejavnosti kot izidi**: potrditve, PR in zgodbene točke so dejavnost — razsežnost, za katero SPACE izrecno opozarja, da jo je najlažje prirejati (zdravstvena analogija: štetje posegov, ne okrevanj).
- **Utrujenost od anket in Hawthornovi učinki**: četrtletni lahki instrumenti premagajo tedensko zasliševanje.
- **Primerjava ekip**: kot lestvice bolnišnic brez prilagoditve za mešanico primerov — prevladajo razlike v kontekstu (področje, zapuščina, dežurstva).

## Viri

- Forsgren N, et al. "The SPACE of Developer Productivity." ACM Queue 2021. <https://queue.acm.org/detail.cfm?id=3454124>
- Noda A, Forsgren N, Storey MA, Greiler M. "DevEx: What Actually Drives Productivity." ACM Queue 2023. <https://queue.acm.org/detail.cfm?id=3595878>
