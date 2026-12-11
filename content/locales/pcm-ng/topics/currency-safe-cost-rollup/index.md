# Currency-Safe Cost Rollup

To add many money line items — monthly invoices, per-site costs, multi-year budget impact figures — with ordinary binary floating point (`f64`) numbers dey pile up small representation errors, because most decimal fractions ($1,234.56, for example) no fit be represented exactly in binary floating point. Each error tiny, but big model wey add hundreds or thousands of line items over several years fit drift by fractions of a cent — and di drift depend on di *order* di additions happen, wey make am impossible to reproduce. Currency rollup wey dem do with exact decimal (or integer minor unit) arithmetic dey add exactly, e match how accounting systems and double-entry ledgers must reconcile to di cent.

## Why e dey important

Dis na well-documented, foundation class of software bug: Goldberg 1991 ACM Computing Surveys paper "What Every Computer Scientist Should Know About Floating-Point Arithmetic" na di standard reference for exactly why binary floating point no fit represent most decimal money values exactly, and why adding many of dem dey compound di error. Health economics and NHS finance models dey regularly add many years and many cost categories — [total cost of ownership](../total-cost-of-ownership/) and [budget impact analysis](../budget-impact-analysis/) both dey gather large numbers of `f64` cost line items over multi-year horizons. When model must reconcile to di cent — audit wey recompute di total by hand must get *exactly di same* figure — di arithmetic itself must be exact decimal, no be floating point.

## Di maths

```
Naive rollup:              total = Σ f64(line_item_i)         — order-dependent drift
Currency-safe rollup:      total = Σ Decimal(line_item_i)      — exact, reproducible

Applying a percentage adjustment (e.g. a contingency buffer):
  adjusted = total × multiplier                — exact Decimal result, may carry
                                                  more decimal places than the
                                                  currency's minor-unit exponent
  rounded  = round(adjusted, currency_exponent, rounding_rule)  — the rounding rule
                                                  (half-up vs half-even/banker's
                                                  rounding) must be stated explicitly
```

Notice di two-step discipline: to multiply exact `Decimal` amount by multiplier fit produce more decimal places pass wetin di currency actually use (three decimal places from two-decimal-place amount times two-decimal-place multiplier, for example) — dat middle precision no dey *automatically* rounded away; only clear rounding step, with rounding rule wey you state, dey bring am down to di currency real minor unit exponent.

## Example wey we work out

Twelve identical monthly invoices of $1,234.56 each, added with exact decimal arithmetic: $1,234.56 × 12 = **$14,814.72**, exactly. Compare dis with adding di `f64` literal `1234.56` twelve times in IEEE-754 double precision, wey fit drift by fractions of a cent depending on order of addition — real, documented bug class, no be problem for model wey dem build on exact decimal `Money` arithmetic.

Now apply standard budget impact contingency buffer of 5% (1.05× multiplier) to dat $14,814.72 total: $14,814.72 × 1.05 = $15,555.456 — three decimal places, because di multiplication exact and no dey automatically rounded to di currency two decimal places. To round am clearly to 2 decimal places using banker's rounding (half-even) give exactly **$15,555.46**.

## How e take connect with software engineering

Dis na di direct, foundation lesson behind "financial software dey use `Decimal`, no be `float`" — e connect clearly to dis repo [total cost of ownership](../total-cost-of-ownership/) and [budget impact analysis](../budget-impact-analysis/) modules, wey both currently dey add plain floating point costs; di correctness argument here no demand say make you move dose models immediately, but e state precisely *when* system must reconcile to di cent and so must not use binary floating point for im money arithmetic. See also [exact-cents cost allocation](../exact-cents-cost-allocation/) for di companion problem of splitting (instead of adding) totals without losing cents.

## Mistakes wey pipol dey make

- **To convert to `float` in di middle of di chain**: to pull money value comot into floating point number halfway through calculation (some `Money` libraries even name dis conversion method sometin like "lossy" as clear warning) quietly throw away di exactness guarantee for every calculation after dat point.
- **"Decimal too slow to bother with"**: to dismiss exact decimal arithmetic as unnecessary overhead when correctness and auditability — no be raw throughput — na wetin matter for financial reporting.
- **To apply contingency percentage without stating di rounding rule**: round half-up versus half-even (banker's rounding) fit change di final cent; di rounding convention itself must be stated, auditable choice — see [cost-benefit analysis](../cost-benefit-analysis/) for di HM Treasury Green Book guidance on contingency and optimism-bias adjustments, wey be exactly di kind figure wey dem apply dis rounding step to.

## Sources

- Fowler M. "Patterns of Enterprise Application Architecture." Addison-Wesley, 2002 — the `Money` pattern.
- Goldberg D. "What Every Computer Scientist Should Know About Floating-Point Arithmetic." ACM Computing Surveys, 1991.
- HM Treasury, The Green Book — optimism-bias and contingency guidance for budget-impact modelling. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
