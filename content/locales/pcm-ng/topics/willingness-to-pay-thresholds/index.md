# Willingness-to-Pay Thresholds

Willingness-to-pay (WTP) threshold na di maximum wey decision maker go pay per unit of health gain — di line wey dey turn [ICER](../incremental-cost-effectiveness-ratio/) into adopt/reject decision.

## Why e dey important

Threshold na where health economics stop to be measurement and become policy. Every national system get one, clear or hidden, and to know di local number dey tell you exactly how to price health value claim:

| Body | Threshold (as we research am, 2024–2025) |
|---|---|
| NICE (England) | £20,000–£30,000 per QALY; empirical average decision threshold ≈ £24,400 (2022–24); severity modifiers dey raise effective ceiling to ~£36k–£51k; highly specialized technologies up to £100k+ |
| ICER (US, no be government) | $100,000–$150,000 per QALY/evLYG price benchmarks; e report $50k–$200k range |
| Canada (CADTH / CDA-AMC) | ≈ CAD$50,000 per QALY working threshold |
| WHO-CHOICE (old, global) | 1–3× GDP per capita per DALY averted (now dem no encourage am because e too blunt) |
| Empirical UK supply side (Claxton et al.) | ≈ £13,000 per QALY wey actually comot for NHS margin |

## Di maths

Di threshold λ dey enter every decision rule:

```
Adopt if ICER = ΔC/ΔE < λ
Equivalently: adopt if NMB = λ×ΔE − ΔC > 0
```

Two theories of wetin λ *be*:

- **Demand side**: wetin society willing to pay for health (value judgement).
- **Supply side**: di health wey di budget dey currently produce at di margin (empirical quantity — Claxton ~£13k/QALY). If di λ wey dem use for decisions pass di supply-side rate, to approve new technology dey comot more health pass wetin e add.

## Example wey we work out

Your digital therapeutic deliver 0.05 QALYs per treated patient at net cost (price minus offsets) of £800.

```
ICER = 800 / 0.05 = £16,000 per QALY
```

- England: below £20k → fit fund. Maximum price wey you fit defend: at λ = £20,000, price_max = 0.05 × 20,000 + offsets = £1,000 + offsets.
- US commercial framing at $150k/QALY: value-based price high far pass.
- Country with GDP-per-capita threshold of $4,000: di same product must cost below ~$200 net.

Same product, three markets, three prices — di threshold *na* di pricing model. Dis na value-based pricing, wey you run for reverse from λ.

## How e take connect with software engineering

Every engineering org get hidden λ: di bar wey e take fund tooling per engineer-hour saved. To make am clear — "we dey fund anytin below £40 per credible engineer-hour saved" — dey enable league table comparison of platform investments, exactly like cost-per-QALY league tables dey rank health spending. Di supply-side lesson transfer too: your true internal λ na wetin your *current* backlog dey produce at di margin, no be wetin leadership talk say time worth.

## Mistakes wey pipol dey make

- **To shop for threshold** across countries or to quote HST ceiling for ordinary product.
- **To take λ as price floor**: to pass di threshold necessary, e no dey enough — [budget impact](../budget-impact-analysis/) still fit sink product wey affordable per unit.
- **To ignore say threshold dey move**: NICE severity modifiers (2022) and periodic reviews dey change effective λ; put date for your claims.
- **To compare ICER with threshold for different currency without converting first**: see [cross-currency ICER comparison](../cross-currency-icer-comparison/) — di conversion method (purchasing power parity vs market exchange rate) get serious methodological consequence, no be small rounding matter.
- **To mix λ-based valuation with labour-market VSL/VPF tradition**: dem come from different theoretical traditions (health-budget-constrained methodology vs revealed preference from wage-risk trade-offs) and e no dey always possible to reconcile dem — for di alternative revealed-preference way to value life, see [Value of a Statistical Life](../value-of-a-statistical-life/).

## Sources

- NICE: changes to cost-effectiveness thresholds. <https://www.nice.org.uk/news/articles/changes-to-nice-s-cost-effectiveness-thresholds-confirmed>
- Empirical NICE threshold analysis, Value in Health 2024. <https://www.sciencedirect.com/science/article/pii/S1098301524000858>
- Claxton K, et al. HTA 2015;19(14). <https://www.journalslibrary.nihr.ac.uk/hta/hta19140/>
- ICER 2023 Value Assessment Framework. <https://icer.org/wp-content/uploads/2023/09/ICER_2023_VAF_For-Publication_092523.pdf>
