# DORA Metrics

DORA (DevOps Research and Assessment) metrics na four measures of software delivery performance — deployment frequency, lead time for changes, change failure rate, and failed-deployment recovery time — plus reliability as fifth one. Dem be di most validated delivery benchmarks for di field, and each get direct health economics reading.

## Why e dey important

DORA ten years of research link dis metrics to organisational performance. Di 2024 report clusters: **elite** teams dey deploy on demand (many times per day), take less than one day from commit to production, fail ~5% of changes, and recover in less than one hour; **low** performers dey deploy once a month or less, take months, fail ~40% of changes, and recover in weeks. For health system, dis no be IT vanity numbers: dem determine how fast clinical value dey reach patients and how much risk each change carry.

## Di maths

```
Deployment frequency    = production deployments / time
Lead time for changes   = t(deploy) − t(commit), median
Change failure rate     = failed changes / total changes × 100
Recovery time (MTTR)    = t(restored) − t(failure), median
Reliability             = SLO attainment (availability, latency, correctness)
```

Health economics translations:

```
Lead time     → cost-of-delay.md: weeks in the pipeline × CoD (£ or QALYs/week)
Failure rate  → adverse-event rate of software change: CFR × cost per incident
Recovery time → downtime harm: MTTR × (lost clinical activity + safety exposure)/hr
Reliability   → benefit discount: a service at 99% availability delivers ≈ 0.99
                of its modelled benefit — the software analogue of adherence
```

## Example wey we work out

Trust patient flow software team, before/after investment in delivery engineering:

```
                    Before      After
Deploys             monthly     weekly
Lead time           6 weeks     4 days
CFR                 25%         8%
MTTR                2 days      2 hours
```

Di team dey ship ~30 improvements per year with average value per improvement of £4,000 per week ([CoD](../cost-of-delay/)). Lead time cut of about 5.4 weeks dey pull each improvement benefit stream forward: 30 × 5.4 × 4,000 ≈ **£648,000 per year** of value wey dem deliver earlier. CFR improvement: 30 × (0.25 − 0.08) = about 5 fewer failed changes per year × £15,000 average incident cost (clinical system downtime, fixing) = **£76,500 per year**. Di delivery investment dey valued with di same currency as any clinical intervention.

## How e take connect with software engineering

Dis *na* di software side — di connection worth stating na di reverse mapping: DORA metrics na di hospital operational metrics wey wear different cloth. Lead time ↔ [referral to treatment](../referral-to-treatment/); change failure rate ↔ [readmission rate](../readmission-rate/) (work wey bounce back); MTTR ↔ emergency response; deployment frequency ↔ clinic throughput. Improvement methods transfer both ways because both na queueing systems under safety limits. Notice also di DORA 2025 AI finding: AI adoption now dey correlate with higher throughput but *worse* stability — intervention with efficacy and side effects, wey demand exactly di net-benefit analysis wey dis repo dey teach (see [AI developer productivity](../ai-developer-productivity/)).

## Mistakes wey pipol dey make

- **Gaming di metric**: deploy counts wey no-op releases blow up; CFR wey reduce because dem no count hotfixes as failures. Define events precisely, like HTA dey define endpoints.
- **League tables across teams**: DORA clusters compare practices, no be teams with different risk profiles; clinical systems team for "high" fit be optimal where "elite" go be reckless.
- **To optimise one metric**: speed without CFR/reliability na di throughput-instability trade-off — always report di four together (dem be [cost-consequence table](../cost-consequence-analysis/), no be score).

## Sources

- DORA research and reports. <https://dora.dev/>
- 2024 DORA benchmarks summary. <https://octopus.com/devops/metrics/dora-metrics/>
- DORA 2025 State of AI-assisted Software Development. <https://dora.dev/dora-report-2025/>
