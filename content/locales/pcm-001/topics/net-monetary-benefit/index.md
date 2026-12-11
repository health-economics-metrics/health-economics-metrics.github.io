# Net Monetary Benefit (NMB)

NMB dey turn cost-effectiveness result into one single money value: health gain priced at di willingness-to-pay threshold, minus cost. Im twin, Net Health Benefit (NHB), dey express di same rule for health units.

## Why e dey important

Ratios ([ICERs](../incremental-cost-effectiveness-ratio/)) dey awkward: dem dey explode near zero effect, you no fit average dem across uncertainty draws, and dem no fit rank three or more options well. NMB fix all dat one — e linear, so you fit rank options, average Monte Carlo draws, and break down contributions. Na also di form of health economics maths wey every engineer don already know: *value minus cost*.

## Di maths

```
NMB = (ΔE × λ) − ΔC
NHB = ΔE − (ΔC / λ)

ΔE = incremental effect (e.g., QALYs)
ΔC = incremental cost
λ  = willingness-to-pay threshold (see willingness-to-pay-thresholds.md)

Decision rule: adopt if NMB > 0 (equivalently NHB > 0).
Among alternatives: choose the highest NMB.
```

NMB &gt; 0 ⇔ ICER &lt; λ (when ΔE &gt; 0), so di two rules agree — NMB just behave beta.

## Example wey we work out

Three options for diabetes service, per 1,000 patients, λ = £20,000/QALY:

```
Option           ΔC          ΔE (QALYs)   NMB = 20,000×ΔE − ΔC
App + coaching   £400,000    30           600,000 − 400,000 = £200,000
App only         £150,000    12           240,000 − 150,000 = £90,000
Extra clinics    £700,000    32           640,000 − 700,000 = −£60,000
```

Extra clinics gain di most QALYs but destroy value at dis threshold (NMB &lt; 0). App + coaching win. Notice say NMB let you *rank all three at once* — pairwise ICERs for need di frontier procedure for [dominance and di efficiency frontier](../dominance-and-di-efficiency-frontier/), and reach di same answer.

NHB view of di winner: 30 − 400,000/20,000 = 30 − 20 = **10 QALYs net** — di health wey you gain pass wetin di same money for produce elsewhere.

## How e take connect with software engineering

`(hours saved × loaded hourly rate) − tool cost` — di everyday tooling business case — na literally NMB calculation with λ = loaded engineer cost. Two upgrades health economics add:

- **Make λ variable, no be constant.** Plot NMB against λ ("value of one engineer-hour") and show where di decision flip; different stakeholders fit apply dia own valuation without doing your maths again.
- **NHB thinking**: "dis platform save 5,000 engineer-hours but e chop budget wey for buy 3,000 engineer-hours of contractor capacity — net 2,000 hours" dey force di opportunity cost comparison for capacity units. See [opportunity cost](../opportunity-cost/).

## Mistakes wey pipol dey make

- **To hide di threshold**: NMB no get meaning without stating λ; report NMB at £20k and £30k, or plot di curve.
- **To use NMB wash small small effects**: huge population times tiny per-pesin effect fit produce big NMB — report per-pesin effects together with am.
- **To forget say NMB inherit every uncertainty** inside ΔC and ΔE — pair am with [probabilistic sensitivity analysis](../probabilistic-sensitivity-analysis/).

## Sources

- York Health Economics Consortium glossary: net monetary benefit. <https://yhec.co.uk/glossary/net-monetary-benefit/>
- Stinnett AA, Mullahy J. "Net health benefits: a new framework for the analysis of uncertainty in cost-effectiveness analysis." <https://pmc.ncbi.nlm.nih.gov/articles/PMC2528971/>
