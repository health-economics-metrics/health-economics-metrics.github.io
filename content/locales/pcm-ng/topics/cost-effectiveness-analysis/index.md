# Cost-Effectiveness Analysis (CEA)

CEA dey compare costs of alternative interventions against one single outcome wey dem measure in **natural units** — life-years, cases wey dem detect, admissions wey dem avoid, mmHg of blood pressure wey reduce. Im output na cost per unit of outcome.

## Why e dey important

CEA na di workhorse comparison when all options dey target di same outcome. E dey answer "which of dis ways to achieve X na di best use of money?" — but *no* be "X worth achieving at all?" (dat one need [cost-benefit analysis](../cost-benefit-analysis/)) and *no* be "how X compare with priorities wey no relate?" (dat one need [cost-utility analysis](../cost-utility-analysis/) and generic outcome like di QALY).

## Di maths

Di comparison statistic na di [ICER](../incremental-cost-effectiveness-ratio/) in natural units:

```
ICER = (Cost_A − Cost_B) / (Effect_A − Effect_B)
     = £ per additional case detected / admission avoided / etc.
```

Procedure: define di outcome unit; cost every option from di same [perspective](../analysis-perspective/) over di same [time horizon](../time-horizon/); comot dominated options ([efficiency frontier](../dominance-and-di-efficiency-frontier/)); compute incremental ratios along di frontier.

## Example wey we work out

Three ways to find atrial fibrillation wey dem never diagnose inside population of 100,000:

```
Option                    Cost        Cases found
Opportunistic pulse checks £150,000       300
Pharmacy screening events  £400,000       520
Wearable-based screening   £900,000       610

ICER pharmacy vs pulse:  (400k−150k)/(520−300) = £1,136 per additional case
ICER wearable vs pharmacy:(900k−400k)/(610−520) = £5,556 per additional case
```

Whether £5,556 per extra case "worth am" depend on di value of one case wey you find (stroke prevention later) — CEA dey rank di options but adoption decision need dat outside valuation. Notice say di wearable option *average* cost per case (900k/610 = £1,475) look fine; di *incremental* £5,556 na di honest number for expansion decision.

## How e take connect with software engineering

CEA na di correct template anytime options share one outcome: cost per flaky test wey you remove across three fix approaches; cost per incident wey you avoid across observability vendors; cost per successful deployment across CI architectures. Di discipline wey e enforce — one declared outcome unit, incremental (no be average) ratios, dominated options comot first — dey kill most bad vendor comparisons before pricing talk even start.

## Mistakes wey pipol dey make

- **To compare options with different outcomes** ("cases found" vs "satisfaction") inside one CEA — dat one need [cost-consequence analysis](../cost-consequence-analysis/) or generic outcome.
- **Average cost-effectiveness ratios** wey dem present where incremental ones dey needed (di wearable example above).
- **Outcome units wey dem choose to flatter**: "alerts generated" na output, no be outcome; insist on units wey carry value.

## Sources

- CDC POLARIS: cost-effectiveness analysis. <https://www.cdc.gov/policy/polaris/economics/cost-effectiveness/index.html>
- York Health Economics Consortium glossary. <https://yhec.co.uk/glossary/cost-effectiveness-analysis/>
