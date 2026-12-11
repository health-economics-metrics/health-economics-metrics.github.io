# Cost-Utility Analysis (CUA)

CUA na cost-effectiveness analysis with **generic, preference-weighted outcome** — almost always di [QALY](../quality-adjusted-life-year/) (or [DALY](../disability-adjusted-life-year/) averted). Because di outcome unit universal, CUA fit compare interventions across diseases wey totally different.

## Why e dey important

National health service must choose between cancer drug, mental health app, and surgical robot from one budget. Natural units no fit compare dem; QALYs fit. So CUA na di reference case method for NICE and most HTA bodies: im output — cost per QALY, judged against [threshold](../willingness-to-pay-thresholds/) — na di nearest thing wey health policy get to universal exchange rate. If you want make dem fund your software *instead of anoda tin*, CUA na di arena.

## Di maths

```
ICUR = ΔCost / ΔQALYs      (the ICER with QALYs as the effect unit)

ΔQALYs = Σ (duration_i × utility_i)_new − Σ (duration_i × utility_i)_old
```

Utilities from validated instruments ([EQ-5D](../eq-5d/)); costs and QALYs both [discounted](../discounting-and-time-preference/) at 3.5% (NICE reference case); uncertainty through [PSA](../probabilistic-sensitivity-analysis/).

## Example wey we work out

CBT app for moderate anxiety vs waiting list for face-to-face therapy, per patient:

```
Costs:  app licence + support        £250
        therapy displaced            −£680   (40% of users no longer need it)
        ΔC = 250 − 680 = −£430 (saves money)

QALYs:  6 months at utility 0.76 instead of 0.68 while waiting
        ΔE = 0.5 × (0.76 − 0.68) = +0.04 QALYs
```

ΔC &lt; 0 and ΔE &gt; 0: di app **dominate** — beta and cheaper, no need ratio. If di therapy-displacement assumption for be only 10%, ΔC = 250 − 170 = +£80, and ICUR = 80 / 0.04 = **£2,000/QALY** — still far below £20,000. Di case still survive even when you cut di key assumption sharp: na so strong CUA look (and di [tornado diagram](../sensitivity-analysis/) prove am).

## How e take connect with software engineering

CUA deep idea — *one composite, preference-weighted unit to compare tins wey no be di same* — na di pattern to compare different engineering investments (security vs developer experience vs reliability). Di honest options na either composite unit wey you fit defend (rare) or clear [cost-consequence table](../cost-consequence-analysis/) (common). Wetin CUA dey warn against na fake composite: weighted "impact score" wey dem tune di weights after to make di option wey dem like win. Health economics spend decades to standardise utility elicitation exactly so dat weights come before comparison.

## Mistakes wey pipol dey make

- **Utility gains wey dey below di instrument sensitivity** (see minimal clinically important difference for [patient-reported outcomes](../patient-reported-outcomes/)) — tiny ΔE times large population na classic laundering trick.
- **To leave comparator care displacement comot** — di biggest cost term for digital products na often wetin dem replace.
- **To map scores wey no be preference-based go utilities** with crosswalks wey nobody validate.

## Sources

- York Health Economics Consortium glossary: cost-utility analysis. <https://yhec.co.uk/glossary/cost-utility-analysis/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
