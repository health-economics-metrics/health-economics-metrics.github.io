# Emergency Attendance Avoidance

Emergency attendance avoidance dey count ED (A&amp;E) visits and emergency admissions wey upstream intervention prevent — triage apps, remote monitoring, virtual wards, urgent care redirection. E dey turn "we catch am early" into claim wey get cost.

## Why e dey important

Emergency care na di most expensive routine setting for di system (ED attendance unit cost dey for £250–£400 range per National Cost Collection / PSSRU figures; emergency admission na thousands), and ED crowding dey cascade into ambulance delays and cancelled electives. Anytin wey safely solve demand upstream — self-care advice, same-day primary care, community response — dey buy di system capacity for di point wey e stress pass. Na di standard benefit line for symptom checkers, 111-style triage services, and [remote patient monitoring](../remote-patient-monitoring-economics/).

## Di maths

```
Avoided attendances = population × (baseline rate − intervention rate)
Gross saving        = avoided attendances × unit cost per attendance
                      (+ avoided admissions × admission cost, counted separately)

Net saving          = gross saving − intervention cost − cost of new pathway usage
                      (redirected demand isn't free: a 111 call, a GP slot,
                       a virtual-ward day all have unit costs)
```

Di causal claim need comparator: attendance rates dey trend and change with season, so before/after alone no prove anytin.

## Example wey we work out

COPD remote monitoring service for 3,000 high-risk patients. Matched-control evaluation show say ED attendance from exacerbation drop from 0.9 to 0.7 per patient per year, and emergency admissions from 0.5 to 0.42.

```
Avoided attendances = 3,000 × 0.2  = 600 × £300   = £180,000
Avoided admissions  = 3,000 × 0.08 = 240 × £3,800 = £912,000
Gross                                              £1,092,000/year

Costs: monitoring service £600,000; extra community-nurse responses £150,000
Net ≈ +£342,000/year — plus the QALY gains of exacerbations treated earlier.
```

Notice say di admissions line dominate: attendance avoidance alone hardly pay for monitoring service; *admission* avoidance na where di money dey.

## How e take connect with software engineering

Dis na **incident avoidance economics**. Di value of observability, canary deploys, and early warning systems na "emergency attendances" wey you avoid — pages, war rooms, sev-1s — each with loaded cost (engineer-hours × rate + customer impact). Di same modelling rules apply: comot di cost of di new upstream pathway (alert triage no free), watch for substitution (alerts wey create work without preventing incidents na health anxiety, no be health), and prove di counterfactual with control (teams incident rates dey trend and regress to di mean, exactly like ED attendance).

## Mistakes wey pipol dey make

- **Regression to di mean**: high-risk cohorts wey dem select on bad year go improve even without treatment; matched controls or stepped-wedge designs dey essential.
- **Supply-induced demand**: easy digital triage fit *increase* total contacts (e lower di bar to seek help) while e reduce ED share — count total system cost.
- **To value attendances at average cost** when ED fixed costs no dey drop — see [marginal vs average cost](../marginal-cost-vs-average-cost/).

## Sources

- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
