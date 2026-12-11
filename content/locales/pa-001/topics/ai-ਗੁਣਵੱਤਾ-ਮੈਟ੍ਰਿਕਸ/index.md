# AI ਗੁਣਵੱਤਾ ਮੈਟ੍ਰਿਕਸ

AI-ਪੈਦਾ ਉਤਪਾਦਨ ਦੀ ਸਹੀਪਣ ਦੇ ਮੈਟ੍ਰਿਕਸ: ਜ਼ਮੀਨੀ ਸੱਚ ਦੇ ਮੁਕਾਬਲੇ ਸਟੀਕਤਾ, **ਵਫ਼ਾਦਾਰੀ/ਆਧਾਰਿਤਤਾ** (ਕੀ ਹਰ ਦਾਅਵਾ ਦਿੱਤੇ ਸੰਦਰਭ ਨਾਲ ਸਮਰਥਿਤ ਹੈ?), ਅਤੇ **ਭਰਮ ਦਰ** (ਉਤਪਾਦਨਾਂ ਦੇ ਕਿੰਨੇ ਅੰਸ਼ ਵਿੱਚ ਅਸਮਰਥਿਤ ਜਾਂ ਗਲਤ ਸਮੱਗਰੀ ਹੈ?)। ਸਿਹਤ ਮਾਹੌਲ ਵਿੱਚ ਇਹ ਗੁਣਵੱਤਾ ਨਜ਼ਾਕਤਾਂ ਨਹੀਂ — ਇਹ ਨੁਕਸਾਨ ਦਰਾਂ ਹਨ।

## ਇਹ ਮਹੱਤਵਪੂਰਨ ਕਿਉਂ ਹੈ

