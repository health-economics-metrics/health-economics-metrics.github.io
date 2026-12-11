# Avoided Downstream Costs

Avoided downstream costs (cost offsets) na future treatment expenses wey early or beta action prevent, wey you net against di intervention own cost. Offsets na di mechanism wey fit make intervention become *dominant* — cheaper **and** beta — and na also di line wey pipol dey count twice and over-claim pass for health economics.

## Why e dey important

Almost every digital health value proposition get offset claim: "our app prevent admissions," "our alerts prevent deterioration," "our platform avoid duplicate tests." When offsets real, dem change di economics (see di [ICER](../incremental-cost-effectiveness-ratio/) example, where £600k offset make di case). Payers sabi dis — so offset claims dey attract di hardest scrutiny for any appraisal. Di credibility rules below na wetin separate model wey dem fit fund from marketing.

## Di maths

```
Net cost = intervention cost − Σ offsets

A valid offset must be:
  Attributable — causally linked to the intervention (comparator evidence)
  Marginal     — the money actually stops being spent, at marginal not
                 average cost (see marginal-vs-average-cost.md)
  Probability- — weighted by P(the downstream event would have occurred)
  weighted
  Discounted   — future avoided costs at present value
  Unique       — counted once, in one benefit line
```

## Example wey we work out

"Dis migration-risk claim, done well": wound monitoring app for 5,000 post-surgery patients claim say e avoid readmissions wey infection cause.

```
Baseline readmission for infection: 4.0% ; with app (RCT): 3.1%
Attributable events avoided = 5,000 × 0.009 = 45/year
Cost per readmission spell (marginal, this trust): £3,200
Offset = 45 × 3,200 = £144,000/year
App cost = 5,000 × £20 = £100,000/year
Net cost = −£44,000 → genuinely cost-saving, with:
  attribution from an RCT ✓  marginal costing ✓  probability from trial data ✓
```

Di same claim wey dem build on "readmissions cost £5,800 on average, we go prevent plenty" fail all four tests and deserve di rejection e go get.

## How e take connect with software engineering

"Dis migration avoid di future rewrite" na offset claim, and di health economics rules make am honest:

- **Counterfactual cost**: how much di rewrite go actually cost, with wetin evidence?
- **Probability**: how likely dat future be? (No be 100% — products dey die, priorities dey change.)
- **Discounting**: rewrite wey you avoid for year 4 at 3.5–10% discount worth much less than face value.
- **Uniqueness**: no also claim di same avoided rewrite for tech debt line and retention line.

`Offset value = P(future event) × counterfactual cost × discount factor` — write dat line inside di proposal and watch as di estimate become sometin pipol fit debate, wey be di whole point.

## Mistakes wey pipol dey make

- **To count twice** — di same avoided admission wey dem claim as offset, bed days, and QALYs with cost attached.
- **Average-cost offsets** for events wey dia fixed costs dey continue anyway.
- **Hidden 100% probability** on downstream events wey only dey possible.
- **Offsets to oda budgets** wey dem present as savings to di payer wey dem dey ask to pay — see [analysis perspective](../analysis-perspective/).

## Sources

- York Health Economics Consortium glossary: cost offset. <https://yhec.co.uk/glossary/cost-offset/>
- Cohen JT, Neumann PJ, Weinstein MC. NEJM 2008 (offsets rarely exceed costs). <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
