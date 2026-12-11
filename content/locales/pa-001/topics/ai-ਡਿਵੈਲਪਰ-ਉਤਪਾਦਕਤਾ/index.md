# AI ਡਿਵੈਲਪਰ ਉਤਪਾਦਕਤਾ

AI ਕੋਡਿੰਗ ਸਹਾਇਤਾ ਇੰਜੀਨੀਅਰਿੰਗ ਉਤਪਾਦਨ ਨਾਲ ਅਸਲ ਵਿੱਚ ਕੀ ਕਰਦੀ ਹੈ ਉਸ ਦੇ ਮੈਟ੍ਰਿਕਸ: ਸੁਝਾਅ ਸਵੀਕਾਰ ਦਰਾਂ, ਨਿਯੰਤਰਿਤ-ਅਧਿਐਨ ਤੇਜ਼ੀਆਂ, PR ਥਰੂਪੁੱਟ, ਅਤੇ ਕੋਡ ਧਾਰਨ। ਸਬੂਤ ਆਧਾਰ ਸੱਚਮੁੱਚ ਵਿਰੋਧੀ ਹੈ — ਜੋ ਇਸ ਨੂੰ ਪ੍ਰਭਾਵਕਤਾ-ਬਨਾਮ-ਪ੍ਰਭਾਵਸ਼ੀਲਤਾ ਅੰਤਰ ਦਾ ਆਦਰਸ਼ ਕੇਸ ਅਧਿਐਨ ਬਣਾਉਂਦਾ ਹੈ ਜਿਸ ਨੂੰ ਸੰਭਾਲਣ ਲਈ ਸਿਹਤ ਅਰਥ ਸ਼ਾਸਤਰ ਬਣਿਆ ਸੀ।

## ਇਹ ਮਹੱਤਵਪੂਰਨ ਕਿਉਂ ਹੈ

ਦੋ ਸਭ ਤੋਂ ਵੱਧ ਹਵਾਲਾ ਦਿੱਤੇ ਨਿਯੰਤਰਿਤ ਅਧਿਐਨ ਉਲਟ ਦਿਸ਼ਾਵਾਂ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦੇ ਹਨ:

- **Peng ਆਦਿ 2023 (GitHub Copilot RCT)**: ਡਿਵੈਲਪਰਾਂ ਨੇ Copilot ਨਾਲ ਇੱਕ ਨਵਾਂ HTTP-ਸਰਵਰ ਕੰਮ **55.8% ਤੇਜ਼** ਪੂਰਾ ਕੀਤਾ (1h11m ਬਨਾਮ 2h41m, n=95)।
- **METR 2025 RCT**: *ਆਪਣੀਆਂ ਪੱਕੀਆਂ ਰਿਪੋਜ਼ਟਰੀਆਂ* 'ਤੇ ਕੰਮ ਕਰ ਰਹੇ ਤਜਰਬੇਕਾਰ ਓਪਨ-ਸੋਰਸ ਡਿਵੈਲਪਰ ਸ਼ੁਰੂਆਤੀ-2025 AI ਟੂਲਾਂ ਨਾਲ **19% ਹੌਲੇ** ਸਨ (16 ਡਿਵੈਲਪਰ, 246 ਕੰਮ) — ਜਦਕਿ *ਮੰਨਦੇ* ਸਨ ਕਿ ਉਹ 20% ਤੇਜ਼ ਸਨ।

ਦੋਵੇਂ ਚੰਗੇ ਅਧਿਐਨ ਹਨ। ਵਿਰੋਧਾਭਾਸ ਹੀ ਖੋਜ ਹੈ: ਨਵੇਂ-ਕੰਮ ਪ੍ਰਭਾਵਕਤਾ ਪੱਕੇ-ਕੋਡਬੇਸ ਪ੍ਰਭਾਵਸ਼ੀਲਤਾ ਵਿੱਚ ਤਬਦੀਲ ਨਹੀਂ ਹੁੰਦੀ, ਅਤੇ *ਮਹਿਸੂਸ* ਲਾਭ ਮਾਪੇ ਲਾਭ ਦੀ ਥਾਂ ਨਹੀਂ ਲੈ ਸਕਦਾ। ਦਵਾਈ ਵਿੱਚ ਦੋਵਾਂ ਵਰਤਾਰਿਆਂ ਦੇ ਨਾਮ (ਵਿਆਖਿਆਤਮਕ ਬਨਾਮ ਵਿਹਾਰਕ ਪਰਖਾਂ; ਪਲੇਸਬੋ ਸਮੱਸਿਆ) ਅਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ਸੰਭਾਲਣ ਦੀ ਮਸ਼ੀਨਰੀ ਹੈ।

