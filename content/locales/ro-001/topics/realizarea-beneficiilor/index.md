# Realizarea beneficiilor

Managementul realizării beneficiilor (BRM) este disciplina identificării, stabilirii valorii de referință, urmăririi și *dovedirii* că beneficiile promise într-un studiu de caz s-au materializat efectiv după livrare. În investițiile publice din Marea Britanie, ea se află în **modelul celor cinci cazuri** din Green Book al Trezoreriei; în medicină, ruda ei este supravegherea după punerea pe piață.

## De ce contează

Studiile de caz sunt promisiuni; realizarea beneficiilor este auditul. Evaluările marilor programe digitale NHS au constatat în mod repetat beneficii prognozate care nu s-au materializat niciodată — iar când beneficiile nu eliberau numerar, nu au făcut nimic pentru rezultatul financiar al trustului. Răspunsul din Green Book: fiecare caz de cheltuială trebuie să treacă **cinci cazuri** (strategic, economic, comercial, financiar, de management), cu realizarea beneficiilor planificată în cazul de management *înainte de aprobare* — proprietari numiți, valori de referință înregistrate, date de măsurare fixate. Fără asta, „software-ul a economisit 30 de minute per asistent” rămâne pentru totdeauna ficțiune de furnizor.

## Matematica

```
Realization rate = benefits realized / benefits forecast   (per benefit, per period)

Mechanics that make it computable:
  baseline captured BEFORE go-live (else the delta is unmeasurable)
  each benefit: owner, metric, data source, measurement schedule
  forecast adjusted for optimism bias at appraisal (Green Book mandate)
  benefits classed cash / non-cash / qualitative and tracked separately
  (see cash-releasing-vs-non-cash-releasing.md)
```

## Exemplu lucrat

Un studiu de caz pentru planificarea electronică a turelor promitea, pe an: reducere de 450 mii £ a cheltuielilor de agenție (numerar), 8.000 de ore ale managerilor de salon (capacitate), îmbunătățirea conformității ratei de acoperire (calitativ). La douăsprezece luni după lansare:

```
Benefit           Forecast    Realized    Rate   Evidence
Agency spend      £450,000    £287,000    64%    ledger vs baseline year
Manager hours     8,000       5,100       64%    time-motion sample
Fill compliance   +10pp       +12pp       120%   rostering system data

Actions from the review (the point of BRM):
agency shortfall traced to two wards never onboarded → onboard them;
forecast model's 30%-optimism error logged → applied to the next case.
```

O realizare de 64% nu este un eșec — este *cunoaștere*. Cazurile nemăsurate revendică 100% pentru totdeauna.

## Legătura cu ingineria software

Organizațiile de inginerie aprobă investiții în platforme pe beneficii prognozate și aproape niciodată nu le auditează — exact patologia pe care o repară BRM. Transpunerea ușoară: fiecare propunere peste un prag numește proprietari ai beneficiilor, metrici de referință și o dată de revizuire la T+6 luni; ratele de realizare alimentează cât de mult reduce organizația următoarea prognoză a acelei echipe (sau a acelui furnizor). Acesta este și răspunsul la scepticismul față de instrumentele AI: [constatarea MIT că ~95% dintre piloturile GenAI nu au arătat vreun randament P&amp;L măsurabil](../rentabilitatea-investiției-în-ai/) este un rezultat de realizare a beneficiilor — piloturile care *au* returnat aveau linii de beneficiu urmăribile și cu proprietar. Prognoză → măsurare → recalibrare este aceeași buclă ca piloturile evaluate cu [EVPI](../valoarea-așteptată-a-informației-perfecte/), rulată la scară de portofoliu.

## Capcane

- **Fără bază de referință înainte de lansare** — omisiunea fatală și de nereparat.
- **Beneficii orfane**: fără proprietar numit, nimeni nu culege datele și fiecare revizuire spune „în mare, pe drumul cel bun”.
- **Beneficii numărate dublu între programe** care revendică aceeași capacitate eliberată — țineți un registru al beneficiilor pe tot portofoliul.
- **Teatrul realizării**: măsurarea câștigurilor calitative ușoare, în timp ce liniile de numerar rămân în tăcere neexaminate.

## Surse

- HM Treasury, Green Book and Five Case Model guidance. <https://www.gov.uk/government/collections/the-green-book-and-accompanying-guidance-and-documents>
- Global Digital Exemplar programme evaluation (NHS digital benefits lessons). <https://pmc.ncbi.nlm.nih.gov/articles/PMC8685936/>
