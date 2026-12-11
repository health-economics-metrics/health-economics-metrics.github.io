# Technical Debt

Technical debt na di hidden future cost of quick-quick decisions wey pipol take before for codebase: di remediation work wey you owe (**principal**) and di ongoing drag e put on delivery (**interest**). Quantification methods like SQALE dey turn am from metaphor into liability wey get cost.

## Why e dey important

If you no quantify am, tech debt na complaint; if you quantify am, na business case. Industry baselines (CAST Appmarq, 1,400 apps / 550M LOC): historically ≈ **$3.61 of technical debt principal per line of code**, with typical codebases carrying debt ratio of 15–20% of rebuild cost, compared with health bar wey pipol commonly use of ≤5% (SonarQube "A" grade). Di health economics frame fit am exactly: debt na *chronic condition* — if you no treat am, e progress, im "interest" dey compound as slower delivery and higher defect rates, and fixing dey compete for capacity against feature work exactly like prevention dey compete with treatment.

## Di maths

```
SQALE principal   = Σ over violations (remediation time) × developer cost rate
Technical debt ratio (TDR) = remediation cost / redevelopment cost × 100
                    (SonarQube grades: A ≤ 5%, B ≤ 10%, C ≤ 20%, D ≤ 50%)

Interest (the number that justifies paydown):
  interest/year = Δ delivery velocity × value per unit velocity
                + Δ defect rate × cost per defect
Paydown case  = PV(interest avoided over horizon) − remediation cost
                (discounted — see discounting-and-time-preference.md)
```

Principal state di liability; **interest** make di investment case. To pay £500k principal to avoid £40k per year interest na bad trade; to avoid £400k per year, excellent.

## Example wey we work out

Clinical records integration layer of 400k LOC: SQALE principal 3,800 hours × £75 = **£285k**; TDR ≈ 12% (grade C). Measured interest: teams wey dey touch dis layer get cycle times 40% longer and 2× change failure rates compared with di estate baseline. Di layer dey swallow 6,000 dev-hours per year:

```
Interest ≈ 6,000 × 0.40 × £75      = £180,000/year (velocity drag)
         + 12 extra failures × £8,000 = £96,000/year (rework/incidents)
         ≈ £276,000/year

Remediate the worst 30% of principal (£85k) targeting hotspots → modelled
interest reduction 60%: saves ~£166k/year. Payback ≈ 6 months.
```

Targeting hotspot matter: debt interest dey gather where change frequency × debt density peak — to fix debt wey dem hardly touch buy nothing, like to treat condition wey for never progress ([prevention economics](../prevention-economics/)).

## How e take connect with software engineering

Di health economics imports wey upgrade tech debt arguments: express di estate as **burden inventory** ([DALY](../disability-adjusted-life-year/) style — where di lost healthy engineering years dey?); justify paydown with progression maths, honestly (usually cost-effective, no be cost-saving); weigh fixing of di worst systems by [severity shortfall](../qaly-shortfall-and-severity-modifiers/); and submit big remediation proposals with offset analysis wey survive di [avoided downstream costs](../avoided-downstream-costs/) rules — weighted by probability, discounted, counted once.

## Mistakes wey pipol dey make

- **To report principal only**: big scary number without interest estimate no justify anytin.
- **To take tool-generated debt figures literally**: SQALE dey count rule violations; e miss architectural debt (di expensive kind) and count trivial tins.
- **Debt-zero dreaming**: di best debt level no be zero — debt na leverage; di question na di interest rate.
- **"Di rewrite avoid all of am"**: rewrite proposals must pass di same offset rules — counterfactual cost, probability, discounting.

## Sources

- CAST, technical debt estimation. <https://www.castsoftware.com/glossary/technical-debt-estimation>
- Letouzey J-L, "The SQALE method for evaluating Technical Debt." <https://www.researchgate.net/publication/239763591_The_SQALE_method_for_evaluating_Technical_Debt>
