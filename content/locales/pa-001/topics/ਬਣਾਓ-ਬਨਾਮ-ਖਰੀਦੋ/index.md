# ਬਣਾਓ ਬਨਾਮ ਖਰੀਦੋ

ਬਣਾਓ-ਬਨਾਮ-ਖਰੀਦੋ ਛੋਟ ਕੀਤੇ [TCO](../ਮਾਲਕੀ-ਦੀ-ਕੁੱਲ-ਲਾਗਤ/), ਡਿਲੀਵਰੀ ਸਮੇਂ ਅਤੇ ਜੋਖਮ 'ਤੇ ਕਸਟਮ ਵਿਕਾਸ ਦੀ ਵਪਾਰਕ ਪ੍ਰਾਪਤੀ ਨਾਲ ਢਾਂਚਾਗਤ ਤੁਲਨਾ ਹੈ। ਅਨੁਭਵੀ ਪੂਰਵ-ਅੰਦਾਜ਼ੇ ਇੱਕਪਾਸੜ ਹਨ: **ਅਸਲ ਬਣਾਉਣ ਲਾਗਤਾਂ ਆਮ ਤੌਰ 'ਤੇ ਅਨੁਮਾਨਾਂ ਤੋਂ 30–40% ਵੱਧ ਹੁੰਦੀਆਂ ਹਨ**, ਖਰੀਦੇ ਹੱਲ 40–60% ਤੇਜ਼ ਤੈਨਾਤ ਹੁੰਦੇ ਹਨ, ਅਤੇ MIT ਦੀ 2025 GenAI ਖੋਜ ਨੇ ਪਾਇਆ ਕਿ ਖਰੀਦੇ AI ਟੂਲ ~67% ਵਾਰ ਸਫਲ ਹੋਏ ਜਦਕਿ ਅੰਦਰੂਨੀ ਬਿਲਡ ਲਗਭਗ ਇੱਕ-ਤਿਹਾਈ ਵਾਰ।

## ਇਹ ਮਹੱਤਵਪੂਰਨ ਕਿਉਂ ਹੈ

ਸਿਹਤ ਪ੍ਰਣਾਲੀਆਂ ਇਸ ਫੈਸਲੇ ਦਾ ਲਗਾਤਾਰ ਸਾਹਮਣਾ ਕਰਦੀਆਂ ਹਨ (NHS ਭਾਸ਼ਾ ਵਿੱਚ "make vs commission"), ਅਤੇ ਇੰਜੀਨੀਅਰਿੰਗ ਸੰਗਠਨ ਇਸ ਨੂੰ ਯੋਜਨਾਬੱਧ ਤੌਰ 'ਤੇ ਬਣਾਉਣ ਦਿਸ਼ਾ ਵਿੱਚ ਗਲਤ ਕਰਦੇ ਹਨ — ਕਿਉਂਕਿ ਬਣਾਉਣ ਵਾਲੇ [TCO](../ਮਾਲਕੀ-ਦੀ-ਕੁੱਲ-ਲਾਗਤ/) ਦੀ ਬਜਾਏ ਬਣਾਉਣ ਦਾ ਅੰਦਾਜ਼ਾ ਲਾਉਂਦੇ ਹਨ, ਅਤੇ ਕਿਉਂਕਿ ਬਣਾਉਣਾ ਵੱਧ ਮਜ਼ੇਦਾਰ ਹੈ। ਆਰਥਿਕ ਢਾਂਚਾ ਇਮਾਨਦਾਰ ਤੁਲਨਾ ਮਜਬੂਰ ਕਰਦਾ ਹੈ: ਦੋਵਾਂ ਵਿਕਲਪਾਂ ਦੀ ਇੱਕੋ ਸੀਮਾ ਵਿੱਚ ਕੀਮਤ, ਦੋਵੇਂ ਜੋਖਮ-ਸਮਾਯੋਜਿਤ, ਅਤੇ *ਸਮੇਂ ਦਾ ਅੰਤਰ [ਦੇਰੀ ਦੀ ਲਾਗਤ](../ਦੇਰੀ-ਦੀ-ਲਾਗਤ/) ਵਜੋਂ ਕੀਮਤ ਲਾਇਆ* — ਉਹ ਪਦ ਜੋ ਅਕਸਰ ਜਵਾਬ ਤੈਅ ਕਰਦਾ ਹੈ ਅਤੇ ਅਕਸਰ ਛੱਡਿਆ ਜਾਂਦਾ ਹੈ।

