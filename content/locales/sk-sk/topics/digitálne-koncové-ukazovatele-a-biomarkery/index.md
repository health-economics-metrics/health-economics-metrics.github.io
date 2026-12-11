# Digitálne koncové ukazovatele a biomarkery

Digitálny biomarker je objektívna fyziologická či behaviorálna miera zbieraná senzormi (rýchlosť chôdze z telefónu, spánok z nositeľného zariadenia, tremor z akcelerometrie). Digitálny koncový ukazovateľ je taká miera povýšená na **výsledok štúdie** — používaný na preukázanie účinku liečby. Povýšenie z „údajov, ktoré zariadenie vysiela“ na „dôkaz, ktorý regulátor prijme“ vedie po definovanom validačnom rebríku.

## Prečo na tom záleží

Tradičné koncové ukazovatele štúdií sú epizodické (návštevy kliniky každé 3 mesiace) a drahé; digitálne sú priebežné, ekologické (skutočný život, nie výkon v ambulancii) a lacné na jedno pozorovanie — môžu zmenšiť štúdie, odhaliť účinky skôr a umožniť decentralizované štúdie. Háčik je validácia: prijatý rámec (v súlade s FDA, tri piliere) vyžaduje **verifikáciu/analytickú validáciu** (senzor meria fyzikálnu veličinu presne), **klinickú validáciu** (miera odráža klinický stav, ktorý tvrdí) a preukázaný **zmysluplný aspekt zdravia** (pacientom záleží na tom, čo zachytáva). Koncový ukazovateľ bez všetkých troch je telemetria, nie dôkaz.

## Matematika

```
Analytical validation: agreement with reference (see wearable-validation.md —
                       MAPE, CCC, Bland-Altman)
Clinical validation:   correlation/discrimination against clinical anchors
                       (known-groups validity, responsiveness to change)
Endpoint economics:
  events detected per patient-year (continuous) vs per-visit sampling
  trial power: continuous measures cut sample size when between-visit
  variance dominates — N ∝ σ²/Δ², and σ² falls with dense sampling
```

## Riešený príklad

Štúdia pri Parkinsonovej chorobe zvažuje rýchlosť chôdze zo senzora na zápästí oproti štvrťročným skóre hodnoteným na klinike:

```
Clinic endpoint:  4 measurements/patient/year, high day-to-day noise
Digital endpoint: ~200 passive measurements/patient/year

Variance of the annual-change estimate falls ~5× with dense sampling →
detectable effect size at fixed power improves ~√5 ≈ 2.2×, or
equivalently sample size shrinks ~40–60% for the same hypothesis.
At £25,000 per enrolled patient, cutting 200 patients ≈ £5M saved
per trial — the commercial case for the validation investment
(itself perhaps £1–2M) across a sponsor's pipeline.
```

## Súvislosť so softvérovým inžinierstvom

Digitálne koncové ukazovatele sú disciplína dátového inžinierstva v klinickom oblečení: **pôvod a verziovanie** (aktualizácie algoritmu uprostred štúdie ohrozujú porovnateľnosť — problém [PCCP](../regulačné-hodnotenie-ai/) v podobe štúdie; verziu uzamknite a premostite validáciou); **návrh pre chýbajúce údaje** (medzery v čase nosenia sú informatívne, nie náhodné — pozri [validáciu nositeľných zariadení](../validácia-nositeľných-zariadení/); voľby imputácie sú vedecké tvrdenia); a **rozhodnutia o delení medzi zariadenie a cloud**, ktoré menia, aký surový signál sa neskôr vôbec dá získať. Tímy, ktoré od prvého dňa zaobchádzajú s meracím potrubím ako s regulovaným softvérom — testovaným, verziovaným, zdokumentovaným —, kupujú dôveryhodnosť svojich ukazovateľov lacno; dodatočné dorábanie validácie na narýchlo postavené potrubie je miesto, kde programy digitálnych ukazovateľov zomierajú.

## Úskalia

- **Korelácia s klinikou ako úplná validácia**: zhoda s chybnou klinickou mierou dokazuje dedičnosť, nie pravdu; validujte oproti zmysluplnému aspektu zdravia.
- **Regulačné riziko nového ukazovateľa**: ukazovateľ bez precedensu môže byť vedecky lepší a aj tak potopiť podanie — regulátorov zapojte skoro (existujú kvalifikačné programy).
- **Nesúlad senzora a populácie**: validácia na mladých zdravých zápästiach, nasadenie u starších pacientov s tremorom a rozdielmi pigmentácie, ktoré PPG nikdy nevidel.
- **Posun príznakov**: pretrénovanie algoritmu chôdze na nových údajoch potichu predefinuje koncový ukazovateľ uprostred štúdie.

## Zdroje

- Coravos A, Khozin S, Mandl KD. "Developing and adopting safe and effective digital biomarkers to improve patient outcomes." npj Digital Medicine 2019. <https://www.nature.com/articles/s41746-019-0090-4>
- Digital Medicine Society (DiMe), digital endpoints resources. <https://dimesociety.org/>
