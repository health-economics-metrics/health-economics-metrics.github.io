# Cost-Consequence Analysis (CCA)

CCA dey present costs side by side with **table wey separate all outcomes** — clinical, operational, experiential — without crushing dem into one single ratio or score. Di decision maker dey weigh di trade-offs clear.

## Why e dey important

CCA na NICE **preferred economic format for most digital health technologies** under di Evidence Standards Framework. Digital products dey produce mixed effects (time saved, satisfaction, DNA reduction, small clinical gains) wey no dey gree to aggregate honestly into one QALY number. Instead of forcing fragile composite, CCA dey show di full ledger. For most software business cases, na both di most honest format and di most convincing one, because every stakeholder fit find dia own row wey matter to dia decision.

## Di maths

No aggregation formula dey on purpose. Di output na table:

```
                          Intervention   Comparator   Difference
Costs (annual)            £X             £Y           ΔC
Outcome 1 (natural units) …              …            Δ1
Outcome 2                 …              …            Δ2
Qualitative outcomes      described, not scored
```

Each row keep im own units. Rules: every consequence must dey pre-specified (no cherry-picking after results); same [perspective](../analysis-perspective/) and [horizon](../time-horizon/) throughout; uncertainty per row.

## Example wey we work out

Digital pre-operative assessment platform vs phone-based process, per year, one trust:

```
                              Digital      Phone       Difference
Running cost                  £180,000     £95,000     +£85,000
Nurse hours on assessments    6,200        11,800      −5,600 hrs
On-day surgery cancellations  92           174         −82
Patient satisfaction (CSAT)   4.5/5        3.9/5       +0.6
Assessments lost/incomplete   1.2%         4.8%        −3.6 pp
```

No single score — but di decision easy to reason about: £85,000 buy 5,600 nurse-hours (≈ £15 per hour, far below any staffing cost), 82 cancellations wey dem avoid (each one waste theatre slot wey worth ~£1,200), and beta experience. Committee fit also see exactly wetin dem *no* dey get: no claim of QALY or mortality effect.

## How e take connect with software engineering

CCA na di formal version of di balanced scorecard wey good platform proposal dey already use: cost next to DORA metrics, DevEx scores, incident counts — no aggregation. Di health economics discipline to add: **pre-specify di rows** (decide wetin count before di pilot, so you no fit quietly drop di metric wey worse), and **show di rows wey no favour you** — CCA with only good news na marketing. Use CCA when no composite wey you fit defend dey, wey for developer tooling na almost always.

## Mistakes wey pipol dey make

- **Consequences wey dem cherry-pick** — di integrity of di format depend on pre-specification.
- **Smuggled aggregation**: colour coding or "overall scores" dey bring back di arbitrary weights wey CCA dey exist to avoid.
- **Decision paralysis**: CCA need decision maker wey willing to weigh trade-offs; pair am with recommendation and di reasoning.

## Sources

- NICE Evidence Standards Framework for digital health technologies (ECD7). <https://www.nice.org.uk/corporate/ecd7>
- ESF evidence standards tables. <https://www.nice.org.uk/corporate/ecd7/chapter/section-c-evidence-standards-tables>
