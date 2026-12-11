# SPACE ਅਤੇ DevEx

SPACE (ਸੰਤੁਸ਼ਟੀ ਅਤੇ ਤੰਦਰੁਸਤੀ, ਕਾਰਗੁਜ਼ਾਰੀ, ਗਤੀਵਿਧੀ, ਸੰਚਾਰ ਅਤੇ ਸਹਿਯੋਗ, ਕੁਸ਼ਲਤਾ ਅਤੇ ਪ੍ਰਵਾਹ) ਅਤੇ DevEx (ਫੀਡਬੈਕ ਲੂਪ, ਬੋਧਿਕ ਬੋਝ, ਪ੍ਰਵਾਹ ਅਵਸਥਾ) ਡਿਵੈਲਪਰ ਉਤਪਾਦਕਤਾ ਨੂੰ **ਬਹੁ-ਆਯਾਮੀ** ਮਾਪਣ ਦੇ ਢਾਂਚੇ ਹਨ — ਇਸ ਖੋਜ ਦਾ ਖੇਤਰ ਦਾ ਜਵਾਬ ਕਿ ਕੋਈ ਇੱਕਲਾ ਮੈਟ੍ਰਿਕ ਹਕੀਕਤ ਨਾਲ ਸੰਪਰਕ ਨਹੀਂ ਝੱਲਦਾ।

## ਇਹ ਮਹੱਤਵਪੂਰਨ ਕਿਉਂ ਹੈ

ਦੋਵੇਂ ਢਾਂਚੇ ਉਹੀ ਮੁਸ਼ਕਲ ਨਾਲ ਸਿੱਖਿਆ ਸਬਕ ਕੋਡ ਕਰਦੇ ਹਨ ਜੋ ਸਿਹਤ ਨਤੀਜਾ ਖੋਜ ਨੇ ਦਹਾਕੇ ਪਹਿਲਾਂ ਸਿੱਖਿਆ: ਇੱਕ ਅੰਕੜਾ (ਕੋਡ ਦੀਆਂ ਲਾਈਨਾਂ; ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ) ਬਹੁ-ਆਯਾਮੀ ਹਕੀਕਤ ਨੂੰ ਗਲਤ ਦਰਸਾਉਂਦਾ ਹੈ, ਅਤੇ ਇਸ ਨੂੰ ਅਨੁਕੂਲ ਬਣਾਉਣਾ ਸੁਧਾਰ ਨਹੀਂ, ਹੇਰਾਫੇਰੀ ਪੈਦਾ ਕਰਦਾ ਹੈ। SPACE ਘੱਟੋ-ਘੱਟ ਤਿੰਨ ਆਯਾਮਾਂ ਦੇ ਮੈਟ੍ਰਿਕਸ ਜੋੜਨ, ਟੈਲੀਮੀਟਰੀ ਨੂੰ ਸਵੈ-ਰਿਪੋਰਟ ਨਾਲ ਰਲਾਉਣ ਦਾ ਨੁਸਖ਼ਾ ਦਿੰਦਾ ਹੈ — ਬਣਤਰੀ ਤੌਰ 'ਤੇ ਬਿਲਕੁਲ ਜਿਵੇਂ [EQ-5D](../eq-5d/) ਕਿਸੇ ਸੂਚਕ ਅੰਕ ਦੀ ਗਣਨਾ ਤੋਂ ਪਹਿਲਾਂ ਪੰਜ ਆਯਾਮਾਂ ਦਾ ਪ੍ਰੋਫਾਈਲ ਬਣਾਉਂਦਾ ਹੈ, ਅਤੇ ਜਿਸ ਕਾਰਨ [PROMs](../ਮਰੀਜ਼-ਰਿਪੋਰਟ-ਨਤੀਜੇ/) ਕਲੀਨਿਕੀ ਮਾਪਾਂ ਨਾਲ ਮੌਜੂਦ ਹਨ। ਸੰਤੁਸ਼ਟੀ/ਤੰਦਰੁਸਤੀ ਨਰਮ ਸਜਾਵਟ ਵੀ ਨਹੀਂ: ਇਹ [ਕਾਰਜਬਲ ਧਾਰਨ](../ਕਾਰਜਬਲ-ਧਾਰਨ/) ਅਰਥ ਸ਼ਾਸਤਰ ਨੂੰ ਖੁਆਉਂਦੀ ਹੈ, ਜਿੱਥੇ ਘਟਾਓ ਭਾਰਿਤ ਤਨਖਾਹ ਦੇ ਮਹੀਨਿਆਂ ਵਿੱਚ ਕੀਮਤ ਰੱਖਦਾ ਹੈ।

