# Economii care eliberează numerar față de cele care nu eliberează

Economiile care eliberează numerar reduc cheltuielile reale — un rând de buget devine mai mic. Economiile care nu eliberează numerar eliberează timp sau capacitate care sunt *refolosite*, nu puse deoparte. Directorii financiari din sistemul de sănătate le tratează ca pe specii diferite și la fel ar trebui să faceți și voi.

## De ce contează

Acesta este cel mai dur test de onestitate aplicat oricărui studiu de caz digital într-un serviciu național de sănătate. Cadrele de beneficii NHS clasifică explicit fiecare beneficiu revendicat ca eliberator de numerar, neeliberator de numerar sau calitativ. Majoritatea „economiilor” din sănătatea digitală — minute de clinician economisite per pacient, documentare mai rapidă — nu eliberează numerar: sunt valoroase, dar nu reduc deficitul. Un director financiar al unui trust cu un deficit de finanțare poate cheltui doar numerar. Vedeți și [economiile ferme care eliberează numerar](../economii-ferme-care-eliberează-numerar/).

## Matematica

```
Cash-releasing saving   = budget line before − budget line after
                          (must be extractable: a cancelled contract, closed ward,
                           reduced agency spend, avoided purchase)

Non-cash-releasing value = time released × unit cost of that time
                          (valued at opportunity cost; the money is NOT extractable)
```

Același eveniment fizic (o oră economisită) intră într-o categorie sau în alta în funcție de ce se întâmplă apoi:

```
hour saved → overtime/agency shift cancelled        → cash-releasing
hour saved → clinician sees one more waiting patient → non-cash-releasing (capacity)
hour saved → absorbed into slack, nothing changes    → no benefit at all
```

## Exemplu lucrat

Software-ul economisește fiecăruia dintre 100 de asistenți medicali 30 de minute pe tură. Aceasta înseamnă 100 × 0,5 × 5 ture/săptămână × 46 de săptămâni ≈ 11.500 de ore/an. La un cost pentru angajator de circa 25 £/oră pentru Band 5, cifra de titlu tentantă este 287.500 £/an.

Împărțirea onestă:

- 20% din timp ajunge acolo unde saloanele plătesc în prezent prime pentru personal bank/agenție ca să acopere depășirile de documentare: 2.300 de ore × 35 £ tarif de agenție = **80.500 £ numerar eliberat** (ture care chiar nu mai sunt programate).
- 60% este realocat către îngrijirea directă a pacienților: 6.900 de ore × 25 £ = **172.500 £ capacitate care nu eliberează numerar** — valoare reală, raportată separat, niciodată numită „economii”.
- 20% se risipește în pauze și întreruperi: **0 £**. A o revendica ar fi ficțiune.

Un studiu de caz care prezintă 80,5 mii £ numerar + 172,5 mii £ capacitate este credibil. Unul care prezintă 287,5 mii £ „economii” este respins de primul contabil care îl citește.

## Legătura cu ingineria software

Aceeași logică guvernează rentabilitatea asistenților de programare AI: „30 de minute pe dezvoltator pe zi” este capacitate care nu eliberează numerar, cu excepția cazului în care scad efectiv numărul de angajați, cheltuiala cu contractorii sau costul cloud. Raportați categoriile separat:

- Eliberare de numerar: contracte cu colaboratori anulate, licențe de instrumente retrase, cheltuieli cloud reduse.
- Capacitate: funcționalități livrate mai devreme (valoare prin [costul întârzierii](../costul-întârzierii/)), restanțe din backlog reduse.
- Nimic: minute economisite care se fragmentează în comutare de context.

Urmăriți și *unde a ajuns efectiv timpul eliberat* — realizarea beneficiilor ([benefits-realization.md](../realizarea-beneficiilor/)) există tocmai pentru că pretinsele câștiguri de capacitate se evaporă adesea la audit.

## Capcane

- **Înmulțirea minutelor cu salariul și numirea rezultatului economii** — păcatul canonic.
- **Evaluarea timpului eliberat la costul mediu încărcat** când utilizarea marginală a acelui timp are valoare mică — vedeți [cost marginal față de cost mediu](../cost-marginal-față-de-cost-mediu/).
- **Numărarea aceleiași ore de două ori**: ca numerar (tură evitată) și ca capacitate (pacienți în plus consultați).

## Surse

- NHS Digital connectivity business case guidance, economic case (benefit categories). <https://digital.nhs.uk/services/networks-and-connectivity-transformation-frontline-capabilities/connectivity-hub/advice-and-guidance/making-the-business-case-for-connectivity-infrastructure-investment---guidance/economic-case>
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
