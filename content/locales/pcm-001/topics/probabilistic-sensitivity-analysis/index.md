# Probabilistic Sensitivity Analysis (PSA)

PSA dey give probability distribution to every uncertain parameter, sample all of dem at di same time thousands of times (Monte Carlo), and report di *probability* say one option na di best choice — instead of single point estimate.

## Why e dey important

NICE reference case *require* PSA. Deterministic analysis dey answer "wetin if one input wrong?"; PSA dey answer "with everytin wey we no know at once, how likely say we dey make di right call?" Im signature output, di **cost-effectiveness acceptability curve (CEAC)**, dey plot di probability say option dey cost-effective against di willingness-to-pay threshold — e turn "di ICER na £24,000/QALY" into "78% chance dey say dis na di right choice at £30,000/QALY."

## Di maths

```
For each of N draws (N ≈ 10,000):
  sample every parameter θ from its distribution
    (costs ~ Gamma, probabilities ~ Beta, utilities ~ Beta, effects ~ Normal/logNormal)
  compute NMB_j(θ) = λ × Effect_j(θ) − Cost_j(θ) for each option j

CEAC_j(λ) = fraction of draws in which option j has the highest NMB at threshold λ
```

See [net monetary benefit](../net-monetary-benefit/) for NMB and [willingness-to-pay thresholds](../willingness-to-pay-thresholds/) for λ.

## Example wey we work out

Business case for platform migration. Three uncertain inputs:

```
Migration cost      ~ Gamma,  mean £800k, sd £200k
Annual benefit      ~ Normal, mean £350k, sd £150k
Benefit duration    ~ Uniform, 3–6 years
```

For each of 10,000 draws compute net benefit = duration × annual − cost (we comot discount make e clear). Example results:

```
Mean net benefit:      £775k
Probability net > 0:   0.86
5th–95th percentile:  −£180k … +£1.9M
```

Di point estimate talk "of course yes." PSA talk "86% yes, with real tail where we go lose £180k+" — na dat be wetin portfolio owner actually need, and e dey price di case to run discovery spike first (see [EVPI](../expected-value-of-perfect-information/)).

## How e take connect with software engineering

Engineers don already trust Monte Carlo for delivery forecasting (throughput sampling beta pass point estimate). Carry di same machinery enter money matter: distributions on adoption, time saved, and salary, den report "probability say dis platform investment dey net-positive" instead of ROI wey dey pretend to be exact. CEAC-style curve — probability of being di best option as function of how di org value one engineer-hour — na better thing for funding committee pass any single number.

## Mistakes wey pipol dey make

- **Rubbish distributions**: PSA with standard deviation wey pesin cook up na deterministic analysis wey wear lab coat. Base di spread on data or structured expert opinion.
- **To ignore correlation** between parameters (high adoption dey often follow high time saved); independent sampling dey understate tail risk.
- **To report only di mean** of di simulation — di whole point na di distribution and decision probability.

## Sources

- Fenwick E, Claxton K, Sculpher M. "Representing uncertainty: the role of cost-effectiveness acceptability curves." Health Economics 2001. <https://pubmed.ncbi.nlm.nih.gov/11316594/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
