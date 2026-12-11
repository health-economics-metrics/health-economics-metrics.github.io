# Life-Years Gained (LYG)

Life-years gained na di extra survival wey you fit attribute to intervention, without quality adjustment: di area between di survival curves with am and without am. Equal-value life year gained (evLYG) na modern variant wey give credit to all life extension equally.

## Why e dey important

LYG na di rawest health outcome: how much longer pipol dey live? E matter when quality data no dey, when you dey compare for audiences wey no trust QALY, and for cancer where survival curves na di main trial output. Di **evLYG** (wey US ICER institute dey use together with cost/QALY) dey exist for ethical reason: QALYs dey value one year of extra life by di patient utility, so to extend di life of pesin with disability "count less" — evLYG value every extended year at fixed utility, e comot dat discrimination.

## Di maths

```
LYG = mean survival_new − mean survival_comparator
    = area between survival curves (restricted to the time horizon)

QALY view of life extension:  extension × patient utility
evLYG view of life extension: extension × fixed utility (ICER uses ~0.851,
                              the average US population utility)
```

Both dey [discounted](../discounting-and-time-preference/) for economic models.

## Example wey we work out

Sepsis early warning algorithm for one hospital: modelling show say early antibiotics prevent 12 deaths per year; average age of dose patients give 8 remaining life-years each at utility 0.7.

```
LYG   = 12 × 8            = 96 life-years/year
QALYs = 96 × 0.7          = 67.2
evLYG = 96 × 0.851        = 81.7
```

At £20,000 per QALY, di QALY framing value di survival at £1.34M per year; di evLYG framing at £1.63M. Di gap na exactly di ethical judgement of whether one life-year at utility 0.7 worth 70% of "full" one. Serious dossiers dey report both.

## How e take connect with software engineering

- Survival analysis na di shared toolkit: Kaplan-Meier curves for patients and for *services* (time-to-failure, time-to-churn) na di same maths. "Service-years gained" from reliability investment = area between di with/without survival curves of di system — na more honest framing pass point MTTF claims.
- evLYG carry metric design warning for engineering too: any productivity metric wey weight output by "quality of team" factor go dey undervalue improvements for constrained or struggling teams all di time — sometimes you want di equal-value variant on purpose.

## Mistakes wey pipol dey make

- **Median vs mean survival**: economic models need mean (area under curve); trials often headline median. Dem dey differ well well for skewed distributions.
- **Extrapolation beyond trial follow-up** dey dominate modelled LYG for chronic disease — state di extrapolation model and test am for [sensitivity analysis](../sensitivity-analysis/).
- **To claim deaths wey you prevent from observational before/after data** without adjusting for case mix and long-term trends.

## Sources

- York Health Economics Consortium glossary: life-years gained. <https://yhec.co.uk/glossary/life-years-gained/>
- ICER, "Cost-Effectiveness, the QALY, and the evLYG." <https://icer.org/our-approach/methods-process/cost-effectiveness-the-qaly-and-the-evlyg/>
