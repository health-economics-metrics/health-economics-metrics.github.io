# Metriky angažovanosti

Metriky angažovanosti merajú, ako veľmi používatelia zdravotnú aplikáciu naozaj používajú: „lepivosť“ DAU/MAU, frekvenciu a trvanie relácií, používanie funkcií. V digitálnom zdravotníctve angažovanosť nie je márnivosť — je to **dávka**: expozícia, cez ktorú musí pretiecť akýkoľvek klinický účinok.

## Prečo na tom záleží

Liek, ktorý zostane vo fľaštičke, nikoho nevylieči; aplikácia, ktorá zostane nenainštalovaná či neotvorená, je ten istý spôsob zlyhania. Každé zdravotnícko-ekonomické tvrdenie o spotrebiteľskom zdravotnom produkte sa násobí angažovanosťou — účinnosť ukázaná v štúdiách sa merala pri určitej úrovni používania a hodnota v praxi rastie podľa toho, ako blízko sa používanie v nasadení k tej úrovni dostane. Štandardné produktové referencie: DAU/MAU okolo **20 % sa pri mobilných aplikáciách vo všeobecnosti považuje za zdravé**, &gt;25 % za výnimočné; zdravotné aplikácie bývajú často nižšie.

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

## Riešený príklad

Kľúčová štúdia aplikácie na krvný tlak ukázala zníženie systolického tlaku o 6 mmHg u používateľov, ktorí zapisovali ≥4 merania/týždeň. V nasadení medzi 50 000 registrovanými používateľmi:

```
MAU 20,000 (40%); of those, logging ≥4×/week: 7,000
Effective-dose users = 7,000 / 50,000 = 14% of the registered base

Population-level effect ≈ trial effect delivered to 14%, not 100%:
any economic model quoting "50,000 users × 6 mmHg" overstates ~7×.
Honest model: 7,000 × full effect + partial credit (from dose-response
data, if any) for the 13,000 sub-threshold users.
```

Toto násobenie — cez lievik angažovanosti k účinnej dávke — je najčastejšie jediné miesto, kde sa ekonomika digitálneho zdravotníctva nafukuje.

## Súvislosť so softvérovým inžinierstvom

Lievik angažovanosti patrí inžinierom, a tým im patrí *klinická* premenná: trenie pri zaúčaní, stratégia notifikácií, čas načítania a odolnosť offline — to všetko hýbe podanou dávkou. Dva dôsledky pre dizajn: inštrumentujte **klinicky zmysluplnú akciu** (zapísané merania, dokončené lekcie), nie otvorenia — DAU postavené na reláciách odrazených od notifikácií je podvod s dávkou; a ciele angažovanosti berte ako ciele *dostatočnosti*, nie maximalizácie — aplikácia, ktorá dosiahne výsledok za 5 minút/týždeň a uhne z cesty, je klinicky ideálna a metricky „slabá“ (pozri účinnú angažovanosť v [adherencii a vytrvalosti](../adherencia-a-vytrvalosť/)). Samotnú prácu na angažovanosti oceňte cez model populačného účinku vyššie: zisk 2 bodov v podiele s účinnou dávkou je vyčísliteľný riadok QALY.

## Úskalia

- **Angažovanosť ako výsledok**: používanie je prostriedok; výsledkom je [PROM](../výsledky-hlásené-pacientmi/) alebo klinický koncový ukazovateľ.
- **Priemery nad bimodálnym používaním**: populácie zdravotných aplikácií sa delia na oddaných používateľov a duchov; priemery neopisujú nikoho — analyzujte po kohortách.
- **Nafukovanie dávky temnými vzormi**: série a notifikácie vyvolávajúce vinu zdvíhajú metriky a môžu ublížiť úzkostlivým populáciám, ktorým zdravotné aplikácie slúžia; klinické produkty nesú klinickú etiku.
- **Pôvod referencií od dodávateľov**: väčšina zverejnených referencií angažovanosti pochádza od dodávateľov analytiky, nie z recenzovaných prác; kalibrujte podľa vlastných štúdií.

## Zdroje

- App engagement benchmarks. <https://getstream.io/blog/app-retention-guide/>
- Health app KPI guides. <https://www.darly.solutions/blog/key-metrics-for-health-apps-success-a-guide-to-kpis-and-outcomes>
- Yardley L, et al. on effective engagement. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8726056/>
