# Screening Economics

Screening economics dey govern di value of testing pipol wey no get symptoms. Di core maths fact: **when disease prevalence low, even excellent tests dey produce mostly false positives** — and di downstream cost of chasing dem fit swallow di benefit of di true finds.

## Why e dey important

Since 1968, WHO Wilson–Jungner criteria don set di bar for population screening: di condition must be important, di test acceptable and accurate, effective treatment must dey, and di economics must balance. UK National Screening Committee dey apply formal cost-effectiveness analysis before dem approve any national programme — and dem reject most proposals. Every "AI go screen everybody for everytin" pitch dey enter dis machine, and usually lose to di arithmetic wey dey below.

## Di maths

Positive predictive value (PPV) — di probability say positive result real — dey collapse for low prevalence:

```
PPV = (sens × prev) / [sens × prev + (1 − spec) × (1 − prev)]

Example: sensitivity 90%, specificity 95%, prevalence 0.5%:
PPV = (0.9 × 0.005) / (0.9 × 0.005 + 0.05 × 0.995)
    = 0.0045 / (0.0045 + 0.04975) ≈ 8.3%
```

Eleven out of twelve positives na false. Full programme economics:

```
Cost per true case found = (screening cost + workup cost × all positives) / true positives
Then: is finding a case worth that? (earlier-intervention value per case,
      minus overdiagnosis harm — cases found that would never have mattered)
```

## Example wey we work out

AI retinal screening for rare condition, 100,000 pipol, prevalence 0.5%, sens 90%, spec 95%, scan £15, confirmatory workup £400:

```
True positives:  100,000 × 0.005 × 0.90 = 450
False positives: 100,000 × 0.995 × 0.05 = 4,975
Cost = 100,000 × 15 + (450 + 4,975) × 400 = 1.5M + 2.17M = £3.67M
Cost per true case ≈ £8,156
```

If early treatment save £20,000 + 1 QALY per case, di programme pass easy. Raise specificity to 99% (fewer false alarms): workup cost drop to (450 + 995) × 400 = £0.58M, total £2.08M, cost per case ≈ **£4,622** — specificity, no be sensitivity, na where dem dey win screening economics for low prevalence.

## How e take connect with software engineering

Static analysis, security scanning, and anomaly detection na screening programmes over codebases and telemetry, with true defect prevalence often well below 1% per alert opportunity. Di same maths explain alert fatigue: scanner with 95% specificity on low prevalence code dey drown teams in false positives, and every false positive dey cost attention and chop trust until dem start to ignore real alerts (di clinical term na *screening harm*; di engineering term na *pager numbness*). Di remedies transfer from health: raise specificity before sensitivity, screen subpopulations with higher prevalence (risk-based targeting ↔ scanning only changed code), and count triage cost inside di tool economics — see [NNT](../number-needed-to-treat/) and [clinical AI evaluation](../clinical-ai-evaluation/). To size whole screening programme instead of one test, see [number needed to screen](../number-needed-to-screen/) — how many pipol must pass through di whole screen-and-treat pathway to prevent one outcome.

## Mistakes wey pipol dey make

- **To quote sensitivity/specificity without prevalence** — accuracy without PPV na marketing.
- **To ignore overdiagnosis**: to find lazy "disease" wey for never harm pesin dey trigger real treatment costs and harms.
- **Lead-time bias**: early detection without change for outcomes dey blow apparent survival — see [earlier intervention](../earlier-intervention/).

## Sources

- Wilson JMG, Jungner G. "Principles and practice of screening for disease." WHO 1968. <https://apps.who.int/iris/handle/10665/37650>
- UK National Screening Committee. <https://www.gov.uk/government/groups/uk-national-screening-committee-uk-nsc>
