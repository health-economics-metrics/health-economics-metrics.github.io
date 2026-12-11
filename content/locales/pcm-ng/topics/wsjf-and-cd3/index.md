# WSJF and CD3

CD3 (Cost of Delay Divided by Duration) and WSJF (Weighted Shortest Job First) na prioritisation rules wey schedule work by **value density**: how much delay cost you comot per unit of scarce capacity wey you use. Under shared, fixed capacity, to do di one with highest CD3 first na di mathematically best sequence to reduce total delay cost.

## Why e dey important

Every backlog na rationing problem: plenty worthy items, one pipeline. Health economics solve di same problem for health budgets with cost-effectiveness league tables — rank interventions by health wey you gain per pound, fund down di list until budget finish. CD3 na di same logic for delivery capacity: benefit per unit of di *constrained resource*, funded in rank order. To get di sequence right na free money — same work, same capacity, less total delay cost.

## Di maths

```
CD3  = Cost of Delay (£/week) / Duration (weeks)      — real units (Black Swan Farming)

WSJF = (user-business value + time criticality + risk reduction/opportunity
        enablement) / job size                         — SAFe's relative-scale proxy,
                                                        modified-Fibonacci scores
```

CD3 with real money ([cost of delay](../cost-of-delay/)) dey strictly stronger pass WSJF points wey no get unit — WSJF be to CD3 wetin multi-criteria scoring be to full [cost-utility analysis](../cost-utility-analysis/): you fit use am when to put money no practical, but pipol fit game am when di scores no get anchor.

## Example wey we work out

Three features, one team:

```
Feature   CoD (£/wk)   Duration   CD3
A         30,000       10 wks     3,000
B         12,000       2 wks      6,000
C         5,000        1 wk       5,000
```

CD3 order: B, C, A. Compare total delay cost with "biggest CoD first" (A, B, C):

```
CD3 order  (B,C,A): A waits 3 wks, C waits 2 → 30k×3 + 5k×2  = £100k delay cost
CoD order  (A,B,C): B waits 10, C waits 12   → 12k×10 + 5k×12 = £180k
```

Same features, same team — sequence alone save £80,000. Di intuition: small urgent items go first because dem release dia delay cost cheaply; di big item no lose much by waiting small.

## How e take connect with software engineering

For healthcare software portfolios, count CoD for di units wey dis repo dey teach: QALYs per week × threshold + operational £ per week, and di backlog go fit compare direct with how di health system dey rank everytin else wey e dey buy. Two practice notes: (1) duration mean *calendar time wey dey occupy di constraint*, no be effort — 2-week elapsed item wey need 2 days of di bottleneck team cheaper pass how e look (see [downstream resource optimization](../downstream-resource-optimisation/)); (2) hospitals dey run di same rule without saying am when dem arrange theatre lists by urgency-weighted throughput — clinical prioritisation categories na severity-weighted CD3 (see [QALY shortfall and severity modifiers](../qaly-shortfall-and-severity-modifiers/)).

## Mistakes wey pipol dey make

- **WSJF score theatre**: Fibonacci debates without unit dey end with whoever shout pass; anchor at least di top-of-backlog items for real CoD.
- **Gaming duration**: to split items to raise CD3 rank — e okay when di splits deliver value on dia own, na fraud when dem no do am.
- **To ignore urgency profiles**: CoD wey shape like deadline (regulatory dates) break di steady-rate assumption; schedule dose by whether di date feasible, den CD3 di rest.
- **Constant re-ranking**: CD3 na for sequencing decisions when you commit, no be for daily shuffling of work wey don start (see [flow metrics](../flow-metrics/) on WIP).

## Sources

- Black Swan Farming, CD3 and WSJF. <https://blackswanfarming.com/wsjf-weighted-shortest-job-first/>
- SAFe, WSJF. <https://framework.scaledagile.com/wsjf>
- Reinertsen DG, *The Principles of Product Development Flow*.
