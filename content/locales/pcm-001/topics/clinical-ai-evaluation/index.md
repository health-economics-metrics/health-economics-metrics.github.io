# Clinical AI Evaluation

Di core statistics to evaluate clinical AI or diagnostic model: sensitivity, specificity, AUROC, predictive values, and number needed to screen. Di central economic lesson: **great AUROC no mean cost-effective deployment** — value depend on di operating point, di prevalence, and wetin happen downstream of every positive.

## Why e dey important

Regulators (FDA, MHRA) dey authorise clinical AI at one **locked operating point** — specific sensitivity/specificity pair (for example, di first FDA-cleared autonomous diabetic retinopathy system: sensitivity 87.2%, specificity 90.7% for im main trial). Health economists den ask di question wey accuracy metrics no fit answer: at your deployment population prevalence, how much each detection *cost*, and e worth to act on am? Economic evaluation of retinopathy screening AI (npj Digital Medicine 2024) show say higher accuracy alone no guarantee cost-effectiveness once you count referral costs.

## Di maths

```
Sensitivity = TP / (TP + FN)        — of the truly positive, share caught
Specificity = TN / (TN + FP)        — of the truly negative, share cleared
AUROC       = P(model ranks a random positive above a random negative)
              0.5 chance … 1.0 perfect; threshold-independent — and therefore
              deployment-decision-insufficient

PPV = TP / (TP + FP)   ← prevalence-dependent (Bayes); collapses when rare
NPV = TN / (TN + FN)

NNS  ≈ 1 / (prevalence × sensitivity)       — screened per true case found
Cost per true case = programme cost / TP      — the economic bottom line
```

## Example wey we work out

Same model, two settings — sensitivity 90%, specificity 93%:

```
Specialist clinic (prevalence 20%):
  PPV = (0.9×0.2)/(0.9×0.2 + 0.07×0.8) = 0.18/0.236 ≈ 76%  → 3 in 4 alerts real

Primary care (prevalence 1%):
  PPV = (0.9×0.01)/(0.9×0.01 + 0.07×0.99) = 0.009/0.0783 ≈ 11.5%
  → 8 in 9 alerts false; workup at £350 each:
  cost per true case = (0.009 + 0.0693) × 350 / 0.009 ≈ £3,045 per case found
```

Identical model, economics wey differ completely — na why site-specific evaluation na regulatory theme and why "our model get 0.95 AUROC" na di beginning of economic case, no be di end. See [screening economics](../screening-economics/) for di full programme maths.

## How e take connect with software engineering

For engineers wey dey build or buy clinical AI: **ship di confusion matrix at di deployment prevalence**, no be ROC curve alone; **make threshold be economic decision** — di sens/spec trade-off suppose minimise expected cost (missed cases × cost of miss vs false alarms × cost of workup), no maximise benchmark statistic; and recognise di same maths for your own tooling — alert systems, anomaly detectors, and security scanners na diagnostic tests over low-prevalence event streams, with alert fatigue as di [NNH](../number-needed-to-treat/). Model updates wey shift di operating point dey reopen di economics (and di regulatory clearance — see [AI regulatory evaluation](../ai-regulatory-evaluation/)).

## Mistakes wey pipol dey make

- **To shop for AUROC**: to compare models on AUROC when dem go run at one threshold — compare at di operating point.
- **To quote trial-prevalence PPV for real-world deployment** — di classic one; always compute again at local prevalence.
- **Spectrum bias**: models wey dem validate on obvious cases vs healthy controls dey perform pass on di unclear middle wey dominate real practice.
- **No downstream pathway costing**: every positive dey trigger workup; model na intervention on di economics of di *whole pathway*.

## Sources

- Diagnostic accuracy measures reference. <https://www.medcalc.org/en/manual/roc-curves.php>
- Economic evaluation of AI retinopathy screening, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01032-9>
- Laupacis et al., NEJM 1988 (NNT foundations). <https://pubmed.ncbi.nlm.nih.gov/3374545/>
