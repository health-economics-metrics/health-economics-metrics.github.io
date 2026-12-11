# Adherencia a vytrvalosť

Adherencia je, ako veľmi skutočné používanie zodpovedá predpísanému (intenzita); vytrvalosť je, ako dlho používanie trvá do ukončenia (trvanie). Farmácia má štandardizované miery — **MPR** a **PDC** s konvenčnou latkou „adherentný“ ≥80 % — a digitálne terapeutiká preberajú pojmy aj problém: adherencia je násobiteľ medzi účinnosťou a realizovanou hodnotou.

## Prečo na tom záleží

Platitelia už na týchto číslach bežia: PDC ≥80 % vstupuje do hviezdičkových hodnotení Medicare v USA, ktoré hýbu skutočnými príjmami platiteľov — adherencia je finančne nosná infraštruktúra, nie mäkká metrika. Pri digitálnych terapeutikách sa vzor opakuje: údaje DiGA ukazujú silné objemy predpisov pri slabej trvalej adherencii a ceny digitálnych terapeutík podľa výsledkov (v Nemecku od roku 2026) budú platiť za výsledky podmienené adherenciou. Pojmový posun z výskumu digitálneho zdravia: **účinná angažovanosť** — angažovanosť *dostatočná* na dosiahnutie zamýšľaného výsledku — a jej dôsledok, **minimálna účinná dávka**, stanovená empiricky pre každú intervenciu namiesto predpokladu, že ide o „viac“.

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

## Riešený príklad

Digitálny produkt KBT pri nespavosti, predpisovaný ako 6 modulov počas 6 týždňov; účinnosť v štúdii 0,025 QALY u tých, čo dokončili ≥4 moduly (empiricky stanovená minimálna účinná dávka):

```
1,000 prescriptions at £250 → £250,000 payer spend
Module completion: ≥4 modules 38%; 1–3 modules 34%; zero modules 28%

QALYs realized = 1,000 × 0.38 × 0.025 = 9.5
Cost per QALY  = 250,000 / 9.5 ≈ £26,300 — marginal at NICE thresholds

Adherence engineering (reminders redesign, session shortening) lifts
≥4-module completion to 50%: 12.5 QALYs → £20,000/QALY. The product
crossed the funding threshold without touching the therapy content.
```

Pri cenách podľa výkonnosti v štýle roka 2026 ten istý posun priamo hýbe *príjmom* — inžinierstvo adherencie sa stáva obchodným plánom.

## Súvislosť so softvérovým inžinierstvom

Dva slovníky sa zbiehajú v jednom pojme: softvérová analytika ([aktivácia](../aktivácia-a-prijatie/), [lepivosť](../metriky-angažovanosti/), [udržanie](../udržanie-a-odchod-používateľov/)) aj klinická farmácia (MPR, PDC, vytrvalosť) merajú expozíciu intervencii — premietnite udalosti svojho produktu do klinického slovníka a platitelia budú vaše panely vedieť čítať. Páky adherencie vlastní inžinierstvo: logiku pripomienok (hlúpe denné pípania učia ich odkliknúť; adaptívne načasovanie nie), náklady relácie (20-minútový modul sa dokončí menej často než 3×7-minútové) a telemetriu trenia, ktorá ukáže, *kde* v protokole používatelia odpadávajú. Závislosť odpovede od dávky inštrumentujte od prvého dňa — analýza minimálnej účinnej dávky, ktorá podmieňuje celý ekonomický model, potrebuje údaje spájajúce používanie s výsledkom, ktoré môže zbierať len produkt.

## Úskalia

- **Zamieňanie MPR a PDC**: MPR nafukuje; uveďte, ktorý odhad používate, a pre všetko smerom k platiteľovi použite PDC.
- **Adherencia k metrike, nie k terapii**: otvorenia počítané ako dávky (pozri [metriky angažovanosti](../metriky-angažovanosti/)).
- **Ciele angažovanosti „viac je lepšie“**, kde má intervencia konečnú dávku — úspechom je absolvovanie, nie večné používanie.
- **Tvrdenia o účinnosti od „preživších“**: výsledky medzi adherentnými obsahujú efekty výberu (adherentní ľudia sa líšia); poctivý kauzálny odhad potrebuje randomizáciu alebo starostlivú úpravu.

## Zdroje

- MPR vs PDC. <https://phslrx.com/medication-adherence-metrics/>
- Yardley L, et al., effective engagement. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8726056/>
- DiGA adherence findings, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
