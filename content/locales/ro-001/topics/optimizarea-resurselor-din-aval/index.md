# Optimizarea resurselor din aval

Economisirea unei ore a unui practician senior — medic de familie, rezident senior, consultant — previne adesea întârzieri de blocaj pentru o întreagă echipă multidisciplinară (MDT) de asistenți, funcționari administrativi și terapeuți care așteaptă aprobări clinice. Valoarea deblocării este debitul tuturor celor din aval.

## De ce contează

Sănătatea funcționează pe lanțuri de autorizare: externările așteaptă aprobarea consultantului, planurile de tratament așteaptă revizuirea MDT, trimiterile așteaptă triajul. Când rolul de poartă este întârziat, costul nu este ora unei persoane — este timpul inactiv sau blocat din toate rolurile dependente, plus timpul pacientului în suspensie (mai multe [zile-pat](../zile-pat-economisite/), [așteptări RTT](../de-la-trimitere-la-tratament/) mai lungi). Aceasta este teoria constrângerilor aplicată traseelor clinice: o oră economisită *la constrângere* valorează debitul marginal al întregului sistem; o oră economisită în altă parte valorează mult mai puțin.

## Matematica

```
Value of unblocking = Σ over downstream roles (blocked hours released × unit cost)
                    + pathway throughput gain × value per pathway completion

Contrast: value of the same hour saved at a non-gating role ≈ that role's
capacity value alone (see practitioner-time.md).
```

Identificați constrângerea empiric: unde se formează cea mai lungă coadă? La a cui căsuță de mesaje se întorc întârzierile?

## Exemplu lucrat

Externările unui salon necesită revizuirea consultantului în fiecare dimineață. Consultantul petrece 90 min/zi adunând informații răspândite în mai multe sisteme; revizuirile se termină la 14:00, iar 6 externări/zi se finalizează prea târziu pentru ziua respectivă — fiecare costând o zi-pat evitabilă.

Un tablou de bord al sumarului de externare (analize, medicamente, semnale într-o singură vedere) reduce asamblarea la 20 de minute; revizuirile se termină la 11:30:

```
Bed days avoided     = 4 of the 6 late discharges × 365 ≈ 1,460 bed days/year
Downstream unblocking: 2 discharge coordinators + pharmacy + transport
                       previously idle-then-crunched each afternoon —
                       ~3 staff-hours/day of blocked time released ≈ 1,100 hrs/yr
```

Cele 70 de minute ale consultantului sunt *cea mai mică* parte din valoare — acesta este rostul metricii. Evaluați zilele-pat după mecanism (vedeți [zilele-pat economisite](../zile-pat-economisite/)), iar orele de personal ca capacitate.

## Legătura cu ingineria software

Aceasta este revizuirea de cod, aprobarea arhitecturii și căsuța de mesaje a inginerului staff. Când cinci ingineri așteaptă o zi pe singura persoană care poate aproba un design, costul este de cinci zile-inginer plus o zi de [cost al întârzierii](../costul-întârzierii/) pentru munca însăși — nu o oră de revizor. Instrumentele care comprimă sarcina rolului de poartă (context de revizuire mai bun, verificări prealabile automate, tablouri de bord care adună ce îi trebuie aprobatorului) cumpără debit de sistem, nu comoditate individuală. Măsurați timpul de preluare/așteptare la constrângere (vedeți [metricile de flux](../metricile-de-flux/)) — este echivalentul software al falezei externărilor de la 14:00.

## Capcane

- **Optimizarea unei non-constrângeri**: instrumente frumoase pentru un rol în spatele căruia nu se formează nicio coadă produc o valoare de sistem aproape nulă.
- **Migrarea constrângerii**: deblocați consultantul și constrângerea se mută (la farmacie, la transport) — modelați *următoarea* constrângere înainte de a revendica întregul câștig de debit.
- **Numărarea orelor din aval ca numerar**: eliberarea timpului blocat este capacitate, supusă obișnuitului [test de realocare](../economii-care-eliberează-numerar-față-de-cele-care-nu-eliberează/).

## Surse

- Goldratt EM, *The Goal* (theory of constraints).
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
