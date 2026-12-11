# AI Quality Metrics

Metrics for how correct AI-generated output be: accuracy against ground truth, **faithfulness/groundedness** (every claim get support from di context wey you give?), and **hallucination rate** (what fraction of outputs contain content wey no get support or wey false?). For health settings dis no be quality decoration — dem be harm rates.

## Why e dey important

Medical benchmarks don measure hallucination rates **above 60% for ungrounded LLMs** on medical tasks (some open models &gt;80%), while grounding, retrieval, and reasoning modes dey cut rates sharp (for example, GPT-5 thinking mode reduce HealthBench hallucinations 3.6% → 1.6% on one benchmark). Hallucinated dose or fake citation inside clinical workflow na **false information event with pathway to harm** — e belong inside di harm arm of any economic model, priced like di false positives of [screening economics](../screening-economics/): each one dey trigger downstream cost (acting on wrong information, verification labour, medico-legal exposure, trust wey dey spoil).

## Di maths

```
Hallucination rate = outputs containing unsupported/false content / total outputs
  intrinsic:  contradicts the provided context
  extrinsic:  unverifiable fabrication beyond the context

Faithfulness (RAGAS-style) = supported claims in answer / total claims in answer
Context precision/recall   = retrieval quality feeding the generator

Economic weighting — not all hallucinations cost alike:
  expected harm cost = Σ over error types (rate × P(undetected) ×
                       P(acted upon) × cost per acted-upon error)
  The human-review layer sets P(undetected) — and its cost belongs
  in the model too (reviewer minutes × volume).
```

## Example wey we work out

AI clinical coding assistant process 200,000 episodes per year; audit show say 2% of outputs contain material coding error; human coders catch 85% of dose ones:

```
Errors reaching submission = 200,000 × 0.02 × 0.15 = 600/year
Cost per uncaught error (mis-billing avg + audit exposure) ≈ £250
Expected error cost         = 600 × 250 = £150,000/year
Review cost (2 min × 200k × £0.50/min)  = £200,000/year

Improvement case: retrieval grounding cuts error rate to 0.8%
→ uncaught errors 240, error cost £60,000 (−£90k/yr); review time
  can also drop (sampling instead of full review) — the quality
  investment pays before any speed claim.
```

## How e take connect with software engineering

Treat model quality like test coverage economics, with health-grade discipline: **evaluation sets na your clinical trial** — pre-registered, representative of *your* case mix, refreshed against drift; **grounding beat scale for factual tasks** (retrieval + prompting wey require citation na usually di cheapest hallucination reduction wey dey — see [inference unit economics](../inference-unit-economics/) for di token overhead); and **publish di operating point**: like [sensitivity/specificity](../clinical-ai-evaluation/), "97% faithful" no mean anytin without di task distribution and di detection threshold. Di review layer maths above na di same [NNT/NNH](../number-needed-to-treat/) arithmetic as any screening gate.

## Mistakes wey pipol dey make

- **To transplant benchmark to production**: hallucination rates depend well well on task; your case mix na di only benchmark wey count.
- **Human review wey nobody cost**: "clinician dey check everytin" cut di benefit by half and must show for di cost line — and vigilance dey fade (automation complacency), so P(undetected) dey rise as trust dey rise.
- **To optimise average quality while tail risk carry di harm**: one fake allergy note heavy pass one thousand awkward sentences; weigh errors by consequence, as di expected harm formula talk.

## Sources

- Hallucination evaluation methods and metrics. <https://www.braintrust.dev/articles/ai-hallucination-evaluations-metrics-methods-2026>
- Medical LLM hallucination statistics. <https://sqmagazine.co.uk/llm-hallucination-statistics/>
- RAG faithfulness metrics. <https://www.getmaxim.ai/articles/measuring-llm-hallucinations-the-metrics-that-actually-matter-for-reliable-ai-apps/>
