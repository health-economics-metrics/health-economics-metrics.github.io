# GDS Service Metrics

Di UK Government Digital Service (GDS) Service Manual make four KPIs compulsory for every government digital service: **cost per transaction, user satisfaction, completion rate, and digital take-up**. Together na di smallest economics of public digital service — and di template wey NHS digital services inherit.

## Why e dey important

GDS metrics carry di channel-shift business case wey fund ten years of government digitisation: Digital Efficiency Report find say digital transactions dey about 20× cheaper pass phone and about 50× cheaper pass face-to-face (local government figures: web £0.15, phone £2.83, face-to-face £8.62). But di savings only happen when pipol *complete* di digital journey (completion rate) *instead of* di expensive channel (take-up) — di four KPIs na one economic model, no be four dashboards.

## Di maths

```
Cost per transaction = total service cost / completed transactions
Completion rate      = completed / started transactions × 100
Digital take-up      = digital transactions / all-channel transactions × 100
User satisfaction    = % satisfied+very satisfied (5-point, in-service survey)

Channel-shift saving = volume × take-up shift × (cost_old_channel − cost_digital)
… minus failure demand: (1 − completion rate) × fallback channel cost
```

## Example wey we work out

NHS appointment management service: 2M transactions per year, now 70% phone (£3.20 per call) / 30% digital (£0.25). Redesign raise digital take-up to 55% and completion from 84% to 93%:

```
Take-up shift saving = 2M × 0.25 × (3.20 − 0.25) = £1,475,000/year

Failure-demand saving: failed digital journeys fall back to phone
  before: 2M × 0.30 × 0.16 × £3.20 = £307,200
  after:  2M × 0.55 × 0.07 × £3.20 = £246,400
  net £60,800/year — completion improvements protect the take-up gains

Satisfaction is the leading indicator: dissatisfied users revert to phone,
so a satisfaction drop forecasts take-up decay before it appears.
```

## How e take connect with software engineering

Dis four KPIs na production-grade example of [cost-consequence table](../cost-consequence-analysis/): one cost metric, three outcome metrics, dem no ever crush am into one score. For product engineers di operational lessons: **completion rate na funnel instrumentation problem** (every place wey pipol drop fit be found and fixed); **cost per transaction na [cloud unit economics](../cloud-unit-economics/)** plus cost of staff-assisted channels; **take-up na equity metric wey dey hide** — di users wey no fit or no go change channel na mostly old pipol, disabled, and deprived pipol, so to close channels aggressive-aggressive dey turn "savings" into harm to access (see [reach and equity](../reach-and-equity/)). To publish di KPIs (GOV.UK dey do am, per service) na mechanism by imself: transparency dey discipline forecasts di way [benefits realization](../benefits-realisation/) audits dey do am.

## Mistakes wey pipol dey make

- **Take-up by force**: to close di phone line raise take-up and dump failure demand on front-line staff; measure total system cost.
- **Completion wey dem measure from page 2**: to start di funnel after di drop-off point dey flatter di rate.
- **Cost per transaction wey ignore assisted-digital support** and handling of failure demand.
- **Satisfaction surveys only at successful completion** — di pipol wey no satisfied mostly never reach di survey.

## Sources

- GOV.UK Service Manual, measuring success / mandatory KPIs. <https://www.gov.uk/service-manual/measuring-success/data-you-must-publish>
- Digital Efficiency Report. <https://www.gov.uk/government/publications/digital-efficiency-report/digital-efficiency-report>
