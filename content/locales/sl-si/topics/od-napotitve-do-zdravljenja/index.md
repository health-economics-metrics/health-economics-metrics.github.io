# Od napotitve do zdravljenja (RTT)

Od napotitve do zdravljenja je čas, ki preteče od napotitve družinskega zdravnika do začetka zdravljenja pod vodstvom specialista. Ustava NHS določa standard: **92 % bolnikov naj začne zdravljenje v 18 tednih**. RTT je politično najbolj vidna operativna metrika v angleškem NHS.

## Zakaj je to pomembno

Zavodi, ki ciljev RTT ne dosegajo, so deležni regulativnega nadzora, posegov in škode za ugled; nacionalni čakalni seznam je številka za naslovnice. Vsak teden čakanja bolnika je izgubljeno zdravje (čakanje v slabšem zdravstvenem stanju — glejte matematiko QALY spodaj) in pogosto tudi pridobljen strošek (stanja se slabšajo; glejte [zgodnejšo intervencijo](../zgodnejša-intervencija/)). Programska oprema, ki prihrani čas kjer koli na poti od napotitve do zdravljenja — triaža, hitrejša diagnostika, ambulantna zmogljivost, razporejanje —, neposredno blaži operativne in finančne posledice neizpolnjevanja standarda, zato je vpliv na RTT v digitalnih poslovnih utemeljitvah NHS postavka koristi prvega razreda.

## Matematika

```
RTT performance = patients treated within 18 weeks / total treated × 100
Waiting-time health cost per patient = wait duration × (utility_treated − utility_waiting)

Pathway view: RTT = Σ stage durations (referral triage → first appointment →
diagnostics → decision → treatment) — improve the longest queue, not the
busiest stage (see flow-metrics.md).
```

## Praktični primer

Specialnost obravnava 5.000 bolnikov na poti/leto; povprečno čakanje 24 tednov; koristnost med čakanjem 0,68 proti 0,80 po zdravljenju.

Digitalna triaža in protokoli „naravnost na preiskavo“ odpravijo 5 tednov čistega čakanja v vrsti:

```
QALY gain = 5,000 × (5/52) × (0.80 − 0.68) = 57.7 QALYs/year
Monetized at £20,000–£30,000/QALY (see willingness-to-pay-thresholds.md):
  ≈ £1.15M–£1.73M/year of health value
```

— poleg tega zavod preide iz kršenja v izpolnjevanje 18-tedenskega standarda, kar ima upravljavsko vrednost, ki je nobena preglednica ne zajame v celoti.

## Povezava s programskim inženirstvom

RTT je **metrika časa od začetka do konca čez večstopenjsko vrsto** — bolnišnična različica časa od potrditve kode do produkcije (glejte [metrike DORA](../metrike-dora/)). Metoda izboljševanja je enaka: instrumentirajte vsako fazo, poiščite, kje se nabira koledarski čas (skoraj vedno so to predaje in vrste, ne klinično delo), in odstranite čakalna stanja. Tipični programski dobički: e-triaža, ki napotnice usmeri v urah namesto v tedenskih paketih, potiskanje diagnostičnih izvidov namesto kontrolnih terminov in samodejna merila za „naravnost na preiskavo“. Izboljšavo ovrednotite s [stroški zamude](../stroški-zamude/), izraženimi v QALY/teden.

## Pasti

- **Izboljševanje faze, ki ni omejitev** — krajšanje čakanja na prvi termin, medtem ko vrste za diagnostiko rastejo, le premakne zastoj.
- **Prirejanje**: ponastavitve poti in zaustavitve ure lahko izboljšajo poročani RTT, ne da bi bil kdo zdravljen prej; revidirajte osnovno porazdelitev.
- **Pripisovanje celotne izboljšave poti** enemu orodju, ko je hkrati uvedenih več sprememb — pripisovanje potrebuje primerjalnik.

## Viri

- NHS England, RTT waiting times statistics. <https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
