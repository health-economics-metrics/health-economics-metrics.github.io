# Analysis Perspective

Perspective dey define *whose* cost and benefit dey count for economic analysis: di payer own, di provider own, or di whole society own. Di same intervention fit look wonderful from one perspective and terrible from anoda one.

## Why e dey important

Every economic evaluation must talk im perspective from di beginning, because na di perspective dey determine which line items go dey:

- **Payer perspective** (like NHS commissioner or insurance company): only costs wey di payer dey reimburse.
- **Provider perspective** (like hospital trust): internal delivery cost, staff, buildings.
- **Societal perspective**: everytin — including patient time, transport, informal care wey family dey give, and productivity wey employers lose.

NICE reference case dey use **NHS and Personal Social Services (PSS)** perspective for cost. US Second Panel on Cost-Effectiveness advise say make you report both healthcare-sector analysis and societal analysis with "impact inventory" wey list wetin dey inside.

## Di maths

No formula — na scoping rule wey you apply before any maths:

```
Included cost/benefit categories = f(perspective)
```

Better check: build impact inventory table with one row for each cost/benefit and one column for each perspective, and mark which cells dey count.

## Example wey we work out

Symptom checker app dey divert 10,000 GP visits every year go self-care.

- **Payer (NHS)**: e save 10,000 × £42 per GP consultation = **£420,000 per year** — e strongly positive.
- **Provider (GP practice)**: if dem dey pay practices by capitation, dia income no change but workload reduce — e small positive.
- **Societal**: add patients saved transport and waiting time, say 10,000 × 2 hours × £15 per hour = £300,000 time value; but comot harm if 2% get false reassurance and come later when dem don sick pass, at 200 × £3,000 = £600,000 extra treatment. Societal net: 420,000 + 300,000 − 600,000 = **£120,000 per year** — positive, but na di safety assumption dey control am.

Same app, three different answers. Wen you declare di perspective na im make di numbers comparable and honest.

## How e take connect with software engineering

Tool and platform ROI get perspectives too:

- **Team budget ("payer")**: di licence fee fit inside my cost centre?
- **Platform org ("provider")**: total cost including integration, support, and maintenance.
- **Company ("societal")**: add customer impact, security externalities, and di time of every team wey e affect.

CI tool wey cheap for di buying team but push migration work enter 40 oda teams head na software version of cost-shifting — you go only see am from di wider perspective. Talk di perspective for every business case; reviewers no fit challenge assumption wey dem no fit see.

## Mistakes wey pipol dey make

- **To quietly change perspective**: if you count societal benefits but only payer costs, anytin go look cost-effective.
- **To count twice** when you merge perspectives (like to count one saved GP appointment as both payer savings and patient time savings when di payer figure don already include staff time).
- **To ignore cost-shifting**: "savings" wey just carry cost go put for patients, carers, or anoda department.

## Sources

- Sanders GD, et al. "Recommendations for Conduct, Methodological Practices, and Reporting of Cost-effectiveness Analyses: Second Panel on Cost-Effectiveness in Health and Medicine." JAMA 2016. <https://jamanetwork.com/journals/jama/fullarticle/2552214>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
