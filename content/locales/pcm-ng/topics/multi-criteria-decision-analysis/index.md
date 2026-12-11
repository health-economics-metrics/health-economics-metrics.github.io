# Multi-Criteria Decision Analysis (MCDA)

Multi-criteria decision analysis (MCDA) na weighted-sum scoring model wey dem dey use for health technology assessment when single ICER/willingness-to-pay threshold no capture everytin wey decision maker care about: equity, unmet need, innovation, budget impact, disease severity. Each criterion get weight wey show how important e be (collected from stakeholders, weights sum to 1), each option get normalised score per criterion (usually 0–1), and di total score na di weighted sum — di same maths shape as software vendor selection scorecard.

## Why e dey important

Dem dey use MCDA for frameworks like EVIDEM, and some HTA bodies dey use am for orphan/rare disease appraisals where strict cost-per-QALY threshold approach too narrow to capture everytin wey matter for one decision. ISPOR MCDA Emerging Good Practices Task Force formalise good-practice guidance to collect weights and scores in way wey you fit defend, exactly because decision wey dem weigh anyhow easy to construct and easy to game. When health technology truly get value dimensions wey single [willingness-to-pay threshold](../willingness-to-pay-thresholds/) no fit represent — severity, innovation, equity — MCDA give decision makers clear, auditable structure to combine dem, instead of judgement wey nobody talk.

## Di maths

```
MCDA score = Σ_i (weight_i × score_i)

weights should sum to 1 (elicited via stakeholder methods such as swing
weighting or the Analytic Hierarchy Process)
```

## Example wey we work out

HTA committee score digital therapeutic on four criteria:

```
Criterion                          Weight   Score   Weight × Score
Clinical benefit                   0.4      0.8     0.32
Cost impact                        0.3      0.5     0.15
Disease severity / unmet need      0.2      0.9     0.18
Innovation                         0.1      0.6     0.06
                                    ─────                ─────
                                    1.0                  0.71
```

Weights sum to 1.0 (0.4 + 0.3 + 0.2 + 0.1), and di MCDA score na 0.71 (0.32 + 0.15 + 0.18 + 0.06). Di committee compare 0.71 against threshold wey dem agree before, or rank am against competing technologies wey dem score di same way.

## How e take connect with software engineering

Dis na exactly di same maths as weighted vendor selection scorecard, RFP evaluation matrix, or feature prioritisation scoring model — see [build vs buy](../build-vs-buy/), a classic weighted scorecard use case for software procurement. E also good to contrast am with [WSJF and CD3](../wsjf-and-cd3/): WSJF/CD3 na prioritisation method wey base on *ratio* (cost of delay divide by job size or duration), while MCDA na weighted *sum*. MCDA and WSJF/CD3 na two different structural answers to "how we go rank competing options," and to know which one one decision really need — additive value across independent criteria, versus value density per unit of scarce capacity — matter pass which formula look more serious.

## Mistakes wey pipol dey make

- **Weight collection bias**: anybody wey set di weights don actually decide di ranking, so "formula" fit wash political or commercial decision make e look like objective calculation. Write down who set di weights and how.
- **To count criterion twice wey don dey captured elsewhere**: to score "cost-effectiveness" as one criterion while you *also* score "cost impact" separate dey over-weigh money compared with di oda criteria without anybody intending am.
- **Fake precision**: two-decimal weighted score (0.71) mean say e rigorous pass wetin di underlying 0–10 stakeholder ratings fit support, and dem often no dey report di variability between raters for dose ratings at all.

## Sources

- Thokala P, Devlin N, Marsh K, et al. "Multiple Criteria Decision Analysis for Health Care Decision Making — An Introduction: Report 1 of the ISPOR MCDA Emerging Good Practices Task Force." Value Health. 2016;19(1):1-13.
- Goetghebeur MM, Wagner M, Khoury H, et al. "Evidence and Value: Impact on DEcisionMaking — the EVIDEM framework and potential applications." BMC Health Serv Res. 2008;8:270.
