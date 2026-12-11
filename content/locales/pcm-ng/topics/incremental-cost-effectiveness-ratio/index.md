# Incremental Cost-Effectiveness Ratio (ICER)

ICER na di extra cost per extra unit of health effect when you choose one option over di next-best alternative. Na di headline number of health technology assessment. (When di effect unit na QALYs, dem also call am incremental cost-utility ratio, ICUR.)

## Why e dey important

Health systems no dey ever evaluate technology alone — e dey always be *incrementally*, against wetin dem for do otherwise. NICE dey compare technology ICER with im **£20,000–£30,000 per QALY** threshold; US ICER institute dey report across $50,000–$200,000/QALY; Canada dey work with about CAD$50,000/QALY. Whether your product "worth am" to national health service na, formally, whether im ICER pass di local threshold. See [willingness-to-pay thresholds](../willingness-to-pay-thresholds/).

## Di maths

```
ICER = (Cost_new − Cost_comparator) / (Effect_new − Effect_comparator)
     = ΔC / ΔE
```

Rules to interpret am:

- ΔC &lt; 0, ΔE &gt; 0: new option **dominate** — cheaper and beta; no need ratio.
- ΔC &gt; 0, ΔE &gt; 0: compute ICER, compare with threshold λ; adopt if ICER &lt; λ.
- ΔC &gt; 0, ΔE &lt; 0: new option don dey dominated — reject.
- Ratios dey behave badly near ΔE = 0 — use [net monetary benefit](../net-monetary-benefit/) for ranking instead.

Di comparator must be di *next-best option wey no dey dominated*, no be "do nothing" — see [dominance and di efficiency frontier](../dominance-and-di-efficiency-frontier/).

## Example wey we work out

Remote monitoring service for heart failure patients, per 1,000 patients per year, versus usual care:

```
Costs:   service £900,000; admissions avoided save £600,000
         ΔC = 900,000 − 600,000 = £300,000
Effects: earlier intervention gains 25 QALYs
         ΔE = 25

ICER = 300,000 / 25 = £12,000 per QALY
```

£12,000/QALY dey comfortably below NICE £20,000 threshold — strong case. Notice how di *net* cost matter: without di £600,000 offset di ICER for be £36,000/QALY and di case for likely fail. Cost offsets and di quality of dia evidence na where dem dey win and lose dis analysis (see [avoided downstream costs](../avoided-downstream-costs/)).

## How e take connect with software engineering

Di ICER discipline transfer completely to engineering decisions:

```
(cost of option B − cost of option A) / (outcome B − outcome A)
```

— incremental cost per extra deploy, per engineer-hour saved, per incident avoided — always against di next-best alternative, no be against doing nothing. Two habits worth stealing: (1) *name di comparator clear*; most tool ROI claims dey secretly compare with strawman; (2) *net di costs first* — tool wey cost £100k but comot £80k of existing spend get ΔC = £20k.

## Mistakes wey pipol dey make

- **To compare ICER across currencies without clear conversion step**: ICER wey dem compute in one country currency must be converted with method wey you state before you compare am with anoda country threshold — see [cross-currency ICER comparison](../cross-currency-icer-comparison/) to know why di choice of conversion factor (purchasing power parity vs market exchange rate) fit even flip di adoption decision.
- **Comparator gaming**: to compare with old or artificially bad baseline dey inflate ΔE and flatter di ICER.
- **Averages instead of increments**: cost per QALY of whole programme no be di ICER of expanding or adopting am.
- **To worship point estimate**: ICERs na ratios of two uncertain differences; report uncertainty with [PSA and CEACs](../probabilistic-sensitivity-analysis/).
- **Negative ICERs dey confuse** (cheaper-and-beta vs costlier-and-worse give di same sign) — no ever report negative ICER without saying which quadrant e be.

## Sources

- NICE: cost-effectiveness thresholds FAQ. <https://www.nice.org.uk/what-nice-does/faqs/changes-to-nice-s-cost-effectiveness-thresholds>
- ICER 2023 Value Assessment Framework. <https://icer.org/wp-content/uploads/2023/09/ICER_2023_VAF_For-Publication_092523.pdf>
- York Health Economics Consortium glossary: ICER. <https://yhec.co.uk/glossary/incremental-cost-effectiveness-ratio-icer/>
