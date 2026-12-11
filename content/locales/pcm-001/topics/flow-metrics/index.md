# Flow Metrics

Flow metrics dey measure how work dey move through delivery system: cycle time, lead time, throughput, work in progress (WIP), and flow efficiency. Little's Law dey govern dem — di same queueing maths wey govern hospital beds and waiting lists.

## Why e dey important

Most delivery time no be work — na waiting. Flow efficiency studies of knowledge work dey regularly find say pipol actively work on items only **5–15%** of dia total time; di rest na queues. Dat mean say di cheapest way to speed up na to comot queues, no be hiring — exactly di lesson wey hospital patient flow programmes learn about beds. For anytin wey get [cost of delay](../cost-of-delay/), flow metrics dey find where di delay cost dey pile up.

## Di maths

```
Cycle time      = t(finished) − t(started)
Lead time       = t(delivered) − t(requested)     (includes pre-work queue)
Throughput      = items completed / period
WIP             = items started but unfinished
Flow efficiency = active time / (active + wait time) × 100

Little's Law:  average WIP = throughput × average cycle time
               (equivalently: cycle time = WIP / throughput)
```

Little's Law na di lever: at fixed throughput, to cut WIP go cut cycle time proportionally. E dey run hospitals too: `beds occupied = admissions/day × length of stay`.

## Example wey we work out

Team get 40 items in progress and dey complete 10 per week: cycle time = 40/10 = 4 weeks. Dem put WIP limits, cut WIP to 15: cycle time = 15/10 = **1.5 weeks** — same pipol, same throughput, 62% faster delivery, purely from queue discipline.

Priced with CoD: if items average £3,000 per week of delay cost, each item now spend 2.5 fewer weeks for queue: 10 items per week × 2.5 × 3,000 = **£75,000 per week of delay cost wey dem eliminate** — from policy change wey cost nothing.

Hospital mirror: 40 admissions per day × 6.0 days LOS = 240 beds; cut di non-clinical waiting inside LOS to 5.6 days and 16 beds free ([length of stay](../length-of-stay/)) — same law, same lever.

## How e take connect with software engineering

Flow metrics na di shared language between delivery engineering and health operations:

- **PR sub-stage benchmarks** (LinearB, ~8M PRs): elite pickup time &lt; 7h, review &lt; 6h, total cycle &lt; ~26h — pickup time na pure queue, di first thing to attack.
- **[Waiting lists](../waiting-list-impact/)** na backlogs; **[RTT](../referral-to-treatment/)** na lead time; **[bed occupancy](../bed-days-saved/)** na WIP. Improvement transfer both ways: WIP limits ↔ smoothing of admissions; queue time instrumentation ↔ tracking of pathway stages.
- Flow efficiency below 15% normal for both areas, and both hide am because *pipol* dey busy while *work* dey wait — measure di work clock, no be di workers own.

## Mistakes wey pipol dey make

- **To worship utilisation**: to push worker utilisation toward 100% dey blow queue times nonlinearly (M/M/1: wait ∝ ρ/(1−ρ)) — na why 95% occupied hospitals dey gridlock and 95% allocated teams dey stall.
- **Averages over skewed distributions**: cycle times get heavy tail; forecast with percentiles (p85), no be means.
- **To cut WIP by rejecting work upstream** and call am flow improvement — di demand no vanish, e queue outside di measurement boundary (di hospital version: ambulances wey dey wait outside di ED).

## Sources

- Little's Law and flow metrics overviews. <https://agility-at-scale.com/safe/lpm/flow-metrics/> ; <https://getdx.com/blog/flow-metrics/>
- LinearB engineering benchmarks. <https://linearb.io/resources/engineering-benchmarks>
- Reinertsen DG, *The Principles of Product Development Flow*.
