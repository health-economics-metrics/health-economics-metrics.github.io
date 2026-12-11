# Total Cost of Ownership (TCO)

TCO na di full cost of system over im life: buying or building, integration, operation, maintenance, support, training, and decommissioning. Di uncomfortable baseline: **maintenance na 50–80% of software TCO** — roughly three quarters of lifetime cost dey come *after* launch.

## Why e dey important

Health technology assessment learn long time ago say drug price no be im cost — administration, monitoring, and managing side effects all belong inside di model. Software business cases wey count only build/licence cost dey repeat di simple-minded drug-price error and dey understate di cost side of every [ICER](../incremental-cost-effectiveness-ratio/) and [budget impact](../budget-impact-analysis/) wey dem feed all di time. For NHS procurement, TCO discipline na wetin make digital product cost-effectiveness claim honest — and na where options wey look cheap dey lose.

## Di maths

```
TCO = initial cost (build/licence + integration + data migration + training)
    + Σ_t [operations + maintenance + support + infrastructure + upgrades
           + compliance/assurance]_t / (1 + r)^t
    + decommissioning cost (exit, data extraction, parallel running)

Horizon: 3–5 years commercial, system-lifetime for clinical infrastructure
r: 3.5% public sector (Green Book), 8–12% commercial
Benchmarks: annual maintenance ≈ 15–20% of build cost; ~78% of lifetime
TCO post-launch; ignore decommissioning and vendor lock-in prices itself.
```

## Example wey we work out

Two options for e-observations system, 5-year horizon:

```
                        Vendor SaaS     In-house build
Year 0 (licence/build)  £250,000        £900,000
Integration + training  £180,000        £150,000
Annual run (yrs 1–5)    £120,000/yr     £190,000/yr  (hosting + 1.5 FTE maint.)
Exit/decommission       £60,000         £30,000

Undiscounted TCO        £1,090,000      £2,030,000
```

Di build option engineering estimate (£900k) na only 44% of im true TCO — and build estimates themselves dey typically overrun 30–40% (see [build vs buy](../build-vs-buy/)). Unless di in-house option deliver materially different *outcomes*, [cost-minimization](../cost-minimisation-analysis/) logic apply and SaaS win by about £940k.

## How e take connect with software engineering

Engineers dey underweigh dia own field maintenance data when dem dey argue for building: di rule of yearly maintenance at 15–20% of build cost mean say every £1M system quietly commit £150–200k per year of future capacity — liability wey belong for di same mental balance sheet as [technical debt](../technical-debt/). TCO na also di cost half of every metric for dis repo: cost per deployment, [cloud unit economics](../cloud-unit-economics/), and di denominator discipline wey HTA dey enforce on drug sponsors. When dem challenge your product price, TCO comparison wey include di true running cost of di current system usually be di strongest reframe wey dey. Multi-year TCO figure like di one above na sum of many cost line items over time — see [currency-safe cost rollup](../currency-safe-cost-rollup/) to know why dat sum suppose be exact-decimal instead of floating point once model must reconcile to di penny, and [exact-cents cost allocation](../exact-cents-cost-allocation/) to split TCO total across cost centres without losing pennies.

## Mistakes wey pipol dey make

- **Launch cost anchoring**: to compare options by year-0 cost when di ranking dey reverse by year 3.
- **Free internal labour fallacy**: in-house maintenance wey dem cost as zero because "di team don dey paid" — see [opportunity cost](../opportunity-cost/).
- **To ignore exit costs**: data egress, contract termination, and parallel running na where "cheap" SaaS dey turn expensive.
- **Different horizons**: to compare 3-year SaaS TCO against 10-year build amortisation (see [time horizon](../time-horizon/)).

## Sources

- IBM, total cost of ownership. <https://www.ibm.com/think/topics/total-cost-of-ownership>
- Software maintenance cost benchmarks. <https://pegotec.net/software-maintenance-cost-percentage-2026-industry-benchmarks/>
