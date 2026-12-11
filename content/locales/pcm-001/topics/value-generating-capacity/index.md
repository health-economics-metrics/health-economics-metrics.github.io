# Value-Generating Capacity (Operational Turnaround)

Value-generating capacity na di "opportunity benefit" of free time: wetin di hospital fit now *achieve* with di hours wey your software release. Na di metric wey matter pass to Chief Operating Officers and Medical Directors, because e dey speak di language wey dem dey manage on — activity, targets, and turnaround.

## Why e dey important

NHS dey face huge referral-to-treatment backlogs, and trusts wey miss national waiting time standards dey face regulator scrutiny and intervention (see [referral to treatment](../referral-to-treatment/)). Hiring slow and limited; buildings fixed. Di only fast lever na to get more value-generating activity out of staff and space wey dey already. Software wey bring back specialist time no just "save money" — e *mint capacity*: clinics wey no for exist, assessments wey dem no for fit schedule, without hiring or building.

## Di maths

```
Hidden capacity created = time released → activity units enabled × scheme value

Activity units: outpatient attendances, pre-op assessments, monitoring reviews
Scheme value:   national tariff / NHS Payment Scheme prices
                (see national-tariff-and-unit-costs.md)
```

Dis na di output-basis valuation of [practitioner time](../practitioner-time/), scaled to one service line and expressed in di activity units wey di operations team don already dey plan with.

## Example wey we work out

Band 6 specialist nurses dey run pre-operative assessment clinics. Documentation automation bring back 1 hour per day for each of 25 nurses; each hour fit 2 assessments.

```
Extra assessments = 25 nurses × 2/day × 250 days = 12,500/year
At ~£120 scheme value per pre-op assessment:
  12,500 × £120 = £1.5M/year of care capacity created
```

— without hiring even one nurse or building one room. (Di popular model wey dis stub first quote put di figure at £766,920 per year for smaller cohort; di arithmetic pattern na di same — di number dey scale with nurses × sessions × tariff.) Di operational framing for di COO: pre-op assessment stop to be di constraint on theatre lists — operations wey dem cancel on di day reduce, and theatre utilisation rise, wey be where di *next* benefit line start (see [downstream resource optimization](../downstream-resource-optimisation/)).

## How e take connect with software engineering

Di same reframing dey rescue developer productivity claims from wage maths: released engineering time, expressed as *shipped capability wey di org no for fit afford otherwise* — features, migrations, reliability work — valued at wetin di org dey pay for such capability at di margin (contractor rates, or deferred hire equivalents). Di COO framing also teach sometin about pitching platform work: express di benefit in di units wey dem dey manage di audience on. Ops leaders dey think in activity and targets, no be in abstract hours; engineering leaders dey think in roadmap items and headcount, no be in minutes saved.

## Mistakes wey pipol dey make

- **Capacity claims without demand**: 12,500 extra assessment slots only matter if di surgical pipeline fill dem — check di downstream constraint.
- **Tariff value without payment mechanism**: under blended payment, extra activity fit no bring extra income; di value fit be waiting list reduction instead (see [waiting list impact](../waiting-list-impact/)).
- **To present capacity as cash** — dis na di main non-cash-releasing benefit; label am (see [cash-releasing vs non-cash-releasing](../savings-wey-dey-release-cash-vs-di-ones-wey-no-dey-release-am/)).

## Sources

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
