# Sensitivity Analysis

Deterministic sensitivity analysis (DSA) dey change one assumption at a time across range wey make sense to see whether di conclusion still stand. Di standard picture na tornado diagram: parameters wey dem arrange by how much dem swing di result.

## Why e dey important

Every economic model dem build on estimates — time saved, uptake, unit costs. Health technology assessment no dey accept point estimate ("ROI na 340%") without proof say di conclusion strong even if pesin reasonably disagree about di inputs. Tornado diagram dey tell di decision maker *which assumption to question*: if di case only work when di parameter wey pipol argue about pass dey for im optimistic end, everybody go see am immediately.

Na dis be di one habit from health economics wey transfer pass to software business case.

## Di maths

For each parameter p with plausible range [p_low, p_high]:

```
Result_low  = model(p = p_low,  all others at base case)
Result_high = model(p = p_high, all others at base case)
Swing(p)    = |Result_high − Result_low|
```

Arrange parameters by swing; draw horizontal bars around di base-case result. Oda types: two-way DSA (change two parameters on grid), threshold analysis (find di parameter value wey go make di decision flip).

## Example wey we work out

AI coding assistant for 200 developers. Base case: £39 per dev per month licence; 30 minutes per dev per day saved; loaded cost £60 per hour; 220 working days.

```
Base-case annual benefit = 200 × 0.5h × 220 × £60 = £1,320,000
Annual cost              = 200 × £39 × 12         = £93,600
Base-case net            = £1,226,400
```

Tornado (one parameter at a time):

```
Time saved 0.1–1.0 h/day: net = £170,400 … £2,546,400   (swing £2.38M) ← dominates
Loaded cost £40–£80/h:    net = £786,400 … £1,666,400   (swing £0.88M)
Working days 200–240:     net = £1,106,400 … £1,346,400 (swing £0.24M)
Licence £30–£50/mo:       net = £1,248,000 … £1,200,000 (swing £48k)
```

Threshold analysis: net benefit reach zero at about **2.1 minutes per day** saved. Di decision no care about licence price and e hang finish on di time-saved estimate — so measure dat one, no be di rest. (And remember say di result na capacity, no be cash — see [cash-releasing vs non-cash-releasing](../savings-wey-dey-release-cash-vs-di-ones-wey-no-dey-release-am/).)

## How e take connect with software engineering

Engineers don already dey do dis instinct as "wetin if we wrong about X?" — DSA just make am systematic and visible. Put tornado diagram inside every tooling proposal, capacity plan, and build-vs-buy analysis. E dey turn argument about whose gut feeling correct into agreement about which parameter to go measure — often through pilot, wey im own value you fit put price on (see [expected value of perfect information](../expected-value-of-perfect-information/)).

## Mistakes wey pipol dey make

- **To choose ranges wey flatter**: ±10% around every input no matter di real uncertainty. Time-saved estimate deserve ±80%; licence price ±10%.
- **One-at-a-time dey miss interactions** — parameters wey correlate (uptake and time saved) need two-way analysis or full [probabilistic sensitivity analysis](../probabilistic-sensitivity-analysis/).
- **To do di analysis and ignore am**: if di tornado talk say di case hang on one soft number, di next step na measurement, no be sign-off.

## Sources

- York Health Economics Consortium glossary: deterministic sensitivity analysis. <https://yhec.co.uk/glossary/deterministic-sensitivity-analysis/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
