# Carbon Footprint per QALY

Carbon per QALY na efficiency ratio — intervention carbon emissions (or emissions avoided) divide by di QALYs wey e deliver — direct version of cost per QALY, wey let you assess intervention carbon efficiency together with im cost efficiency. "Carbon-adjusted net monetary benefit" go one step further, put money on di carbon impact using UK Green Book official non-traded carbon values and net am against di standard [net monetary benefit](../net-monetary-benefit/).

## Why e dey important

NICE and NHS England now expect make you consider environmental impact together with cost and QALYs. NHS get public net-zero commitment: net zero for im direct emissions by 2040, and net zero for im full supply chain footprint by 2045. NICE health technology evaluations manual (PMG36) mention environmental sustainability as emerging consideration for technology appraisal. For digital health product, dis mean say carbon dey become fourth pillar of di value case, together with cost, QALYs, and [dominance on di efficiency frontier](../dominance-and-di-efficiency-frontier/) — e no replace any of dem, but na dimension wey well-built business case increasingly need to report.

## Di maths

```
Carbon per QALY = total_emissions_tonnes_co2e / total_qalys
  (a negative value means net emissions AVOIDED per QALY gained — a
  double win: better health and lower carbon)

Monetized carbon impact = emissions_tonnes_co2e × carbon_value_per_tonne
  (negative emissions × positive value = a negative cost, i.e. a benefit)

Carbon-adjusted NMB = net_monetary_benefit − monetized_carbon_impact
```

Dis one extend di cost/QALY efficiency frontier idea with second axis — carbon per QALY — di same "plot every option and see wetin dey dominated" logic as [dominance and di efficiency frontier](../dominance-and-di-efficiency-frontier/), applied to carbon instead of cost.

## Example wey we work out

Telehealth service replace physical visits, e avoid 5,000 car journeys per year at about 8kg CO2e each — 40 tonnes of CO2e avoided, written as negative emissions figure (−40.0 tonnes), and e deliver 25 QALYs per year:

```
Carbon per QALY = −40.0 / 25.0 = −1.6 tonnes CO2e avoided per QALY gained
```

Using Green Book non-traded carbon value (example figure, 2023 non-traded central value ≈ £269 per tonne CO2e — Green Book dey update carbon values every year, check am again before you quote am for live analysis):

```
Monetized carbon impact = −40.0 × £269 = −£10,760
```

−£10,760 "cost" na £10,760 benefit. If di intervention standalone net monetary benefit na £500,000:

```
Carbon-adjusted NMB = £500,000 − (−£10,760) = £510,760
```

Di carbon saving add to di case instead of comot from am — di double win wey di negative-emissions framing mean to bring out.

## How e take connect with software engineering

Dis na live, current meeting point with AI/cloud economics: di compute carbon footprint of training and running AI model now be real line item for NHS procurement, since NHS supplier contracts above certain thresholds require Carbon Reduction Plan. [Cloud unit economics](../cloud-unit-economics/) already dey track cost per unit of compute output; carbon per QALY na di natural template for future "carbon cost per inference" metric wey extend dat module and inference unit economics into di environmental dimension, though dat metric no exist yet.

## Mistakes wey pipol dey make

- **Gaming scope boundary**: to count only direct (Scope 1) emissions and leave supply chain (Scope 3) emissions comot, wey usually be di majority of digital health product real footprint.
- **To use old carbon value**: Green Book dey update im non-traded carbon values every year, so any £/tonne figure wey you quote must get date, no be quoted as fixed constant.
- **To take "carbon efficient" as replacement for "cost effective"**: low-carbon, low-value intervention still be poor use of NHS resources. Carbon na fourth pillar beside cost and QALYs, no be replacement for either.

## Sources

- NHS England, "Delivering a Net Zero National Health Service" (2020, updated 2022). <https://www.england.nhs.uk/greenernhs/publication/delivering-a-net-zero-national-health-service/>
- HM Treasury, The Green Book: Carbon Values supplementary guidance (updated annually; non-traded central value ≈ £269/tCO2e, 2023 — date any citation). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
