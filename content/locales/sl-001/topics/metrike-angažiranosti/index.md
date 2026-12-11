# Metrike angažiranosti

Metrike angažiranosti merijo, koliko uporabniki zdravstveno aplikacijo dejansko uporabljajo: lepljivost DAU/MAU, pogostost in trajanje sej, rabo funkcij. V digitalnem zdravju angažiranost ni nečimrnost — je **odmerek**: izpostavljenost, skozi katero mora steči vsak klinični učinek.

## Zakaj je to pomembno

Zdravilo, ki ostane v steklenički, nikogar ne ozdravi; aplikacija, ki ostane nenameščena ali neodprta, je enaka odpoved. Vsaka zdravstvenoekonomska trditev o potrošniškem zdravstvenem izdelku se množi skozi angažiranost — učinkovitost v študijah je bila izmerjena pri določeni ravni rabe, vrednost v resničnem svetu pa je sorazmerna s tem, kako blizu tej ravni pride raba po uvedbi. Standardna produktna merila: DAU/MAU okoli **20 % velja za zdravo** pri mobilnih aplikacijah na splošno, &gt;25 % za izjemno; zdravstvene aplikacije so pogosto nižje.

## Matematika

```
Stickiness (DAU/MAU) = daily active users / monthly active users × 100
Session metrics      = sessions/user/period; avg duration = total time / sessions
Feature engagement   = users performing key action / active users

Dose-response framing (the health-economics upgrade):
  realized effect ≈ trial effect × f(actual usage / trial usage)
  where f comes from dose-response analysis — see the "effective
  engagement" concept in adherence-and-persistence.md: enough usage
  to achieve the intended outcome, which may be modest and finite
```

## Praktični primer

Odločilna študija aplikacije za krvni tlak je pokazala znižanje sistoličnega tlaka za 6 mmHg pri uporabnikih, ki beležijo ≥4 meritve/teden. Po uvedbi med 50.000 registriranimi uporabniki:

```
MAU 20,000 (40%); of those, logging ≥4×/week: 7,000
Effective-dose users = 7,000 / 50,000 = 14% of the registered base

Population-level effect ≈ trial effect delivered to 14%, not 100%:
any economic model quoting "50,000 users × 6 mmHg" overstates ~7×.
Honest model: 7,000 × full effect + partial credit (from dose-response
data, if any) for the 13,000 sub-threshold users.
```

To množenje — skozi lijak angažiranosti do učinkovitega odmerka — je najpogostejše posamično mesto napihovanja v ekonomiki digitalnega zdravja.

## Povezava s programskim inženirstvom

Lijak angažiranosti je v lasti inženirjev, zato so lastniki *klinične* spremenljivke: trenje pri uvajanju, strategija obvestil, čas nalaganja in odpornost brez povezave vsi premikajo dostavljeni odmerek. Dve posledici za zasnovo: instrumentirajte **klinično pomembno dejanje** (zabeležene meritve, dokončane lekcije), ne odpiranj — DAU, zgrajen na sejah odboja od obvestil, je goljufija z odmerkom; in cilje angažiranosti obravnavajte kot cilje *zadostnosti*, ne maksimiranja — aplikacija, ki svoj izid doseže v 5 minutah/teden in se umakne s poti, je klinično idealna in po metrikah „slaba“ (glejte učinkovito angažiranost v [privrženosti in vztrajnosti](../privrženost-in-vztrajnost/)). Samo delo na angažiranosti ovrednotite z zgornjim modelom populacijskega učinka: 2 točki večji delež učinkovitega odmerka je merljiva postavka QALY.

## Pasti

- **Angažiranost kot izid**: raba je sredstvo; izid je [PROM](../izidi-o-katerih-poročajo-bolniki/) ali klinična končna točka.
- **Povprečja pri bimodalni rabi**: populacije zdravstvenih aplikacij se delijo na predane uporabnike in duhove; povprečje ne opisuje nikogar — razdelite po kohortah.
- **Napihovanje odmerka s temnimi vzorci**: nizi in obvestila, ki zbujajo krivdo, dvigujejo metrike in lahko škodijo tesnobnim populacijam, ki jim zdravstvene aplikacije služijo; klinični izdelki nosijo klinično etiko.
- **Izvor dobaviteljevih meril**: večina objavljenih meril angažiranosti prihaja od ponudnikov analitike, ne iz strokovno pregledanih virov; umerite jih z lastnimi preizkusi.

## Viri

- App engagement benchmarks. <https://getstream.io/blog/app-retention-guide/>
- Health app KPI guides. <https://www.darly.solutions/blog/key-metrics-for-health-apps-success-a-guide-to-kpis-and-outcomes>
- Yardley L, et al. on effective engagement. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8726056/>
