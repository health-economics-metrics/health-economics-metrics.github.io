# Human Capital Approach vs Friction Cost Method

Dis na di two methods wey dey compete to value lost productivity — from sickness, disability, or death — for cost-of-illness and cost-benefit studies. Human Capital Approach (HCA) dey value all lost output for di full duration of absence at di wage rate; Friction Cost Method (FCM) dey value am only for di shorter period wey employer actually need to restore production. To choose between dem dey change indirect cost estimate by two times or more.

## Why e dey important

Indirect (productivity) costs na one of di line items wey pipol dey argue about pass for health economics because di two standard methods disagree sharp sharp. HCA take every day of absence as one day of output wey di economy truly lose, valued at full wage for di full duration — or, for death or permanent disability, for di remaining working life. FCM argue say for economy wey get unemployment and slack for labour market, most of long absence no actually reduce national output once employer don train replacement or share di work; only di "friction period" — di time to restore production to how e be before — na real loss. So FCM dey produce estimates wey lower and more conservative pass HCA every time, and di two methods no be footnotes wey you fit swap: dem be different economic theories about wetin "lost productivity" mean. Na also why [NICE reference case](../health-technology-assessment/) dey exclude productivity costs by default, report dem, if at all, as separate societal-perspective sensitivity analysis instead of mixing dem inside reference-case ICER — see [analysis perspective](../analysis-perspective/).

## Di maths

```
Human Capital Approach:
HCA_cost = daily_wage × days_lost

Friction Cost Method (simplified, capped-at-friction-period form):
FCM_cost = daily_wage × min(days_lost, friction_period_days)

friction_period_days = country/sector-specific estimate of time-to-restore
                        production (historically ~85 days in Dutch iMTA
                        costing guidance; varies by country and is
                        periodically re-estimated)
```

Di whole disagreement between di two methods dey inside di `min()`: HCA no dey ever cap `days_lost`, so cost dey grow for di whole absence, while FCM cap di days wey dem count at di friction period, no matter how long di real absence be.

## Example wey we work out

Staff dey off work for `days_lost = 180` days, and e dey earn `daily_wage = £150`.

**Human Capital Approach**:

```
HCA_cost = 150 × 180 = £27,000
```

**Friction Cost Method**, using friction period of `friction_period_days = 85` (di historical Dutch iMTA benchmark, as of di guidance periodic re-estimation):

```
FCM_cost = 150 × min(180, 85) = 150 × 85 = £12,750
```

FCM £12,750 no reach half of HCA £27,000 for di *same* absence — di choice of method alone dey change cost-of-illness case well well, before you touch any oda assumption.

## How e take connect with software engineering

Dis one match direct how team dey value engineer wey dey comot:

- **HCA-style attrition costing**: to value di loss as di full salary of di engineer wey comot for however long di role stay empty. Na di simple-minded version of most attrition cost models, and e overstate di loss for di same reason HCA overstate productivity loss — e assume say di empty capacity dey fully productive di whole time and nothing else absorb di slack. See [workforce retention](../workforce-retention/), wey quantify di recruitment/onboarding/vacancy-cover chain wey dis method dey feed.
- **FCM-style attrition costing**: to value di loss only for di actual time to backfill and ramp up replacement — di engineering "friction period." Na di number wey you fit defend beta for business case, just like FCM na di more conservative choice for cost-of-illness study.
- Di discipline under am na di same one inside [opportunity cost](../opportunity-cost/): value resource wey comot by wetin truly lose, no be by headline duration multiply by rate.

## Mistakes wey pipol dey make

- **To mix HCA and FCM inside one analysis, or report only one without saying di choice.** Di same absence data fit produce 2x+ difference for reported cost depend on method; you must talk di choice, no bury am.
- **To use HCA for societal-perspective case without marking am as sensitivity analysis.** NICE reference case explicitly exclude productivity costs; societal-perspective HCA estimate belong inside scenario analysis, no be di headline ICER.
- **To apply either method to unpaid or non-market work (like caregiving) without adjustment.** Both methods assume wage rate as proxy for value, wey no transfer well to work wey no get market wage.

## Sources

- Koopmanschap MA, Rutten FFH, van Ineveld BM, van Roijen L. "The friction cost method for measuring indirect costs of disease." Journal of Health Economics 1995;14(2):171-89.
- Drummond MF, Sculpher MJ, Claxton K, Stoddart GL, Torrance GW. "Methods for the Economic Evaluation of Health Care Programmes." 4th ed. Oxford University Press — topic on productivity costs.
- NICE health technology evaluations manual (PMG36) — reference-case perspective and optional societal-perspective guidance. <https://www.nice.org.uk/process/pmg36>
