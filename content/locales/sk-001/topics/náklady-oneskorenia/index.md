# Náklady oneskorenia (CoD)

Náklady oneskorenia sú ekonomická hodnota stratená za jednotku času, počas ktorej funkcia, produkt či služba *nie sú* dodané. Sú najsilnejším mostom medzi metrikami dodávky softvéru a zdravotníckou ekonómiou: menia „dodali sme neskoro“ na menu — alebo na QALY.

## Prečo na tom záleží

Reinertsenovo pravidlo: „Ak vyčíslite len jedinú vec, vyčíslite náklady oneskorenia.“ Väčšina organizácií vie, koľko projekt stojí, ale nie koľko stojí mesiac meškania, a tak optimalizujú rozpočty, kým im krváca časová hodnota. Pri zdravotníckom softvéri sú stávky doslovné: každý týždeň, o ktorý sa zlepšenie trasy oneskorí, pacienti čakajú dlhšie v horších zdravotných stavoch. CoD je najsilnejší matematický rámec, aký možno predložiť zainteresovaným v NHS, lebo oceňuje *neprítomnosť* vášho softvéru.

## Matematika

```
CoD = benefit per unit time forgone while undelivered   (£/week or QALYs/week)

Total delay loss = CoD × delay duration

For prioritization, see wsjf-and-cd3.md: CD3 = CoD / duration.
```

Pri klinickom softvéri vyjadrujte v zdraví rovnako ako v peniazoch:

```
CoD_health = patients affected per week × QALY gain per patient
CoD_money  = CoD_health × λ (willingness-to-pay threshold, £20k–30k/QALY)
             + operational savings per week forgone
```

## Riešený príklad

**Prevádzkový**: softvér ušetrí na trase 200 £ na pacienta; trust spracuje 50 takých pacientov/týždeň.

```
CoD = 200 × 50 = £10,000/week
A 10-week procurement delay costs 200 × 50 × 10 = £100,000 in avoidable waste.
```

**Klinický**: zlepšenie triáže odstráni 5 týždňov čakania (úžitok 0,68 → 0,80 skôr) pre 100 pacientov/týždeň:

```
QALY gain per patient = (5/52) × 0.12 ≈ 0.0115
CoD_health = 100 × 0.0115 = 1.15 QALYs/week
CoD_money  = 1.15 × £20,000 ≈ £23,000/week of health value
```

Šesťmesačné oneskorenie nasadenia „stojí“ ~30 QALY — argument, ktorý prerámuje sklz spustenia IT na klinickú udalosť. (Na porovnanie mierky: slávna analýza Maersk od Black Swan Farming našla jednotlivé funkcie s CoD ≈ 200 tis. $/týždeň, ktoré čakali 38 týždňov.)

## Súvislosť so softvérovým inžinierstvom

CoD je metrika, vďaka ktorej sú [čas dodania podľa DORA](../metriky-dora/) a [efektivita toku](../metriky-toku/) finančne čitateľné: čas dodania × CoD = peniaze (alebo zdravie) spálené v radoch. Použitie:

- **Prioritizácia**: zoraďujte prácu podľa CoD/trvanie ([WSJF/CD3](../wsjf-a-cd3/)) namiesto podľa najhlasnejšieho zainteresovaného.
- **Ekonomika procesu**: dvojtýždňový rytmus vydávania má oproti priebežnému dodávaniu očakávané náklady oneskorenia ~1 týždeň × CoD na funkciu — oceňte dávku.
- **Obstarávanie**: cykly obstarávania NHS trvajúce 6–18 mesiacov majú CoD; jeho ukázanie mení rozhovory o naliehavosti (pozri [analýzu dopadu na rozpočet](../analýza-dopadu-na-rozpočet/) ako náprotivok pre dostupnosť).

## Úskalia

- **Predpoklad lineárneho CoD**: časť práce má hodnotu v tvare termínu (regulačné dátumy — po dátume nekonečný CoD, pred ním nulový) alebo klesajúcu hodnotu (okná pre prvého na trhu). Pred násobením zaraďte profil naliehavosti.
- **CoD pri výstupoch, ktoré nikto nechce**: oneskorenie stojí len vtedy, ak má vec hodnotu; oneskorený odpad je zadarmo.
- **Dvojité počítanie oneskorenia a diskontovania**: [diskontovanie](../diskontovanie-a-časová-preferencia/) už oceňuje čas pri viacročných horizontoch; CoD je jeho prevádzková verzia vnútri horizontu. CoD používajte pre týždne a mesiace, posun NPV pre roky.

## Zdroje

- Reinertsen DG, *The Principles of Product Development Flow*.
- Black Swan Farming, Cost of Delay. <https://blackswanfarming.com/cost-of-delay/>
- Cost of delay overview. <https://en.wikipedia.org/wiki/Cost_of_delay>