## ਗਣਿਤ

```
Compare over the same 3–5 year horizon, discounted:

NPV_option = PV(benefits, shifted by time-to-value) − PV(TCO)

Risk adjustments (Green Book "optimism bias" pattern):
  build cost × 1.3–1.4        (overrun prior)
  build time-to-value + 40–60% (deployment delay prior)
  buy: add integration reality-check and exit costs instead

Decision drivers, in the order they usually decide:
  1. differentiation — is this capability your product, or plumbing?
  2. time-to-value × CoD
  3. risk-adjusted TCO
```

## ਹੱਲ ਕੀਤੀ ਉਦਾਹਰਨ

ਇੱਕ ਟਰੱਸਟ ਨੂੰ ਈ-ਸਹਿਮਤੀ ਪ੍ਰਣਾਲੀ ਚਾਹੀਦੀ ਹੈ। ਖਰੀਦੋ: £150k/ਸਾਲ SaaS, 3 ਮਹੀਨਿਆਂ ਵਿੱਚ ਚਾਲੂ। ਬਣਾਓ: ਅੰਦਾਜ਼ਨ £600k + £120k/ਸਾਲ ਰੱਖ-ਰਖਾਅ, 12 ਮਹੀਨਿਆਂ ਵਿੱਚ ਚਾਲੂ।

```
Risk-adjusted build: 600k × 1.35 = £810k; time-to-value ≈ 18 months
5-yr TCO:  buy = 150k × 5 = £750k
           build = 810k + 120k × 5 = £1,410k
Delay term: consent digitization saves £25k/month; build arrives 15 months
            later → CoD = 15 × 25k = £375k

Effective comparison: £750k vs £1,785k — buy wins by ~£1M, and the largest
single term after the build itself is the delay cost nobody had priced.
```

ਬਣਾਉਣਾ ਸਹੀ ਰਹਿੰਦਾ ਹੈ ਜਦੋਂ ਸਮਰੱਥਾ ਵੱਖ ਕਰਨ ਵਾਲੀ ਹੋਵੇ (ਤੁਹਾਡੇ ਉਤਪਾਦ ਦਾ ਮੁੱਖ ਐਲਗੋਰਿਦਮ), ਜਦੋਂ ਕੋਈ ਵਿਕਰੇਤਾ ਸਖ਼ਤ ਸੀਮਾ (ਕਲੀਨਿਕੀ ਸੁਰੱਖਿਆ, ਡੇਟਾ ਨਿਵਾਸ) ਪੂਰੀ ਨਾ ਕਰੇ, ਜਾਂ ਜਦੋਂ ਵਿਕਰੇਤਾ ਫਸਣ ਜੋਖਮ ਗੰਭੀਰ ਅਤੇ ਕੀਮਤ ਲੱਗਿਆ ਹੋਵੇ।

## ਸਾਫ਼ਟਵੇਅਰ ਇੰਜੀਨੀਅਰਿੰਗ ਨਾਲ ਸੰਬੰਧ

