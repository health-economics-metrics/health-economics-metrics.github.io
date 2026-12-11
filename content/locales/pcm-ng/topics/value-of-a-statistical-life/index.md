# Value of a Statistical Life (VSL)

Value of a statistical life (VSL) — wey dem call "value of a prevented fatality" (VPF) for UK — na di amount wey *population* collectively willing to pay to reduce di risk of one statistical death, wey dem get from wage-risk trade-off studies (how much extra pay workers dey demand for riskier work) and stated-preference surveys. E no be di price of any particular pesin life; na population-risk construct, and software engineer wey dey build systems to reduce risk — triage algorithms, ambulance dispatch, safety monitoring — need to know say e come from different theoretical tradition pass [willingness-to-pay thresholds](../willingness-to-pay-thresholds/).

## Why e dey important

VSL/VPF na di standard tool to put money on mortality risk reductions for regulatory cost-benefit analysis: transport safety, environmental regulation, and some public health interventions all dey run dia business case through am. HM Treasury Green Book dey publish VPF figure wey dem get from UK labour-market and survey evidence, and Department for Transport dey use am direct for road safety appraisal. Na truly different valuation tradition from QALY × willingness-to-pay threshold method: di threshold approach dey value health gains against wetin health *budget* dey currently produce at di margin, whereas VSL/VPF dey value risk reduction against wetin pipol for labour market or survey show say dem go pay for am. Di two frameworks no dey always reconcile, and to use both inside di same case without talking am na common analytical error.

## Di maths

```
Deaths averted = population × risk_reduction_per_person
  (risk_reduction_per_person is a probability, e.g. 0.000001 = 1-in-a-million
   reduction in annual mortality risk)

Monetized mortality benefit = deaths_averted × value_of_prevented_fatality
```

## Example wey we work out

Region of 800,000 pipol benefit from road safety digital dispatch/triage intervention wey reduce each pesin yearly risk of death by 1 in one million (0.000001):

```
Deaths averted = 800,000 × 0.000001 = 0.8
```

Using UK Value of a Prevented Fatality, £2,180,000 (HM Treasury/DfT figure, 2023/24 prices — Green Book dey update am every year, check am again before you quote am for live analysis):

```
Monetized mortality benefit = 0.8 × £2,180,000 = £1,744,000/year
```

Just under £1.75 million every year of mortality benefit for money, from risk reduction wey most of di affected population no go ever notice one by one.

## How e take connect with software engineering

Safety-critical software teams — medical device firmware, autonomous vehicle software, industrial control systems — dey face exactly dis pricing problem when dem dey build cost-benefit case for safety investment: how you go price "prevent one big catastrophic failure" when di failure rare, severe, and spread across large population of users? VSL/VPF na decades-old, publicly documented real-world example of how to put number on rare, severe, population-level risk reduction — e get di same shape of argument as pricing SRE investment against rare catastrophic outage, only with death outcome instead of downtime outcome.

## Mistakes wey pipol dey make

- **To take VSL as "di price of one particular life"**: e no be am. VSL/VPF na population statistical construct wey dem get from risk reduction trade-offs across many pipol, no be valuation of any particular pesin life or death.
- **To count twice against QALY-based net monetary benefit calculation**: to use VSL/VPF figure and separate QALY × threshold calculation inside di same case, without reconciling dem, dey quietly count di value of di same averted deaths twice. Pick one framework for one case.
- **To carry VSL estimate go anoda context without adjustment**: VSL wey dem get from one country labour market, or from working-age wage-risk data, if you apply am unadjusted to different income context or different population (children, retirees), na old methodological wahala wey pipol still dey argue — e never solve.

## Sources

- HM Treasury, The Green Book: Central Government Guidance on Appraisal and Evaluation — Value of a Prevented Fatality supplementary guidance (2023/24 prices; Green Book values are updated annually). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government>
- US EPA, "Mortality Risk Valuation" (for the US VSL tradition, cited for contrast with the UK VPF figure above). <https://www.epa.gov/environmental-economics/mortality-risk-valuation>
- Viscusi WK, Aldy JE. "The Value of a Statistical Life: A Critical Review of Market Estimates Throughout the World." J Risk Uncertain. 2003;27(1):5-76.
