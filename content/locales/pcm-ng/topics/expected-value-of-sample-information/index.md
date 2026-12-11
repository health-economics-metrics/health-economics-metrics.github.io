# Expected Value of Sample Information (EVSI)

EVSI na di value of one *specific proposed study* — one design, one sample size — before dem run am, unlike [EVPI](../expected-value-of-perfect-information/), wey dey price to comot all uncertainty finish. EVSI dey answer di question wey research funder dey really face: "*dis* trial, at *dis* size, e worth im cost?"

## Why e dey important

EVPI dey tell you di ceiling of wetin any research fit worth; e no dey ever tell you whether di trial wey dey your front pass di bar. National research funder wey dey choose between 50-patient pilot and 500-patient definitive trial need to know how much *each specific design* worth, no be only di value of knowing everytin. EVSI dey give dat number, and because e dey grow with sample size, e dey help funder find di sample size wey go maximise expected net benefit instead of to guess.

Na why EVSI dey always less than or equal to EVPI: finite sample fit only resolve uncertainty small, and study wey look like e worth pass perfect information na sign say di calculation wrong, no be real result.

## Di maths

```
General:
EVSI(n) = E_data[ max_d E_θ|data[NB(d,θ)] ]  −  max_d E_θ[NB(d,θ)]
  (nested expectation: outer over possible study results, inner over the
  posterior belief about θ after seeing that result — usually estimated by
  nested Monte Carlo / Bayesian updating over probabilistic sensitivity
  analysis draws)

Closed-form normal approximation (single uncertain parameter, conjugate
normal-normal model — a standard shortcut, not exact for every model):
EVSI(n) = EVPI × n / (n + n0)

n  = proposed study's sample size
n0 = "prior-equivalent sample size" — the size of an imaginary sample that
     would carry the same information as the current prior, derived from
     the ratio of data variance to prior variance
ENBS(n) = EVSI(n) − Cost(n)
Population EVSI = per-decision EVSI × decisions affected
```

Di general form na nested expectation because study future result itself dey uncertain: you must average over every possible dataset wey di study fit produce, and for each one compute again di best decision based on di updated (posterior) belief. Di closed-form normal approximation dey swap dat computation cost for one single ratio, e valid when di uncertain parameter and di data dey (approximately) normally distributed and conjugate — na convenience, no be universal law. Full nested Monte Carlo na di general method when dat assumption no hold. See [probabilistic sensitivity analysis](../probabilistic-sensitivity-analysis/) for di PSA draws wey dem dey usually take estimate EVSI.

## Example wey we work out

To build on di [EVPI](../expected-value-of-perfect-information/) example — to roll out AI documentation assistant give 5,000 clinicians, where EVPI be £1.2M — write di same EVPI here for whole pounds: **EVPI = £1,200,000**.

Pilot study of 50 clinicians dey on di table. From di ratio of di variance of di prior belief to di measurement precision of di pilot, di prior-equivalent sample size work out to `n0 = 75`:

```
EVSI(50) = 1,200,000 × 50 / (50 + 75)
         = 1,200,000 × 50 / 125
         = 1,200,000 × 0.4
         = £480,000
```

Di pilot cost £120,000:

```
ENBS = EVSI − Cost = 480,000 − 120,000 = £360,000
```

ENBS clearly positive: fund di pilot. If di same procurement decision dey repeat across 3 similar regional trusts, di pilot value dey scale:

```
Population EVSI = 480,000 × 3 = £1,440,000
```

## How e take connect with software engineering

EVSI na di economics of choosing *how big* pilot or A/B test suppose be, no be only whether to run one at all:

- **Sample size as investment decision.** 50-user beta and 5,000-user staged rollout na different "studies" with different EVSI and different cost — EVSI dey let you compare dem on di same basis instead of just saying "more data always beta."
- **ENBS, no be EVSI alone, na di commissioning test.** Study wey get high EVSI but cost wey chop most of am na weak proposal; di decision rule na expected net benefit of sampling, just like business case dey net benefit against cost instead of reporting benefit alone.
- **Diminishing returns dey clear.** Because EVSI(n) dey rise with `n/(n+n0)`, to double pilot size no dey ever double im value — na formal version of di engineering instinct say bigger experiment get diminishing marginal information value.

## Mistakes wey pipol dey make

- **To apply di normal approximation outside im assumptions.** E only hold for roughly conjugate, single-parameter uncertainty; decision model wey truly nonlinear or get many parameters need full nested Monte Carlo, no be dis shortcut.
- **To compare EVSI only with cash cost.** You must weigh EVSI against di *full* cost of di study, including im own decision delay cost — see [cost of delay](../cost-of-delay/) — no be only di study invoice.
- **To take EVSI &gt; EVPI as real finding.** EVSI no fit ever pass EVPI by construction; calculation wey produce am na modelling bug, no be discovery.

## Sources

- Ades AE, Lu G, Claxton K. "Expected value of sample information calculations in medical decision modeling." Medical Decision Making 2004;24(2):207-27.
- Willan AR, Pinto EM. "The value of information and optimal clinical trial design." Statistics in Medicine 2005;24(12):1791-806.
- Strong M, Oakley JE. "When is a model-based value of information analysis feasible?" Medical Decision Making 2014.
