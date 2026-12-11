# AI Return on Investment

AI ROI na di P&amp;L return wey you fit measure and attribute to AI initiatives. Di benchmark wey go sober you: MIT 2025 "GenAI Divide" research find say despite $30–40B of enterprise GenAI investment, **~95% of pilots no show measurable P&amp;L return** — and di successful 5% share habits wey you fit identify.

## Why e dey important

Health systems get name for di AI pilot pattern: **pilotitis** — di NHS graveyard of promising apps wey dem pilot forever and never scale. Di MIT findings map clean onto wetin health technology assessment already know: value claims need pre-specified endpoints, attribution need comparators, and "everybody feel say e dey help" no be benefit line. Di successful minority for di MIT data gather for back-office automation with cost baselines wey you fit track, and **bought tools succeed about 67% of di time compared with internal builds at about one third of dat** — priors wey belong inside every AI investment case (see [build vs buy](../build-vs-buy/)).

## Di maths

```
AI ROI = (attributable benefit − total AI cost) / total AI cost

Total AI cost = licences/inference (see inference-unit-economics.md)
              + integration + data readiness + evaluation
              + workflow redesign + governance/assurance
              (the licence is typically the minority of the denominator)

Attributable benefit: measured against a baseline or control, classed
cash / capacity / quality per cash-releasing-vs-non-cash-releasing.md
```

## Example wey we work out

Hospital group deploy AI for two use cases:

```
Use case A — clinical-letter drafting (back office, trackable):
  baseline: outsourced transcription £380k/yr
  after:    transcription contract cancelled; clinician review time +£60k
  AI cost:  £120k/yr all-in
  ROI = (380k − 60k − 120k) / 120k ≈ 167% — cash-releasing, auditable ✓

Use case B — "AI copilot for clinicians" (broad, untracked):
  benefit claim: "saves time across 4,000 staff" — no baseline captured
  measured P&L effect: none demonstrable
  → the 95% bucket, regardless of whether it actually helps
```

Di difference no be di AI quality — na whether di benefit get **baseline, owner, and budget line** ([benefits realization](../benefits-realisation/)).

## How e take connect with software engineering

Di HTA-shaped playbook for AI investment: **stage di evidence like di [NICE ESF tiers](../nice-evidence-standards-framework/)** — demo-grade evidence for low-stakes tools, controlled pilots before org-wide spend, with rollout gates wey dem pre-register ([DiGA](../germany-s-diga-fast-track/) pattern of provisional listing with deadline); **count cost avoidance di way health economics count demand avoidance** — e real only when one specific budget line move; and **put price on di pilot imself with [EVPI](../expected-value-of-perfect-information/)** — pilot wey no fit change di rollout decision worth £0. For di developer tools part specifically, see [AI developer productivity](../ai-developer-productivity/).

## Mistakes wey pipol dey make

- **Benefit wey scatter**: value wey spread thin across thousands of users no fit measure by design; pick use cases with concentrated, trackable baselines.
- **To count licence cost only**: integration, evaluation, and workflow redesign usually dominate di true denominator.
- **To thief attribution**: AI wey dem deploy together with process redesign dey claim di whole change.
- **Escalation of sunk pilots**: to extend failed pilots because to stop mean say you admit failure — di sunset date must be agreed before.

## Sources

- MIT Project NANDA "GenAI Divide" coverage. <https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/>
- MIT GenAI ROI findings summary. <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- MIT Technology Review, finding ROI on AI. <https://www.technologyreview.com/2025/10/28/1126693/finding-return-on-ai-investments-across-industries/>
