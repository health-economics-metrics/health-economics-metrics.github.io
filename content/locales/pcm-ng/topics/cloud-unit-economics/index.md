# Cloud Unit Economics (FinOps)

Cloud unit economics dey translate raw cloud spend into **cost per unit of output** — per customer, per transaction, per case wey dem resolve, per token. Na di FinOps capability wey turn "our AWS bill na £400k per month" into "to serve one patient cost £0.83."

## Why e dey important

Total spend numbers no fit answer di questions wey matter: di product dey become more or less efficient? Growth dey improve or destroy margin? Wetin we suppose charge? Unit costs answer all three. For digital health specifically, "cost per case resolved" *na* health service unit cost — e compare direct with di [National Cost Collection](../national-tariff-and-unit-costs/) figures wey commissioner dey use for every oda service, na why e be di natural language to price digital pathways against traditional ones.

## Di maths

```
Unit cost = total allocated cost (incl. shared/platform costs) / units delivered

Two families:
  resource-efficiency units: cost/GB stored, cost/vCPU-hour, cost/token,
                             cost/build-minute
  business units:            cost/customer, cost/transaction, cost/consultation,
                             cost/case-resolved

Marginal vs average discipline applies (marginal-vs-average-cost.md):
committed/reserved spend makes marginal unit cost ≈ 0 until the next
commitment step — price expansion decisions at marginal, efficiency
trends at average.
```

## Example wey we work out

Digital triage service: cloud spend £62,000 per month (compute £30k, data £18k, shared platform allocation £14k), dey handle 380,000 triage episodes per month:

```
Average cost per episode = 62,000 / 380,000 ≈ £0.163

Commissioner comparison: telephone triage ≈ £8–12/call, GP consultation ≈ £42
→ digital episode runs at ~2% of the cheapest human alternative — the
channel-shift economics of gds-service-metrics.md, from the cost side.

Trend check: last year £0.21/episode at 240k episodes → improving scale
economics (fixed platform costs amortizing), worth a headline in the QBR.
```

## How e take connect with software engineering

Unit economics na where engineering choices become clear to finance: architecture wey cut cost per episode by half na pricing advantage; one wey dey scale super-linearly na time bomb wey you go see only for dis metric. Practices wey transfer from health costing: **publish di allocation rules** (shared costs distort per-unit figures until PLICS standardise patient-level costing — your platform cost allocation need di same rigour); **pick units wey di buyer dey think in** (commissioners buy episodes, no be vCPUs); and feed unit costs into every [ICER](../incremental-cost-effectiveness-ratio/) and [budget impact](../budget-impact-analysis/) model as di authoritative cost denominator. For AI features, di unit na di token — see [inference unit economics](../inference-unit-economics/).

## Mistakes wey pipol dey make

- **To ignore shared costs**: unit costs wey leave platform/security/on-call allocations comot dey understate by 30–50% and collapse when dem audit am.
- **Vanity denominators**: "cost per API call" dey flatter; "cost per completed patient episode" dey inform.
- **Average cost pricing of marginal decisions**: to charge teams average unit cost for usage wey free at di margin dey drive theatre of avoiding waste (see [national tariff](../national-tariff-and-unit-costs/) for di NHS version of dis incentive bug).

## Sources

- FinOps Foundation, unit economics. <https://www.finops.org/framework/capabilities/unit-economics/>
- FinOps Foundation, introduction to cloud unit economics. <https://www.finops.org/wg/introduction-cloud-unit-economics/>
