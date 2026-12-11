# Real Options Valuation

Real options valuation dey apply financial option pricing logic to real (non-financial-market) investment decisions — specifically, di *option to expand* project later if e succeed, without say you dey obliged to do am. One simplified one-period binomial model (Cox, Ross, Rubinstein, 1979) dey value dis flexibility direct, e turn "make we ship small and see" from hunch into number wey dem don price in.

## Why e dey important

Static NPV calculation dey price project as all-or-nothing bet: fund am or no fund am, at today scale, forever. Real projects — and especially phased digital health rollouts — hardly be bet dat way: health system fit fund small pilot, watch wetin happen, and only commit more money if e work. Dat flexibility get real value, and to ignore am dey undervalue staged investments every time compared to one-shot ones, wey be di exact opposite for procurement processes wey dey reward di phased proposal wey look safer. Real options valuation dey price di flexibility itself, so you fit compare phased proposal fairly with full-commitment alternative instead of punishing am because e look small for simple NPV line.

## Di maths

```
Risk-neutral probability of the "up" state:
  p = ((1 + risk_free_rate) − down_factor) / (up_factor − down_factor)

Expansion payoff in each state (floored at zero — expanding is optional):
  payoff_up   = max(project_value × up_factor   − expansion_cost, 0)
  payoff_down = max(project_value × down_factor − expansion_cost, 0)

Option value (discounted expected payoff):
  option_value = (p × payoff_up + (1 − p) × payoff_down) / (1 + risk_free_rate)

Expanded NPV = static_npv + option_value
```

Di project value either rise (`up_factor`) or fall (`down_factor`) by di next decision point. Dem only expand if e profitable for dat state — di floor of zero on di payoff na wetin make dis a real *option* instead of obligation. To price di option to gather information first, instead of di option to expand later, see [expected value of perfect information](../expected-value-of-perfect-information/). For di cost of waiting to make dat decision, see [cost of delay](../cost-of-delay/).

## Example wey we work out

Digital service pilot with `project_value = £1,000,000`, e fit rise to 1.5× or fall to 0.5× by di next decision point, 8% risk-free rate, and expansion cost of £600,000:

```
p = (1.08 − 0.5) / (1.5 − 0.5) = 0.58

payoff_up   = max(1,000,000 × 1.5 − 600,000, 0) =  900,000
payoff_down = max(1,000,000 × 0.5 − 600,000, 0) = max(−100,000, 0) = 0

The floor matters: the option would NOT be exercised if the market
disappoints — the £600,000 expansion cost exceeds the £500,000 the
project would be worth in the down state.

option_value = (0.58 × 900,000 + 0.42 × 0) / 1.08
             = 522,000 / 1.08
             ≈ £483,333.33
```

Add di option value to static NPV baseline of £200,000: expanded NPV = 200,000 + 483,333.33 ≈ **£683,333.33**. To report only di £200,000 static NPV, without dis option value, go understate di true worth of di phased project by more than half.

## How e take connect with software engineering

Dis na di formal version of "ship minimum version now, keep di option to invest more if e catch fire" — e relate direct to phased rollout of digital health product, e get di same structure as [cost of delay](../cost-of-delay/) and di sequencing-under-uncertainty framing of [WSJF/CD3](../wsjf-and-cd3/), and e complement [expected value of perfect information](../expected-value-of-perfect-information/) and [expected value of sample information](../expected-value-of-sample-information/) — all three dey price flexibility or information under uncertainty, from different angles.

## Mistakes wey pipol dey make

- **To borrow risk-neutral pricing without di traded-asset assumption wey e depend on**: real options models borrow risk-neutral probability from financial option pricing, wey assume say di underlying value na *traded* asset — for real project wey truly no dey traded, dis na modelling convenience, no be literal market fact.
- **To take `up_factor`/`down_factor` as free parameters**: di binomial up/down inputs themselves na assumptions wey need justification, no be free parameters wey you choose make e produce di answer wey you want.
- **To report only di option value**: real options value dey *add on top* of di static NPV of standalone project — common mistake na to report only di option value and drop di base case, wey dey overstate di case if static NPV negative and understate am (like for di example above) when you leave static NPV comot completely.

## Sources

- Cox JC, Ross SA, Rubinstein M. "Option pricing: a simplified approach." J Financ Econ. 1979;7(3):229-63.
- Trigeorgis L. *Real Options: Managerial Flexibility and Strategy in Resource Allocation*. MIT Press. 1996.
- Driffield T, Smith PC. "A real options approach to watchful waiting: theory and an illustration." Med Decis Making. 2007;27(2):178-88 — ties real options directly to a health-economics decision context. <https://pubmed.ncbi.nlm.nih.gov/17395932/>
