# Health Technology Assessment (HTA)

HTA na di formal, institutional process wey health systems dey use decide whether technology — drug, device, or software — worth paying for. E combine clinical effectiveness evidence with economic evaluation under published, compulsory method.

## Why e dey important

If you dey sell enter national health service, HTA body fit literally decide your market access. To know di local process na to know your real regulator of value:

- **NICE (England)**: statutory appraisals under defined *reference case* — QALYs from [EQ-5D](../eq-5d/), NHS+PSS [perspective](../analysis-perspective/), 3.5% [discounting](../discounting-and-time-preference/), [PSA](../probabilistic-sensitivity-analysis/) compulsory — judged against £20k–£30k/QALY with [severity modifiers](../qaly-shortfall-and-severity-modifiers/); highly specialized technologies up to £100k+ with weighting.
- **ICER (US, no be government)**: evidence reports with *health-benefit price benchmark* — di price wey product go dey cost-effective at $100k–$150k per QALY/evLYG — wey dem dey use as bargaining power; plus budget impact "affordability alerts."
- **Canada (CADTH → CDA-AMC)**: reimbursement reviews at ≈CAD$50k/QALY; historically dem request price cuts for ~95% of submissions.

## Di maths

HTA power no be formula; na **compulsory method**: every submission compute di same [ICER](../incremental-cost-effectiveness-ratio/) under di same reference case rules, so results fit compare across products and years. Di reference case specify outcome measure, utility instrument, perspective, how to choose comparator, discount rate, time horizon, and uncertainty analysis — e comot every freedom wey sponsor for use game am.

## Example wey we work out

Digital therapeutic submit to NICE-style evaluation:

```
Model: ΔC = +£450/patient, ΔE = +0.03 QALYs → ICER = £15,000/QALY ✓ under £20k
Reference-case checks:
  utilities from EQ-5D-5L with UK value set              ✓
  comparator = current care pathway (not "no treatment") ✓
  PSA: 71% probability cost-effective at £20k            ✓ (reported)
  severity modifier: shortfall below ×1.2 bounds         — none claimed
Recommendation: routine commissioning, with real-world data collection.
```

Di sponsor own preferred analysis show £9,000/QALY; di reference case push am go £15,000 by forcing di honest comparator. Dat gap na *why* reference cases dey exist.

## How e take connect with software engineering

Di thing wey transfer na **internal reference case**: one compulsory method for all tooling/platform business cases — declared comparator, standard unit costs (see [national tariff and unit costs](../national-tariff-and-unit-costs/) for di pattern), fixed discount rate, required sensitivity analysis, standard template. "AMCP dossier for tools" wey you submit to platform council make proposals comparable and gaming visible, exactly like HTA dey do for medicine. Start smaller pass NICE: two-page template plus published price book beta pass no standard at all.

To know how multi-cycle HTA model dem dey actually simulate cohort by cycle, see [Markov cohort simulation](../markov-cohort-simulation/).

## Mistakes wey pipol dey make

- **To take HTA as formality after regulatory clearance** — CE/UKCA/FDA clearance talk say product safe; HTA decide whether e *worth buying*. Different bar, different evidence.
- **To build economic model after di trial** — you suppose design evidence generation backwards from wetin reference case require.
- **To ignore differences between countries**: ICER wey fit fund for US at $120k/QALY go fail NICE at £30k; plan evidence and pricing per market.

## Sources

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- ICER 2023 Value Assessment Framework. <https://icer.org/our-approach/methods-process/value-assessment-framework/>
- Canada's Drug Agency (CDA-AMC). <https://www.cda-amc.ca/>