## ਗਣਿਤ

ਕੋਈ ਢਾਂਚਾ ਫਾਰਮੂਲਾ ਨਹੀਂ; ਦੋਵੇਂ ਮਾਪ ਡਿਜ਼ਾਈਨ ਹਨ:

```
SPACE rule: ≥ 3 dimensions, ≥ 1 perceptual (survey) + ≥ 1 system (telemetry) metric

DevEx dimensions and example pairings:
  feedback loops  → CI duration (telemetry) + "waiting feels slow" (survey)
  cognitive load  → docs findability, onboarding time + perceived effort
  flow state      → meeting/interrupt density + self-reported focus

Derived indices (e.g., DX's DXI) map survey composites to time:
vendor claim ≈ 13 min/dev/week per index point — treat as a vendor
benchmark to validate locally, not a constant of nature.
```

## ਹੱਲ ਕੀਤੀ ਉਦਾਹਰਨ

ਇੱਕ ਪਲੇਟਫਾਰਮ ਟੀਮ 300 ਡਿਵੈਲਪਰਾਂ ਲਈ DevEx ਨਿਵੇਸ਼ (CI ਤੇਜ਼ੀ + ਦਸਤਾਵੇਜ਼ ਮੁੜ-ਰਚਨਾ) ਨੂੰ ਜਾਇਜ਼ ਠਹਿਰਾਉਂਦੀ ਹੈ:

```
Baseline: CI p75 = 28 min; survey "I lose focus waiting for builds": 62% agree
After:    CI p75 = 9 min;  agreement 24%

Time reclaimed (telemetry): 6 builds/day × 19 min × 0.4 usable = ~45 min/day/dev
Capacity value: 300 × 0.75h × 220d × £60/h ≈ £2.97M/year (non-cash-releasing —
see cash-releasing-vs-non-cash-releasing.md; the 0.4 usability factor is the
fragmentation discount from practitioner-time.md)
Perceptual corroboration is what makes the telemetry claim credible — either
alone is gameable; together they triangulate.
```

## ਸਾਫ਼ਟਵੇਅਰ ਇੰਜੀਨੀਅਰਿੰਗ ਨਾਲ ਸੰਬੰਧ

ਇਹ ਦਸਤਾਵੇਜ਼ ਸਾਫ਼ਟਵੇਅਰ ਪਾਸਾ *ਹੀ* ਹੈ; ਤਬਾਦਲਾ ਸਿਹਤ ਅਰਥ ਸ਼ਾਸਤਰ ਵੱਲ ਜਾਂਦਾ ਹੈ। "ਗੁਣਵੱਤਾ-ਸਮਾਯੋਜਿਤ ਇੰਜੀਨੀਅਰ ਸਾਲ" — ਮਿਆਰੀ ਅਨੁਭਵ ਸੂਚਕ ਅੰਕ ਨਾਲ ਭਾਰਿਤ ਸਮਾਂ — ਇੰਜੀਨੀਅਰਿੰਗ ਸਮਰੱਥਾ 'ਤੇ ਲਾਗੂ [QALY](../ਗੁਣਵੱਤਾ-ਸਮਾਯੋਜਿਤ-ਜੀਵਨ-ਸਾਲ/) ਦੀ ਬਣਤਰ ਹੈ, ਅਤੇ ਇਹ QALY ਦੇ ਨਿਯਮ ਵਿਰਾਸਤ ਵਿੱਚ ਲੈਂਦਾ ਹੈ: ਪ੍ਰਮਾਣਿਤ ਸਾਧਨ (ਇਕਸਾਰ ਸਰਵੇ, ਪ੍ਰਕਾਸ਼ਿਤ ਸਕੋਰਿੰਗ) ਤੋਂ ਭਾਰ, ਤੁਲਨਾ *ਤੋਂ ਪਹਿਲਾਂ* ਲਏ, ਪਸੰਦੀਦਾ ਟੂਲ ਦੀ ਖੁਸ਼ਾਮਦ ਲਈ ਕਦੇ ਨਾ ਸੁਧਾਰੇ। [SF-6D ਬਨਾਮ EQ-5D](../eq-5d/) ਸਬਕ ਵੀ ਲਾਗੂ ਹੁੰਦਾ ਹੈ: ਵੱਖਰੇ ਸਾਧਨ ਯੋਜਨਾਬੱਧ ਤੌਰ 'ਤੇ ਵੱਖਰੇ ਅੰਕੜੇ ਦਿੰਦੇ ਹਨ, ਇਸ ਲਈ ਵਿਕਰੇਤਾਵਾਂ ਦੇ ਸਾਧਨਾਂ ਵਿੱਚ DevEx ਸੂਚਕ ਅੰਕਾਂ ਦੀ ਕਦੇ ਤੁਲਨਾ ਨਾ ਕਰੋ।

