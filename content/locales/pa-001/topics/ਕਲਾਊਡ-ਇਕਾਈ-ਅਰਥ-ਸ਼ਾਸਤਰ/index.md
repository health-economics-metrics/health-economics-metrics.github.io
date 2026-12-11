# ਕਲਾਊਡ ਇਕਾਈ ਅਰਥ ਸ਼ਾਸਤਰ (FinOps)

ਕਲਾਊਡ ਇਕਾਈ ਅਰਥ ਸ਼ਾਸਤਰ ਕੱਚੇ ਕਲਾਊਡ ਖਰਚ ਨੂੰ **ਉਤਪਾਦਨ ਦੀ ਪ੍ਰਤੀ ਇਕਾਈ ਲਾਗਤ** ਵਿੱਚ ਬਦਲਦਾ ਹੈ — ਪ੍ਰਤੀ ਗਾਹਕ, ਪ੍ਰਤੀ ਲੈਣ-ਦੇਣ, ਪ੍ਰਤੀ ਹੱਲ ਕੇਸ, ਪ੍ਰਤੀ ਟੋਕਨ। ਇਹ FinOps ਸਮਰੱਥਾ ਹੈ ਜੋ "ਸਾਡਾ AWS ਬਿੱਲ £400k/ਮਹੀਨਾ ਹੈ" ਨੂੰ "ਇੱਕ ਮਰੀਜ਼ ਦੀ ਸੇਵਾ £0.83 ਲਾਗਤ ਹੈ" ਵਿੱਚ ਬਦਲਦੀ ਹੈ।

## ਇਹ ਮਹੱਤਵਪੂਰਨ ਕਿਉਂ ਹੈ

ਕੁੱਲ ਖਰਚ ਅੰਕੜੇ ਮਾਇਨੇ ਰੱਖਦੇ ਸਵਾਲਾਂ ਦਾ ਜਵਾਬ ਨਹੀਂ ਦੇ ਸਕਦੇ: ਕੀ ਉਤਪਾਦ ਵੱਧ ਜਾਂ ਘੱਟ ਕੁਸ਼ਲ ਹੋ ਰਿਹਾ ਹੈ? ਕੀ ਵਾਧਾ ਮਾਰਜਿਨ ਸੁਧਾਰਦਾ ਜਾਂ ਤਬਾਹ ਕਰਦਾ ਹੈ? ਸਾਨੂੰ ਕੀ ਵਸੂਲਣਾ ਚਾਹੀਦਾ ਹੈ? ਇਕਾਈ ਲਾਗਤਾਂ ਤਿੰਨਾਂ ਦਾ ਜਵਾਬ ਦਿੰਦੀਆਂ ਹਨ। ਖਾਸ ਕਰਕੇ ਡਿਜੀਟਲ ਸਿਹਤ ਲਈ, "ਪ੍ਰਤੀ ਹੱਲ ਕੇਸ ਲਾਗਤ" ਸਿਹਤ-ਸੇਵਾ ਇਕਾਈ ਲਾਗਤ *ਹੀ* ਹੈ — ਕਮਿਸ਼ਨਰ ਹਰ ਹੋਰ ਸੇਵਾ ਲਈ ਵਰਤੇ [National Cost Collection](../ਰਾਸ਼ਟਰੀ-ਟੈਰਿਫ਼-ਅਤੇ-ਇਕਾਈ-ਲਾਗਤਾਂ/) ਅੰਕੜਿਆਂ ਨਾਲ ਸਿੱਧਾ ਤੁਲਨਾਯੋਗ, ਜੋ ਇਸ ਨੂੰ ਡਿਜੀਟਲ ਮਾਰਗਾਂ ਦੀ ਰਵਾਇਤੀ ਮਾਰਗਾਂ ਮੁਕਾਬਲੇ ਕੀਮਤ ਲਾਉਣ ਦੀ ਕੁਦਰਤੀ ਭਾਸ਼ਾ ਬਣਾਉਂਦਾ ਹੈ।

