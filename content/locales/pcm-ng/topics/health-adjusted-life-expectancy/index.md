# Health-Adjusted Life Expectancy (HALE)

HALE na population-level summary: di number of years wey pesin fit expect to live *with full health*, after you discount di years wey pesin spend for sickness or disability. Global HALE at birth na about 61.9 years against life expectancy of 73.3 (WHO, 2019 data) — humans dey live dia last ten years, on average, with health wey no complete.

## Why e dey important

HALE na di north-star metric of national and global health policy — di numerator of "healthy ageing" targets and di gap wey e expose (life expectancy minus HALE) na di burden wey prevention, early intervention, and chronic disease management dey try close. Digital health strategies for ministry level dey justify with HALE terms; portfolio of apps, screening services, and monitoring programmes dey eventually roll up here.

## Di maths

Di standard computation na di **Sullivan method**:

```
HALE_age_x = Σ (life-table person-years at each age ≥ x × proportion in full health)
             / survivors at age x

"proportion in full health" = 1 − Σ (prevalence_condition × disability weight)
```

Inputs: standard life table plus prevalence and disability weights for health states (from Global Burden of Disease data). HALE relate to [DALYs](../disability-adjusted-life-year/) — population DALY burden and di HALE gap na two views of di same lost health.

## Example wey we work out

National digital hypertension programme: 500,000 enrol, average blood pressure control improve enough to cut stroke incidence by 0.2 percentage points per year. Model am over di cohort lifetime, strokes wey dem avert save 15,000 disability-weighted years (YLD at weight 0.32 plus YLL from fatal strokes).

```
HALE contribution ≈ 15,000 healthy years / 500,000 people
                  ≈ 0.03 years (≈ 11 days) of HALE per enrolled person
```

Eleven days sound small — but at population scale na how national metrics dey really move: ministries dey buy millions of tiny per-pesin gains. Dis arithmetic also show why **reach dey dominate**: intervention wey twice effective with one tenth of di enrolment dey move HALE five times less. See [reach and equity](../reach-and-equity/).

## How e take connect with software engineering

HALE na fleet-health metric pattern: **expected service life × proportion of dat life wey healthy**. Platform team fit compute "healthy service life expectancy" across im estate — years wey service suppose run, discounted by time wey e spend for degraded, deprecated, or incident states (weights from SLO shortfall). E change reliability from point availability to lifetime health, and direct remediation to di systems wey dey drag di estate HALE down.

## Mistakes wey pipol dey make

- **HALE dey move slow and many things cause am** — no single intervention dey "move HALE" wey you fit measure; claim di modelled contribution, no be di national statistic.
- **Prevalence data dey lag** years behind; recent gains no go show for official HALE.
- **To compare HALE across countries** with different health state measurement dey risky; use am longitudinally inside one system.

## Sources

- WHO indicator registry: HALE. <https://www.who.int/data/gho/indicator-metadata-registry/imr-details/66>
- Global Burden of Disease study (IHME). <https://www.healthdata.org/research-analysis/gbd>
