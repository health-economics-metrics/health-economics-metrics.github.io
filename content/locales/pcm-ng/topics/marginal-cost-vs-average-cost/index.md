# Marginal Cost vs Average Cost

Average cost na total cost divide by di number of units wey you produce. Marginal cost na di cost to produce one *extra* unit. You suppose make decisions based on marginal cost — but di unit costs wey dem publish na almost always averages.

## Why e dey important

Di one mistake wey common pass for digital health business case na to value saved resource at im **average** cost when di real saving na di **marginal** cost. One hospital bed day get average (fully absorbed) cost of £400+, but to free one bed day no dey save £400 — di building, heating, and most staff cost dey continue. Di cash wey really comot fit be only £50–£150 unless you free enough beds to close one ward.

## Di maths

```
Average cost:  AC = TC / Q
Marginal cost: MC = dTC/dQ   (cost of one more/one fewer unit)

TC = total cost, Q = quantity
```

Fixed costs make MC &lt; AC when capacity dey reduce, and MC fit near zero when spare capacity dey. Savings claims suppose use:

```
True saving = ΔQ × MC          (small changes)
True saving = step change in TC (large changes that cross a capacity threshold, e.g. closing a ward)
```

## Example wey we work out

Your software reduce average length of stay, e free 1,000 bed days every year for one trust.

- **Simple-minded claim**: 1,000 × £400 average cost = **£400,000 saved**. Wrong.
- **Marginal claim**: variable cost per bed day (food, laundry, consumables, some nursing flex) ≈ £120. Saving = 1,000 × £120 = **£120,000**, *plus* di value of di free capacity if dem fill di beds again with elective patients wey dey wait (income under activity-based payment, or waiting list go reduce).
- **Step-change claim**: if di trust free 7,300 bed days every year (one 20-bed ward) e fit actually close di ward: staff + running ≈ £1.5 million per year of real cash. Now di average cost maths near true.

Same intervention, three numbers wey you fit defend, depend on whether di change cross capacity step.

## How e take connect with software engineering

Cloud economics na natural marginal cost area:

- Marginal cost of one more CI run on capacity wey don already reserve ≈ £0, but di average cost per run (total platform spend ÷ runs) fit be several pounds. Chargeback system wey bill average cost dey push teams to under-use shared capacity wey actually free at di margin.
- For di oda side, "we save 30% of compute" only release cash if dem actually terminate instances or reduce reservations — di software version of di bed-day trap. See [savings wey dey release cash vs di ones wey no dey release am](../savings-wey-dey-release-cash-vs-di-ones-wey-no-dey-release-am/).

## Mistakes wey pipol dey make

- **To value capacity at average cost** and present am as cash (di classic one).
- **To assume say marginal cost no dey change.** E dey step for capacity boundaries (ward closure, licence tiers, reserved-instance commitments).
- **To use marginal cost for expansion decisions but average for contraction** inside di same case — pick based on di actual decision.

## Sources

- York Health Economics Consortium glossary: marginal cost. <https://yhec.co.uk/glossary/marginal-cost/>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