## ਗਣਿਤ

```
Unit cost = total allocated cost (incl. shared/platform costs) / units delivered

Two families:
  resource-efficiency units: cost/GB stored, cost/vCPU-hour, cost/token,
                             cost/build-minute
  business units:            cost/customer, cost/transaction, cost/consultation,
                             cost/case-resolved

Marginal vs average discipline applies (marginal-vs-average-cost.md):
committed/reserved spend makes marginal unit cost ≈ 0 until the next
commitment step — price expansion decisions at marginal, efficiency
trends at average.
```

## ਹੱਲ ਕੀਤੀ ਉਦਾਹਰਨ

ਇੱਕ ਡਿਜੀਟਲ ਟ੍ਰਾਈਏਜ ਸੇਵਾ: ਕਲਾਊਡ ਖਰਚ £62,000/ਮਹੀਨਾ (ਕੰਪਿਊਟ £30k, ਡੇਟਾ £18k, ਸਾਂਝਾ ਪਲੇਟਫਾਰਮ ਵੰਡ £14k), 380,000 ਟ੍ਰਾਈਏਜ ਘਟਨਾਵਾਂ/ਮਹੀਨਾ ਸੰਭਾਲਦੀ:

```
Average cost per episode = 62,000 / 380,000 ≈ £0.163

Commissioner comparison: telephone triage ≈ £8–12/call, GP consultation ≈ £42
→ digital episode runs at ~2% of the cheapest human alternative — the
channel-shift economics of gds-service-metrics.md, from the cost side.

Trend check: last year £0.21/episode at 240k episodes → improving scale
economics (fixed platform costs amortizing), worth a headline in the QBR.
```

## ਸਾਫ਼ਟਵੇਅਰ ਇੰਜੀਨੀਅਰਿੰਗ ਨਾਲ ਸੰਬੰਧ

ਇਕਾਈ ਅਰਥ ਸ਼ਾਸਤਰ ਉਹ ਥਾਂ ਹੈ ਜਿੱਥੇ ਇੰਜੀਨੀਅਰਿੰਗ ਚੋਣਾਂ ਵਿੱਤ-ਪੜ੍ਹਨ ਯੋਗ ਬਣਦੀਆਂ ਹਨ: ਪ੍ਰਤੀ-ਘਟਨਾ ਲਾਗਤ ਅੱਧੀ ਕਰਨ ਵਾਲਾ ਆਰਕੀਟੈਕਚਰ ਕੀਮਤ ਫ਼ਾਇਦਾ ਹੈ; ਸੁਪਰ-ਰੇਖੀ ਵਧਣ ਵਾਲਾ ਸਿਰਫ਼ ਇਸ ਮੈਟ੍ਰਿਕ ਵਿੱਚ ਦਿਸਦਾ ਸਮਾਂ-ਬੰਬ ਹੈ। ਸਿਹਤ ਲਾਗਤ ਤੋਂ ਤਬਦੀਲ ਹੋਣ ਵਾਲੇ ਅਭਿਆਸ: **ਵੰਡ ਨਿਯਮ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੋ** (PLICS ਨੇ ਮਰੀਜ਼-ਪੱਧਰ ਲਾਗਤ ਮਿਆਰੀ ਬਣਾਉਣ ਤੱਕ ਸਾਂਝੀਆਂ ਲਾਗਤਾਂ ਪ੍ਰਤੀ-ਇਕਾਈ ਅੰਕੜੇ ਵਿਗਾੜਦੀਆਂ ਸਨ — ਤੁਹਾਡੀ ਪਲੇਟਫਾਰਮ-ਲਾਗਤ ਵੰਡ ਨੂੰ ਉਹੀ ਸਖ਼ਤੀ ਚਾਹੀਦੀ ਹੈ); **ਖਰੀਦਦਾਰ ਦੀ ਸੋਚ ਵਾਲੀਆਂ ਇਕਾਈਆਂ ਚੁਣੋ** (ਕਮਿਸ਼ਨਰ ਘਟਨਾਵਾਂ ਖਰੀਦਦੇ ਹਨ, vCPU ਨਹੀਂ); ਅਤੇ ਇਕਾਈ ਲਾਗਤਾਂ ਨੂੰ ਹਰ [ICER](../ਵਧਵਾਂ-ਲਾਗਤ-ਪ੍ਰਭਾਵਸ਼ੀਲਤਾ-ਅਨੁਪਾਤ/) ਅਤੇ [ਬਜਟ ਪ੍ਰਭਾਵ](../ਬਜਟ-ਪ੍ਰਭਾਵ-ਵਿਸ਼ਲੇਸ਼ਣ/) ਮਾਡਲ ਵਿੱਚ ਅਧਿਕਾਰਤ ਲਾਗਤ ਭਾਜਕ ਵਜੋਂ ਖੁਆਓ। AI ਫੀਚਰਾਂ ਲਈ, ਇਕਾਈ ਟੋਕਨ ਹੈ — [ਇਨਫਰੈਂਸ ਇਕਾਈ ਅਰਥ ਸ਼ਾਸਤਰ](../ਇਨਫਰੈਂਸ-ਇਕਾਈ-ਅਰਥ-ਸ਼ਾਸਤਰ/) ਵੇਖੋ।

