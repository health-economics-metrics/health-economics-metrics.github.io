# Dominance and Di Efficiency Frontier

One option dey **dominated** if anoda option cost less *and* deliver more. Di **efficiency frontier** na wetin remain after you comot di dominated options: di set of choices where to get more you must pay more.

## Why e dey important

Before any argument about threshold or budget, health technology assessment first dey comot options wey nobody suppose ever pick. To plot every option for cost-vs-effect plane and draw di frontier na five-minute exercise wey dey regularly kill half of shortlist. Incremental comparisons ([ICERs](../incremental-cost-effectiveness-ratio/)) den dey computed only *along di frontier*, each option against di next cheapest option wey no dey dominated — never against "do nothing" when beta middle options dey.

## Di maths

```
Strict dominance:   A dominates B if Cost_A ≤ Cost_B and Effect_A ≥ Effect_B
                    (with at least one strict inequality)

Extended dominance: B is ruled out if a mix of A and C achieves more effect
                    per pound — detected when ICERs decrease as you move up
                    the frontier. Valid frontier ICERs must be increasing.
```

Procedure: arrange options by effect; comot di strictly dominated ones; compute pairwise ICERs between neighbours; comot any option wey im ICER pass di one of di next more effective option (extended dominance); repeat until ICERs dey increase steady.

## Example wey we work out

Four options to reduce missed appointments (effect = appointments wey you recover per year):

```
Option          Cost/yr    Recovered
Do nothing      £0         0
SMS reminders   £20,000    2,000
Phone calls     £120,000   2,200
SMS + AI triage £90,000    3,500
```

Phone calls dey **strictly dominated** by SMS + AI triage (e cost more, recover less). Frontier: nothing → SMS → SMS + AI.

```
ICER(SMS vs nothing)   = 20,000 / 2,000  = £10 per appointment recovered
ICER(SMS+AI vs SMS)    = (90,000 − 20,000) / (3,500 − 2,000) = £46.67 per appointment
```

ICERs dey increase → di frontier valid. At about £160 saved for each hospital appointment wey you recover (see [did-not-attend rate](../did-not-attend-dna-rate/)), both frontier steps worth taking; di phone bank proposal no suppose ever reach di committee.

## How e take connect with software engineering

Build di same chart for any tooling decision: cost per year for one axis, measured outcome (hours saved, incidents avoided, deploys wey e enable) for di oda. Points wey dey up and left of di frontier don comot before anybody argue about budget. Dis one change vendor selection from feature checklist argument to "you don dey dominated; meeting don finish." E also expose di common enterprise habit of buying di most expensive option for small small gain — e only legitimate if di incremental price per incremental unit na one wey di org go pay with open eye.

## Mistakes wey pipol dey make

- **To compare everytin with baseline** instead of with di next option for di frontier — dis dey flatter expensive options by hiding cheaper ones wey nearly be di same.
- **Single-dimension effect scores** wey hide wetin matter; if two outcomes count, either combine dem in way wey you fit defend (see [cost-utility analysis](../cost-utility-analysis/)) or show two frontiers.
- **To forget uncertainty**: options near di frontier fit swap places under [sensitivity analysis](../sensitivity-analysis/).

## Sources

- York Health Economics Consortium glossary: dominance. <https://yhec.co.uk/glossary/dominance/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
