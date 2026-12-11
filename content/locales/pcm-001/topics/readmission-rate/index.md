# Readmission Rate

30-day readmission rate na di percentage of discharged patients wey return as emergency inside 30 days. Na di health system classic *quality of discharge* metric — and e carry direct financial penalties.

## Why e dey important

Readmission mean say di first discharge no hold: premature discharge, failed medication handoff, no follow-up, or social support no dey. Payers dey punish am clear — US Hospital Readmissions Reduction Programme dey cut up to 3% of hospital Medicare payments; NHS historically no dey pay for avoidable 30-day emergency readmissions. So to avoid readmission na one of di few benefit categories wey get *direct* cash meaning for provider, no be only capacity.

## Di maths

```
Readmission rate = emergency readmissions within 30 days / index discharges × 100

Risk-standardized comparisons adjust for case mix; penalty programmes
compare observed vs expected for like hospitals.

Value of avoidance = avoided readmissions × (cost per readmission spell
                     + penalty exposure per readmission)
```

## Example wey we work out

Heart failure discharge support app (symptom tracking, weight alerts, medication reminders, nurse escalation): 2,000 discharges per year, baseline readmission rate 18%, trial show 14% with di app.

```
Avoided readmissions = 2,000 × (0.18 − 0.14) = 80/year
Cost per readmission spell ≈ £3,500 → £280,000/year avoided treatment cost
Plus penalty/non-payment exposure on those spells.
App cost: 2,000 × £60 = £120,000/year

Net ≈ +£160,000/year, before any QALY claim for avoided deterioration.
```

Di number to defend na di 4 percentage point effect: e must come from controlled comparison, because readmission rates dey swing with case mix and season.

## How e take connect with software engineering

Readmission na di health system **change failure rate** (see [DORA metrics](../dora-metrics/)): work wey "ship" and bounce back inside 30 days. Di similarities deep — tickets wey dem reopen and regression incidents show poor "discharge quality" (weak verification, closing too early, missing handoff documents); penalty-style accounting (di team wey fix na im pay, no be di team wey receive) dey change behaviour; and both fields learn di same lesson, say to push raw throughput (faster discharge, faster shipping) without investing in di handoff just turn visible queues into invisible rework. "30-day reopen rate" suppose dey any team dashboard wey dey celebrate cycle time.

## Mistakes wey pipol dey make

- **Gaming by re-labelling**: readmissions wey dem code as observation stays or new conditions; audit di definition.
- **All-cause vs related-cause**: 30-day all-cause include events wey truly no relate; penalties usually use all-cause exactly because "related" fit be gamed.
- **Case-mix blindness**: hospital wey serve sicker, poorer pipol dey readmit more for reasons wey no app fit fix — risk-adjust before you compare.

## Sources

- CMS, Hospital Readmissions Reduction Program. <https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps/hospital-readmissions-reduction-program-hrrp>
- NHS Digital, emergency readmissions statistics. <https://digital.nhs.uk/data-and-information/publications/statistical/compendium-emergency-readmissions>
