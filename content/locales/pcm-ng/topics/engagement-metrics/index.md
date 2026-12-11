# Engagement Metrics

Engagement metrics dey measure how much users actually dey use health app: DAU/MAU stickiness, session frequency and duration, feature usage. For digital health, engagement no be vanity — na **dose**: di exposure wey any clinical effect must pass through.

## Why e dey important

Drug wey stay inside bottle no heal anybody; app wey nobody install or open na di same failure. Every health economics claim for consumer health product dey multiply through engagement — efficacy wey trials show dem measure am at one usage level, and real-world value dey scale with how close deployment usage reach dat level. Standard product benchmarks: DAU/MAU of about **20% dem take as healthy** for mobile apps generally, &gt;25% exceptional; health apps often run lower.

## Di maths

```
Stickiness (DAU/MAU) = daily active users / monthly active users × 100
Session metrics      = sessions/user/period; avg duration = total time / sessions
Feature engagement   = users performing key action / active users

Dose-response framing (the health-economics upgrade):
  realized effect ≈ trial effect × f(actual usage / trial usage)
  where f comes from dose-response analysis — see the "effective
  engagement" concept in adherence-and-persistence.md: enough usage
  to achieve the intended outcome, which may be modest and finite
```

## Example wey we work out

Blood pressure app main study show 6 mmHg reduction for systolic among users wey log ≥4 readings per week. For deployment across 50,000 registered users:

```
MAU 20,000 (40%); of those, logging ≥4×/week: 7,000
Effective-dose users = 7,000 / 50,000 = 14% of the registered base

Population-level effect ≈ trial effect delivered to 14%, not 100%:
any economic model quoting "50,000 users × 6 mmHg" overstates ~7×.
Honest model: 7,000 × full effect + partial credit (from dose-response
data, if any) for the 13,000 sub-threshold users.
```

Dis multiplication — through di engagement funnel to di effective dose — na di single most common place where digital health economics dey blow up.

## How e take connect with software engineering

Engineers own di engagement funnel, so dem own one *clinical* variable: onboarding friction, notification strategy, load time, and offline resilience all dey move di dose wey dem deliver. Two design meanings: instrument di **clinically meaningful action** (readings logged, lessons completed), no be app opens — DAU wey dem build on notification-bounce sessions na dose fraud; and take engagement targets as *sufficiency* targets, no be maximisation — app wey achieve im outcome in 5 minutes per week and comot road na clinically ideal and "poor" by metrics (see effective engagement for [adherence and persistence](../adherence-and-persistence/)). Value di engagement work imself through di population effect model above: 2-point gain for effective-dose share na QALY line wey you fit quantify.

## Mistakes wey pipol dey make

- **To take engagement as outcome**: usage na means; di outcome na di [PROM](../patient-reported-outcomes/) or clinical endpoint.
- **Averages over two-peak usage**: health app populations split into loyal users and ghosts; means describe nobody — put dem in cohorts.
- **Dark pattern dose blow-up**: streaks and guilt notifications dey raise metrics and fit harm di anxious pipol wey health apps serve; clinical products carry clinical ethics.
- **Where vendor benchmarks come from**: most published engagement benchmarks come from analytics vendors, no be peer review; calibrate against your own trials.

## Sources

- App engagement benchmarks. <https://getstream.io/blog/app-retention-guide/>
- Health app KPI guides. <https://www.darly.solutions/blog/key-metrics-for-health-apps-success-a-guide-to-kpis-and-outcomes>
- Yardley L, et al. on effective engagement. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8726056/>
