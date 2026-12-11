# Rata reinternărilor

Rata reinternărilor la 30 de zile este procentul pacienților externați care revin ca urgență în 30 de zile. Este metrica canonică a sistemului de sănătate pentru *calitatea externării* — și atrage penalizări financiare directe.

## De ce contează

O reinternare înseamnă că prima externare nu a ținut: externare prematură, predarea eșuată a medicației, lipsa urmăririi sau a sprijinului social. Plătitorii o penalizează explicit — programul american de reducere a reinternărilor spitalicești taie până la 3% din plățile Medicare ale unui spital; NHS nu a plătit istoric pentru reinternările de urgență evitabile în 30 de zile. Deci evitarea reinternării este una dintre puținele categorii de beneficii care contează *direct* în numerar pentru un furnizor, nu doar ca capacitate.

## Matematica

```
Readmission rate = emergency readmissions within 30 days / index discharges × 100

Risk-standardized comparisons adjust for case mix; penalty programmes
compare observed vs expected for like hospitals.

Value of avoidance = avoided readmissions × (cost per readmission spell
                     + penalty exposure per readmission)
```

## Exemplu lucrat

O aplicație de sprijin la externare pentru insuficiență cardiacă (urmărirea simptomelor, alerte de greutate, memento de medicație, escaladare către asistentul medical): 2.000 de externări/an, rata inițială de reinternare 18%, studiul arată 14% cu aplicația.

```
Avoided readmissions = 2,000 × (0.18 − 0.14) = 80/year
Cost per readmission spell ≈ £3,500 → £280,000/year avoided treatment cost
Plus penalty/non-payment exposure on those spells.
App cost: 2,000 × £60 = £120,000/year

Net ≈ +£160,000/year, before any QALY claim for avoided deterioration.
```

Numărul de apărat este efectul de 4 puncte procentuale: trebuie să provină dintr-o comparație controlată, deoarece ratele de reinternare variază cu structura cazurilor și cu sezonul.

## Legătura cu ingineria software

Reinternarea este **rata de eșec a schimbărilor** a sistemului de sănătate (vedeți [metricile DORA](../metricile-dora/)): muncă „livrată” care s-a întors în 30 de zile. Analogiile merg adânc — tichetele redeschise și incidentele de regresie indică o slabă „calitate a externării” (verificare slabă, închidere prematură, documente de predare lipsă); contabilitatea de tip penalizare (plătește echipa care repară, nu cea care primește) schimbă comportamentul; iar ambele domenii au învățat aceeași lecție, că a împinge debitul brut (externare mai rapidă, livrare mai rapidă) fără a investi în predare doar transformă cozile vizibile în refaceri invizibile. O „rată de redeschidere la 30 de zile” își are locul pe orice tablou de bord de echipă care celebrează timpul de ciclu.

## Capcane

- **Manipulare prin reetichetare**: reinternări codificate ca șederi de observație sau afecțiuni noi; auditați definiția.
- **Toate cauzele față de cauze legate**: reinternările din toate cauzele la 30 de zile includ evenimente cu adevărat fără legătură; penalizările folosesc de obicei toate cauzele tocmai pentru că „legat” poate fi manipulat.
- **Orbire la structura cazurilor**: un spital care deservește populații mai bolnave și mai sărace are mai multe reinternări din motive pe care nicio aplicație nu le rezolvă — ajustați pentru risc înainte de a compara.

## Surse

- CMS, Hospital Readmissions Reduction Program. <https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps/hospital-readmissions-reduction-program-hrrp>
- NHS Digital, emergency readmissions statistics. <https://digital.nhs.uk/data-and-information/publications/statistical/compendium-emergency-readmissions>
