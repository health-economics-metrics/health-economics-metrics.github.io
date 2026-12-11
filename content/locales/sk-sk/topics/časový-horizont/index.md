# Časový horizont

Časový horizont je obdobie, počas ktorého analýza počíta náklady a účinky. Musí byť dosť dlhý na to, aby zachytil všetky zmysluplné rozdiely medzi porovnávanými možnosťami.

## Prečo na tom záleží

Zvoľte krátky horizont a uniknú vám neskoré prínosy (prevencia) aj neskoré náklady (údržba). Zvoľte príliš dlhý a všetko sa utopí v neistote. Hodnotenie zdravotníckych technológií pri liečbe s vplyvom na úmrtnosť často používa **celoživotný** horizont; [analýza dopadu na rozpočet](../analýza-dopadu-na-rozpočet/) zámerne používa krátky horizont **1–5 rokov**, pretože jej otázkou je dostupnosť, nie hodnota. Horizont je priznaná modelovacia voľba a nesúlad horizontov je klasický spôsob, ako zmanipulovať porovnanie.

## Matematika

Horizont je horná hranica súčtu v každom hodnotení:

```
Net present value = Σ (t = 0 … T) [ (Benefits_t − Costs_t) / (1 + r)^t ]

T = time horizon (years)
r = discount rate (see discounting-and-time-preference.md)
```

Výsledky sa majú vykazovať s uvedeným horizontom a v ideálnom prípade na viacerých horizontoch.

## Riešený príklad

Systém elektronického predpisovania stojí 2 milióny £ na zavedenie a 200 000 £/rok na prevádzku. Predchádza liekovým chybám v hodnote 600 000 £/rok (náklady na liečbu odvrátenej ujmy).

Čistý prínos podľa horizontu (pre prehľadnosť nediskontovaný):

```
Horizon 1 year:  −2,000,000 − 200,000 + 600,000  = −£1,600,000
Horizon 3 years: −2,000,000 + 3 × 400,000        = −£800,000
Horizon 5 years: −2,000,000 + 5 × 400,000        =  £0
Horizon 10 years:−2,000,000 + 10 × 400,000       = +£2,000,000
```

Systém „zlyháva“ pri každom horizonte kratšom než 5 rokov a „uspeje“ pri 10 rokoch. Ani jedna odpoveď nie je tá pravá; poctivá správa uvedie bod zvratu a horizont zdôvodní životnosťou systému (za koľko ho nahradíte?).

## Súvislosť so softvérovým inžinierstvom

- **Hodnotenia nástrojov merané počas jediného šprintu** systematicky prehliadajú prepad pri učení (náklady na začiatku) a dlhodobú údržbu (náklady na konci). Pilotné projekty AI asistentov programovania merané v 2. týždni zachytávajú vrchol novosti, nie ustálený stav.
- **Dĺžka zmluvy ≠ horizont prínosov.** Ročnú zmluvu SaaS možno hodnotiť na 5 rokov, ak obnovenie reálne očakávate — ale povedzte to.
- **Prípady náhrady starých systémov** by mali siahať po dôveryhodný koniec životnosti starého systému, nie po ľubovoľné okrúhle číslo.

## Úskalia

- **Vyberanie horizontu**: voľba takého horizontu, pri ktorom vaša možnosť vyhrá. Horizont stanovte vopred, ešte pred výpočtom výsledkov.
- **Rôzne horizonty pre rôzne možnosti** v tom istom porovnaní.
- **Celoživotné horizonty bez diskontovania či analýzy neistoty** — prínosy z 30. roka v nominálnej hodnote sú fikcia. Dlhé horizonty spájajte s [analýzou citlivosti](../analýza-citlivosti/).

## Zdroje

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- Sullivan SD, et al. "Budget Impact Analysis — Principles of Good Practice: Report of the ISPOR 2012 Budget Impact Analysis Good Practice II Task Force." Value in Health 2014;17(1):5–14. <https://pubmed.ncbi.nlm.nih.gov/24438712/>
