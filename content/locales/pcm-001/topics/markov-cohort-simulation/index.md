# Markov Cohort Simulation

Markov cohort model na di standard HTA modelling technique for interventions wey dia effects dey show over many time periods (cycles), no be in one shot. One imaginary cohort start for one health state, and each cycle fixed set of transition probabilities move fractions of di cohort between states; costs and QALYs dey add up each cycle according to how much of di cohort dey each state, and dem discount am back to present value. Any software engineer wey dey model multi-year digital health business case — where users or patients dey move between states like "engaged", "lapsed", or "churned" over time — dey build di same structure.

## Why e dey important

Most real health technology decisions no be one-shot comparisons of cost and outcome for one period. Chronic condition dey progress, come back, respond to treatment, or kill, over years — and single-period [cost-effectiveness analysis](../cost-effectiveness-analysis/) no fit represent dat. NICE, ICER, and CADTH submissions for chronic disease interventions, wey dem appraise through [health technology assessment](../health-technology-assessment/), almost always dey built as Markov cohort models with lifetime horizon, because di alternative — to model every possible individual patient pathway — no fit work at scale. Di cohort-level Markov model dey trade some individual realism (e no fit easily represent memory of past states, na why "Markov": di future depend only on di current state) for model wey transparent, auditable, and fast enough to run thousands of times inside [probabilistic sensitivity analysis](../probabilistic-sensitivity-analysis/).

## Di maths

```
One cycle's cohort update (row-vector x transition matrix):
  new_state[j] = sum_i state[i] * transition_matrix[i][j]

One cycle's cost:
  cycle_cost = sum_s state[s] * cost_per_cycle[s]

One cycle's QALYs:
  cycle_qalys = sum_s state[s] * utility[s] * cycle_length_years

Full simulation over `cycles` cycles, discounted at `discount_rate`:
  total_discounted_cost  = sum_{t=0}^{cycles-1} cycle_cost(state_t)  / (1 + discount_rate)^t
  total_discounted_qalys = sum_{t=0}^{cycles-1} cycle_qalys(state_t) / (1 + discount_rate)^t
  where state_0 = initial_distribution, state_{t+1} = advance_cohort(state_t, transition_matrix)
```

To discount each cycle back to present value dey use exactly di [discounting and time preference](../discounting-and-time-preference/) formula, applied cycle by cycle instead of year by year.

## Example wey we work out

**Clinical**: 2-state model — `Well` and `Dead` — where 10% of di cohort die each cycle and `Dead` na absorbing state (im self-transition probability na 1.0; if you leave dat self-loop comot, di cohort mass go vanish after one cycle for `Dead`). Di cohort start completely `Well`, e cost £1,000 per cycle while `Well` (£0 once `Dead`), and e gain 0.8 QALYs per year while `Well`. Simulated for 3 yearly cycles at NICE 3.5% discount rate:

```
Cycle 0: state = [1.00, 0.00] (100% Well)
  cost = £1,000.00, qalys = 0.800, discount factor = 1.000000
  discounted: cost = £1,000.00, qalys = 0.8000

Cycle 1: state = [0.90, 0.10] (90% Well, 10% Dead)
  cost = £900.00, qalys = 0.720, discount factor = 0.966184
  discounted: cost = £869.57, qalys = 0.6957

Cycle 2: state = [0.81, 0.19] (81% Well, 19% Dead)
  cost = £810.00, qalys = 0.648, discount factor = 0.933511
  discounted: cost = £756.14, qalys = 0.6049

Total discounted cost  ≈ £2,625.71
Total discounted QALYs ≈ 2.1006
```

Each cycle state na last cycle state wey dem carry through di transition matrix — 90% of di 90% wey still `Well` at cycle 1 remain `Well` at cycle 2 (0.9 × 0.9 = 0.81), while di oda 19% don die now (0.9 × 0.1 + 0.1 × 1.0 = 0.19). Notice say di cohort no dey ever empty `Well` completely: with constant 10% death per cycle and no re-entry, di `Well` fraction dey decay geometrically instead of reaching zero for any finite number of cycles.

## How e take connect with software engineering

To know how multi-cycle HTA model dem dey use inside real appraisal, see [health technology assessment](../health-technology-assessment/) — di reference case wey govern which discount rate, utility source, and time horizon di submitted Markov model must use.

Markov cohort model get structure like state machine with probabilistic transitions, wey run for fixed number of ticks, dey discount each tick value. Di same shape dey simulate user cohort retention/state transitions over time — see [DORA metrics](../dora-metrics/) for di operational reliability version of "wetin fraction of di system dey degraded state dis period, and how much dat one cost". Specifically:

- **Retention/churn modelling** na Markov cohort model with states like "active", "at risk", "churned": fixed monthly transition matrix, wey you run for 12 or 24 monthly cycles, tell you di expected active user count (and revenue) for any future month, di same way `Well`/`Dead` tell you expected survivors.
- **Reliability and incident economics**: system states (healthy, degraded, down) fit be modelled di same way, with "cost per cycle" of downtime harm wey dey add up while di system dey degraded/down states — e turn incident frequency argument into discounted cost argument wey you fit compare against cost of di reliability work wey go change di transition probabilities.
- **Absorbing states as terminal states**: `Dead` for clinical model na exactly "cancelled subscription" or "permanently offline" state for software model — both need clear self-transition probability of 1.0, or di simulation go quietly lose mass.

## Mistakes wey pipol dey make

- **Transition probabilities wey no sum to 1 per row.** Row wey sum to more or less than 1 dey quietly make di cohort "leak" or "grow" mass each cycle — always check row sums before you trust model output, because nothing for di model structure itself go flag di error.
- **Cycle length wey too coarse for di real disease dynamics.** Yearly cycle for condition wey change state meaningfully inside weeks dey understate transitions wey happen mid-cycle; pick cycle length wey short compared to how fast di process dey really move.
- **To forget absorbing state self-loop.** Absorbing state (death, permanent stop) need self-transition probability of exactly 1.0. Leave am comot and di cohort mass for dat state go evaporate after one cycle, e go understate total costs or QALY loss.
- **To take di model as validated because e run.** Markov cohort model with transition probabilities wey look reasonable fit still get wrong structure (missing states, wrong absorbing behaviour); validate against known epidemiological benchmarks (like whether modelled survival at 5 years match published survival curves) before you trust di output.

## Sources

- Sonnenberg FA, Beck JR. "Markov models in medical decision making: a practical guide." Medical Decision Making. 1993;13(4):322-38. <https://pubmed.ncbi.nlm.nih.gov/8246705/>
- Briggs A, Sculpher M. "An introduction to Markov modelling for economic evaluation." PharmacoEconomics. 1998;13(4):397-409. <https://pubmed.ncbi.nlm.nih.gov/10178664/>
