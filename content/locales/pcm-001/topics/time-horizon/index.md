# Time Horizon

Time horizon na di period wey analysis dey count costs and effects. E must long reach to capture all di meaningful differences between di options wey dem dey compare.

## Why e dey important

If you choose short horizon, you go miss late benefits (prevention) and late costs (maintenance). If you choose horizon wey too long, everytin go drown inside uncertainty. Health technology assessment dey often use **lifetime** horizon for treatment wey affect death; [budget impact analysis](../budget-impact-analysis/) dey use short **1–5 year** horizon on purpose because im question na affordability, no be value. Horizon na modelling choice wey you must declare, and mismatched horizon na old trick to game comparison.

## Di maths

Di horizon na di upper limit of di summation for any evaluation:

```
Net present value = Σ (t = 0 … T) [ (Benefits_t − Costs_t) / (1 + r)^t ]

T = time horizon (years)
r = discount rate (see discounting-and-time-preference.md)
```

Report results with di horizon wey you use, and e beta make you show am for several horizons.

## Example wey we work out

Electronic prescribing system cost £2 million to install and £200,000 every year to run. E dey prevent medication errors wey worth £600,000 per year (cost of treating di harm wey e avoid).

Net benefit by horizon (we no discount, make e clear):

```
Horizon 1 year:  −2,000,000 − 200,000 + 600,000  = −£1,600,000
Horizon 3 years: −2,000,000 + 3 × 400,000        = −£800,000
Horizon 5 years: −2,000,000 + 5 × 400,000        =  £0
Horizon 10 years:−2,000,000 + 10 × 400,000       = +£2,000,000
```

Di system "fail" at any horizon under 5 years and "succeed" at 10. Neither of dem na di true answer; honest report go talk di break-even point and explain di horizon by how long di system go last (how long before you replace am?).

## How e take connect with software engineering

- **Tool evaluation wey dem measure over one sprint** dey miss di learning-curve dip every time (cost dey front) and long-run maintenance (cost dey back). AI coding assistant pilot wey dem measure for week 2 dey capture di peak of novelty, no be steady state.
- **Contract length no be benefit horizon.** One-year SaaS contract fit still be appraised over 5 years if you truly expect renewal — but talk am.
- **Legacy replacement case** suppose run reach di credible end-of-life of di old system, no be one random round number.

## Mistakes wey pipol dey make

- **To shop for horizon**: to pick anyone wey make your option win. Decide di horizon before you compute results.
- **Different horizons for different options** inside di same comparison.
- **Lifetime horizon without discounting or uncertainty analysis** — benefit for year 30 at face value na story. Pair long horizon with [sensitivity analysis](../sensitivity-analysis/).

## Sources

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- Sullivan SD, et al. "Budget Impact Analysis — Principles of Good Practice: Report of the ISPOR 2012 Budget Impact Analysis Good Practice II Task Force." Value in Health 2014;17(1):5–14. <https://pubmed.ncbi.nlm.nih.gov/24438712/>
