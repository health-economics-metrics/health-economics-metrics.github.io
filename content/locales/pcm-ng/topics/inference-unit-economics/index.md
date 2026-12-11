# Inference Unit Economics

Inference unit economics dey price AI features by dia marginal compute: **cost per token**, rolled up to cost per transaction, per user, per clinical episode. Di defining thing: LLM prices don fall by roughly **one order of magnitude every 1–2 years** at constant capability — a deflation rate wey no get example for health technology costing.

## Why e dey important

Two tins follow from di price crash. For business, AI feature wey dey marginal today fit be trivially profitable in 18 months — and competitor wey price based on today cost go be undercut. For economic evaluation, any cost-effectiveness model for AI-enabled clinical service wey freeze 2024 inference prices **dey overstate ongoing cost materially** — di analysis need price decline scenarios di way drug models handle patent expiry and generic entry. (Reference points from di research: frontier output tokens ~$15–75 per million in mid-2026, mid-tier models one order cheaper, GPT-4 level capability drop from ~$20 per million in 2022 to ~$0.40 per million; Epoch AI measure declines of 9×–900× per year depend on di capability milestone.)

## Di maths

```
Cost per call     = input tokens × input rate + output tokens × output rate
Cost per unit     = Σ calls per unit of business output (per triage episode,
                    per drafted letter, per consultation summary)

Blended reality   = base call + retries + RAG context (input-heavy)
                    + evaluation/guardrail calls (often 20–50% overhead)

Price-decline scenario for multi-year models:
  cost_t = cost_0 × d^t, test d ∈ {0.3, 0.5, 0.7}/year in sensitivity analysis
```

## Example wey we work out

AI discharge summary service: average summary use 12,000 input tokens (record context) + 1,200 output, plus verification pass (6,000 in / 300 out). At $3 per million in, $15 per million out:

```
Draft:   12,000 × 3/1M + 1,200 × 15/1M  = $0.036 + $0.018 = $0.054
Verify:   6,000 × 3/1M +   300 × 15/1M  = $0.018 + $0.0045 ≈ $0.023
Per summary ≈ $0.077 → per 100,000 summaries/year ≈ $7,700

Against ~20 clinician-minutes saved per summary (≈ £25), inference is
0.25% of the value created — the economics are dominated by everything
EXCEPT the tokens: integration, evaluation, governance, adoption.
```

Dat conclusion — say inference cost hardly ever be di binding constraint, at current prices, for high-value clinical tasks — na itself di finding wey worth carrying enter pricing meetings.

## How e take connect with software engineering

Dis na [cloud unit economics](../cloud-unit-economics/) specialised for AI, with three practice notes: **meter per business unit**, no be per API call, so di number plug direct into [ICER](../incremental-cost-effectiveness-ratio/)/[budget impact](../budget-impact-analysis/) models; **watch di input/output asymmetry** (output typically about 4× input price; RAG architectures dey input-heavy — architecture choices na pricing choices); and **route by task tier** — to match model capability with task difficulty (cheap models for classification, frontier for synthesis) regularly cut blended cost 5–10× at equal quality, di software version of using di cheapest effective intervention ([cost-minimization](../cost-minimisation-analysis/), with equivalence proved).

## Mistakes wey pipol dey make

- **Multi-year models with frozen price** — e overstate cost; but also **revenue models wey assume deflation** — price war no be contract; run both scenarios.
- **To ignore evaluation overhead**: guardrails, judges, and retries na real tokens, often di majority for regulated settings.
- **Per-token short sight**: latency, rate limits, and context window limits carry costs wey no token price capture.

## Sources

- Epoch AI, LLM inference price trends. <https://epoch.ai/data-insights/llm-inference-price-trends>
- LLM pricing comparisons. <https://www.silicondata.com/blog/llm-cost-per-token>