## ਆਮ ਗਲਤੀਆਂ

- **ਇੱਕ-ਮੈਟ੍ਰਿਕ ਢਹਿਣਾ**: SPACE ਨੂੰ ਇੱਕ ਸਕੋਰ ਤੱਕ ਘਟਾਉਣ ਵਾਲੇ ਡੈਸ਼ਬੋਰਡ ਉਹੀ ਸਮੱਸਿਆ ਮੁੜ ਬਣਾਉਂਦੇ ਹਨ ਜਿਸ ਨੂੰ ਰੋਕਣ ਲਈ ਢਾਂਚਾ ਮੌਜੂਦ ਹੈ।
- **ਗਤੀਵਿਧੀ ਮੈਟ੍ਰਿਕਸ ਨੂੰ ਨਤੀਜੇ ਮੰਨਣਾ**: ਕਮਿਟ, PR ਅਤੇ ਸਟੋਰੀ ਅੰਕ ਗਤੀਵਿਧੀ ਹਨ — ਉਹ ਆਯਾਮ ਜਿਸ ਬਾਰੇ SPACE ਸਪਸ਼ਟ ਚੇਤਾਵਨੀ ਦਿੰਦਾ ਹੈ ਕਿ ਸਭ ਤੋਂ ਵੱਧ ਹੇਰਾਫੇਰੀ ਯੋਗ ਹੈ (ਸਿਹਤ ਸਮਾਨ: ਠੀਕ ਹੋਣੇ ਨਹੀਂ, ਪ੍ਰਕਿਰਿਆਵਾਂ ਗਿਣਨਾ)।
- **ਸਰਵੇ ਥਕਾਵਟ ਅਤੇ Hawthorne ਪ੍ਰਭਾਵ**: ਤਿਮਾਹੀ ਹਲਕੇ ਸਾਧਨ ਹਫ਼ਤਾਵਾਰੀ ਪੁੱਛਗਿੱਛ ਤੋਂ ਬਿਹਤਰ ਹਨ।
- **ਟੀਮਾਂ ਦੀ ਤੁਲਨਾ**: ਕੇਸ-ਮਿਸ਼ਰਣ ਸਮਾਯੋਜਨ ਤੋਂ ਬਿਨਾਂ ਹਸਪਤਾਲ ਲੀਗ ਸਾਰਣੀਆਂ ਵਾਂਗ — ਸੰਦਰਭ ਅੰਤਰ (ਖੇਤਰ, ਪੁਰਾਣਾ ਬੋਝ, ਆਨ-ਕਾਲ) ਹਾਵੀ ਹੁੰਦੇ ਹਨ।

## ਸਰੋਤ

- Forsgren N, et al. "The SPACE of Developer Productivity." ACM Queue 2021. <https://queue.acm.org/detail.cfm?id=3454124>
- Noda A, Forsgren N, Storey MA, Greiler M. "DevEx: What Actually Drives Productivity." ACM Queue 2023. <https://queue.acm.org/detail.cfm?id=3595878>
