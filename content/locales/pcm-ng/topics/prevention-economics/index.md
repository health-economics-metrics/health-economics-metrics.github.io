# Prevention Economics

Di economics of intervening before disease happen or progress. Di main finding go surprise you: **most prevention no dey save money** — e dey buy health at good price. Di famous NEJM analysis by Cohen, Neumann and Weinstein find say less pass 20% of preventive interventions dey net cost-saving; di rest dey cost-effective at best.

## Why e dey important

"Prevention dey save money" na di false claim wey pipol dey repeat pass for health policy, and health economists dey scatter business cases wey dem build on am. Di honest structure: prevention cost money now (screening whole populations, treating risk factors for pipol wey for never sick) and e return health later — usually at *good* cost per QALY, sometimes with saving, sometimes at terrible price. To know which regime you dey inside na di analysis. Di difference matter for business: prevention product wey dem sell as "e save NHS money" dey invite audit wey e go fail; wey dem sell as "e buy QALYs at £4,000" fit win with di same facts. See [earlier intervention](../earlier-intervention/) for di within-pathway version. Before you cost prevention programme, [population attributable fraction](../population-attributable-fraction/) answer di sizing question first — how much of di targeted disease burden di risk factor wey di programme address fit reasonably remove.

## Di maths

```
Net cost of prevention (per person) =
    intervention cost × everyone treated
  − downstream costs avoided × the few who would have progressed
  (both discounted — the avoided costs are years away; see
   discounting-and-time-preference.md)

Cost-saving requires: intervention cost < P(progression) × avoided cost × discount factor
Cost-effective requires only: net cost / QALYs gained < threshold
```

Di prevention paradox: intervention cost dey multiply over di whole population; benefits dey land only on di few wey for get am.

## Example wey we work out

Hypertension management app wey dem offer to 100,000 at-risk adults, £25 per pesin per year. Over 10 years e prevent 400 strokes (each cost £45,000 discounted, and 3 QALYs lost).

```
Cost:    100,000 × £25 × 10 yrs (discounted ≈ ×8.3) ≈ £20.8M
Offsets: 400 × £45,000 = £18.0M
Net cost ≈ £2.8M — NOT cost-saving

QALYs gained = 400 × 3 = 1,200
Cost per QALY = 2.8M / 1,200 ≈ £2,300/QALY — outstandingly cost-effective
```

Same programme, both truths: e lose £2.8M in cash and e buy health at one tenth of di NICE threshold. Fund am on di second number; no ever promise di first.

## How e take connect with software engineering

Shift-left quality na prevention economics, warning included. Reviews, tests, and static analysis dey put cost on *every* change to catch issues for di few wey for progress to production incidents. Di defect-cost curve (10–100× by stage) dey play di role of stroke costs — and di honest conclusion be like health own: shift-left usually dey cost-*effective*, no be automatically cost-*saving*, because most issues wey dem flag for never become incidents (di counterfactual few problem). Compute am: total gate cost per period vs incidents wey you actually avoid × incident cost — di same worked example structure, with [NNT](../number-needed-to-treat/) as di unit per catch.

## Mistakes wey pipol dey make

- **To claim cost savings when di evidence only support cost-effectiveness** — di main error of prevention advocacy for both areas.
- **Future offsets wey you no discount**: benefits 15 years ahead at face value.
- **To ignore costs of overdiagnosis/overtreatment**: prevention dey find fake disease too — see [screening economics](../screening-economics/).

## Sources

- Cohen JT, Neumann PJ, Weinstein MC. "Does preventive care save money?" NEJM 2008. <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
- Masters R, et al. "Return on investment of public health interventions." JECH 2017. <https://pmc.ncbi.nlm.nih.gov/articles/PMC5537512/>
