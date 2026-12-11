# Evitarea prezentărilor la urgență

Evitarea prezentărilor la urgență numără vizitele la urgență (A&amp;E) și internările de urgență prevenite prin intervenție în amonte — aplicații de triaj, monitorizare la distanță, saloane virtuale, redirecționare către îngrijire urgentă. Transformă „am depistat mai devreme” într-o afirmație cu cost.

## De ce contează

Îngrijirea de urgență este cel mai scump cadru de rutină din sistem (costurile unitare ale unei prezentări la urgență în intervalul 250–400 £ conform National Cost Collection / PSSRU; o internare de urgență costă mii), iar aglomerația din urgență se propagă în întârzieri ale ambulanțelor și anulări de operații elective. Orice rezolvă în siguranță cererea în amonte — sfaturi de autoîngrijire, îngrijire primară în aceeași zi, răspuns comunitar — cumpără capacitate sistemului în punctul său cel mai solicitat. Aceasta este linia standard de beneficiu pentru verificatoarele de simptome, serviciile de triaj de tip 111 și [monitorizarea pacienților la distanță](../economia-monitorizării-pacienților-la-distanță/).

## Matematica

```
Avoided attendances = population × (baseline rate − intervention rate)
Gross saving        = avoided attendances × unit cost per attendance
                      (+ avoided admissions × admission cost, counted separately)

Net saving          = gross saving − intervention cost − cost of new pathway usage
                      (redirected demand isn't free: a 111 call, a GP slot,
                       a virtual-ward day all have unit costs)
```

Afirmația cauzală are nevoie de un comparator: ratele de prezentare au tendințe și variază sezonier, așa că doar înainte/după nu dovedește nimic.

## Exemplu lucrat

Un serviciu de monitorizare la distanță a BPOC pentru 3.000 de pacienți cu risc ridicat. Evaluarea cu control potrivit arată că prezentările la urgență legate de exacerbări scad de la 0,9 la 0,7 per pacient-an, iar internările de urgență de la 0,5 la 0,42.

```
Avoided attendances = 3,000 × 0.2  = 600 × £300   = £180,000
Avoided admissions  = 3,000 × 0.08 = 240 × £3,800 = £912,000
Gross                                              £1,092,000/year

Costs: monitoring service £600,000; extra community-nurse responses £150,000
Net ≈ +£342,000/year — plus the QALY gains of exacerbations treated earlier.
```

Observați că linia internărilor domină: doar evitarea prezentărilor rareori plătește un serviciu de monitorizare; în evitarea *internărilor* stau banii.

## Legătura cu ingineria software

Aceasta este **economia evitării incidentelor**. Valoarea observabilității, lansărilor canary și sistemelor de avertizare timpurie stă în „prezentările la urgență” evitate — apeluri, camere de război, incidente sev-1 —, fiecare cu un cost încărcat (ore de inginer × tarif + impact asupra clienților). Aceleași reguli de modelare se aplică: scădeți costul noului traseu din amonte (triajul alertelor nu este gratuit), feriți-vă de substituție (alertele care creează muncă fără a preveni incidente sunt anxietate de sănătate, nu sănătate) și demonstrați contrafactualul cu un control (ratele de incidente ale echipelor au tendințe și revin la medie, exact ca prezentările la urgență).

## Capcane

- **Regresia spre medie**: cohortele cu risc ridicat selectate într-un an slab se îmbunătățesc și netratate; controalele potrivite sau designurile în trepte sunt esențiale.
- **Cerere indusă de ofertă**: triajul digital ușor poate *crește* totalul contactelor (prag mai jos pentru a cere ajutor), scăzând în același timp ponderea urgenței — numărați costul total al sistemului.
- **Evaluarea prezentărilor la cost mediu** când costurile fixe ale urgenței nu scad — vedeți [cost marginal față de cost mediu](../cost-marginal-față-de-cost-mediu/).

## Surse

- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
