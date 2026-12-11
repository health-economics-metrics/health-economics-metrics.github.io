# Jednotková ekonomika cloudu (FinOps)

Jednotková ekonomika cloudu prekladá surové výdavky na cloud na **náklady na jednotku výstupu** — na zákazníka, transakciu, vyriešený prípad, token. Je to schopnosť FinOps, ktorá z „náš účet za AWS je 400 tis. £/mesiac“ robí „obslúženie jedného pacienta stojí 0,83 £“.

## Prečo na tom záleží

Celkové výdavky nedokážu odpovedať na otázky, na ktorých záleží: je produkt čoraz efektívnejší, alebo menej? Zlepšuje rast maržu, alebo ju ničí? Koľko účtovať? Jednotkové náklady odpovedajú na všetky tri. Konkrétne v digitálnom zdravotníctve *sú* „náklady na vyriešený prípad“ jednotkovými nákladmi zdravotnej služby — priamo porovnateľnými s údajmi [National Cost Collection](../národný-sadzobník-a-jednotkové-náklady/), ktoré zadávateľ používa pre každú inú službu, a tak sú prirodzeným jazykom na oceňovanie digitálnych trás oproti tradičným.

## Matematika

```
Unit cost = total allocated cost (incl. shared/platform costs) / units delivered

Two families:
  resource-efficiency units: cost/GB stored, cost/vCPU-hour, cost/token,
                             cost/build-minute
  business units:            cost/customer, cost/transaction, cost/consultation,
                             cost/case-resolved

Marginal vs average discipline applies (marginal-vs-average-cost.md):
committed/reserved spend makes marginal unit cost ≈ 0 until the next
commitment step — price expansion decisions at marginal, efficiency
trends at average.
```

## Riešený príklad

Služba digitálnej triáže: výdavky na cloud 62 000 £/mesiac (výpočty 30 tis. £, dáta 18 tis. £, podiel zdieľanej platformy 14 tis. £), spracuje 380 000 triážnych epizód/mesiac:

```
Average cost per episode = 62,000 / 380,000 ≈ £0.163

Commissioner comparison: telephone triage ≈ £8–12/call, GP consultation ≈ £42
→ digital episode runs at ~2% of the cheapest human alternative — the
channel-shift economics of gds-service-metrics.md, from the cost side.

Trend check: last year £0.21/episode at 240k episodes → improving scale
economics (fixed platform costs amortizing), worth a headline in the QBR.
```

## Súvislosť so softvérovým inžinierstvom

Jednotková ekonomika je miesto, kde sa inžinierske rozhodnutia stávajú čitateľnými pre financie: architektúra, ktorá zníži náklady na epizódu na polovicu, je cenová výhoda; tá, ktorá škáluje nadlineárne, je časovaná bomba viditeľná len v tejto metrike. Postupy, ktoré sa prenášajú zo zdravotníckej kalkulácie: **zverejnite pravidlá prideľovania** (zdieľané náklady skresľovali jednotkové čísla, kým PLICS neštandardizoval kalkuláciu na úrovni pacienta — prideľovanie nákladov vašej platformy potrebuje rovnakú prísnosť); **zvoľte jednotky, v ktorých myslí kupujúci** (zadávatelia kupujú epizódy, nie vCPU); a jednotkové náklady posielajte do každého modelu [ICER](../prírastkový-pomer-nákladov-a-účinnosti/) a [dopadu na rozpočet](../analýza-dopadu-na-rozpočet/) ako smerodajný nákladový menovateľ. Pri funkciách s AI je jednotkou token — pozri [jednotkovú ekonomiku inferencie](../jednotková-ekonomika-inferencie/).

## Úskalia

- **Ignorovanie zdieľaných nákladov**: jednotkové náklady bez podielu platformy, bezpečnosti a pohotovosti podhodnocujú o 30–50 % a pri audite sa zrútia.
- **Márnivé menovatele**: „náklady na volanie API“ lichotia; „náklady na dokončenú epizódu pacienta“ informujú.
- **Priemerné ceny pri hraničných rozhodnutiach**: účtovať tímom priemerné jednotkové náklady za používanie, ktoré je na okraji zadarmo, vyvoláva divadlo šetrenia (NHS verziu tejto chyby motivácií pozri v [národnom sadzobníku](../národný-sadzobník-a-jednotkové-náklady/)).

## Zdroje

- FinOps Foundation, unit economics. <https://www.finops.org/framework/capabilities/unit-economics/>
- FinOps Foundation, introduction to cloud unit economics. <https://www.finops.org/wg/introduction-cloud-unit-economics/>
