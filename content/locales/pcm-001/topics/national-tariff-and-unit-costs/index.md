# National Tariff and Unit Costs

NHS dey pay providers for activity under rules-based national price list — before na National Tariff / Payment by Results, wey **NHS Payment Scheme (NHSPS)** replace on 1 April 2023. Behind di prices na national unit costing infrastructure: di **National Cost Collection (NCC)** and di **PSSRU Unit Costs of Health and Social Care** compendium.

## Why e dey important

Na dis be di denominators of every credible NHS business case. When claim say "one outpatient attendance worth £160" or "one Band 6 nurse-hour cost £31", dose numbers come from dis infrastructure — and to use di official figures instead of ones wey pesin cook up na wetin make independent evaluations comparable and finance teams cooperate. For vendor, di tariff also define di *revenue* side: activity wey your software enable (extra clinics, refilled beds) dem value am at scheme prices.

## Di maths

```
Tariff price per unit of activity (HRG-coded spell, outpatient attendance)
  = national average unit cost (from NCC) × Market Forces Factor (local adjustment)
  under NHSPS: blended fixed + variable ("aligned payment and incentive") elements

NCC unit cost = trust-reported total cost of an activity type / activity volume
                (built on Patient-Level Information and Costing Systems, PLICS)

PSSRU compendium: ~80 standard unit costs (GP consultation, nurse-hour by band,
ED attendance…) — the default source in UK economic evaluations.
```

## Example wey we work out

Your software free 1 hour per day of Band 6 nurse time for 250-day working year:

```
PSSRU-based Band 6 cost incl. overheads ≈ £31/hour (check current edition)
Capacity value = 250 × £31 = £7,750/nurse/year (non-cash-releasing)
```

Or di nurse run 2 extra outpatient follow-up appointments per day at ~£160 scheme value: 500 × £160 = **£80,000 per year of funded activity** — ten times difference in claimed value depend on redeployment, all from official unit costs. Both claims fit audit because di denominators dey published; na di whole point be dat.

## How e take connect with software engineering

Dis na di **internal price book** pattern. UK health economics dey work because every evaluation dey use di same published unit costs; engineering orgs mostly no get am, so every business case dey invent im own cost of engineer-hour, incident, deploy. Platform team fit publish exactly dat kind book — loaded cost per engineer-hour by level, per incident by severity, per build-minute — and require make dem use am for all proposals. Chargeback/showback systems dey copy di known failure modes of di tariff too: average-cost pricing dey drive volume gaming, fixed payments dey drive under-provision. Di way NHSPS evolve from pure activity payment to blended fixed+variable na twenty years of lessons in incentive design for internal platform pricing.

## Mistakes wey pipol dey make

- **Old figures**: NCC, PSSRU, and NHSPS prices dey refresh every year — put date for every number.
- **Tariff price ≠ cost**: prices na national averages with adjustments; your local marginal cost dey differ (see [marginal vs average cost](../marginal-cost-vs-average-cost/)).
- **To value capacity at tariff without mechanism** to actually deliver and get paid for di extra activity.

## Sources

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
