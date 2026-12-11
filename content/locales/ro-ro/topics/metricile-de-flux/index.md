# Metricile de flux

Metricile de flux măsoară cum se mișcă munca printr-un sistem de livrare: timpul de ciclu, timpul de livrare, debitul, munca în curs (WIP) și eficiența fluxului. Sunt guvernate de legea lui Little — aceeași matematică a cozilor care guvernează paturile de spital și listele de așteptare.

## De ce contează

Cea mai mare parte a timpului de livrare nu este muncă — este așteptare. Studiile de eficiență a fluxului în munca intelectuală găsesc în mod curent elemente la care se lucrează activ doar **5–15%** din timpul scurs; restul sunt cozi. Aceasta înseamnă că cea mai ieftină accelerare este eliminarea cozilor, nu angajarea — exact intuiția pe care programele de flux al pacienților din spitale au descoperit-o în privința paturilor. Pentru orice are un [cost al întârzierii](../costul-întârzierii/), metricile de flux localizează unde se acumulează costul întârzierii.

## Matematica

```
Cycle time      = t(finished) − t(started)
Lead time       = t(delivered) − t(requested)     (includes pre-work queue)
Throughput      = items completed / period
WIP             = items started but unfinished
Flow efficiency = active time / (active + wait time) × 100

Little's Law:  average WIP = throughput × average cycle time
               (equivalently: cycle time = WIP / throughput)
```

Legea lui Little este pârghia: la debit fix, reducerea WIP reduce proporțional timpul de ciclu. Guvernează și spitalele: `beds occupied = admissions/day × length of stay`.

## Exemplu lucrat

O echipă are 40 de elemente în curs și finalizează 10/săptămână: timp de ciclu = 40/10 = 4 săptămâni. Impun limite WIP, reducând WIP la 15: timp de ciclu = 15/10 = **1,5 săptămâni** — aceiași oameni, același debit, livrare cu 62% mai rapidă, doar din disciplina cozii.

Evaluat cu CoD: dacă elementele au în medie 3.000 £/săptămână cost de întârziere, fiecare element petrece acum cu 2,5 săptămâni mai puțin în coadă: 10 elemente/săptămână × 2,5 × 3.000 = **75.000 £/săptămână de cost al întârzierii eliminat** — dintr-o schimbare de politică ce nu costă nimic.

Oglinda din spital: 40 de internări/zi × 6,0 zile LOS = 240 de paturi; reduceți așteptarea non-clinică din interiorul LOS la 5,6 zile și se eliberează 16 paturi ([durata spitalizării](../durata-spitalizării/)) — aceeași lege, aceeași pârghie.

## Legătura cu ingineria software

Metricile de flux sunt limbajul comun dintre ingineria livrării și operațiunile din sănătate:

- **Repere pe sub-etape de PR** (LinearB, ~8 milioane de PR): timp de preluare de elită &lt; 7 h, revizuire &lt; 6 h, ciclu total &lt; ~26 h — timpul de preluare este pură coadă, primul lucru de atacat.
- **[Listele de așteptare](../impactul-asupra-listei-de-așteptare/)** sunt backlog-uri; **[RTT](../de-la-trimitere-la-tratament/)** este timpul de livrare; **[ocuparea paturilor](../zile-pat-economisite/)** este WIP. Îmbunătățirea se transferă în ambele sensuri: limite WIP ↔ netezirea internărilor; instrumentarea timpului în coadă ↔ urmărirea etapelor de traseu.
- O eficiență a fluxului sub 15% este normală în ambele domenii și ambele o ascund pentru că *oamenii* sunt ocupați în timp ce *munca* așteaptă — măsurați ceasul muncii, nu al lucrătorilor.

## Capcane

- **Venerarea utilizării**: împingerea utilizării lucrătorilor spre 100% face timpii de coadă să explodeze neliniar (M/M/1: așteptare ∝ ρ/(1−ρ)) — motivul pentru care spitalele ocupate în proporție de 95% se blochează, iar echipele alocate 95% stagnează.
- **Medii peste distribuții asimetrice**: timpii de ciclu au cozi groase; prognozați cu percentile (p85), nu cu medii.
- **Reducerea WIP prin respingerea lucrului în amonte** și numirea ei îmbunătățire de flux — cererea nu a dispărut, stă la coadă în afara graniței de măsurare (versiunea spitalicească: ambulanțe care așteaptă în fața urgenței).

## Surse

- Little's Law and flow metrics overviews. <https://agility-at-scale.com/safe/lpm/flow-metrics/> ; <https://getdx.com/blog/flow-metrics/>
- LinearB engineering benchmarks. <https://linearb.io/resources/engineering-benchmarks>
- Reinertsen DG, *The Principles of Product Development Flow*.
