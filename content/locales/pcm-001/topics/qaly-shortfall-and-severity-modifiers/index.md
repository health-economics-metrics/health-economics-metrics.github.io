# QALY Shortfall and Severity Modifiers

QALY shortfall dey measure how much future health disease dey take comot from patients compared to di general population. NICE dey use am apply **severity modifiers**: di sicker di population, di more each QALY wey dem gain worth — up to 1.7× di standard threshold.

## Why e dey important

Since NICE 2022 manual, severity na clear multiplier on di value of health gains, e don replace di old end-of-life premium. Dem dey judge technology for severe condition against effective threshold of up to ~£51,000/QALY instead of £30,000. If your software dey serve population wey affected severely (advanced heart failure, severe mental illness), di severity modifier fit be di difference between economic case wey dem fit fund and one wey dem no fit — and you need shortfall maths to claim am.

## Di maths

Two measures, wey dem compute over remaining lifetime with current standard of care:

```
Absolute shortfall     = QALYs_general_population − QALYs_with_condition
Proportional shortfall = Absolute shortfall / QALYs_general_population
```

NICE 2022 weights (di one wey give higher weight dey apply):

```
Weight ×1.0: absolute < 12 and proportional < 0.85
Weight ×1.2: absolute ≥ 12 or proportional ≥ 0.85
Weight ×1.7: absolute ≥ 18 or proportional ≥ 0.95
```

Di weight dey multiply ΔE (or di threshold, e be di same): effective λ become £24k–£36k at ×1.2 and £34k–£51k at ×1.7.

## Example wey we work out

Patients with aggressive condition, average age 60. General population at 60 dey expect 14.2 discounted QALYs; with di condition under current care, 2.1.

```
Absolute shortfall     = 14.2 − 2.1 = 12.1  (≥ 12 → qualifies for ×1.2)
Proportional shortfall = 12.1 / 14.2 = 0.852 (≥ 0.85 → also ×1.2)
```

Your monitoring platform ICER na £26,000/QALY — e pass di standard £20k–£30k middle point judgement, borderline. With ×1.2 weight: effective ICER = 26,000 / 1.2 ≈ **£21,700/QALY** — comfortably fit fund. Di shortfall calculation just move di decision.

## How e take connect with software engineering

Severity weighting na formal version of sometin engineering orgs dey do by instinct: spend more per unit improvement on di worst-off systems. Di pattern wey transfer — compute each service "SLO shortfall" (how far e dey run below im expected healthy baseline, absolute and proportional), and weight remediation value according to am. E dey justify, with arithmetic instead of argument, why di legacy system wey dey burn dey get more investment per hour saved pass healthy one. E also carry di same governance lesson: publish di weights *before* di prioritisation meeting, or every team go claim severity.

## Mistakes wey pipol dey make

- **To compute shortfall against wrong baseline**: dem dey measure am under *current standard of care*, no be untreated natural history.
- **Age sensitivity**: shortfall depend heavily on population age (younger patients get more QALYs to lose → higher absolute shortfall); use di age distribution of di population wey you really dey treat.
- **To assume di modifier apply elsewhere** — na NICE (England) mechanism; oda HTA bodies dey handle severity differently (or dem no handle am at all).

## Sources

- Analysis of NICE severity modifier decisions, Value in Health 2024. <https://www.sciencedirect.com/science/article/pii/S1098301524000858>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- Mtech Access, NICE HTA decision modifiers explainer. <https://mtechaccess.co.uk/nice-hta-decision-modifier/>
