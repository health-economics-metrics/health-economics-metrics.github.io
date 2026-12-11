# Earlier Intervention

If saved capacity let practitioner review diagnostic backlogs quicker, patients go move from waiting list to active treatment faster — and to treat early usually cheaper and beta pass to treat late, because condition wey nobody treat dey progress.

## Why e dey important

Disease progression na di compound interest of health care. Patient wey dey wait with untreated condition no dey steady state: cancer dey move stage, heart failure dey get worse, mild depression dey become severe. To intervene early therefore give double benefit — **beta outcomes** (more QALYs, treated from healthier starting point) and often **lower treatment costs** (early-stage treatment no heavy like late-stage rescue). Na dis mechanism raise "faster pathways" from operational nice-to-have to clinical and economic must — and na di deep reason why [cost of delay](../cost-of-delay/) apply to clinical software.

## Di maths

```
Value of earlier intervention (per patient) =
    [Cost_late − Cost_early]                       (treatment-cost offset)
  + [QALYs_early − QALYs_late] × λ                 (health gain × threshold)
  × P(progression during the delay)                 (probability weighting)
```

Di probability weighting dey essential: no be every patient wey dey wait dey progress. Model di transition probability per unit time (from natural history data), no be di worst case. Then discount: costs wey you avoid many years ahead worth less today ([discounting](../discounting-and-time-preference/)) — and notice say most early intervention dey cost-*effective*, no be cost-*saving* (see [prevention economics](../prevention-economics/)).

## Example wey we work out

Backlog of diabetic retinopathy screening: 4,000 patients, 6 months behind. AI-assisted grading triple throughput and clear di queue in 8 weeks. Natural history: about 2% of waiting patients per year progress to sight-threatening stages while dem never review dem.

```
Progression events avoided by ~4 months' acceleration:
  4,000 × 2% × (4/12) ≈ 27 patients

Per avoided progression:
  treatment offset (intravitreal therapy vs laser) ≈ £4,000
  QALY gain (vision preserved) ≈ 0.8 QALYs × £20,000 = £16,000

Value ≈ 27 × (4,000 + 16,000) ≈ £540,000 — from one backlog cleared once,
before counting the permanent throughput gain.
```

## How e take connect with software engineering

Two transfers. First, di obvious one: software wey speed up diagnostic and treatment pathways (triage, AI grading, results routing) dey turn to money through exactly dis model — and di model tell you which pathway to speed up: di one with di steepest progression curve, no be di longest queue. Second, di engineering mirror: **defects dey progress too**. Bug wey you catch for design cost one conversation; for production e cost incident; di "shift-left" cost curve (10–100× by stage) na progression model, and di honest version carry di same warning — early detection usually cost-effective, no be free money, because reviews and tests get real costs and most issues wey you catch for never progress.

## Mistakes wey pipol dey make

- **To assume worst-case progression for everybody** — di probability weighting na di difference between analysis and advocacy.
- **Lead-time bias**: to find disease early without changing outcomes dey look like benefit but e no be; di claim na earlier *effective intervention*, no be earlier detection alone (see [screening economics](../screening-economics/)).
- **To count twice** with waiting list and RTT claims wey dem build on di same speed-up — one pathway improvement, one set of benefits, allocate once.

## Sources

- Cohen JT, Neumann PJ, Weinstein MC. "Does preventive care save money?" NEJM 2008. <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
- NHS England, diabetic eye screening programme. <https://www.gov.uk/topic/population-screening-programmes/diabetic-eye>