ਤਬਦੀਲ ਹੋਣ ਯੋਗ ਸਿਹਤ-ਅਰਥ ਅਨੁਸ਼ਾਸਨ ਤਿੰਨ ਗੁਣਾ ਹੈ: **ਪੂਰਵ-ਆਧਾਰਿਤ ਜੋਖਮ ਸਮਾਯੋਜਨ** (30–40% ਵੱਧ ਖਰਚ ਵਾਧਾ ਸਾਫ਼ਟਵੇਅਰ ਦਾ Green Book ਆਸ਼ਾਵਾਦ ਪੱਖਪਾਤ ਹੈ — ਇਸ ਨੂੰ ਮਸ਼ੀਨੀ ਤੌਰ 'ਤੇ ਲਾਓ, ਇਸ ਤੋਂ ਨਹੀਂ, ਅਪਵਾਦਾਂ ਲਈ ਦਲੀਲ ਦਿਓ); **ਤੁਲਨਾਕਾਰ ਇਮਾਨਦਾਰੀ** (ਬਣਾਉਣ ਦਾ ਬਦਲ "ਕੁਝ ਨਹੀਂ" ਨਹੀਂ, ਇਹ ਉਪਲਬਧ ਸਭ ਤੋਂ ਵਧੀਆ ਖਰੀਦ ਹੈ — [ਮੌਕਾ ਲਾਗਤ](../ਮੌਕਾ-ਲਾਗਤ/) ਵੇਖੋ); ਅਤੇ **ਲਾਗਤ ਤੁਲਨਾ ਤੋਂ ਪਹਿਲਾਂ ਸਮਾਨਤਾ ਪਰਖ** (ਜੇ ਖਰੀਦੋ ਅਤੇ ਬਣਾਓ ਸੱਚਮੁੱਚ ਇੱਕੋ ਨਿਰਧਾਰਨ ਪੂਰਾ ਕਰਦੇ ਹਨ, ਇਹ [ਲਾਗਤ-ਘੱਟੋ-ਘੱਟੀਕਰਨ ਵਿਸ਼ਲੇਸ਼ਣ](../ਲਾਗਤ-ਘੱਟੀਕਰਨ-ਵਿਸ਼ਲੇਸ਼ਣ/) ਹੈ ਅਤੇ ਸਸਤਾ ਜਿੱਤਦਾ ਹੈ; ਨਹੀਂ ਤਾਂ ਨਤੀਜਾ ਅੰਤਰ ਦਾ ਮੁੱਲ ਲਗਾਉਣਾ ਚਾਹੀਦਾ ਹੈ, ਦਾਅਵਾ ਨਹੀਂ)।

## ਆਮ ਗਲਤੀਆਂ

- **ਵਿਕਰੇਤਾ ਸੂਚੀ ਕੀਮਤ ਦੀ ਬਿਨਾਂ-ਜੋਖਮ-ਸਮਾਯੋਜਿਤ ਬਣਾਉਣ ਅੰਦਾਜ਼ੇ ਨਾਲ ਤੁਲਨਾ** — ਬਣਾਉਣ ਵੱਲ ਦੋਹਰੀ ਖੁਸ਼ਾਮਦ।
- **ਜ਼ੀਰੋ-ਕੀਮਤ ਅੰਦਰੂਨੀ ਮਜ਼ਦੂਰੀ** ("ਟੀਮ ਪਹਿਲਾਂ ਹੀ ਇੱਥੇ ਹੈ")।
- **ਦੋਵੇਂ ਦਿਸ਼ਾਵਾਂ ਵਿੱਚ ਕੀਮਤ ਨਾ ਲੱਗੀ ਫਸਾਵਟ**: ਵਿਕਰੇਤਾ ਨਿਕਾਸ ਲਾਗਤਾਂ, ਪਰ ਬਿਲਡ ਦਾ ਬੱਸ-ਕਾਰਕ ਅਤੇ ਰੱਖ-ਰਖਾਅ ਮਿਆਦ ਵੀ।
- **ਪਛਾਣ-ਚਲਿਤ ਬਿਲਡ**: ਪਲੰਬਿੰਗ ਲਈ "ਇਹ ਸਾਡੇ ਲਈ ਮੂਲ ਹੈ" ਦਾਅਵਾ — ਵੱਖਰਤਾ ਨੂੰ ਇਸ ਨਾਲ ਪਰਖੋ ਕਿ ਗਾਹਕ ਧਿਆਨ ਦੇਣਗੇ ਜਾਂ ਨਹੀਂ।

## ਸਰੋਤ

- Build-vs-buy TCO analyses. <https://neontri.com/blog/build-vs-buy-software/>
- MIT GenAI divide findings (buy-vs-build success rates). <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- HM Treasury Green Book (optimism bias). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
