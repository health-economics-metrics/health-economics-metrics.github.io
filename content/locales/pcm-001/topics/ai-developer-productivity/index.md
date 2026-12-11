# AI Developer Productivity

Metrics for wetin AI coding help actually dey do to engineering output: acceptance rate of suggestions, speed-up from controlled studies, PR throughput, and how much code remain. Di evidence base truly contradict imself — wey make am perfect case study for di efficacy-vs-effectiveness difference wey health economics dem build to handle.

## Why e dey important

Di two controlled studies wey pipol cite pass dey point opposite directions:

- **Peng et al. 2023 (GitHub Copilot RCT)**: developers complete new HTTP server task **55.8% faster** with Copilot (1h11m vs 2h41m, n=95).
- **METR 2025 RCT**: experienced open source developers wey dey work on *dia own mature repositories* dey **19% slower** with early-2025 AI tools (16 devs, 246 tasks) — while dem *believe* say dem dey 20% faster.

Both na good studies. Di contradiction na di finding: efficacy for new task no dey transfer to effectiveness for mature codebase, and benefit wey pesin *feel* no fit replace benefit wey you measure. Medicine get names for both tins (explanatory vs pragmatic trials; di placebo problem) and machinery to handle dem.

## Di maths

```
Acceptance rate  = accepted suggestions / shown suggestions
                   (GitHub telemetry ~30% avg; varies: SQL 45%, Python 35%, JS 28%)
Retention rate   = AI code surviving to merge / accepted AI code (~88% reported)
Speedup          = (t_control − t_AI) / t_control  (from controlled comparison ONLY)
Throughput delta = Δ merged PRs/dev/week (GitHub/Accenture field data: +8.7%)

Value model     = devs × time saved × loaded rate × utilization factor
                  — every term needs local measurement; see the tornado in
                  sensitivity-analysis.md, where time-saved dominates all
                  other parameters combined
```

## Example wey we work out

Org of 500 developers pilot one assistant with proper control (matched teams, 3 months, pre-registered metrics):

```
Pilot result: PR cycle time −18%; merged PRs +6%; CFR unchanged;
              self-reported time saved 45 min/day; measured task-level ≈ 15 min/day

Value the MEASURED number: 500 × 0.25h × 220d × £60 × 0.6 utilization
                          ≈ £990,000/year capacity (non-cash-releasing)
Cost: 500 × £39/mo × 12 ≈ £234,000/year
Net capacity ratio ≈ 4:1 — fundable, at one-third the self-reported claim.
```

Di 3× gap between wetin pipol feel and wetin dem measure na di METR finding wey dey work for real life; to budget based on self-report for triple di benefit line.

## How e take connect with software engineering

Di health economics imports for anybody wey dey evaluate AI tooling: run **pragmatic trials** (your codebase, your engineers, real tickets — no be vendor demo tasks); take **acceptance rate as proxy, no be outcome** (na di [PPV](../clinical-ai-evaluation/) of suggestions from developer point of view — high acceptance with low retention na overdiagnosis); pair every throughput gain with **stability check** (DORA 2025: AI raise throughput, damage stability — intervention wey get side effects need net-benefit analysis, as [DORA metrics](../dora-metrics/) talk); and classify di benefit honestly as capacity ([cash-releasing vs non-cash-releasing](../savings-wey-dey-release-cash-vs-di-ones-wey-no-dey-release-am/)).

## Mistakes wey pipol dey make

- **To transplant vendor study**: RCT numbers from new code applied to legacy codebase work — exactly di error wey di METR study expose.
- **Self-report as measurement**: di 20-percentage-point perception gap na di biggest bias wey we know for dis literature.
- **Blowing up activity**: more PRs and more code na Activity, no be outcomes ([SPACE](../space-and-devex/)); pair am with rework and CFR.
- **To ignore learning curve**: week-2 measurements dey capture novelty effects for either direction; measure at steady state ([time horizon](../time-horizon/)).

## Sources

- Peng S, et al. "The Impact of AI on Developer Productivity: Evidence from GitHub Copilot." 2023. <https://arxiv.org/abs/2302.06590>
- METR, "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity." 2025. <https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/>
- DORA 2025 report. <https://dora.dev/dora-report-2025/>
