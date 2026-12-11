# Return on Investment (ROI)

ROI na di ratio of net gain to di money wey you invest. Na di metric wey engineering and finance already share — health economics add di discipline wey make ROI claim survive scrutiny: declared perspective, comparator, horizon, and benefit categories.

## Why e dey important

ROI na di common language of budget holders, and public health too dey use am: di famous Masters et al. review find **median ROI of 14.3:1** for public health interventions (every £1 return ~£14 to di wider economy and health system) — number wey pipol dey use well well to argue for prevention spending. But dat 14:1 na *societal, long-horizon* figure; hospital CFO ROI na payer perspective and 1–3 years. Most ROI fights na actually fights about perspective wey nobody declare.

## Di maths

```
ROI = (Benefits − Costs) / Costs      (often × 100%)

Payback period = Costs / annual net benefit
```

ROI claim no complete without four declarations:

1. **Perspective** — whose benefits count? (see [analysis perspective](../analysis-perspective/))
2. **Comparator** — versus wetin alternative? (see [opportunity cost](../opportunity-cost/))
3. **Horizon** — over how long, and [discounted](../discounting-and-time-preference/)?
4. **Benefit class** — cash-releasing, capacity, or qualitative? (see [cash-releasing vs non-cash-releasing](../savings-wey-dey-release-cash-vs-di-ones-wey-no-dey-release-am/))

## Example wey we work out

E-rostering system, cost £500,000 over 3 years.

```
Cash-releasing:  agency shift reduction        £450,000
Capacity:        ward-manager admin time freed £600,000 (valued, not banked)
Qualitative:     staff satisfaction, safety    not monetized

Strict financial ROI  = (450,000 − 500,000)/500,000 = −10%
Economic ROI          = (1,050,000 − 500,000)/500,000 = +110%
```

Both numbers true. Vendor wey quote "+110% ROI" give CFO wey fit bank only £450k go lose trust; to present both, with label, go win am. Di same split dey protect internal champion when finance audit di benefits two years later.

## How e take connect with software engineering

Every tooling proposal get ROI slide; almost none dey declare di four parameters. Di most common failure na to mix categories: capacity gains (developer minutes) wey dem present as financial return. Structure AI/platform ROI like di worked example above — cash line, capacity line, qualitative line — and add [sensitivity analysis](../sensitivity-analysis/) on di soft numbers. For di P&amp;L reality check on AI ROI specifically, see [AI return on investment](../ai-return-on-investment/).

## Mistakes wey pipol dey make

- **Perspective laundering**: societal benefits over ten years wey dem quote give budget holder wey get 12-month horizon.
- **Gross instead of net**: "e return £3M" on £2M spend na 50% ROI, no be 300%.
- **Ratio maximisation**: tiny denominators dey produce spectacular ROIs for small small investments; rank portfolios by NPV or [net monetary benefit](../net-monetary-benefit/), use ROI as screen.
- **No benefits audit**: forecast ROI without [benefits realization](../benefits-realisation/) tracking na promise, no be result.

## Sources

- Masters R, et al. "Return on investment of public health interventions: a systematic review." J Epidemiol Community Health 2017. <https://pmc.ncbi.nlm.nih.gov/articles/PMC5537512/>
- HM Treasury Green Book. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
