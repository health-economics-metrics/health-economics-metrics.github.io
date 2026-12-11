# Digital Endpoints and Biomarkers

Digital biomarker na objective physical or behaviour measure wey sensors collect (walking speed from phone, sleep from wearable, tremor from accelerometer). Digital endpoint na such measure wey dem raise to **trial outcome** — dem use am to show treatment effect. Di promotion from "data wey di device dey emit" to "evidence wey regulator accept" pass through one defined validation ladder.

## Why e dey important

Traditional trial endpoints dey episodic (clinic visits every 3 months) and expensive; digital endpoints dey continuous, ecological (real life, no be clinic performance), and cheap per observation — dem fit shrink trials, detect effects earlier, and enable decentralised studies. Di catch na validation: di accepted framework (FDA-aligned, three pillars) require **verification/analytical validation** (di sensor dey measure di physical quantity accurately), **clinical validation** (di measure reflect di clinical state wey e claim), and demonstrated **meaningful aspect of health** (patients care about wetin e capture). Endpoint without all three na telemetry, no be evidence.

## Di maths

```
Analytical validation: agreement with reference (see wearable-validation.md —
                       MAPE, CCC, Bland-Altman)
Clinical validation:   correlation/discrimination against clinical anchors
                       (known-groups validity, responsiveness to change)
Endpoint economics:
  events detected per patient-year (continuous) vs per-visit sampling
  trial power: continuous measures cut sample size when between-visit
  variance dominates — N ∝ σ²/Δ², and σ² falls with dense sampling
```

## Example wey we work out

Parkinson's trial dey consider walking speed from wrist sensor versus quarterly clinic-rated scores:

```
Clinic endpoint:  4 measurements/patient/year, high day-to-day noise
Digital endpoint: ~200 passive measurements/patient/year

Variance of the annual-change estimate falls ~5× with dense sampling →
detectable effect size at fixed power improves ~√5 ≈ 2.2×, or
equivalently sample size shrinks ~40–60% for the same hypothesis.
At £25,000 per enrolled patient, cutting 200 patients ≈ £5M saved
per trial — the commercial case for the validation investment
(itself perhaps £1–2M) across a sponsor's pipeline.
```

## How e take connect with software engineering

Digital endpoints na data engineering discipline wey wear clinical cloth: **provenance and versioning** (algorithm updates mid-study threaten comparability — di [PCCP](../ai-regulatory-evaluation/) problem for trial form; version-lock and bridge-validate); **missing data design** (wear time gaps dey informative, no be random — see [wearable validation](../wearable-validation/); imputation choices na scientific claims); and **edge/cloud split decisions** wey change which raw signal you fit even recover later. Teams wey treat di measurement pipeline as regulated software from day one — tested, versioned, documented — dey buy dia endpoints credibility cheap; to retrofit validation onto pipeline wey move fast na where digital endpoint programmes dey die.

## Mistakes wey pipol dey make

- **Correlation with clinic as full validation**: to match flawed clinic measure prove inheritance, no be truth; validate against di meaningful health aspect.
- **Regulatory risk of new endpoint**: endpoint wey nobody don use before fit be scientifically superior and still sink submission — engage regulators early (qualification programmes dey exist).
- **Sensor-population mismatch**: validation for young healthy wrists, deployment for elderly patients with tremor and skin pigmentation differences wey di PPG never see.
- **Feature drift**: to retrain di walking algorithm on new data quietly redefine di endpoint mid-study.

## Sources

- Coravos A, Khozin S, Mandl KD. "Developing and adopting safe and effective digital biomarkers to improve patient outcomes." npj Digital Medicine 2019. <https://www.nature.com/articles/s41746-019-0090-4>
- Digital Medicine Society (DiMe), digital endpoints resources. <https://dimesociety.org/>
