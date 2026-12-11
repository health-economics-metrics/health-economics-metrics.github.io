# Population Attributable Fraction (PAF)

PAF na di proportion of disease or outcome burden for population wey you fit attribute to one specific risk factor exposure — di share wey go disappear if you comot di exposure completely. E turn "dis risk factor double your odds" into population-level number wey commissioner fit actually plan with: how many cases, and how much cost, one exposure really worth chasing.

## Why e dey important

Levin bring PAF for 1953 to answer one narrow, concrete question: if nobody smoke, how much lung cancer go disappear? Di same arithmetic now dey size national prevention planning everywhere from tobacco and obesity strategies to di risk factor rankings of WHO Global Burden of Disease study, because relative risk alone no talk anytin about impact — risk factor fit double your odds of rare event and hardly move population disease burden, or raise odds of common event small and still account for huge share of cases. PAF na wetin turn "risk factor X dangerous" into "to comot risk factor X go prevent dis many cases per year," wey be di number prevention programme business case actually need. See [prevention economics](../prevention-economics/) for wetin e cost to act on dat number once you get am.

## Di maths

```
PAF = prevalence_exposed × (relative_risk − 1) / (1 + prevalence_exposed × (relative_risk − 1))

prevalence_exposed = fraction of the population exposed to the risk factor (0–1)
relative_risk      = risk of the outcome in exposed vs. unexposed people (e.g. 2.5 = 2.5×)

Cases attributable = total_cases × PAF
```

PAF dey rise with both exposure prevalence and relative risk — small elevated relative risk (say 1.5×) wey attach to very common exposure fit produce bigger PAF pass dramatic relative risk (say 5×) wey attach to rare one. Na di whole reason why e dey exist as number wey differ from relative risk.

## Example wey we work out

One risk factor dey for 30% of population (`prevalence_exposed = 0.3`) and e raise di risk of di outcome 2.5 times (`relative_risk = 2.5`):

```
PAF = 0.3 × (2.5 − 1) / (1 + 0.3 × (2.5 − 1))
    = 0.3 × 1.5 / (1 + 0.3 × 1.5)
    = 0.45 / 1.45
    ≈ 0.3103 (31.0%)

With 1,000 cases/year in the population:
Cases attributable = 1,000 × 0.3103 ≈ 310 cases/year
```

Just under one third of dis outcome yearly burden dey attributable to di exposure — to comot am completely (di theoretical ceiling; no real intervention dey reach 100% exposure removal) go prevent about 310 of di 1,000 cases every year.

## How e take connect with software engineering

PAF na di epidemiology version of "how much of our incident volume we fit attribute to dis one root cause?" — di same shape of question wey teams dey ask when dem dey size one specific class of deploy or dependency against total production incidents, instead of treating every incident as equally worth fixing di same way. Root cause category wey dey for large share of deploys with only small relative risk of causing incident fit outrank rare, high-relative-risk category for where to spend engineering effort first — exactly di PAF insight, translated.

## Mistakes wey pipol dey make

- **To add PAFs across risk factors**: PAFs for several factors wey affect di same outcome no dey add reach 100% — dem fit pass am in total, because factors dey interact and share causal pathways. Take each PAF as "if only dis factor comot," no ever take am as partition of total risk.
- **To transplant relative risk across populations**: relative risk wey dem estimate for one population (different baseline exposure prevalence, different confounders) go compute misleading PAF if you apply am to anoda population exposure prevalence.
- **To confuse PAF with attributable risk in di exposed**: PAF na population-level and depend on exposure prevalence; attributable risk in di exposed na individual-level and e no depend. Dem answer different questions — no quote one to answer di oda.

## Sources

- Levin ML. "The occurrence of lung cancer in man." Acta Unio Int Contra Cancrum. 1953;9(3):531-41.
- Rockhill B, Newman B, Weinberg C. "Use and misuse of population attributable fractions." Am J Public Health. 1998;88(1):15-9.