## ਆਮ ਗਲਤੀਆਂ

- **ਸਾਂਝੀਆਂ ਲਾਗਤਾਂ ਅਣਡਿੱਠ ਕਰਨਾ**: ਪਲੇਟਫਾਰਮ/ਸੁਰੱਖਿਆ/ਆਨ-ਕਾਲ ਵੰਡਾਂ ਬਿਨਾਂ ਇਕਾਈ ਲਾਗਤਾਂ 30–50% ਘੱਟ ਦਰਸਾਉਂਦੀਆਂ ਅਤੇ ਆਡਿਟ 'ਤੇ ਢਹਿੰਦੀਆਂ ਹਨ।
- **ਦਿਖਾਵੇ ਭਾਜਕ**: "ਪ੍ਰਤੀ API ਕਾਲ ਲਾਗਤ" ਖੁਸ਼ਾਮਦ ਕਰਦੀ ਹੈ; "ਪ੍ਰਤੀ ਮੁਕੰਮਲ ਮਰੀਜ਼ ਘਟਨਾ ਲਾਗਤ" ਸੂਚਿਤ ਕਰਦੀ ਹੈ।
- **ਹਾਸ਼ੀਆ ਫੈਸਲਿਆਂ ਦੀ ਔਸਤ-ਲਾਗਤ ਕੀਮਤ**: ਹਾਸ਼ੀਏ 'ਤੇ ਮੁਫ਼ਤ ਵਰਤੋਂ ਲਈ ਟੀਮਾਂ ਤੋਂ ਔਸਤ ਇਕਾਈ ਲਾਗਤ ਵਸੂਲਣਾ ਬਰਬਾਦੀ-ਟਾਲਣ ਨਾਟਕ ਚਲਾਉਂਦਾ ਹੈ (ਇਸ ਪ੍ਰੋਤਸਾਹਨ ਬੱਗ ਦੇ NHS ਰੂਪ ਲਈ [ਰਾਸ਼ਟਰੀ ਟੈਰਿਫ਼](../ਰਾਸ਼ਟਰੀ-ਟੈਰਿਫ਼-ਅਤੇ-ਇਕਾਈ-ਲਾਗਤਾਂ/) ਵੇਖੋ)।

## ਸਰੋਤ

- FinOps Foundation, unit economics. <https://www.finops.org/framework/capabilities/unit-economics/>
- FinOps Foundation, introduction to cloud unit economics. <https://www.finops.org/wg/introduction-cloud-unit-economics/>
