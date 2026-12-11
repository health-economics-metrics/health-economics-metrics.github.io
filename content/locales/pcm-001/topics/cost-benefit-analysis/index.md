# Cost-Benefit Analysis (CBA)

CBA dey value both costs *and* outcomes in money. Na di only type of analysis wey fit answer "dis one worth doing at all?" — no be only "which option best?" — because you fit compare monetised benefits direct against costs.

## Why e dey important

CBA na di standard of UK HM Treasury **Green Book** for all public spending appraisal, health too when you fit put money on outcomes. Where [CEA](../cost-effectiveness-analysis/)/[CUA](../cost-utility-analysis/) stop at "cost per unit of health," CBA put price on di health itself (QALY × threshold value) and everytin else — time, travel, carbon — and report one net figure. Every full NHS digital business case get economic case wey shape like CBA.

## Di maths

```
NPV (net present social value) = Σ_t [ (Benefits_t − Costs_t) / (1 + r)^t ]
BCR (benefit-cost ratio)       = PV(benefits) / PV(costs)

Adopt if NPV > 0 (equivalently BCR > 1); rank by NPV, not BCR.
r = 3.5% (Green Book social time preference rate)
```

Health effects fit enter in money form as QALYs × λ (see [willingness-to-pay thresholds](../willingness-to-pay-thresholds/)). Green Book also make **optimism-bias adjustments** compulsory — to raise cost estimates and cut benefits by percentages wey base on evidence, because appraisals dey always too sweet.

## Example wey we work out

E-referral system, 5-year horizon, 3.5% discount:

```
Costs:    build £1.2M (year 0), run £300k/yr (years 1–5)
Benefits: admin savings £250k/yr, avoided duplicate diagnostics £280k/yr,
          patient time saved 40,000 hrs/yr × £15 = £600k/yr → £1,130k/yr

PV costs    = 1,200k + 300k × 4.515 (annuity factor) = £2,555k
PV benefits = 1,130k × 4.515                          = £5,102k

NPV = 5,102 − 2,555 = +£2,547k     BCR = 2.0
```

Apply Green Book optimism bias (say +40% on build cost, −20% on benefits): PV costs ≈ £3,035k, PV benefits ≈ £4,082k, NPV ≈ **+£1,047k** — still positive, and dat na di point of di adjustment: cases suppose survive dia own optimism.

## How e take connect with software engineering

Engineering business cases na informal CBAs. Di Green Book upgrades worth stealing:

- **Optimism bias as standard uplift** — engineers dey underestimate migration cost as reliably as ministries dey underestimate infrastructure cost; apply uplift wey you declare instead of pretending say dis time different.
- **Put money on di main benefit honestly or no put am at all** — patient/user time dem dey value at rates wey you fit defend; "brand value" no be so.
- **NPV dey rank, BCR no dey**: tiny project with BCR 5 fit matter less pass big one with BCR 1.6.

## Mistakes wey pipol dey make

- **To put money on tins wey you no fit price** to blow benefits (morale, "strategic alignment") — keep dose ones qualitative, like [cost-consequence analysis](../cost-consequence-analysis/).
- **To count transfers as benefits**: money wey dey move between public bodies net to zero for societal [perspective](../analysis-perspective/).
- **No counterfactual**: benefits dem dey measure against di do-minimum option, no be against zero.

## Sources

- HM Treasury, The Green Book. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
- Green Book discounting guidance. <https://www.gov.uk/government/publications/green-book-supplementary-guidance-discounting>
