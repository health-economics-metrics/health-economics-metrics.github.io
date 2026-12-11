# Disability-Adjusted Life Year (DALY)

DALY na one year of healthy life wey lose — di burden-side mirror of [QALY](../quality-adjusted-life-year/). Where QALYs count health wey you *gain*, DALYs count health wey disease make you *lose*; dem dey value interventions by DALYs wey dem **avert**.

## Why e dey important

DALY na di global health standard (WHO, Global Burden of Disease study, and most health ministries for low- and middle-income countries dey plan in DALYs). If your software dey target international health systems, donors, or programmes wey follow WHO, di value language na DALYs averted, no be QALYs gained. WHO-CHOICE old benchmark: intervention wey avert one DALY for less pass 1× GDP per capita na "highly cost-effective," 1–3× GDP per capita na "cost-effective" (WHO now no dey encourage strict use of dis bands, but pipol still dey use dem everywhere).

## Di maths

```
DALY = YLL + YLD

YLL (years of life lost)         = deaths × standard life expectancy at age of death
YLD (years lived with disability) = prevalence × disability weight

disability weight ∈ [0, 1], 0 = full health, 1 = equivalent to death
(weights published by the Global Burden of Disease study)
```

## Example wey we work out

Screening reminder platform for one region increase early detection of one disease. Every year e prevent 10 early deaths (each lose 20 years compared to standard life expectancy) and prevent 200 pipol from living one year with condition wey get disability weight of 0.2.

```
YLL averted = 10 × 20        = 200
YLD averted = 200 × 0.2      = 40
DALYs averted               = 240 per year
```

If di platform cost $600,000 per year to run, di cost per DALY averted na 600,000 / 240 = **$2,500**. For country wey get GDP per capita of $8,000, dat one dey well under di 1× GDP benchmark — "highly cost-effective" for WHO-CHOICE language.

## How e take connect with software engineering

- Digital health wey dey target global health funders (Gavi, Global Fund, national programmes) suppose express impact as **cost per DALY averted** — na di metric wey grant reviewers don already dey think with.
- DALY na also useful *burden accounting* template for engineering: incidents, flaky builds, and legacy wahala na "years lived with disability" for codebase — burden inventory wey weigh toil go tell you where fixing dey buy di most "healthy engineering years," di same way GBD burden tables dey direct health spending.

## Mistakes wey pipol dey make

- **QALYs gained no be DALYs averted by number** — different weights, different life tables, different conventions (DALYs dey use age weighting and discounting inside di measure before). No convert am anyhow.
- **To use GDP-multiple thresholds as rubber stamp** — WHO itself dey warn say dem ignore budget and opportunity cost; see [willingness-to-pay thresholds](../willingness-to-pay-thresholds/).
- **To claim DALYs for whole population from efficacy per user** without multiplying through uptake and adherence — see [reach and equity](../reach-and-equity/).

## Sources

- WHO indicator registry: DALYs. <https://www.who.int/data/gho/indicator-metadata-registry/imr-details/158>
- Bertram MY, et al. "Cost-effectiveness thresholds: pros and cons." (WHO) <https://pmc.ncbi.nlm.nih.gov/articles/PMC4339959/>
- Marseille E, et al. on GDP-based thresholds, Health Policy and Planning. <https://academic.oup.com/heapol/article/32/1/141/2555408>
