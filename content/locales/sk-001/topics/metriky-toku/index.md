# Metriky toku

Metriky toku merajú, ako sa práca pohybuje dodávkovým systémom: čas cyklu, čas dodania, priepustnosť, rozpracovanú prácu (WIP) a efektivitu toku. Riadi ich Littlov zákon — tá istá matematika radov, ktorá riadi nemocničné lôžka a čakacie listiny.

## Prečo na tom záleží

Väčšina času dodania nie je práca — je to čakanie. Štúdie efektivity toku vedomostnej práce bežne zisťujú, že na položkách sa aktívne pracuje len **5–15 %** ich uplynutého času; zvyšok sú rady. Najlacnejšie zrýchlenie je teda odstraňovanie radov, nie nábor — presne to poznanie, ktoré nemocničné programy toku pacientov objavili pri lôžkach. Pri čomkoľvek s [nákladmi oneskorenia](../náklady-oneskorenia/) metriky toku ukážu, kde tie náklady narastajú.

## Matematika

```
Cycle time      = t(finished) − t(started)
Lead time       = t(delivered) − t(requested)     (includes pre-work queue)
Throughput      = items completed / period
WIP             = items started but unfinished
Flow efficiency = active time / (active + wait time) × 100

Little's Law:  average WIP = throughput × average cycle time
               (equivalently: cycle time = WIP / throughput)
```

Littlov zákon je páka: pri pevnej priepustnosti zníženie WIP úmerne skráti čas cyklu. Riadi aj nemocnice: `beds occupied = admissions/day × length of stay`.

## Riešený príklad

Tím má 40 rozpracovaných položiek a dokončí 10/týždeň: čas cyklu = 40/10 = 4 týždne. Zavedie limity WIP a zníži WIP na 15: čas cyklu = 15/10 = **1,5 týždňa** — tí istí ľudia, rovnaká priepustnosť, o 62 % rýchlejšia dodávka, čisto z disciplíny radov.

Ocenené cez CoD: ak položky majú v priemere náklady oneskorenia 3 000 £/týždeň, každá položka teraz strávi v rade o 2,5 týždňa menej: 10 položiek/týždeň × 2,5 × 3 000 = **odstránených 75 000 £/týždeň nákladov oneskorenia** — zmenou pravidla, ktorá nič nestojí.

Nemocničné zrkadlo: 40 prijatí/deň × 6,0 dňa LOS = 240 lôžok; skráťte neklinické čakanie vnútri LOS na 5,6 dňa a uvoľní sa 16 lôžok ([dĺžka pobytu](../dĺžka-pobytu/)) — rovnaký zákon, rovnaká páka.

## Súvislosť so softvérovým inžinierstvom

Metriky toku sú spoločný jazyk dodávkového inžinierstva a zdravotníckej prevádzky:

- **Benchmarky etáp PR** (LinearB, ~8 mil. PR): elitný čas prevzatia &lt; 7 h, revízia &lt; 6 h, celý cyklus &lt; ~26 h — čas prevzatia je čistý rad, prvá vec, na ktorú zaútočiť.
- **[Čakacie listiny](../dopad-na-čakaciu-listinu/)** sú backlogy; **[RTT](../od-odporučenia-po-liečbu/)** je čas dodania; **[obsadenosť lôžok](../ušetrené-lôžkodni/)** je WIP. Zlepšovanie sa prenáša oboma smermi: limity WIP ↔ vyhladzovanie prijatí; meranie času v rade ↔ sledovanie etáp trasy.
- Efektivita toku pod 15 % je v oboch oblastiach normálna a obe ju skrývajú, lebo *ľudia* sú zaneprázdnení, kým *práca* čaká — merajte hodiny práce, nie pracovníkov.

## Úskalia

- **Uctievanie vyťaženosti**: tlačenie vyťaženosti pracovníkov k 100 % nelineárne exploduje časy čakania (M/M/1: čakanie ∝ ρ/(1−ρ)) — preto sa 95 % obsadené nemocnice zadrhávajú a 95 % alokované tímy stoja.
- **Priemery nad asymetrickými rozdeleniami**: časy cyklu majú ťažké chvosty; prognózujte percentilmi (p85), nie priemermi.
- **Znižovanie WIP odmietaním práce vyššie po prúde** a nazývanie toho zlepšením toku — dopyt nezmizol, len čaká mimo hranice merania (nemocničná verzia: sanitky čakajúce pred urgentom).

## Zdroje

- Little's Law and flow metrics overviews. <https://agility-at-scale.com/safe/lpm/flow-metrics/> ; <https://getdx.com/blog/flow-metrics/>
- LinearB engineering benchmarks. <https://linearb.io/resources/engineering-benchmarks>
- Reinertsen DG, *The Principles of Product Development Flow*.
