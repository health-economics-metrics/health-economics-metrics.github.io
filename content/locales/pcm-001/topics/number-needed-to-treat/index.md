# Number Needed to Treat (NNT)

NNT na di number of patients wey must receive intervention make **one** extra patient benefit, over stated time frame. E dey turn percentage risk reductions — wey dey mislead — into effort-per-benefit units wey anybody fit reason with.

## Why e dey important

"E reduce heart attacks by 25%!" sound like e settle matter. If di baseline risk na 4% over 5 years, di absolute reduction na 1 percentage point, so **100 pipol must take di drug for 5 years make 1 benefit** — and all 100 dey pay di costs and side effects. NNT na di cure for relative-risk marketing, na why evidence-based medicine dey lead with am. Statins for primary prevention: NNT ≈ 50–100 over 5 years per heart attack avoided. Im mirror, **NNH** (number needed to harm), dey count how many you treat for each pesin wey get harm.

## Di maths

```
ARR = control event rate − treatment event rate   (absolute risk reduction)
NNT = 1 / ARR

NNH = 1 / (harm rate_treatment − harm rate_control)

Economic bridge:
cost per event prevented = NNT × cost per treatment course
```

Always talk di time frame and baseline population — NNT no get meaning without both.

## Example wey we work out

Falls prediction system for hospital flag high-risk patients for intervention (bed sensors, review, supervision). Trial: falls with injury drop from 3.2% to 2.4% of admissions.

```
ARR = 0.8 percentage points → NNT = 1/0.008 = 125
   (125 patients must get the intervention bundle to prevent 1 injurious fall)

Intervention cost ≈ £40/patient → cost per fall prevented = 125 × 40 = £5,000
Cost of an injurious inpatient fall (extra stay, imaging, litigation) ≈ £12,000
Net: prevention pays ~2.4:1 — and the QALY gain is on top.
```

Notice how NNT dey keep di claim honest: "e reduce falls by 25%" and "prevent one fall per 125 patients wey you treat" na di same result, wey dey persuade differently.

## How e take connect with software engineering

NNT na di correct unit for any gate or check wey act on many items to catch few: **"number of PRs wey must pass through di AI review gate to catch one defect wey for reach production."** If di gate review 400 PRs for each real catch (NNT = 400) at 4 minutes of developer attention each, one catch cost ~27 developer-hours — now compare dat one with di incident cost wey e prevent. NNH match false positives: how many PRs for each *false* flag, and wetin each one cost in attention and trust? Screening-style tooling (linters, security scanners, anomaly detection) suppose ship with NNT/NNH arithmetic — see [screening economics](../screening-economics/) to know why low prevalence make dis numbers brutal. [Number needed to screen](../number-needed-to-screen/) na di similar figure one level up, for whole screen-then-treat programme instead of treatment alone.

## Mistakes wey pipol dey make

- **No time frame**: "NNT = 50" no mean anytin; "NNT = 50 over 5 years" na claim.
- **To transplant baseline risk**: NNT wey dem compute for high-risk trial population dey collapse for low-risk deployment population.
- **To ignore NNH** — gate with NNT 400 and NNH 3 na nuisance generator, no be safety system.

## Sources

- Laupacis A, Sackett DL, Roberts RS. "An assessment of clinically useful measures of the consequences of treatment." NEJM 1988. <https://pubmed.ncbi.nlm.nih.gov/3374545/>
- TheNNT explained. <https://www.thennt.com/thennt-explained/>