## ਗਣਿਤ

```
Acceptance rate  = accepted suggestions / shown suggestions
                   (GitHub telemetry ~30% avg; varies: SQL 45%, Python 35%, JS 28%)
Retention rate   = AI code surviving to merge / accepted AI code (~88% reported)
Speedup          = (t_control − t_AI) / t_control  (from controlled comparison ONLY)
Throughput delta = Δ merged PRs/dev/week (GitHub/Accenture field data: +8.7%)

Value model     = devs × time saved × loaded rate × utilization factor
                  — every term needs local measurement; see the tornado in
                  sensitivity-analysis.md, where time-saved dominates all
                  other parameters combined
```

## ਹੱਲ ਕੀਤੀ ਉਦਾਹਰਨ

500 ਡਿਵੈਲਪਰਾਂ ਦਾ ਸੰਗਠਨ ਸਹੀ ਕੰਟਰੋਲ ਨਾਲ ਸਹਾਇਕ ਦਾ ਪਾਇਲਟ ਚਲਾਉਂਦਾ ਹੈ (ਮੇਲ ਟੀਮਾਂ, 3 ਮਹੀਨੇ, ਪਹਿਲਾਂ-ਦਰਜ ਮੈਟ੍ਰਿਕਸ):

```
Pilot result: PR cycle time −18%; merged PRs +6%; CFR unchanged;
              self-reported time saved 45 min/day; measured task-level ≈ 15 min/day

Value the MEASURED number: 500 × 0.25h × 220d × £60 × 0.6 utilization
                          ≈ £990,000/year capacity (non-cash-releasing)
Cost: 500 × £39/mo × 12 ≈ £234,000/year
Net capacity ratio ≈ 4:1 — fundable, at one-third the self-reported claim.
```

ਮਹਿਸੂਸ ਅਤੇ ਮਾਪੇ ਵਿਚਕਾਰ 3× ਪਾੜਾ ਅਸਲ ਸੰਸਾਰ ਵਿੱਚ ਚੱਲ ਰਹੀ METR ਖੋਜ ਹੈ; ਸਵੈ-ਰਿਪੋਰਟ 'ਤੇ ਬਜਟ ਬਣਾਉਣ ਨਾਲ ਲਾਭ ਲਾਈਨ ਤਿੰਨ ਗੁਣਾ ਹੋ ਜਾਂਦੀ।

## ਸਾਫ਼ਟਵੇਅਰ ਇੰਜੀਨੀਅਰਿੰਗ ਨਾਲ ਸੰਬੰਧ

