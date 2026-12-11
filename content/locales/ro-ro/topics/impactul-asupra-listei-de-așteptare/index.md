# Impactul asupra listei de așteptare

Impactul asupra listei de așteptare transformă capacitatea clinică eliberată în pacienți scoși din lista de așteptare (sau trecuți mai repede prin ea). Transformarea orelor economisite în intervale de clinică suplimentare reduce direct dimensiunea listei de așteptare a unui trust — cel mai tangibil mod de a arăta unui sistem de sănătate la ce *folosește* capacitatea eliberată.

## De ce contează

Lista de așteptare electivă este provocarea definitorie a NHS după pandemie (dimensiunea ei este o metrică politică națională), iar fiecare trust derulează un program de recuperare electivă împotriva ei. Un studiu de caz care spune „economisește 2.000 de ore de asistent” este abstract; unul care spune „creează 4.000 de intervale de programare în plus, vede 3.800 de pacienți în așteptare și reduce lista specialității cu 9%” este o poveste pe care un director operațional o poate duce în consiliu. Impactul asupra listei de așteptare este *unitatea de cont* firească pentru [capacitatea care nu eliberează numerar](../economii-care-eliberează-numerar-față-de-cele-care-nu-eliberează/).

## Matematica

```
Extra slots        = hours released / slot duration × utilization
Patients seen      = extra slots × (1 − DNA rate)
List reduction     = patients seen − induced new demand
Waiting-time gain  = queueing improvement from higher service rate
                     (for stable queues, cutting the backlog N by ΔN at
                     service rate μ pulls everyone forward ~ΔN/μ)
```

Valoarea de sănătate a așteptării mai scurte: pacienții petrec mai puține săptămâni în starea de utilitate mai scăzută de dinainte de tratament — aritmetica QALY din [de la trimitere la tratament](../de-la-trimitere-la-tratament/).

## Exemplu lucrat

Un software de documentare ambientală economisește fiecăruia dintre 20 de asistenți de clinică 45 min/zi. Pe 250 de zile: 20 × 0,75 × 250 = 3.750 de ore/an.

```
Slots (30 min, 85% usable) = 3,750 / 0.5 × 0.85 = 6,375 slots
Patients seen (7% DNA)     = 6,375 × 0.93       ≈ 5,929/year
```

Pentru o specialitate cu o listă de 12.000 de pacienți și 24.000 de programări/an de capacitate adaptată la cerere, circa 5.900 de programări suplimentare reduc așteptarea medie cu aproximativ un sfert — apropiind material trustul de standardul de 18 săptămâni fără angajări. La ~160 £ valoare în schemă per prezentare, activitatea valorează ~949.000 £/an (vedeți [tariful național și costurile unitare](../tariful-național-și-costurile-unitare/)) — dar prezentați mai întâi încadrarea prin *lista de așteptare*; după ea este condus sistemul.

## Legătura cu ingineria software

O listă de așteptare este un backlog, iar economia reducerii backlogului se transferă în ambele sensuri. Din sănătate în software: evaluați reducerea backlogului prin cât așteaptă *utilizatorii* valoarea, nu prin elementele închise ([costul întârzierii](../costul-întârzierii/) per element din coadă). Din software în sănătate: legea lui Little spune că lista se micșorează doar dacă rata de servire depășește rata de sosire — câștigurile de capacitate absorbite de trimiteri în creștere lasă așteptarea neschimbată, deci modelați și sosirile. Și în ambele domenii, prioritizați după valoarea ponderată cu severitatea (categorii de urgență clinică ↔ [modificatori de severitate](../deficitul-de-qaly-și-modificatorii-de-severitate/)), nu primul-venit-primul-servit.

## Capcane

- **Intervale ≠ pacienți**: uitarea ratelor DNA și a fragmentelor neutilizabile de timp eliberat.
- **Cerere indusă**: capacitatea suplimentară vizibilă atrage trimiteri; impactul net asupra listei este mai mic decât cel brut.
- **Revendicare de numerar**: impactul asupra listei de așteptare este valoare de capacitate; revendicarea în numerar (externalizarea evitată a muncii din backlog) este o altă linie — vedeți [costurile de externalizare evitabile](../costurile-de-externalizare-evitabile/).

## Surse

- NHS England, RTT waiting times statistics. <https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
