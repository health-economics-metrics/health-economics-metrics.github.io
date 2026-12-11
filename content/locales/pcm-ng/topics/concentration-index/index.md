# Concentration Index

Di Concentration Index (Wagstaff, Paci, van Doorslaer, 1991) na di standard statistical measure of inequality wey relate to socioeconomic status for one health variable, e range from -1 to 1. Negative mean say di health variable gather among socioeconomically disadvantaged pipol, positive mean say e gather among better-off pipol, and zero mean no consistent socioeconomic slope — e turn suspicion about unequal distribution into one single number wey you fit compare.

## Why e dey important

Programme fit look effective on total and still deliver im benefit almost entirely to pipol wey already dey better off. Distribution concerns like dis na exactly wetin [reach and equity](../reach-and-equity/) dey track descriptively — reach split by deprivation quintile, equity gap between top and bottom groups — but split table no dey compress into one trend line, and you no fit easily compare am across two completely different interventions wey dem measure on different scales. Di Concentration Index solve both problems: dem compute am di same way for any health variable against any socioeconomic ranking, so national health service fit track whether one digital service inequality dey widen or narrow release after release, and fit compare di distribution fairness of app rollout against, say, screening programme, on di same normalised scale.

## Di maths

```
CI = (2 / mean(health_values)) × Cov(health_values, socioeconomic_ranks)

Cov(X, Y) = mean(X × Y) − mean(X) × mean(Y)   (population covariance)

socioeconomic_ranks: each person's fractional rank in the socioeconomic
distribution, in [0, 1] (0 = most disadvantaged, 1 = most advantaged;
for grouped/banded data, conventionally the midpoint rank of each group)
```

Dis na di "convenient covariance formula" (O'Donnell, van Doorslaer, Wagstaff, Lindelow, World Bank 2008) — di standard practitioner shortcut to compute di Concentration Index direct from paired observations, without first drawing and integrating under concentration curve.

## Example wey we work out

Self-reported good health score (1 = worst, 4 = best) wey dem observe across four socioeconomic quartiles of equal size, each represented by im quartile midpoint rank:

```
health_values        = [1.0, 2.0, 3.0, 4.0]
socioeconomic_ranks  = [0.125, 0.375, 0.625, 0.875]

mean(health_values)        = 2.5
mean(health × rank)        = mean([0.125, 0.75, 1.875, 3.5]) = 1.5625
mean(socioeconomic_ranks)  = 0.5

Cov = 1.5625 − 2.5 × 0.5 = 0.3125

CI = 2 × 0.3125 / 2.5 = 0.25
```

Positive `0.25` mean say dis health score gather among di socioeconomically advantaged group — respondents with higher score lean toward di better-off end of di ranking.

## How e take connect with software engineering

Dis na di same covariance-based inequality measurement wey economics generally dey use (cousin of Gini coefficient), and e map onto measuring whether software product benefits gather among user segments wey already get advantage instead of spread fairly — direct extension of [reach and equity](../reach-and-equity/) (RE-AIM "reach" dimension) into formal statistical measure instead of gap wey you just describe. Where reach-and-equity report impact per group, Concentration Index compress di whole distribution into one signed number, wey fit as single tracked KPI across releases — practical for dashboard, where full split breakdown no be.

## Mistakes wey pipol dey make

- **Sign convention drift**: di sign depend on how you define both di health variable and di rank — to flip either one flip di sign, so you must always state di convention clear beside any value wey you report.
- **Boundary ranks instead of midpoint ranks**: grouped or banded socioeconomic data (like quintiles) require make you use each group fractional rank at im *midpoint*, no be im boundary, or di index go biased.
- **To read "near zero" as "no inequality"**: Concentration Index near zero mean "no consistent socioeconomic slope", no be "no inequality" in absolute sense — inequalities wey offset for different directions fit cancel out.

## Sources

- Wagstaff A, Paci P, van Doorslaer E. "On the measurement of inequalities in health." Soc Sci Med. 1991;33(5):545-57.
- O'Donnell O, van Doorslaer E, Wagstaff A, Lindelow M. "Analyzing Health Equity Using Household Survey Data." World Bank. 2008 — the standard practitioner handbook, source of the convenient covariance formula used here. <https://openknowledge.worldbank.org/entities/publication/98380884-0d1d-53d2-b95f-ec6be2019414>
