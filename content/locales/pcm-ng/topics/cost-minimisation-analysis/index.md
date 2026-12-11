# Cost-Minimisation Analysis (CMA)

CMA dey compare costs only, and pick di cheapest option — e legitimate *only* when dem don demonstrate say di outcomes of di alternatives equivalent.

## Why e dey important

CMA na di simplest analysis and di one wey pipol dey abuse pass. Di equivalence claim dey do all di work: if outcomes truly no differ (biosimilar vs im originator; two suppliers of di same service wey meet di same specification), den cost na di only question and CMA correct. Di rigour dey for *proving* equivalence first — usually through non-inferiority study with margin wey dem set before — na exactly di step wey buyers dey usually skip.

## Di maths

```
Given evidence that Effect_A ≈ Effect_B (within a pre-specified margin δ):
Choose min(Cost_A, Cost_B)

Costs measured from the same perspective, over the same horizon,
including switching/transition costs.
```

If you no fit show evidence of equivalence, CMA no valid — use [CEA](../cost-effectiveness-analysis/)/[CUA](../cost-utility-analysis/) instead.

## Example wey we work out

Trust dey choose between two video consultation platforms. 3-month parallel pilot show completion rates 94.1% vs 93.8%, patient satisfaction 4.4 vs 4.4 — differences dey inside di δ of 2 percentage points wey dem agree before. Outcomes: equivalent. Costs over 3 years:

```
                     Platform A     Platform B
Licences             £360,000       £210,000
Integration          £80,000        £150,000
Training/support     £60,000        £90,000
Total                £500,000       £450,000
```

Platform B win by £50,000 — *including* im higher integration cost. Without di pilot, di equivalence claim for rest on vendor brochures, and 1-point difference in completion rate (≈ thousands of failed consultations per year) for swallow £50,000 finish.

## How e take connect with software engineering

CMA na di formal shape of commodity procurement: two CI providers wey meet di same SLOs, two object stores with di same durability spec. Di health economics lesson na di *order of operations*: first show evidence of equivalence (benchmark against your workload, pilot against your SLOs, with margin wey una agree before), then compare total costs including migration. "Dem basically di same, B cheaper" without di first step na how orgs dey buy di tool wey 10% cheaper and 40% worse. Corollary: when vendor dey argue price, make dem agree to equivalence — e dey bind for di oda direction too.

## Mistakes wey pipol dey make

- **To assume equivalence** — di main sin; to no get evidence of difference no be evidence of equivalence (pilots wey no get enough power dey "show" equivalence for free).
- **To leave switching costs comot** — migration, retraining, and parallel running belong for di cost side.
- **Equivalence on wrong outcomes**: equivalent on di metric wey you measure, different on one wey matter (accessibility, tail latency, data egress).

## Sources

- York Health Economics Consortium glossary: cost-minimization analysis. <https://yhec.co.uk/glossary/cost-minimisation-analysis/>
- Briggs AH, O'Brien BJ. "The death of cost-minimization analysis?" Health Economics 2001. <https://pubmed.ncbi.nlm.nih.gov/11288052/>
