# Retention and Churn

Retention dey measure wetin fraction of user cohort still dey active N days after dem start (D1/D7/D30 curves); churn na im complement. Di brutal digital health baseline: **roughly 90% of health app users abandon am within 30 days** — digital health D30 retention dey run around 3–4% compared with all-app average of about 6%.

## Why e dey important

Eysenbach name dis one for 2005: di **law of attrition** — to lose users at high rates na built-in, structural property of eHealth interventions, no be implementation bug, with attrition for eHealth trials regularly passing 50%. Di economic consequence total: retention define di *treatment window* wey you fit deliver any benefit inside, and di [unit economics](../health-app-unit-economics/) — CAC wey you pay per user wey stay 12 days no deliver LTV or QALYs. Any economic model for consumer health product wey no weigh benefits by di retention curve dey describe product wey no exist.

## Di maths

```
Retention_Dn = users active on day n / cohort size × 100
Churn rate   = users lost in period / users at period start × 100

Benefit weighting (the health-economics move):
  expected benefit per acquired user = Σ_t retention(t) × benefit rate(t)
  ≈ area under the retention curve × per-time benefit
  — NOT trial benefit × 100% of acquired users

Cost per retained-at-D30 user = CAC / D30 retention
  (at 4% D30, a £5 CAC is really £125 per retained user)
```

## Example wey we work out

Mental health app: trial show 0.02 QALYs gain per user wey complete 8 weeks. Deployment cohort of 100,000 downloads, retention D7 25%, D30 8%, week 8 4%:

```
Completers          = 100,000 × 0.04 = 4,000
QALYs delivered     = 4,000 × 0.02 = 80  (not 100,000 × 0.02 = 2,000)
At £20,000/QALY     = £1.6M of health value (not £40M)

Per-download health value = £16 — the number that should set what a
payer will pay per download, and it is 4% of the naive claim.
Retention improvement case: moving week-8 completion 4% → 6% adds
40 QALYs/year ≈ £800k — retention engineering IS health production.
```

## How e take connect with software engineering

Retention na di metric where product engineering dey manufacture health value most direct, as di arithmetic above show. Di practices wey move am dey ordinary: onboarding time-to-first-value, re-engagement design, performance, and very important **planned dose completion** — programme with defined end (8 weeks, den graduation) suppose measure *completion*, no be forever DAU, make di metric match di clinical model instead of di ad-funded attention model. Survival analysis na di correct toolkit (di same Kaplan-Meier maths as [life-years gained](../life-years-gained/)); split curves by acquisition channel, since channel mix dey change retention more pass most features.

## Mistakes wey pipol dey make

- **Intention-to-treat laundering for reverse**: trials report pipol wey complete; deployment economics must count everybody wey you acquire (Eysenbach main warning).
- **Retention theatre**: "active" users wey notification drive wey never do di therapeutic action (see [engagement metrics](../engagement-metrics/)).
- **To compare curves with different definitions**: to define "active" as open vs meaningful action dey shift D30 by multiples.
- **To ignore who dey churn**: if di sickest churn fastest, benefit per user dey fall while retention improve among di healthy ones — pair curves with case mix (see [reach and equity](../reach-and-equity/)).

## Sources

- Eysenbach G. "The law of attrition." JMIR 2005;7(1):e11. <https://www.jmir.org/2005/1/e11/>
- Mobile app retention benchmarks. <https://uxcam.com/blog/mobile-app-retention-benchmarks/>
- Healthcare product benchmarks. <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
