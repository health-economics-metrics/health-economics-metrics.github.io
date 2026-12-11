# Number Needed to Screen (NNS)

NNS na di number of pipol wey must be screened — no be only treated — to prevent **one** bad outcome over defined follow-up period, given di population baseline risk and di relative risk reduction wey early detection and treatment dey achieve. Na NNT screening programme level version: NNT dey ask how many must be *treated* to prevent one outcome; NNS dey ask how many must go through di whole *screen-then-treat* pathway to reach dia.

## Why e dey important

Rembold bring NNS for 1998 specifically so dat dem fit compare screening programmes on di same footing as treatments, because screening test headline relative risk reduction dey hide two tins wey treatment own no dey hide: di baseline risk of di population wey dem actually invite to screen, and di fact say everybody wey dem screen dey carry di test cost and false positive burden, no be only di minority wey go benefit. UK National Screening Committee cost-effectiveness gate (see [screening economics](../screening-economics/)) dem build on exactly dis difference — screening programme with impressive relative risk reduction for low-baseline-risk population fit still get NNS for thousands, and at dat point di programme cost per outcome prevented become di real question.

## Di maths

```
NNS = 1 / (baseline_risk × relative_risk_reduction)

baseline_risk           = probability of the outcome in the screened
                           population over the follow-up period (0–1)
relative_risk_reduction = proportional risk reduction achieved by
                           screening-enabled early treatment (0–1)

Program cost per outcome prevented = NNS × cost_per_screen
```

Compare direct with [NNT](../number-needed-to-treat/): NNS fold di effectiveness of di whole screen → diagnose → treat funnel into one number, where NNT already assume say dem don diagnose di patient and start treatment.

## Example wey we work out

Screening programme target population get 2% baseline event risk over di study period (`baseline_risk = 0.02`), and early detection achieve 25% relative risk reduction (`relative_risk_reduction = 0.25`):

```
NNS = 1 / (0.02 × 0.25) = 1 / 0.005 = 200

200 people must be screened to prevent one outcome.

At £50 per screen:
Programme cost per outcome prevented = 200 × £50 = £10,000
```

Dat £10,000 figure na wetin you suppose weigh against di cost of di outcome imself and di QALYs e for cost — di same comparison wey [prevention economics](../prevention-economics/) dey make for prevention programmes generally.

## How e take connect with software engineering

NNS na "how many users, events, or requests must pass through detection or triage flow to catch one true positive wey worth acting on" — e relate direct to alert-based monitoring and triage systems, where low prevalence target condition dey blow NNS di same way e dey collapse positive predictive value (see [screening economics](../screening-economics/) and [clinical AI evaluation](../clinical-ai-evaluation/)). Monitoring rule wey must process 200 events per real catch only worth running if di catch worth at least 200 times di triage cost per event — di same arithmetic as di healthcare example above.

## Mistakes wey pipol dey make

- **To ignore say e depend on baseline risk**: di same screening test or programme get very different NNS — and cost-effectiveness — for high-risk population versus low-risk one. No ever quote NNS without stating di population wey you compute am for.
- **To count wrong denominator**: NNS count pipol wey dem *screen*, no be pipol wey test positive or start treatment — e already contain di whole funnel effectiveness, so you no suppose ever compare am with metric wey dem count over positives only.
- **To compare across follow-up periods**: shorter follow-up period generally dey blow NNS, because dem dey see fewer events inside di window. NNS figures only fit compare when dem compute am over di same follow-up duration.

## Sources

- Rembold CM. "Number needed to screen: development of a statistic for disease screening." BMJ. 1998;317(7154):307-12.
