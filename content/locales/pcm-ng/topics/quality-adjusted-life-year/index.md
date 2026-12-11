# Quality-Adjusted Life Year (QALY)

QALY na one year of life wey pesin live with perfect health. E combine *how long* pipol dey live with *how well* dem dey live, so one year of poor health count less pass one QALY — e make health interventions wey totally different comparable for one single scale.

## Why e dey important

QALY na di common currency of health technology assessment. NICE (England) dey value health gain at **£20,000–£30,000 per QALY**: intervention wey buy QALY cheaper pass dat threshold dey normally recommended; one wey buy dem dear dey normally rejected. Dis one number na how national health service dey compare cancer drug, hip replacement, and triage app for di same axis. If your software fit claim QALYs for true — by preventing pesin condition from getting worse, speeding up treatment, or improving safety — you fit price im health value with di same currency as medicine itself.

## Di maths

```
QALYs = Σ_i (duration_i × utility_i)

duration_i = years spent in health state i
utility_i  = quality weight of state i, anchored at 1 = perfect health, 0 = dead
             (negative values allowed for states worse than death)
```

Utility weights dey come from validated instruments, most times [EQ-5D](../eq-5d/). QALY *gain* from intervention na di difference between di QALY streams with am and without am, [discounted](../discounting-and-time-preference/) at 3.5% per year for NICE reference case.

## Example wey we work out

Patient dey wait for heart treatment for state wey get utility 0.6. Treatment go restore am to utility 0.85.

- **Treat now**: 1 year at 0.85 = 0.85 QALYs dis year.
- **Treat after 6 months delay**: 0.5 × 0.6 + 0.5 × 0.85 = 0.725 QALYs.
- **QALY loss per patient from di delay**: 0.85 − 0.725 = **0.125 QALYs**.

Put am for money at NICE threshold: 0.125 × £20,000–£30,000 = **£2,500–£3,750 health value wey lose per patient per 6-month delay**. If software wey speed up di pathway comot dat delay for 400 patients per year, di health value na 50 QALYs ≈ **£1.0–£1.5 million per year** — before you even count any operational savings.

## How e take connect with software engineering

- **Faster pathways = QALYs come early.** Anytin wey shorten [referral to treatment](../referral-to-treatment/) dey turn di disutility of waiting time into health gain, valued like above.
- **Safety = QALYs wey you preserve.** Medication errors and missed diagnoses wey you prevent na QALY losses wey you avoid.
- **QALY na also template for metric design**: combination of quantity × quality, with quality weights wey dem collect from standard instrument. "Quality-adjusted engineer year" (time × DevEx survey weight) na di same construction — see [SPACE and DevEx](../space-and-devex/).
- To turn QALYs into money for business case, use [net monetary benefit](../net-monetary-benefit/); to turn dem into decision, use [willingness-to-pay thresholds](../willingness-to-pay-thresholds/).

## Mistakes wey pipol dey make

- **To cook up utility weights.** Weights must come from validated instruments (EQ-5D) and published value sets, no be from feeling.
- **To claim QALYs without causal pathway.** "Our app improve wellbeing" no be QALY claim; "e comot X weeks of waiting for state with utility 0.6" na claim.
- **To count twice**: to claim both di QALY gain and di cost savings from di same deterioration wey you avoid need care to make sure say dem truly dey separate.
- **Equity blind spots**: QALYs dey value one extra year of life based on baseline utility, wey fit disadvantage pipol with disabilities — na why ICER (US) also dey report evLYG (see [life-years gained](../life-years-gained/)).

## Sources

- NICE glossary: QALY. <https://www.nice.org.uk/glossary?letter=q>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- ICER, "Cost-Effectiveness, the QALY, and the evLYG." <https://icer.org/our-approach/methods-process/cost-effectiveness-the-qaly-and-the-evlyg/>
