# Prístup ľudského kapitálu a metóda frikčných nákladov

Sú to dve konkurenčné metódy oceňovania stratenej produktivity — z choroby, zdravotného postihnutia alebo úmrtia — v štúdiách nákladov chorôb a analýzach nákladov a prínosov. Prístup ľudského kapitálu (HCA) oceňuje všetok stratený výstup počas celej neprítomnosti podľa mzdy; metóda frikčných nákladov (FCM) ho oceňuje len za kratšie obdobie, ktoré zamestnávateľ naozaj potrebuje na obnovenie produkcie. Voľba medzi nimi mení odhad nepriamych nákladov dvojnásobne aj viac.

## Prečo na tom záleží

Nepriame (produktivitné) náklady patria v zdravotníckej ekonómii k najspornejším položkám práve preto, že dve štandardné metódy sa tak výrazne rozchádzajú. HCA berie každý deň neprítomnosti ako deň výstupu, ktorý ekonomika naozaj stráca, ocenený plnou mzdou za celé obdobie — alebo, pri úmrtí či trvalom postihnutí, za zvyšný produktívny život. FCM tvrdí, že v ekonomike s nezamestnanosťou a rezervami na trhu práce väčšina dlhej neprítomnosti národný výstup v skutočnosti nezníži, keď zamestnávateľ vyškolil náhradu alebo prerozdelil prácu; skutočnou stratou je len „frikčné obdobie“ — čas potrebný na obnovenie produkcie na predošlú úroveň. FCM preto dáva systematicky nižšie a konzervatívnejšie odhady nepriamych nákladov než HCA a tie dve metódy nie sú zameniteľné poznámky pod čiarou: sú to rôzne ekonomické teórie o tom, čo znamená „stratená produktivita“. Preto aj [referenčný prípad NICE](../hodnotenie-zdravotníckych-technológií/) predvolene vylučuje produktivitné náklady a vykazuje ich, ak vôbec, ako samostatnú analýzu citlivosti zo spoločenskej perspektívy namiesto ich primiešania do ICER referenčného prípadu — pozri [perspektívu analýzy](../perspektíva-analýzy/).

## Matematika

```
Human Capital Approach:
HCA_cost = daily_wage × days_lost

Friction Cost Method (simplified, capped-at-friction-period form):
FCM_cost = daily_wage × min(days_lost, friction_period_days)

friction_period_days = country/sector-specific estimate of time-to-restore
                        production (historically ~85 days in Dutch iMTA
                        costing guidance; varies by country and is
                        periodically re-estimated)
```

Celý spor medzi metódami spočíva v `min()`: HCA nikdy neobmedzuje `days_lost`, takže náklady rastú po celú neprítomnosť, kým FCM obmedzuje počítané dni na frikčné obdobie, nech skutočná neprítomnosť trvá akokoľvek dlho.

## Riešený príklad

Zamestnanec chýba v práci `days_lost = 180` dní a zarába `daily_wage = £150`.

**Prístup ľudského kapitálu**:

```
HCA_cost = 150 × 180 = £27,000
```

**Metóda frikčných nákladov** s frikčným obdobím `friction_period_days = 85` (historická holandská referenčná hodnota iMTA podľa pravidelného prehodnocovania usmernenia):

```
FCM_cost = 150 × min(180, 85) = 150 × 85 = £12,750
```

12 750 £ podľa FCM je menej než polovica 27 000 £ podľa HCA za *tú istú* neprítomnosť — samotná voľba metódy zásadne mení prípad nákladov choroby ešte pred dotknutím sa akéhokoľvek iného predpokladu.

## Súvislosť so softvérovým inžinierstvom

To sa priamo premieta do toho, ako tím oceňuje odchod inžiniera:

- **Kalkulácia fluktuácie v štýle HCA**: ocenenie straty ako celého platu odídeného inžiniera po celú dobu, kým pozícia zostáva neobsadená. Je to naivná verzia väčšiny modelov nákladov fluktuácie a stratu nadhodnocuje z rovnakého dôvodu, pre ktorý HCA nadhodnocuje stratu produktivity — predpokladá, že neobsadená kapacita by bola celý čas plne produktívna a nič iné medzeru nepohltilo. Pozri [udržanie pracovníkov](../udržanie-pracovníkov/), ktoré kvantifikuje reťazec nábor/zaučenie/pokrytie voľných miest, do ktorého táto metóda vstupuje.
- **Kalkulácia v štýle FCM**: ocenenie straty len za skutočný čas na obsadenie a zaučenie náhrady — inžinierske „frikčné obdobie“. Pre obchodný prípad je to obhájiteľnejšie číslo, rovnako ako je FCM v štúdii nákladov choroby konzervatívnejšia voľba.
- Základná disciplína je rovnaká ako pri [nákladoch príležitosti](../náklady-príležitosti/): vytlačený zdroj oceňujte tým, čo sa naozaj stratí, nie nadpisovým trvaním vynásobeným sadzbou.

## Úskalia

- **Miešanie HCA a FCM v jednej analýze alebo vykázanie len jednej bez priznania voľby.** Tie isté údaje o neprítomnosti môžu podľa metódy dať viac než dvojnásobný rozdiel vo vykázaných nákladoch; voľbu treba uviesť, nie zahrabať.
- **Použitie HCA v spoločenskej perspektíve bez označenia ako analýzy citlivosti.** Referenčný prípad NICE produktivitné náklady výslovne vylučuje; odhad HCA zo spoločenskej perspektívy patrí do analýzy scenárov, nie do hlavného ICER.
- **Uplatnenie ktorejkoľvek metódy na neplatenú či netrhovú prácu (napr. starostlivosť) bez úpravy.** Obe metódy predpokladajú mzdu ako zástupnú hodnotu, čo sa neprenáša čisto na prácu bez trhovej mzdy.

## Zdroje

- Koopmanschap MA, Rutten FFH, van Ineveld BM, van Roijen L. "The friction cost method for measuring indirect costs of disease." Journal of Health Economics 1995;14(2):171-89.
- Drummond MF, Sculpher MJ, Claxton K, Stoddart GL, Torrance GW. "Methods for the Economic Evaluation of Health Care Programmes." 4th ed. Oxford University Press — topic on productivity costs.
- NICE health technology evaluations manual (PMG36) — reference-case perspective and optional societal-perspective guidance. <https://www.nice.org.uk/process/pmg36>
