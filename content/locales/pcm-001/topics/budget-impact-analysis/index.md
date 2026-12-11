# Budget Impact Analysis (BIA)

BIA dey estimate wetin adopting intervention go do to one particular payer **budget** over di next 1–5 years. E answer *affordability*; cost-effectiveness answer *value*. Technology fit be excellent value and still no dey affordable — or affordable and poor value. Serious appraisals need both.

## Why e dey important

Di finance director question no be ever "wetin be di ICER?" — na "wetin dis go do to next year budget?" ISPOR good-practice guidance (di field standard) specify: di payer own perspective, 1–5 year horizon, *undiscounted* yearly cash flows, realistic uptake curves, and scenario (no be probabilistic) uncertainty. NICE require budget impact information together with cost-effectiveness; product with national budget impact above ~£20M per year for England go trigger commercial negotiation no matter im ICER.

## Di maths

```
BI_year_t = Cost_scenario_with_new(t) − Cost_scenario_current(t)

Cost_scenario(t) = Σ over patient groups:
   eligible population(t) × uptake(t) × net cost per patient(t)

net cost per patient = intervention cost − displaced care cost + induced care cost
```

Key modelling choices: growth of eligible population, uptake curve (adoption no dey ever instant), wetin di new option displace, and any demand wey e *induce* (easier access → more users).

## Example wey we work out

Payer wey cover 2M pipol dey consider digital therapeutic at £300 per patient per year; 1.5% of members eligible (30,000); uptake 20% → 40% → 60% over 3 years; each user displace £120 per year of oda care.

```
Net cost per user = 300 − 120 = £180

Year 1: 30,000 × 0.20 × 180 = £1.08M
Year 2: 30,000 × 0.40 × 180 = £2.16M
Year 3: 30,000 × 0.60 × 180 = £3.24M
```

Even if di product ICER na stellar £8,000/QALY, di payer must find £3.24M of *new money* by year 3 — di displaced £120 scatter thin across oda budget lines and e no go come out as cash (see [cash-releasing vs non-cash-releasing](../savings-wey-dey-release-cash-vs-di-ones-wey-no-dey-release-am/)). Na why value per unit and affordability na separate hurdles.

## How e take connect with software engineering

BIA na exactly di CFO-facing complement to per-seat ROI claim: "e cost-effective per developer, but we fit afford rollout for whole org dis fiscal year?" Model licence tiers, adoption S-curve, displaced tooling spend wey only release cash when old contracts actually end, and induced usage (cheaper CI → more CI). To present 3-year budget impact table together with di ROI na wetin make enterprise tooling proposal credible to finance. To split published budget impact total across sites, cohorts, or financial years — and make di parts reconcile exactly to di published figure — na exactly [exact-cents cost allocation](../exact-cents-cost-allocation/); to add di many line items wey feed di total in di first place na [currency-safe cost rollup](../currency-safe-cost-rollup/).

## Mistakes wey pipol dey make

- **Instant uptake fantasy**: year-1 impact wey dem compute at steady-state adoption.
- **To count displaced cost as cash** when na scattered capacity.
- **To ignore induced demand** — better access dey grow di usage of di eligible population.
- **To confuse BIA and CEA horizons/discounting**: BIA na short-horizon, undiscounted, payer-specific by design.

## Sources

- Sullivan SD, et al. ISPOR BIA Good Practice II Task Force. Value in Health 2014;17(1):5–14. <https://pubmed.ncbi.nlm.nih.gov/24438712/>
- ISPOR good practices: budget impact analysis. <https://www.ispor.org/heor-resources/good-practices/article/principles-of-good-practice-for-budget-impact-analysis-ii>
