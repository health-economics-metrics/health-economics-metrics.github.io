# WSJF a CD3

CD3 (náklady oneskorenia delené trvaním) a WSJF (vážená najkratšia práca najprv) sú prioritizačné pravidlá, ktoré plánujú prácu podľa **hustoty hodnoty**: koľko nákladov oneskorenia sa odstráni na jednotku spotrebovanej vzácnej kapacity. Pri zdieľanej pevnej kapacite je poradie od najvyššieho CD3 matematicky optimálnou postupnosťou na minimalizáciu celkových nákladov oneskorenia.

## Prečo na tom záleží

Každý backlog je problém prideľovania: veľa hodnotných položiek, jedno potrubie. Zdravotnícka ekonómia vyriešila ten istý problém pre zdravotnícke rozpočty ligovými tabuľkami nákladovej efektívnosti — zoraďte intervencie podľa zdravia získaného na libru a financujte po zozname nadol, kým sa rozpočet nevyčerpá. CD3 je tá istá logika pre dodávkovú kapacitu: prínos na jednotku *obmedzeného zdroja*, financovaný podľa poradia. Správne zoradenie sú peniaze zadarmo — rovnaká práca, rovnaká kapacita, nižšie celkové náklady oneskorenia.

## Matematika

```
CD3  = Cost of Delay (£/week) / Duration (weeks)      — real units (Black Swan Farming)

WSJF = (user-business value + time criticality + risk reduction/opportunity
        enablement) / job size                         — SAFe's relative-scale proxy,
                                                        modified-Fibonacci scores
```

CD3 so skutočnou menou ([náklady oneskorenia](../náklady-oneskorenia/)) je prísne silnejší než bezrozmerné body WSJF — WSJF je k CD3 tým, čím je viackriteriálne bodovanie k plnej [analýze nákladov a úžitku](../analýza-nákladov-a-úžitku/): použiteľné, keď je speňaženie nepraktické, a zmanipulovateľné, keď skóre nemajú kotvu.

## Riešený príklad

Tri funkcie, jeden tím:

```
Feature   CoD (£/wk)   Duration   CD3
A         30,000       10 wks     3,000
B         12,000       2 wks      6,000
C         5,000        1 wk       5,000
```

Poradie podľa CD3: B, C, A. Porovnajte celkové náklady oneskorenia s poradím „najväčší CoD najprv“ (A, B, C):

```
CD3 order  (B,C,A): A waits 3 wks, C waits 2 → 30k×3 + 5k×2  = £100k delay cost
CoD order  (A,B,C): B waits 10, C waits 12   → 12k×10 + 5k×12 = £180k
```

Rovnaké funkcie, rovnaký tím — samotné zoradenie ušetrí 80 000 £. Intuícia: malé a naliehavé položky idú prvé, lebo svoje náklady oneskorenia uvoľnia lacno; veľká položka krátkym čakaním stratí málo.

## Súvislosť so softvérovým inžinierstvom

V portfóliách zdravotníckeho softvéru vyjadrujte CoD v jednotkách, ktoré tento repozitár učí: QALY/týždeň × prah + prevádzkové £/týždeň, a backlog sa stane priamo porovnateľným s tým, ako zdravotný systém zoraďuje všetko ostatné, čo kupuje. Dve poznámky z praxe: (1) trvanie znamená *kalendárny čas obsadzujúci obmedzenie*, nie prácnosť — dvojtýždňová položka, ktorá potrebuje 2 dni úzkeho tímu, je lacnejšia, než vyzerá (pozri [optimalizáciu následných zdrojov](../optimalizácia-následných-zdrojov/)); (2) nemocnice uplatňujú to isté pravidlo implicitne, keď zoraďujú operačné zoznamy podľa priepustnosti váženej naliehavosťou — kategórie klinickej priority sú CD3 vážené závažnosťou (pozri [deficit QALY a modifikátory závažnosti](../deficit-qaly-a-modifikátory-závažnosti/)).

## Úskalia

- **Divadlo skóre WSJF**: bezrozmerné Fibonacciho debaty sa zbiehajú k tomu, kto sa háda najhlasnejšie; aspoň položky na vrchu backlogu ukotvite v skutočnom CoD.
- **Hra s trvaním**: delenie položiek na nafúknutie poradia CD3 — v poriadku, keď časti prinášajú hodnotu samostatne, podvod, keď nie.
- **Ignorovanie profilov naliehavosti**: CoD v tvare termínu (regulačné dátumy) porušuje predpoklad stálej sadzby; takéto položky plánujte podľa splniteľnosti termínu a zvyšok podľa CD3.
- **Neustále prerazovanie**: CD3 slúži na rozhodnutia o poradí v čase záväzku, nie na každodenné prehadzovanie rozrobenej práce (o WIP pozri [metriky toku](../metriky-toku/)).

## Zdroje

- Black Swan Farming, CD3 and WSJF. <https://blackswanfarming.com/wsjf-weighted-shortest-job-first/>
- SAFe, WSJF. <https://framework.scaledagile.com/wsjf>
- Reinertsen DG, *The Principles of Product Development Flow*.
