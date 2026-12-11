# EQ-5D

EQ-5D na EuroQol group standard questionnaire to measure health-related quality of life. Na di instrument wey dey produce di utility weights inside most [QALY](../quality-adjusted-life-year/) calculations — NICE reference case call am di preferred measure for adults.

## Why e dey important

Any digital health product wey wan claim QALYs need utilities from validated instrument, and EQ-5D na di default for UK and plenty part of Europe. E short enough to put inside app (5 questions + one visual scale), so software products fit collect outcome data of HTA grade as side effect of normal use — na structural advantage over drugs, wey need dedicated studies.

## Di maths

EQ-5D-5L dey ask one question for each of **5 dimensions** — mobility, self-care, usual activities, pain/discomfort, anxiety/depression — each get **5 levels** of answer (no problems … extreme problems), plus 0–100 visual analogue scale (EQ VAS).

```
Health state = 5-digit profile, e.g. "21221"
Utility index = value_set(profile)

The value set is country-specific, derived from time-trade-off /
discrete-choice surveys of the general public. Anchors: 1 = full health,
0 = dead; states worse than death are negative (UK 3L set floor: −0.594).
```

QALY maths den go continue as `duration × utility`.

## Example wey we work out

Musculoskeletal rehab app measure EQ-5D-5L at onboarding and at 6 months for 1,000 users wey complete.

```
Mean utility at baseline:  0.62
Mean utility at 6 months:  0.71
Gain sustained (assume) 1 year: (0.71 − 0.62) × 1.0 = 0.09 QALYs per user
```

Against control group change of 0.03 (natural recovery), di gain wey you fit attribute na 0.06 QALYs per user. Put am for money at £20,000–£30,000/QALY: **£1,200–£1,800 health value per user wey complete** — na di number wey anchor di app price negotiation with payer. (Minimal clinically important differences for EQ-5D index dey commonly for di 0.03–0.08 range, so 0.06 make sense but e must pass di control comparison; see [patient-reported outcomes](../patient-reported-outcomes/).)

## How e take connect with software engineering

- **Instrument am.** EQ-5D at signup and at follow-up times na few screens of UI; di payoff na evidence of HTA grade. Get licence from EuroQol (e compulsory, free for some uses).
- **Use di correct value set** for di country where you deploy am — di same answers get different score for UK vs Germany vs Japan.
- **Design lesson**: EQ-5D show how small standard survey plus published scoring function fit give comparable single index. Na di pattern for any developer experience index wey get credibility too — standard instrument, published weights, no be vibes. See [SPACE and DevEx](../space-and-devex/).

## Mistakes wey pipol dey make

- **Before/after without comparator** — regression to di mean and natural recovery dey blow simple-minded gains.
- **Survivorship bias**: to measure only users wey still dey engaged (see [retention and churn](../retention-and-churn/)).
- **To mix 3L and 5L versions or value sets** across studies — di numbers dey different systematically.
- **Ceiling effects** for pipol wey dey mildly affected: many users score near 1.0 at baseline, e no leave room to show gain.
- **To take value set as if e justify imself**: di utility numbers wey value set return na from public surveys dem collect am with time trade-off (or related choice-based method) — see [Time Trade-Off (TTO) Utility Elicitation](../time-trade-off-tto-utility-elicitation/) to know how.

## Sources

- EuroQol: EQ-5D-5L. <https://euroqol.org/information-and-support/euroqol-instruments/eq-5d-5l/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
