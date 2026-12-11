# Benefits Realisation

Benefits realisation management (BRM) na di discipline to identify, baseline, track, and *prove* say di benefits wey business case promise actually happen after delivery. For UK public investment e dey live inside HM Treasury Green Book **Five Case Model**; for medicine, im cousin na post-market surveillance.

## Why e dey important

Business cases na promises; benefits realisation na di audit. Evaluations of major NHS digital programmes find again and again say forecast benefits never happen — and when benefits no dey release cash, dem no do anytin for trust bottom line. Green Book answer: every spending case must pass **five cases** (strategic, economic, commercial, financial, management), with benefits realisation planned inside di management case *before approval* — owners wey dem name, baselines wey dem capture, measurement dates wey dem set. Without dis, "di software save 30 minutes per nurse" go remain vendor story forever.

## Di maths

```
Realization rate = benefits realized / benefits forecast   (per benefit, per period)

Mechanics that make it computable:
  baseline captured BEFORE go-live (else the delta is unmeasurable)
  each benefit: owner, metric, data source, measurement schedule
  forecast adjusted for optimism bias at appraisal (Green Book mandate)
  benefits classed cash / non-cash / qualitative and tracked separately
  (see cash-releasing-vs-non-cash-releasing.md)
```

## Example wey we work out

E-rostering business case promise, every year: £450k reduction for agency spend (cash), 8,000 ward manager hours (capacity), better fill-rate compliance (qualitative). Twelve months after go-live:

```
Benefit           Forecast    Realized    Rate   Evidence
Agency spend      £450,000    £287,000    64%    ledger vs baseline year
Manager hours     8,000       5,100       64%    time-motion sample
Fill compliance   +10pp       +12pp       120%   rostering system data

Actions from the review (the point of BRM):
agency shortfall traced to two wards never onboarded → onboard them;
forecast model's 30%-optimism error logged → applied to the next case.
```

64% realisation no be failure — na *knowledge*. Cases wey nobody measure dey claim 100% forever.

## How e take connect with software engineering

Engineering orgs dey approve platform investments based on forecast benefits and almost never audit dem — exactly di sickness wey BRM dey cure. Di light version: every proposal above one threshold name benefit owners, baseline metrics, and review date at T+6 months; realisation rates dey feed back into how much di org go discount dat team (or vendor) next forecast. Na dis also be di answer to doubt about AI tooling: di [MIT finding say ~95% of GenAI pilots no show measurable P&amp;L return](../ai-return-on-investment/) na benefits realisation result — di pilots wey *return* get benefit lines wey you fit track and wey pesin own. Forecast → measure → recalibrate na di same loop as pilots wey dem price with [EVPI](../expected-value-of-perfect-information/), run at portfolio scale.

## Mistakes wey pipol dey make

- **No baseline before go-live** — di deadly omission wey you no fit fix.
- **Benefit wey no get parent**: no named owner mean say nobody dey collect di data and every review dey talk "broadly on track."
- **Benefits counted twice across programmes** wey claim di same free capacity — keep benefit register across di portfolio.
- **Realisation theatre**: to measure di easy qualitative wins while di cash lines quietly go unexamined.

## Sources

- HM Treasury, Green Book and Five Case Model guidance. <https://www.gov.uk/government/collections/the-green-book-and-accompanying-guidance-and-documents>
- Global Digital Exemplar programme evaluation (NHS digital benefits lessons). <https://pmc.ncbi.nlm.nih.gov/articles/PMC8685936/>
