# Patient-Reported Outcomes (PROMs, PREMs, MCID)

PROMs na standard instruments where patients report dia own health status (symptoms, function, quality of life); PREMs capture di care *experience*. Di **MCID** — minimal clinically important difference — na di smallest score change wey patients actually feel as beneficial: di bar wey any claimed improvement must pass.

## Why e dey important

PROMs na di main efficacy currency for digital health: apps hardly move death rate, but dem fit move validated symptom scores in way pipol go believe. Di instruments wey matter few and standard — **PHQ-9** (depression, 0–27; severity bands at 5/10/15/20), **GAD-7** (anxiety, 0–21; bands at 5/10/15), **EQ-5D** (utility for [QALYs](../quality-adjusted-life-year/)) — and regulators, HTA bodies, and payers accept dem exactly because dem fit compare across products and trials. MCID na di honesty gate: PHQ-9 MCID ≈ 5 points, GAD-7 ≈ 4, EQ-5D index commonly ~0.03–0.08 — statistically significant 1.5-point PHQ-9 change on large sample *real but clinically meaningless*, and evidence reviewer go talk am.

## Di maths

```
PROM scoring: instrument-specific sums (e.g., PHQ-9 = Σ 9 items × 0–3)

MCID estimation:
  anchor-based:      score change among patients who report "somewhat better"
  distribution-based: ≈ 0.5 × SD of baseline scores (rough heuristic)

Response rate framing (for trials and dossiers):
  responder = patient improving ≥ MCID (or ≥50% for PHQ-9 convention)
  NNT = 1 / (responder rate_treatment − responder rate_control)
  — see number-needed-to-treat.md
```

## Example wey we work out

Depression support app, RCT vs waiting list, 12 weeks:

```
PHQ-9 change: app −6.2 points, control −2.1 → adjusted difference −4.1
MCID check: 4.1 < 5 → mean difference below MCID; report responders instead:
  responders (≥5-point drop): app 48%, control 22% → ARR 26%
  NNT = 1/0.26 ≈ 4 — four users treated per additional clinical response

Economic bridge: responders' EQ-5D gain 0.06 sustained 6 months
  = 0.03 QALYs; per 1,000 users: 260 extra responders × 0.03 = 7.8 QALYs
  ≈ £156,000–£234,000 of health value at NICE thresholds
```

Di responder/NNT framing survive review where di mean difference below MCID for dem dismiss.

## How e take connect with software engineering

PROMs na data collection problem wey software dey uniquely placed to solve: in-app instruments get completion rates and longitudinal density wey paper never reach, e turn normal product telemetry into HTA-grade evidence ([EQ-5D](../eq-5d/) na five screens). Engineering rules: use di validated instrument *word for word* (to reword am invalidate am — licensing apply); schedule measurement by protocol, no be by engagement convenience (to measure only active users na survivorship bias — see [retention](../retention-and-churn/)); and version-lock instrument data like any schema — change of wording mid-study na data corruption. PREMs map to CSAT/NPS-style instruments, and di same lesson apply: standard beta pass homemade anywhere di audience na payer. For instrument wey specific to work productivity, see [WPAI](../work-productivity-and-activity-impairment/).

## Mistakes wey pipol dey make

- **Statistical significance below MCID** wey dem present as clinical benefit — di field most common blow-up.
- **Regression to di mean**: users dey enrol at di peak of symptoms; single-arm before/after dey overstate well well — comparators no dey negotiable.
- **Instrument shopping**: to run PHQ-9, GAD-7, and WHO-5, den report whichever move — pre-register di primary one.
- **Digital consent survey pressure**: to nudge users toward answers wey favour you dey spoil di instrument (and reviewers sabi di base rates).

## Sources

- MCID estimation review (EQ-5D). <https://pmc.ncbi.nlm.nih.gov/articles/PMC10526144/>
- PROMs vs PREMs primer. <https://www.forcetherapeutics.com/blog/whats-the-difference-between-pros-proms-pro-pms-and-prems>
- Kroenke K, et al. PHQ-9 validation literature. <https://pubmed.ncbi.nlm.nih.gov/11556941/>
