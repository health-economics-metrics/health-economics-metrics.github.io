# Tariful național și costurile unitare

NHS plătește furnizorii pentru activitate conform unei liste naționale de prețuri bazate pe reguli — istoric National Tariff / plată după rezultate, înlocuită cu **NHS Payment Scheme (NHSPS)** la 1 aprilie 2023. În spatele prețurilor stă o infrastructură națională de calculare a costurilor unitare: **National Cost Collection (NCC)** și compendiul **PSSRU Unit Costs of Health and Social Care**.

## De ce contează

Acestea sunt numitorii oricărui studiu de caz NHS credibil. Când o afirmație spune „o consultație ambulatorie valorează 160 £” sau „o oră de asistent Band 6 costă 31 £”, acele numere vin din această infrastructură — iar folosirea cifrelor oficiale în loc de unele inventate face evaluările independente comparabile și echipele financiare cooperante. Pentru un furnizor de software, tariful definește și partea de *venit*: activitatea pe care software-ul vostru o permite (clinici suplimentare, paturi reocupate) se evaluează la prețurile schemei.

## Matematica

```
Tariff price per unit of activity (HRG-coded spell, outpatient attendance)
  = national average unit cost (from NCC) × Market Forces Factor (local adjustment)
  under NHSPS: blended fixed + variable ("aligned payment and incentive") elements

NCC unit cost = trust-reported total cost of an activity type / activity volume
                (built on Patient-Level Information and Costing Systems, PLICS)

PSSRU compendium: ~80 standard unit costs (GP consultation, nurse-hour by band,
ED attendance…) — the default source in UK economic evaluations.
```

## Exemplu lucrat

Software-ul vostru eliberează 1 oră/zi din timpul unui asistent Band 6 într-un an de 250 de zile lucrătoare:

```
PSSRU-based Band 6 cost incl. overheads ≈ £31/hour (check current edition)
Capacity value = 250 × £31 = £7,750/nurse/year (non-cash-releasing)
```

Alternativ, asistentul face 2 consultații ambulatorii de control în plus/zi la ~160 £ valoare în schemă: 500 × 160 £ = **80.000 £/an de activitate finanțată** — o diferență de zece ori în valoarea revendicată în funcție de realocare, toate din costuri unitare oficiale. Ambele afirmații sunt auditabile pentru că numitorii sunt publicați; acesta este tot rostul.

## Legătura cu ingineria software

Acesta este tiparul **cărții interne de prețuri**. Economia sănătății din Marea Britanie funcționează pentru că fiecare evaluare folosește aceleași costuri unitare publicate; organizațiile de inginerie le lipsesc în cea mai mare parte, așa că fiecare studiu de caz își inventează propriul cost al unei ore de inginer, al unui incident, al unei lansări. O echipă de platformă poate publica exact o astfel de carte — cost încărcat per oră de inginer pe nivel, per incident pe severitate, per minut de build — și poate cere folosirea ei în toate propunerile. Sistemele de refacturare/afișare replică și modurile cunoscute de eșec ale tarifului: prețul la cost mediu favorizează manipularea volumului, plățile fixe favorizează subfurnizarea. Evoluția NHSPS de la plata pur pe activitate la un mix fix+variabil înseamnă douăzeci de ani de lecții despre proiectarea stimulentelor pentru prețurile platformelor interne.

## Capcane

- **Cifre învechite**: prețurile NCC, PSSRU și NHSPS se actualizează anual — datați fiecare număr.
- **Prețul din tarif ≠ costul**: prețurile sunt medii naționale cu ajustări; costul vostru marginal local diferă (vedeți [cost marginal față de cost mediu](../cost-marginal-față-de-cost-mediu/)).
- **Evaluarea capacității la tarif fără un mecanism** prin care activitatea suplimentară să fie efectiv livrată și plătită.

## Surse

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
