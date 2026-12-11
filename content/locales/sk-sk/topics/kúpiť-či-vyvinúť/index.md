# Kúpiť či vyvinúť

Rozhodnutie kúpiť či vyvinúť je štruktúrované porovnanie vlastného vývoja s komerčným obstaraním podľa diskontovaných [TCO](../celkové-náklady-vlastníctva/), času dodania a rizika. Empirické východiská sú jednostranné: **skutočné náklady vývoja typicky prekračujú projekcie o 30–40 %**, kúpené riešenia sa nasadia o 40–60 % rýchlejšie a výskum MIT o generatívnej AI z roku 2025 zistil, že kúpené nástroje AI uspeli v ~67 % prípadov, kým vlastné vývoje zhruba o tretinu tak často.

## Prečo na tom záleží

Zdravotné systémy čelia tomuto rozhodnutiu neustále („robiť či zadať“ v jazyku NHS) a inžinierske organizácie sa systematicky mýlia v smere vývoja — lebo stavitelia odhadujú vývoj, nie [TCO](../celkové-náklady-vlastníctva/), a lebo stavať je zábavnejšie. Ekonomický rámec vynucuje poctivé porovnanie: obe možnosti ocenené za ten istý horizont, obe upravené o riziko a *rozdiel v čase ocenený ako [náklady oneskorenia](../náklady-oneskorenia/)* — člen, ktorý najčastejšie rozhoduje o odpovedi a najčastejšie sa vynechá.

## Matematika

```
Compare over the same 3–5 year horizon, discounted:

NPV_option = PV(benefits, shifted by time-to-value) − PV(TCO)

Risk adjustments (Green Book "optimism bias" pattern):
  build cost × 1.3–1.4        (overrun prior)
  build time-to-value + 40–60% (deployment delay prior)
  buy: add integration reality-check and exit costs instead

Decision drivers, in the order they usually decide:
  1. differentiation — is this capability your product, or plumbing?
  2. time-to-value × CoD
  3. risk-adjusted TCO
```

## Riešený príklad

Trust potrebuje systém elektronického súhlasu. Kúpa: SaaS za 150 tis. £/rok, v prevádzke za 3 mesiace. Vývoj: odhad 600 tis. £ + 120 tis. £/rok údržby, v prevádzke za 12 mesiacov.

```
Risk-adjusted build: 600k × 1.35 = £810k; time-to-value ≈ 18 months
5-yr TCO:  buy = 150k × 5 = £750k
           build = 810k + 120k × 5 = £1,410k
Delay term: consent digitization saves £25k/month; build arrives 15 months
            later → CoD = 15 × 25k = £375k

Effective comparison: £750k vs £1,785k — buy wins by ~£1M, and the largest
single term after the build itself is the delay cost nobody had priced.
```

Vlastný vývoj zostáva správny, keď schopnosť odlišuje (jadrový algoritmus vášho produktu), keď žiadny dodávateľ nespĺňa tvrdé obmedzenie (klinická bezpečnosť, umiestnenie dát) alebo keď je riziko uzamknutia u dodávateľa vážne a ocenené.

## Súvislosť so softvérovým inžinierstvom

Prenosná zdravotnícko-ekonomická disciplína je trojaká: **úprava o riziko podľa východísk** (navýšenie o 30–40 % za prekročenie je softvérová verzia optimistického skreslenia z Green Book — uplatnite ho mechanicky a o výnimkách argumentujte, nevychádzajte z nich); **poctivosť komparátora** (alternatívou k vývoju nie je „nič“, ale najlepšia dostupná kúpa — pozri [náklady príležitosti](../náklady-príležitosti/)); a **testovanie rovnocennosti pred porovnaním nákladov** (ak kúpa aj vývoj naozaj spĺňajú rovnakú špecifikáciu, ide o [analýzu minimalizácie nákladov](../analýza-minimalizácie-nákladov/) a vyhráva lacnejšie; ak nie, rozdiel vo výsledkoch treba oceniť, nie tvrdiť).

## Úskalia

- **Porovnávanie cenníkovej ceny dodávateľa s neupraveným odhadom vývoja** — dvojité lichotenie vývoju.
- **Vnútorná práca s nulovou cenou** („tím tu už je“).
- **Neocenené uzamknutie v oboch smeroch**: náklady odchodu od dodávateľa, ale aj závislosť vlastného riešenia od jednotlivcov a trvalá údržba.
- **Vývoj poháňaný identitou**: „je to pre nás jadro“ tvrdené o inštalatérskej práci — odlíšenie preverte tým, či by si ho zákazníci všimli.

## Zdroje

- Build-vs-buy TCO analyses. <https://neontri.com/blog/build-vs-buy-software/>
- MIT GenAI divide findings (buy-vs-build success rates). <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- HM Treasury Green Book (optimism bias). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
