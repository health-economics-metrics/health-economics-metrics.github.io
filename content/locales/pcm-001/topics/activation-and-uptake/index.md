# Activation and Uptake

Activation rate na di share of sign-ups wey reach first meaningful value (di "aha" action — first reading wey dem log, first lesson wey dem do). Uptake na di population version: di share of di *eligible* population wey adopt at all. Together na di front gates of di value funnel: acquisition → uptake → activation → [retention](../retention-and-churn/) → outcome.

## Why e dey important

Users wey never activate na pure cost: acquisition spend, provisioning, support load — zero clinical value. Benchmarks put healthcare software activation *below* di cross-industry average (≈24% vs ≈37% for new-user activation for one SaaS benchmark set; onboarding checklist completion ~20%), wey reflect heavier onboarding (identity, consent, clinical safety). Uptake carry di population stakes: for di [RE-AIM framing](../reach-and-equity/), public health impact ≈ reach × effectiveness — superb app wey only 3% of eligible population adopt dey move di population needle by 3% worth. For prescribed digital therapeutics di uptake gate dey visible for national data: **~81% of German DiGA prescriptions dey activate** — one in five treatments wey dem prescribe and pay for never start (see [DiGA fast-track](../germany-s-diga-fast-track/)).

## Di maths

```
Activation rate = users completing key action within window / sign-ups × 100
Uptake rate     = adopters / eligible population × 100
DTx fill rate   = activated prescription codes / issued prescriptions × 100

Funnel value model:
  eligible × uptake × activation × retention-weighted benefit = population value
  — four multiplications; improving the smallest factor usually
  dominates (theory-of-constraints for funnels)
```

## Example wey we work out

Commissioner offer diabetes prevention app to 80,000 eligible residents:

```
Invited → registered:  80,000 → 12,000  (uptake 15%)
Registered → activated (first session + goal set, 7 days): 12,000 → 5,400 (45%)
Activated → completed 6-month programme: 5,400 → 1,600 (30%)

Programme effect (trial, completers): 0.03 QALYs + £180 avoided costs
Population value = 1,600 × (0.03 × £20,000 + £180) ≈ £1.25M
Per-eligible-person value = £15.6 — versus £780 if every eligible person completed.

Where to invest? Doubling uptake (15→30%) doubles value; raising
activation 45→65% adds ~44%; both beat further polishing the programme
content the 1,600 already complete.
```

## How e take connect with software engineering

Activation na di stage of di funnel wey engineering fit handle pass: identity verification friction, consent flows, empty state design, and time-to-first-value na code, no be policy (healthcare median time-to-value ≈ 1 day 7 hours for benchmark data — every hour of am na churn exposure). Uptake na distribution systems problem: integration enter referral pathways (di prescription moment), invitations wey GP endorse (trust transfer), and accessibility (language, digital skills — see [reach and equity](../reach-and-equity/)). Di funnel value model above na di business case generator for both: multiply di factors, find di constraint, price di fix against di population value wey e release.

## Mistakes wey pipol dey make

- **To define activation as convenience** (email wey dem verify) instead of clinical meaning (first therapeutic action) — e dey blow di metric, break di value chain.
- **Uptake denominator games**: "of pipol wey visit di site" vs di truly eligible population — commissioners care about di latter.
- **Selection effects**: users wey easy to activate na di least sick and least deprived; funnel improvements fit widen equity gaps while dem improve averages.

## Sources

- Activation benchmarks (healthcare SaaS). <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
- DiGA activation data, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
- RE-AIM framework. <https://re-aim.org/>
