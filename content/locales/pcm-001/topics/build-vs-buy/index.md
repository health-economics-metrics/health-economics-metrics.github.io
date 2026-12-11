# Build vs Buy

Build-vs-buy na structured comparison of custom development against commercial buying, on discounted [TCO](../total-cost-of-ownership/), delivery time, and risk. Di empirical priors dey one-sided: **actual build costs typically pass projections by 30–40%**, bought solutions dey deploy 40–60% faster, and MIT 2025 GenAI research find say purchased AI tools succeed about 67% of di time while internal builds succeed about one third as often.

## Why e dey important

Health systems dey face dis decision all di time ("make vs commission" for NHS language), and engineering organisations dey get am wrong toward building every time — because builders dey estimate di build, no be di [TCO](../total-cost-of-ownership/), and because building sweet pass. Di economic frame force di honest comparison: both options priced over di same horizon, both risk adjusted, and di *time difference priced as [cost of delay](../cost-of-delay/)* — di term wey most times decide di answer and most times dem dey leave comot.

## Di maths

```
Compare over the same 3–5 year horizon, discounted:

NPV_option = PV(benefits, shifted by time-to-value) − PV(TCO)

Risk adjustments (Green Book "optimism bias" pattern):
  build cost × 1.3–1.4        (overrun prior)
  build time-to-value + 40–60% (deployment delay prior)
  buy: add integration reality-check and exit costs instead

Decision drivers, in the order they usually decide:
  1. differentiation — is this capability your product, or plumbing?
  2. time-to-value × CoD
  3. risk-adjusted TCO
```

## Example wey we work out

Trust need e-consent system. Buy: £150k per year SaaS, live in 3 months. Build: estimated £600k + £120k per year maintenance, live in 12 months.

```
Risk-adjusted build: 600k × 1.35 = £810k; time-to-value ≈ 18 months
5-yr TCO:  buy = 150k × 5 = £750k
           build = 810k + 120k × 5 = £1,410k
Delay term: consent digitization saves £25k/month; build arrives 15 months
            later → CoD = 15 × 25k = £375k

Effective comparison: £750k vs £1,785k — buy wins by ~£1M, and the largest
single term after the build itself is the delay cost nobody had priced.
```

Building still correct when di capability na wetin differentiate you (your product core algorithm), when no vendor meet hard constraint (clinical safety, data residency), or when vendor lock-in risk serious and priced.

## How e take connect with software engineering

Di health economics discipline wey transfer get three parts: **prior-based risk adjustment** (di 30–40% overrun uplift na software version of Green Book optimism bias — apply am mechanically, argue for exceptions instead of from dem); **honest comparator** (di alternative to building no be "nothing," na di best available buy — see [opportunity cost](../opportunity-cost/)); and **equivalence testing before cost comparison** (if buy and build truly meet di same spec, dis na [cost-minimization analysis](../cost-minimisation-analysis/) and di cheap one win; if no, you must put value on di outcome difference, no be just claim am).

## Mistakes wey pipol dey make

- **To compare vendor list price with build estimates wey never risk adjust** — double flattery toward building.
- **Internal labour wey dem price at zero** ("di team don dey here").
- **Lock-in wey nobody price for both directions**: vendor exit costs, but also di build bus factor and maintenance tenure.
- **Builds wey identity drive**: "dis one na core to us" wey dem claim for plumbing — test differentiation by whether customers go notice.

## Sources

- Build-vs-buy TCO analyses. <https://neontri.com/blog/build-vs-buy-software/>
- MIT GenAI divide findings (buy-vs-build success rates). <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- HM Treasury Green Book (optimism bias). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
