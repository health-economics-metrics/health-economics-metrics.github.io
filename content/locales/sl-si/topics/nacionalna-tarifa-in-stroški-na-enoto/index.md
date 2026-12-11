# Nacionalna tarifa in stroški na enoto

NHS izvajalcem plačuje dejavnost po nacionalnem ceniku na podlagi pravil — zgodovinsko National Tariff oziroma Payment by Results, ki ga je 1. aprila 2023 nadomestila **NHS Payment Scheme (NHSPS)**. Za cenami stoji nacionalna infrastruktura za izračun stroškov na enoto: **National Cost Collection (NCC)** in zbornik **PSSRU Unit Costs of Health and Social Care**.

## Zakaj je to pomembno

To so imenovalci vsake verodostojne poslovne utemeljitve NHS. Ko trditev pravi „ambulantni obisk je vreden 160 £“ ali „ura sestre razreda Band 6 stane 31 £“, številke izhajajo iz te infrastrukture — uporaba uradnih številk namesto izmišljenih pa je tisto, zaradi česar so neodvisna vrednotenja primerljiva in finančne ekipe sodelujejo. Dobavitelju tarifa določa tudi stran *prihodkov*: dejavnost, ki jo vaša programska oprema omogoči (dodatne ambulante, znova napolnjene postelje), se vrednoti po cenah sheme.

## Matematika

```
Tariff price per unit of activity (HRG-coded spell, outpatient attendance)
  = national average unit cost (from NCC) × Market Forces Factor (local adjustment)
  under NHSPS: blended fixed + variable ("aligned payment and incentive") elements

NCC unit cost = trust-reported total cost of an activity type / activity volume
                (built on Patient-Level Information and Costing Systems, PLICS)

PSSRU compendium: ~80 standard unit costs (GP consultation, nurse-hour by band,
ED attendance…) — the default source in UK economic evaluations.
```

## Praktični primer

Vaša programska oprema sprosti 1 uro/dan časa sestre razreda Band 6 v 250-dnevnem delovnem letu:

```
PSSRU-based Band 6 cost incl. overheads ≈ £31/hour (check current edition)
Capacity value = 250 × £31 = £7,750/nurse/year (non-cash-releasing)
```

Ali pa sestra opravi 2 dodatna kontrolna ambulantna pregleda/dan po ~160 £ vrednosti sheme: 500 × 160 £ = **80.000 £/leto financirane dejavnosti** — desetkratna razlika v uveljavljani vrednosti glede na prerazporeditev, vse iz uradnih stroškov na enoto. Obe trditvi sta preverljivi, ker so imenovalci objavljeni; prav v tem je bistvo.

## Povezava s programskim inženirstvom

To je vzorec **notranjega cenika**. Britanska zdravstvena ekonomika deluje, ker vsako vrednotenje uporablja iste objavljene stroške na enoto; inženirske organizacije tega večinoma nimajo, zato si vsaka poslovna utemeljitev izmisli svoj strošek inženirske ure, incidenta, uvedbe. Platformska ekipa lahko objavi prav tak cenik — obremenjeni strošek na inženirsko uro po ravneh, na incident po resnosti, na minuto gradnje — in zahteva njegovo uporabo v vseh predlogih. Sistemi notranjega zaračunavanja oziroma prikazovanja stroškov ponavljajo tudi znane napake tarife: cene po povprečnih stroških spodbujajo prirejanje obsega, fiksna plačila pa premalo zagotavljanja. Razvoj NHSPS od čistega plačila po dejavnosti k mešanici fiksnega in variabilnega dela so dvajset let naukov o oblikovanju spodbud za notranje določanje cen platform.

## Pasti

- **Zastarele številke**: cene NCC, PSSRU in NHSPS se letno osvežujejo — vsako številko datirajte.
- **Tarifna cena ≠ strošek**: cene so nacionalna povprečja s prilagoditvami; vaš lokalni mejni strošek je drugačen (glejte [mejne in povprečne stroške](../mejni-in-povprečni-stroški/)).
- **Vrednotenje zmogljivosti po tarifi brez mehanizma**, s katerim bi dodatno dejavnost dejansko izvedli in zanjo dobili plačilo.

## Viri

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
