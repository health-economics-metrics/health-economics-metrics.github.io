# Udržanie a odchod používateľov

Udržanie meria, aký zlomok kohorty používateľov je po N dňoch od začiatku stále aktívny (krivky D1/D7/D30); odchod je jeho doplnok. Krutý základ digitálneho zdravotníctva: **zhruba 90 % používateľov zdravotných aplikácií ich opustí do 30 dní** — udržanie D30 v digitálnom zdraví je ~3–4 % oproti priemeru všetkých aplikácií ~6 %.

## Prečo na tom záleží

Eysenbach to pomenoval v roku 2005: **zákon úbytku** — strata používateľov vo vysokej miere je vnútorná, štrukturálna vlastnosť intervencií eHealth, nie chyba implementácie, pričom úbytok v štúdiách eHealth bežne prekračuje 50 %. Ekonomický dôsledok je totálny: udržanie určuje *okno liečby*, v ktorom možno nejaký prínos vôbec dodať, a [jednotková ekonomika](../jednotková-ekonomika-zdravotných-aplikácií/) — náklady na získanie zaplatené za používateľa, ktorý zostane 12 dní, neprinesú ani LTV, ani QALY. Každý ekonomický model spotrebiteľského zdravotného produktu, ktorý neváži prínosy krivkou udržania, opisuje produkt, ktorý neexistuje.

## Matematika

```
Retention_Dn = users active on day n / cohort size × 100
Churn rate   = users lost in period / users at period start × 100

Benefit weighting (the health-economics move):
  expected benefit per acquired user = Σ_t retention(t) × benefit rate(t)
  ≈ area under the retention curve × per-time benefit
  — NOT trial benefit × 100% of acquired users

Cost per retained-at-D30 user = CAC / D30 retention
  (at 4% D30, a £5 CAC is really £125 per retained user)
```

## Riešený príklad

Aplikácia pre duševné zdravie: štúdia ukázala 0,02 QALY získaného na používateľa, ktorý dokončil 8 týždňov. Kohorta nasadenia 100 000 stiahnutí, udržanie D7 25 %, D30 8 %, 8. týždeň 4 %:

```
Completers          = 100,000 × 0.04 = 4,000
QALYs delivered     = 4,000 × 0.02 = 80  (not 100,000 × 0.02 = 2,000)
At £20,000/QALY     = £1.6M of health value (not £40M)

Per-download health value = £16 — the number that should set what a
payer will pay per download, and it is 4% of the naive claim.
Retention improvement case: moving week-8 completion 4% → 6% adds
40 QALYs/year ≈ £800k — retention engineering IS health production.
```

## Súvislosť so softvérovým inžinierstvom

Udržanie je metrika, pri ktorej produktové inžinierstvo podľa aritmetiky vyššie najpriamejšie vyrába zdravotnú hodnotu. Postupy, ktoré ňou hýbu, sú obyčajné: čas do prvej hodnoty pri zaúčaní, dizajn opätovného zapojenia, výkon a najmä **dokončenie plánovanej dávky** — program s definovaným koncom (8 týždňov a absolvovanie) má merať *dokončenie*, nie večné DAU, a tak zosúladiť metriku s klinickým modelom namiesto modelu pozornosti financovaného reklamou. Správnou sadou nástrojov je analýza prežitia (tá istá Kaplanova–Meierova matematika ako pri [získaných rokoch života](../získané-roky-života/)); krivky segmentujte podľa akvizičného kanála, lebo skladba kanálov mení udržanie viac než väčšina funkcií.

## Úskalia

- **Pranie zámeru liečiť naopak**: štúdie vykazujú tých, čo dokončili; ekonomika nasadenia musí počítať všetkých získaných (jadrové Eysenbachovo varovanie).
- **Divadlo udržania**: „aktívni“ používatelia poháňaní notifikáciami, ktorí nikdy nevykonajú terapeutickú akciu (pozri [metriky angažovanosti](../metriky-angažovanosti/)).
- **Porovnávanie kriviek s rôznymi definíciami**: „aktívny“ definovaný ako otvorenie oproti zmysluplnej akcii posúva D30 niekoľkonásobne.
- **Ignorovanie toho, kto odchádza**: ak najrýchlejšie odchádzajú najchorejší, prínosy na používateľa klesajú, kým sa udržanie medzi zdravými zlepšuje — krivky spájajte so zložením prípadov (pozri [dosah a rovnosť](../dosah-a-rovnosť/)).

## Zdroje

- Eysenbach G. "The law of attrition." JMIR 2005;7(1):e11. <https://www.jmir.org/2005/1/e11/>
- Mobile app retention benchmarks. <https://uxcam.com/blog/mobile-app-retention-benchmarks/>
- Healthcare product benchmarks. <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
