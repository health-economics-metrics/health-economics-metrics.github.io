# Expected Value of Perfect Information (EVPI)

EVPI na di highest money wey decision maker suppose pay to comot uncertainty before e decide — di formal price of "make we do study first."

## Why e dey important

Health systems dey face dis choice all di time: adopt now based on evidence wey no complete, or fund more research first. EVPI dey put number on di second option. If EVPI na £50,000 and di trial wey dem propose cost £2 million, adopt now. If EVPI na £20 million, di trial na bargain. Di same question — "we suppose pilot dis before we roll am out?" — dey come up for every enterprise tool decision, and almost nobody dey price am. To price di option to expand project later, instead of di option to gather information first, see [Real Options Valuation](../real-options-valuation/).

## Di maths

EVPI na di gap between to decide with perfect foresight and to decide now based on expectation:

```
EVPI = E_θ[ max_j NMB(j, θ) ]  −  max_j E_θ[ NMB(j, θ) ]

θ        = uncertain parameters (with their joint distribution)
NMB(j,θ) = net monetary benefit of option j given θ
```

First term: average of di best-choice payoff across every possible world (you go always pick correct). Second term: payoff of di one option wey be best on average (you must commit now). EVPI ≥ 0 always. Population EVPI dey multiply by di number of decisions wey e affect. You fit compute am direct from [PSA](../probabilistic-sensitivity-analysis/) draws.

## Example wey we work out

Roll out AI documentation assistant give 5,000 clinicians, or no roll am. Two worlds:

```
World A (p = 0.6): assistant saves 20 min/day → NMB of rollout = +£8M
World B (p = 0.4): assistant saves ~0 (workflow friction) → NMB of rollout = −£3M
NMB of "don't roll out" = £0 in both worlds.
```

Decide now: E[NMB rollout] = 0.6 × 8 − 0.4 × 3 = **+£3.6M** → roll am out.

With perfect information: for world A choose rollout (+£8M), for world B choose nothing (£0). Expected value = 0.6 × 8 + 0.4 × 0 = **£4.8M**.

```
EVPI = 4.8M − 3.6M = £1.2M
```

Serious 3-month pilot wey cost £150,000 and wey fit largely show which world you dey inside don worth am well well — and any pilot wey cost pass £1.2M no worth am, no matter how thorough.

## How e take connect with software engineering

EVPI na di economics of spike, pilot, A/B test, and proof-of-concept. E dey give two practical rules:

- **Pilot only worth funding if di decision fit actually change.** If you go roll out no matter wetin di pilot show, EVPI = 0 and di pilot na theatre.
- **Put cap for pilot spend at EVPI.** Di value of information no fit pass di value of di decision wey e dey inform.

Partial EVPI (EVPPI) dey carry dis go single parameters: "how much e worth to nail down di time-saved number specifically?" — e dey tell you wetin di pilot suppose measure. To price one *specific* proposed study instead of removing all uncertainty, see [EVSI](../expected-value-of-sample-information/).

## Mistakes wey pipol dey make

- **To run pilot with no decision rule attached** — information wey no fit change di choice no get any value by definition.
- **To ignore di cost of delay for gathering information**: 6-month pilot dey delay 6 months of benefit ([cost of delay](../cost-of-delay/)); net value of pilot = EVPI wey resolve − delay cost − pilot cost.
- **To take EVPI as forecast.** Na upper limit on information value, no be estimate of wetin one specific study go deliver.

## Sources

- Claxton K. "Exploring uncertainty in cost-effectiveness analysis." PharmacoEconomics 2008. <https://pubmed.ncbi.nlm.nih.gov/18279550/>
- York Health Economics Consortium glossary: EVPI. <https://yhec.co.uk/glossary/expected-value-of-perfect-information-evpi/>