ਡਾਕਟਰੀ-ਖੇਤਰ ਮਾਪਦੰਡਾਂ ਨੇ ਡਾਕਟਰੀ ਕੰਮਾਂ 'ਤੇ **ਬਿਨਾਂ ਆਧਾਰ ਵਾਲੇ LLM ਲਈ 60% ਤੋਂ ਵੱਧ** ਭਰਮ ਦਰਾਂ ਮਾਪੀਆਂ ਹਨ (ਕੁਝ ਖੁੱਲ੍ਹੇ ਮਾਡਲ &gt;80%), ਜਦਕਿ ਆਧਾਰੀਕਰਨ, ਪ੍ਰਾਪਤੀ ਅਤੇ ਤਰਕ ਰੂਪ ਦਰਾਂ ਨਾਟਕੀ ਢੰਗ ਨਾਲ ਕੱਟਦੇ ਹਨ (ਜਿਵੇਂ GPT-5 ਦੇ ਸੋਚ ਰੂਪ ਨੇ ਇੱਕ ਮਾਪਦੰਡ 'ਤੇ HealthBench ਭਰਮ 3.6% → 1.6% ਘਟਾਏ)। ਕਲੀਨਿਕੀ ਕੰਮ-ਪ੍ਰਵਾਹ ਵਿੱਚ ਭਰਮਿਤ ਖੁਰਾਕ ਜਾਂ ਮਨਘੜਤ ਹਵਾਲਾ **ਨੁਕਸਾਨ ਮਾਰਗ ਵਾਲੀ ਝੂਠੀ-ਜਾਣਕਾਰੀ ਘਟਨਾ** ਹੈ — ਇਹ ਕਿਸੇ ਵੀ ਆਰਥਿਕ ਮਾਡਲ ਦੀ ਨੁਕਸਾਨ ਸ਼ਾਖਾ ਵਿੱਚ ਆਉਂਦੀ ਹੈ, [ਸਕ੍ਰੀਨਿੰਗ ਅਰਥ ਸ਼ਾਸਤਰ](../ਸਕ੍ਰੀਨਿੰਗ-ਅਰਥ-ਸ਼ਾਸਤਰ/) ਦੇ ਗਲਤ ਸਕਾਰਾਤਮਕਾਂ ਵਾਂਗ ਕੀਮਤ ਲੱਗੀ: ਹਰ ਇੱਕ ਹੇਠਲੀ ਧਾਰਾ ਲਾਗਤ ਸ਼ੁਰੂ ਕਰਦਾ ਹੈ (ਗਲਤ ਜਾਣਕਾਰੀ 'ਤੇ ਕਾਰਵਾਈ, ਪੁਸ਼ਟੀ ਮਿਹਨਤ, ਡਾਕਟਰੀ-ਕਾਨੂੰਨੀ ਖਤਰਾ, ਘਟਿਆ ਭਰੋਸਾ)।

## ਗਣਿਤ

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

## ਹੱਲ ਕੀਤੀ ਉਦਾਹਰਨ

ਇੱਕ AI ਕਲੀਨਿਕੀ-ਕੋਡਿੰਗ ਸਹਾਇਕ ਪ੍ਰਤੀ ਸਾਲ 200,000 ਘਟਨਾਵਾਂ ਪ੍ਰਕਿਰਿਆ ਕਰਦਾ ਹੈ; ਆਡਿਟ ਦਿਖਾਉਂਦਾ ਹੈ ਕਿ 2% ਉਤਪਾਦਨਾਂ ਵਿੱਚ ਠੋਸ ਕੋਡਿੰਗ ਗਲਤੀ ਹੈ; ਮਨੁੱਖੀ ਕੋਡਰ ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ 85% ਫੜਦੇ ਹਨ:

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

## ਸਾਫ਼ਟਵੇਅਰ ਇੰਜੀਨੀਅਰਿੰਗ ਨਾਲ ਸੰਬੰਧ

ਮਾਡਲ ਗੁਣਵੱਤਾ ਨੂੰ ਸਿਹਤ-ਦਰਜੇ ਅਨੁਸ਼ਾਸਨ ਨਾਲ ਟੈਸਟ ਕਵਰੇਜ ਅਰਥ ਸ਼ਾਸਤਰ ਵਾਂਗ ਵਰਤੋ: **ਮੁਲਾਂਕਣ ਸਮੂਹ ਤੁਹਾਡੀ ਕਲੀਨਿਕੀ ਪਰਖ ਹਨ** — ਪਹਿਲਾਂ-ਦਰਜ, *ਤੁਹਾਡੇ* ਕੇਸ ਮਿਸ਼ਰਣ ਦਾ ਪ੍ਰਤੀਨਿਧ, ਖਿਸਕਣ ਵਿਰੁੱਧ ਤਾਜ਼ੇ; **ਤੱਥ ਕੰਮਾਂ ਲਈ ਪੈਮਾਨੇ ਨਾਲੋਂ ਆਧਾਰੀਕਰਨ ਬਿਹਤਰ** (ਪ੍ਰਾਪਤੀ + ਹਵਾਲਾ-ਲਾਜ਼ਮੀ ਪ੍ਰੰਪਟਿੰਗ ਆਮ ਤੌਰ 'ਤੇ ਉਪਲਬਧ ਸਭ ਤੋਂ ਸਸਤੀ ਭਰਮ ਕਮੀ ਹੈ — ਇਸ ਦੇ ਟੋਕਨ ਬੋਝ ਲਈ [ਇਨਫਰੈਂਸ ਇਕਾਈ ਅਰਥ ਸ਼ਾਸਤਰ](../ਇਨਫਰੈਂਸ-ਇਕਾਈ-ਅਰਥ-ਸ਼ਾਸਤਰ/) ਵੇਖੋ); ਅਤੇ **ਕਾਰਜ ਬਿੰਦੂ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੋ**: [ਸੰਵੇਦਨਸ਼ੀਲਤਾ/ਵਿਸ਼ੇਸ਼ਤਾ](../ਕਲੀਨਿਕੀ-ai-ਮੁਲਾਂਕਣ/) ਵਾਂਗ, ਕੰਮ ਵੰਡ ਅਤੇ ਪਛਾਣ ਸੀਮਾ ਤੋਂ ਬਿਨਾਂ "97% ਵਫ਼ਾਦਾਰ" ਦਾ ਕੋਈ ਅਰਥ ਨਹੀਂ। ਉੱਪਰਲਾ ਸਮੀਖਿਆ-ਪਰਤ ਗਣਿਤ ਕਿਸੇ ਵੀ ਸਕ੍ਰੀਨਿੰਗ ਗੇਟ ਵਾਲਾ ਹੀ [NNT/NNH](../ਇਲਾਜ-ਲਈ-ਲੋੜੀਂਦੀ-ਗਿਣਤੀ/) ਗਣਿਤ ਹੈ।

## ਆਮ ਗਲਤੀਆਂ

- **ਮਾਪਦੰਡ-ਤੋਂ-ਉਤਪਾਦਨ ਟ੍ਰਾਂਸਪਲਾਂਟ**: ਭਰਮ ਦਰਾਂ ਕੰਮ-ਨਿਰਭਰ ਤੌਰ 'ਤੇ ਬਹੁਤ ਬਦਲਦੀਆਂ ਹਨ; ਤੁਹਾਡਾ ਕੇਸ ਮਿਸ਼ਰਣ ਹੀ ਗਿਣਨ ਯੋਗ ਮਾਪਦੰਡ ਹੈ।
- **ਬਿਨਾਂ ਲਾਗਤ ਮਨੁੱਖੀ ਸਮੀਖਿਆ**: "ਡਾਕਟਰ ਸਭ ਜਾਂਚਦਾ ਹੈ" ਲਾਭ ਅੱਧਾ ਕਰਦਾ ਹੈ ਅਤੇ ਲਾਗਤ ਮੱਦ ਵਿੱਚ ਦਿਸਣਾ ਚਾਹੀਦਾ ਹੈ — ਅਤੇ ਚੌਕਸੀ ਘਟਦੀ ਹੈ (ਸਵੈ-ਚਾਲਨ ਬੇਪਰਵਾਹੀ), ਇਸ ਲਈ ਭਰੋਸੇ ਨਾਲ P(undetected) ਵਧਦੀ ਹੈ।
- ਜਦੋਂ ਪੂਛ ਜੋਖਮ ਨੁਕਸਾਨ ਚੁੱਕਦਾ ਹੋਵੇ ਤਾਂ **ਔਸਤ ਗੁਣਵੱਤਾ ਨੂੰ ਅਨੁਕੂਲ ਬਣਾਉਣਾ**: ਇੱਕ ਮਨਘੜਤ ਐਲਰਜੀ ਨੋਟ ਹਜ਼ਾਰ ਅਜੀਬ ਵਾਕਾਂ ਤੋਂ ਭਾਰੂ ਹੈ; ਉਮੀਦੀ-ਨੁਕਸਾਨ ਫਾਰਮੂਲੇ ਅਨੁਸਾਰ ਗਲਤੀਆਂ ਨੂੰ ਨਤੀਜੇ ਨਾਲ ਭਾਰ ਦਿਓ।

## ਸਰੋਤ

- Hallucination evaluation methods and metrics. <https://www.braintrust.dev/articles/ai-hallucination-evaluations-metrics-methods-2026>
- Medical LLM hallucination statistics. <https://sqmagazine.co.uk/llm-hallucination-statistics/>
- RAG faithfulness metrics. <https://www.getmaxim.ai/articles/measuring-llm-hallucinations-the-metrics-that-actually-matter-for-reliable-ai-apps/>