AI ਟੂਲਿੰਗ ਦਾ ਮੁਲਾਂਕਣ ਕਰਨ ਵਾਲੇ ਕਿਸੇ ਲਈ ਵੀ ਸਿਹਤ-ਅਰਥ ਆਯਾਤ: **ਵਿਹਾਰਕ ਪਰਖਾਂ** ਚਲਾਓ (ਤੁਹਾਡਾ ਕੋਡਬੇਸ, ਤੁਹਾਡੇ ਇੰਜੀਨੀਅਰ, ਅਸਲ ਟਿਕਟਾਂ — ਵਿਕਰੇਤਾ ਡੈਮੋ ਕੰਮ ਨਹੀਂ); **ਸਵੀਕਾਰ ਦਰ ਨੂੰ ਪ੍ਰੌਕਸੀ ਮੰਨੋ, ਨਤੀਜਾ ਨਹੀਂ** (ਇਹ ਡਿਵੈਲਪਰ ਨਜ਼ਰੀਏ ਤੋਂ ਸੁਝਾਵਾਂ ਦਾ [PPV](../ਕਲੀਨਿਕੀ-ai-ਮੁਲਾਂਕਣ/) ਹੈ — ਘੱਟ ਧਾਰਨ ਨਾਲ ਉੱਚ ਸਵੀਕਾਰ ਵੱਧ-ਨਿਦਾਨ ਹੈ); ਹਰ ਥਰੂਪੁੱਟ ਲਾਭ ਨੂੰ **ਸਥਿਰਤਾ ਜਾਂਚ** ਨਾਲ ਜੋੜੋ (DORA 2025: AI ਥਰੂਪੁੱਟ ਚੁੱਕਦਾ, ਸਥਿਰਤਾ ਨੁਕਸਾਨਦਾ ਹੈ — ਮਾੜੇ ਪ੍ਰਭਾਵਾਂ ਵਾਲੇ ਦਖਲ ਨੂੰ [DORA ਮੈਟ੍ਰਿਕਸ](../dora-ਮੈਟ੍ਰਿਕਸ/) ਅਨੁਸਾਰ ਸ਼ੁੱਧ-ਲਾਭ ਵਿਸ਼ਲੇਸ਼ਣ ਚਾਹੀਦਾ ਹੈ); ਅਤੇ ਲਾਭ ਨੂੰ ਇਮਾਨਦਾਰੀ ਨਾਲ ਸਮਰੱਥਾ ਵਜੋਂ ਵਰਗੀਕਰਨ ਕਰੋ ([ਨਕਦ ਜਾਰੀ ਕਰਨ ਵਾਲੀਆਂ ਬਨਾਮ ਗੈਰ-ਨਕਦ](../ਨਕਦ-ਜਾਰੀ-ਕਰਨ-ਵਾਲੀਆਂ-ਬਨਾਮ-ਗੈਰ-ਨਕਦ-ਬੱਚਤਾਂ/))।

## ਆਮ ਗਲਤੀਆਂ

- **ਵਿਕਰੇਤਾ-ਅਧਿਐਨ ਟ੍ਰਾਂਸਪਲਾਂਟ**: ਪੁਰਾਣੇ-ਕੋਡਬੇਸ ਕੰਮ 'ਤੇ ਲਾਗੂ ਨਵੇਂ-ਕੰਮ RCT ਅੰਕੜੇ — ਬਿਲਕੁਲ ਉਹ ਗਲਤੀ ਜੋ METR ਅਧਿਐਨ ਨੇ ਸਾਹਮਣੇ ਲਿਆਂਦੀ।
- **ਸਵੈ-ਰਿਪੋਰਟ ਨੂੰ ਮਾਪ ਮੰਨਣਾ**: 20-ਪ੍ਰਤੀਸ਼ਤ-ਅੰਕ ਧਾਰਨਾ ਪਾੜਾ ਇਸ ਸਾਹਿਤ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਡਾ ਜਾਣਿਆ ਪੱਖਪਾਤ ਹੈ।
- **ਗਤੀਵਿਧੀ ਵਧਾਓ**: ਵੱਧ PR ਅਤੇ ਵੱਧ ਕੋਡ ਗਤੀਵਿਧੀ ਹਨ, ਨਤੀਜੇ ਨਹੀਂ ([SPACE](../space-ਅਤੇ-devex/)); ਮੁੜ-ਕੰਮ ਅਤੇ CFR ਨਾਲ ਜੋੜੋ।
- **ਸਿੱਖਣ ਵਕਰ ਅਣਡਿੱਠ ਕਰਨਾ**: ਹਫ਼ਤਾ-2 ਮਾਪ ਕਿਸੇ ਵੀ ਦਿਸ਼ਾ ਵਿੱਚ ਨਵੇਂਪਣ ਪ੍ਰਭਾਵ ਫੜਦੇ ਹਨ; ਸਥਿਰ ਅਵਸਥਾ 'ਤੇ ਮਾਪੋ ([ਸਮਾਂ ਸੀਮਾ](../ਸਮਾਂ-ਦਿਸਹੱਦਾ/))।

## ਸਰੋਤ

- Peng S, et al. "The Impact of AI on Developer Productivity: Evidence from GitHub Copilot." 2023. <https://arxiv.org/abs/2302.06590>
- METR, "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity." 2025. <https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/>
- DORA 2025 report. <https://dora.dev/dora-report-2025/>
