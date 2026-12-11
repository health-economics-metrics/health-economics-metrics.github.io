# Cost of Delay (CoD)

Cost of Delay na di economic value wey dey lose per unit time say feature, product, or service *never* deliver. Na di single strongest bridge between software delivery metrics and health economics: e turn "we ship late" into money — or into QALYs.

## Why e dey important

Reinertsen rule: "If you only quantify one thing, quantify di Cost of Delay." Most organisations sabi wetin project cost but dem no sabi wetin one month delay cost, so dem dey optimise budgets while time value dey bleed. For healthcare software di stakes na real: every week wey pathway improvement delay, patients dey wait longer for worse health states. CoD na di strongest maths framework to present to NHS stakeholders because e put price on di *absence* of your software.

## Di maths

```
CoD = benefit per unit time forgone while undelivered   (£/week or QALYs/week)

Total delay loss = CoD × delay duration

For prioritization, see wsjf-and-cd3.md: CD3 = CoD / duration.
```

For clinical software, count am for health as well as money:

```
CoD_health = patients affected per week × QALY gain per patient
CoD_money  = CoD_health × λ (willingness-to-pay threshold, £20k–30k/QALY)
             + operational savings per week forgone
```

## Example wey we work out

**Operations**: software save £200 per patient on one pathway; trust dey process 50 such patients per week.

```
CoD = 200 × 50 = £10,000/week
A 10-week procurement delay costs 200 × 50 × 10 = £100,000 in avoidable waste.
```

**Clinical**: triage improvement comot 5 weeks of waiting (utility 0.68 → 0.80 earlier) for 100 patients per week:

```
QALY gain per patient = (5/52) × 0.12 ≈ 0.0115
CoD_health = 100 × 0.0115 = 1.15 QALYs/week
CoD_money  = 1.15 × £20,000 ≈ £23,000/week of health value
```

6-month deployment delay "cost" about 30 QALYs — di argument wey turn IT go-live slip into clinical event. (Benchmark for scale: Black Swan Farming famous Maersk analysis find single features with CoD ≈ $200k per week wey don wait 38 weeks.)

## How e take connect with software engineering

CoD na di metric wey make [DORA lead time](../dora-metrics/) and [flow efficiency](../flow-metrics/) financially clear: lead time × CoD = money (or health) wey burn for queues. Uses:

- **Prioritisation**: rank work by CoD/duration ([WSJF/CD3](../wsjf-and-cd3/)) instead of di loudest stakeholder.
- **Process economics**: 2-week release cadence get expected delay cost of about 1 week × CoD per feature compared with continuous delivery — put price on di batch.
- **Procurement**: NHS procurement cycles of 6–18 months get CoD; to show am change di urgency talk (see [budget impact analysis](../budget-impact-analysis/) for di affordability partner).

## Mistakes wey pipol dey make

- **To assume say CoD linear**: some work get value wey shape like deadline (regulatory dates — infinite CoD after di date, zero before) or value wey dey decay (first-mover windows). Classify di urgency profile before you multiply.
- **CoD for outputs wey nobody want**: delay only cost if di thing get value; rubbish wey delay na free.
- **To count delay and discounting twice**: [discounting](../discounting-and-time-preference/) already put price on time for multi-year horizons; CoD na di within-horizon operational version. Use CoD for weeks/months, NPV shift for years.

## Sources

- Reinertsen DG, *The Principles of Product Development Flow*.
- Black Swan Farming, Cost of Delay. <https://blackswanfarming.com/cost-of-delay/>
- Cost of delay overview. <https://en.wikipedia.org/wiki/Cost_of_delay>
