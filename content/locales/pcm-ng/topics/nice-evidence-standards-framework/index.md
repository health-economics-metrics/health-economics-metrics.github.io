# NICE Evidence Standards Framework (ESF)

ESF na NICE framework wey specify **how much evidence digital health technology need, according to im risk**. Na di nearest thing to official answer for "wetin we must prove before NHS buy our app?"

## Why e dey important

ESF (first released 2019, updated 2022 to cover AI and adaptive algorithms) dey classify digital health technologies into tiers by clinical function, with **cumulative** evidence standards — 21 standards across 5 groups (design factors, value, performance/effectiveness, economic impact, deployment):

```
Tier A — system services, no direct patient outcome (e.g., e-rostering)
         → basic standards: credibility, data protection, technical assurance
Tier B — inform, simple monitoring, communication (e.g., symptom diary)
         → + evidence of user benefit, appropriate reliability
Tier C — treat, diagnose, or actively guide clinical management
         → + high-quality comparative effectiveness evidence (ideally RCT)
           and economic analysis
```

For economic evidence, [cost-consequence analysis](../cost-consequence-analysis/) acceptable for most tiers; [cost-utility analysis](../cost-utility-analysis/) dem expect for di highest risk. ESF dey define your **evidence cost to enter market** — budget for am like any oda build cost.

## Di maths

No formulas — na decision table. Di calculation wey matter na business one:

```
Evidence investment required = f(tier)
  Tier A: documentation + assurance ≈ £10k–50k
  Tier B: observational/comparative user-benefit study ≈ £50k–250k
  Tier C: RCT-grade comparative study + economic model ≈ £250k–£2M+

Position your product's claims deliberately: claiming "supports clinical
decisions" instead of "informs patients" moves you a tier and can 10× the bill.
```

## Example wey we work out

Maker of medication reminder app dey consider to add feature wey recommend dose adjustment.

- As reminder app: **Tier B** — cohort study wey show adherence improve don enough.
- With dose recommendations: **Tier C** — comparative effectiveness evidence (likely RCT against usual care) plus economic analysis.

If di RCT cost £600k and di dose feature extra revenue na £200k per year, di feature must keep value for 3+ years before evidence cost break even — product decision wey look completely different once you price in di ESF tier. Many teams dey ship di Tier B product and put di Tier C claim for later stage wey funding dey behind.

## How e take connect with software engineering

ESF na di most transferable governance pattern for dis repo: **evidence requirements wey tier by risk for tool adoption**. Internal version: code formatter need demo (Tier A); productivity tool wey claim say e save hours need measured pilot (Tier B); AI gate wey auto-block deploys or auto-write clinical code need controlled-trial-grade evidence before org-wide rollout (Tier C). Proportionate evidence dey stop both failure types — bureaucracy wey dey choke trivial tools, and vibes wey dey ship serious ones. See also [DiGA fast-track](../germany-s-diga-fast-track/) for di complement of "provisional adoption with evidence deadline".

## Mistakes wey pipol dey make

- **To put product for wrong tier because of wishful thinking** — regulators and buyers dey classify by wetin di product *do*, no be wetin marketing talk.
- **To build evidence after di product**: to retrofit RCT onto product wey don ship without instrumentation or equipoise slow and often impossible.
- **To meet ESF and forget di rest**: ESF dey sit beside DTAC (clinical safety, data protection, interoperability) and, for AI, regulatory clearance — see [AI regulatory evaluation](../ai-regulatory-evaluation/).

## Sources

- NICE Evidence Standards Framework (ECD7). <https://www.nice.org.uk/corporate/ecd7>
- ESF evidence standards tables. <https://www.nice.org.uk/corporate/ecd7/chapter/section-c-evidence-standards-tables>
