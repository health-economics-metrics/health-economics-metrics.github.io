# Exact-Cents Cost Allocation

To split total money — shared grant, infrastructure bill, budget impact figure — among several recipients with simple percentage arithmetic dey regularly produce parts wey no add back to di original total. Exact-cents allocation na di fix: integer/decimal method, wey dey work in minor currency units (cents), wey guarantee say di parts add to *exactly* di whole, no matter how e divide uneven. Any software engineer wey must reconcile split total to di cent — payroll, grant disbursement, shared service chargeback — need dis pattern, no be floating point percentages.

## Why e dey important

Dis na named, foundation pattern for enterprise software engineering: Martin Fowler *Patterns of Enterprise Application Architecture* (2002) document `Money` and `Allocate` exactly because "split $100 three ways" na problem wey simple-minded code dey get wrong all di time, and dey get am wrong quietly — di error only show when pesin reconcile di books and find say di parts short one cent (or pass) di total. For health economics and NHS finance work dis one no be academic: budget impact totals dey split across sites, years, or directorates; shared infrastructure and licensing costs dey shared across departments by headcount or activity share. Every one of dose splits must reconcile exactly, because finance director wey dem give parts wey no add reach total go stop to trust di whole model.

## Di maths

```
Naive (broken) method:
  part_i = round(total × share_i / Σ shares)     — rounds each part independently

Exact method (largest remainder / "largest remainder allocation"):
  1. base_i = floor(total_minor_units × share_i / Σ shares)   — whole minor units (cents) only
  2. remainder = total_minor_units − Σ base_i                  — leftover cents, always < number of recipients
  3. distribute 1 extra minor unit each to the `remainder` recipients with the
     largest fractional remainder from step 1, until the leftover is exhausted

Result: Σ part_i == total, always, by construction.
```

Di exact method no dey ever round one part alone — e dey round di *whole allocation* as one operation, wey be wetin make di sum rule hold.

## Example wey we work out

Split $100.00 three equal ways (`shares = [1, 1, 1]`).

Simple method: $100.00 ÷ 3 = $33.333…, round each alone to di nearest cent give $33.33 for each recipient. Add am: $33.33 × 3 = $99.99 — one cent don vanish, and no single line item "wrong" enough for you to spot am by eye.

Exact method: `base` = $33.33 for all three (9,999 minor units total from `floor(10,000 / 3) = 3,333` cents each), e leave remainder of 1 cent (10,000 − 9,999). Dat single leftover cent go to whichever recipient get di biggest fractional remainder for di division — which specific recipient na internal tie-break detail, no be sometin caller suppose depend on. Two recipients end up with $33.33 and one with $33.34, and di three parts add exactly to $100.00.

Dis na exactly di arithmetic wey [budget impact analysis](../budget-impact-analysis/) need whenever total budget impact figure must be split across sites, cohorts, or financial years and reconciled back to di published total — see [currency-safe cost rollup](../currency-safe-cost-rollup/) for di companion problem of adding many of such line items without drift.

## How e take connect with software engineering

Dis na literally "di Money pattern" from enterprise software architecture — foundation, named pattern for exactly dis bug type, no be one-off trick. Real financial reconciliation failures don ship from exactly dis type of bug: percentage splits wey dem compute in `f64`, round per recipient, and no ever check against di original total. E connect direct to dis repo [total cost of ownership](../total-cost-of-ownership/) module, wey currently dey add plain floating point costs across years and options — di same exactness discipline apply whenever TCO or budget impact total must be apportioned instead of just added.

## Mistakes wey pipol dey make

- **Percentage-then-round instead of largest remainder**: to allocate with floating point percentages and round each recipient alone, wey dey compound rounding error and hardly ever add back to di total, especially across many recipients.
- **To ignore currency minor unit exponents**: to assume say every currency get 2 decimal places — Japanese Yen get 0, some currencies get 3 — percentage split wey pesin write by hand usually hard-code 2 and quietly break for oda currencies; exact allocation routine dey read di exponent from di currency itself (ISO 4217).
- **To allocate again remainder wey don already dey allocated**: to run di allocation routine again on wetin remain from previous allocation, without idempotency checks, wey fit credit di same cent twice to di same recipient.

## Sources

- Fowler M. "Patterns of Enterprise Application Architecture." Addison-Wesley, 2002 — the `Money` and `Allocate` patterns.
- ISO 4217 — currency and funds code standard, which defines each currency's minor-unit exponent.
