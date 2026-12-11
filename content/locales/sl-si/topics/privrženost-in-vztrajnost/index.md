# Privrženost in vztrajnost

Privrženost je, kako tesno se dejanska raba ujema s predpisano (intenzivnost); vztrajnost je, kako dolgo raba traja do prekinitve (trajanje). Farmacija ima standardizirani meri — **MPR** in **PDC**, pri čemer je ≥80 % običajni prag „privrženega“ —, digitalne terapije pa podedujejo tako pojma kot problem: privrženost je multiplikator med učinkovitostjo in uresničeno vrednostjo.

## Zakaj je to pomembno

Plačniki s temi številkami že delajo: PDC ≥80 % napaja ocene Star Ratings ameriškega Medicare, ki premikajo resnične prihodke plačnikov — privrženost je finančno nosilna infrastruktura, ne mehka metrika. Pri digitalnih terapijah se vzorec ponovi: podatki DiGA kažejo močan obseg receptov in šibko trajno privrženost, cene digitalnih terapij po izidih (v Nemčiji od 2026) pa bodo plačevale rezultate, pogojene s privrženostjo. Konceptualna nadgradnja iz raziskav digitalnega zdravja: **učinkovita angažiranost** — *zadostna* angažiranost za dosego predvidenega izida — in njena posledica, **najmanjši učinkoviti odmerek**, ugotovljen empirično za vsako intervencijo, ne predpostavljen kot „več“.

## Matematika

```
MPR = Σ days' supply dispensed / days in period × 100   (can exceed 100%;
      overestimates via early refills)
PDC = days covered by supply / days in period × 100     (capped at 100%;
      the conservative, CMS-preferred estimator)
Digital adherence = actual usage events / prescribed usage events × 100
Persistence       = days from initiation to discontinuation
                    (report % persistent at N months; survival methods)

Value gating: realized outcome ≈ efficacy × g(adherence)
  where g is the dose-response function; below the minimum effective
  dose, g ≈ 0 — cost incurred, benefit forfeited
```

## Praktični primer

Digitalni izdelek kognitivno-vedenjske terapije za nespečnost, predpisan kot 6 modulov v 6 tednih; učinkovitost v študiji 0,025 QALY pri tistih, ki dokončajo ≥4 module (empirično ugotovljen najmanjši učinkoviti odmerek):

```
1,000 prescriptions at £250 → £250,000 payer spend
Module completion: ≥4 modules 38%; 1–3 modules 34%; zero modules 28%

QALYs realized = 1,000 × 0.38 × 0.025 = 9.5
Cost per QALY  = 250,000 / 9.5 ≈ £26,300 — marginal at NICE thresholds

Adherence engineering (reminders redesign, session shortening) lifts
≥4-module completion to 50%: 12.5 QALYs → £20,000/QALY. The product
crossed the funding threshold without touching the therapy content.
```

Pri oblikovanju cen po uspešnosti v slogu 2026 isti premik neposredno premakne *prihodek* — inženirstvo privrženosti postane komercialni načrt razvoja.

## Povezava s programskim inženirstvom

Dva besednjaka se stekata v en pojem: programska analitika ([aktivacija](../aktivacija-in-prevzem/), [lepljivost](../metrike-angažiranosti/), [ohranjanje](../ohranjanje-in-odliv/)) in klinična farmacija (MPR, PDC, vztrajnost) merita izpostavljenost intervenciji — svoje produktne dogodke preslikajte v klinični besednjak in plačniki bodo lahko brali vaše nadzorne plošče. Vzvodi privrženosti so v rokah inženirstva: logika opomnikov (neumni dnevni pingi naučijo zavračanja; prilagodljiv čas ne), strošek seje (20-minutni modul se dokonča redkeje kot 3 × 7-minutni) in telemetrija trenja, ki pokaže, *kje* v protokolu uporabniki odpadejo. Odziv na odmerek instrumentirajte od prvega dne — analiza najmanjšega učinkovitega odmerka, ki odpira celoten ekonomski model, potrebuje podatke o rabi, povezani z izidi, ki jih lahko zbere le izdelek.

## Pasti

- **Mešanje MPR in PDC**: MPR napihuje; navedite cenilko in za vse, kar gre plačniku, uporabite PDC.
- **Privrženost metriki, ne terapiji**: odpiranja, šteta kot odmerki (glejte [metrike angažiranosti](../metrike-angažiranosti/)).
- **Cilji angažiranosti „več je bolje“** pri intervenciji s končnim odmerkom — zaključek je uspeh, trajna raba ne.
- **Trditve o učinkovitosti na podlagi preživelih**: izidi med privrženimi vsebujejo učinke izbire (privrženi ljudje so drugačni); poštena vzročna ocena potrebuje randomizacijo ali skrbno prilagoditev.

## Viri

- MPR vs PDC. <https://phslrx.com/medication-adherence-metrics/>
- Yardley L, et al., effective engagement. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8726056/>
- DiGA adherence findings, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
