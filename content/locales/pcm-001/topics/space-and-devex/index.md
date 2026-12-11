# SPACE and DevEx

SPACE (Satisfaction &amp; well-being, Performance, Activity, Communication &amp; collaboration, Efficiency &amp; flow) and DevEx (feedback loops, cognitive load, flow state) na frameworks to measure developer productivity from **many dimensions** — di field answer to di discovery say no single metric dey survive when e meet reality.

## Why e dey important

Both frameworks carry di same hard lesson wey health outcomes research learn many years before: one single number (lines of code; blood pressure) dey misrepresent reality wey get many dimensions, and to optimise am dey produce gaming, no be improvement. SPACE say make you combine metrics from at least three dimensions, mix telemetry with self-report — e get di same structure as how [EQ-5D](../eq-5d/) profile five dimensions before dem compute any index, and why [PROMs](../patient-reported-outcomes/) dey exist beside clinical measures. Satisfaction/well-being no be soft decoration either: e feed [workforce retention](../workforce-retention/) economics, where attrition dey priced in months of loaded salary.

## Di maths

Neither framework na formula; both na measurement designs:

```
SPACE rule: ≥ 3 dimensions, ≥ 1 perceptual (survey) + ≥ 1 system (telemetry) metric

DevEx dimensions and example pairings:
  feedback loops  → CI duration (telemetry) + "waiting feels slow" (survey)
  cognitive load  → docs findability, onboarding time + perceived effort
  flow state      → meeting/interrupt density + self-reported focus

Derived indices (e.g., DX's DXI) map survey composites to time:
vendor claim ≈ 13 min/dev/week per index point — treat as a vendor
benchmark to validate locally, not a constant of nature.
```

## Example wey we work out

Platform team justify DevEx investment (make CI faster + rewrite documents) for 300 developers:

```
Baseline: CI p75 = 28 min; survey "I lose focus waiting for builds": 62% agree
After:    CI p75 = 9 min;  agreement 24%

Time reclaimed (telemetry): 6 builds/day × 19 min × 0.4 usable = ~45 min/day/dev
Capacity value: 300 × 0.75h × 220d × £60/h ≈ £2.97M/year (non-cash-releasing —
see cash-releasing-vs-non-cash-releasing.md; the 0.4 usability factor is the
fragmentation discount from practitioner-time.md)
Perceptual corroboration is what makes the telemetry claim credible — either
alone is gameable; together they triangulate.
```

## How e take connect with software engineering

Dis document *na* di software side; di transfer dey go toward health economics. "Quality-adjusted engineer year" — time wey you weigh with standard experience index — na di [QALY](../quality-adjusted-life-year/) construction applied to engineering capacity, and e inherit di QALY rules: weights from validated instrument (consistent survey, published scoring), collected *before* di comparison, no ever tuned to flatter tool wey you like. Di [SF-6D vs EQ-5D](../eq-5d/) lesson also apply: different instruments give systematically different numbers, so no ever compare DevEx indices across different vendors' instruments.

## Mistakes wey pipol dey make

- **To collapse to one metric**: dashboards wey reduce SPACE to one score dey recreate di problem wey di framework exist to prevent.
- **Activity metrics as outcomes**: commits, PRs, and story points na Activity — di dimension wey SPACE clearly warn say pipol fit game pass (health version: to count procedures, no be recoveries).
- **Survey tiredness and Hawthorne effects**: light quarterly instruments beta pass weekly interrogation.
- **To compare teams**: e be like hospital league tables without case-mix adjustment — context differences (domain, legacy load, on-call) dey dominate.

## Sources

- Forsgren N, et al. "The SPACE of Developer Productivity." ACM Queue 2021. <https://queue.acm.org/detail.cfm?id=3454124>
- Noda A, Forsgren N, Storey MA, Greiler M. "DevEx: What Actually Drives Productivity." ACM Queue 2023. <https://queue.acm.org/detail.cfm?id=3595878>
