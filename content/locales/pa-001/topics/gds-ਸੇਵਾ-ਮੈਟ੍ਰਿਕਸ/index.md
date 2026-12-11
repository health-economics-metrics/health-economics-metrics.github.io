# GDS ਸੇਵਾ ਮੈਟ੍ਰਿਕਸ

ਯੂਕੇ Government Digital Service (GDS) Service Manual ਹਰ ਸਰਕਾਰੀ ਡਿਜੀਟਲ ਸੇਵਾ ਲਈ ਚਾਰ KPI ਲਾਜ਼ਮੀ ਕਰਦਾ ਹੈ: **ਪ੍ਰਤੀ ਲੈਣ-ਦੇਣ ਲਾਗਤ, ਉਪਭੋਗਤਾ ਸੰਤੁਸ਼ਟੀ, ਮੁਕੰਮਲ ਦਰ, ਅਤੇ ਡਿਜੀਟਲ ਅਪਣਾਓ**। ਇਕੱਠੇ ਇਹ ਜਨਤਕ ਡਿਜੀਟਲ ਸੇਵਾ ਦਾ ਘੱਟੋ-ਘੱਟ ਅਰਥ ਸ਼ਾਸਤਰ ਹਨ — ਅਤੇ ਉਹ ਸਾਂਚਾ ਜੋ NHS ਡਿਜੀਟਲ ਸੇਵਾਵਾਂ ਵਿਰਾਸਤ ਵਿੱਚ ਲੈਂਦੀਆਂ ਹਨ।

## ਇਹ ਮਹੱਤਵਪੂਰਨ ਕਿਉਂ ਹੈ

GDS ਮੈਟ੍ਰਿਕਸ ਚੈਨਲ-ਤਬਦੀਲੀ ਕਾਰੋਬਾਰੀ ਕੇਸ ਕੋਡ ਕਰਦੇ ਹਨ ਜਿਸ ਨੇ ਸਰਕਾਰੀ ਡਿਜੀਟਲੀਕਰਨ ਦੇ ਦਹਾਕੇ ਨੂੰ ਫੰਡ ਦਿੱਤਾ: Digital Efficiency Report ਨੇ ਪਾਇਆ ਕਿ ਡਿਜੀਟਲ ਲੈਣ-ਦੇਣ ਫ਼ੋਨ ਨਾਲੋਂ ~20× ਅਤੇ ਆਹਮੋ-ਸਾਹਮਣੇ ਨਾਲੋਂ ~50× ਸਸਤੇ ਹਨ (ਸਥਾਨਕ-ਸਰਕਾਰ ਅੰਕੜੇ: ਵੈੱਬ £0.15, ਫ਼ੋਨ £2.83, ਆਹਮੋ-ਸਾਹਮਣੇ £8.62)। ਪਰ ਬੱਚਤਾਂ ਸਿਰਫ਼ ਉਦੋਂ ਸਾਕਾਰ ਹੁੰਦੀਆਂ ਹਨ ਜਦੋਂ ਲੋਕ ਮਹਿੰਗੇ ਚੈਨਲ *ਦੀ ਬਜਾਏ* (ਅਪਣਾਓ) ਡਿਜੀਟਲ ਯਾਤਰਾ *ਪੂਰੀ* ਕਰਨ (ਮੁਕੰਮਲ ਦਰ) — ਚਾਰ KPI ਇੱਕ ਆਰਥਿਕ ਮਾਡਲ ਹਨ, ਚਾਰ ਡੈਸ਼ਬੋਰਡ ਨਹੀਂ।

## ਗਣਿਤ

```
Cost per transaction = total service cost / completed transactions
Completion rate      = completed / started transactions × 100
Digital take-up      = digital transactions / all-channel transactions × 100
User satisfaction    = % satisfied+very satisfied (5-point, in-service survey)

Channel-shift saving = volume × take-up shift × (cost_old_channel − cost_digital)
… minus failure demand: (1 − completion rate) × fallback channel cost
```

## ਹੱਲ ਕੀਤੀ ਉਦਾਹਰਨ

ਇੱਕ NHS ਮੁਲਾਕਾਤ-ਪ੍ਰਬੰਧਨ ਸੇਵਾ: 2M ਲੈਣ-ਦੇਣ/ਸਾਲ, ਹੁਣ 70% ਫ਼ੋਨ (£3.20/ਕਾਲ) / 30% ਡਿਜੀਟਲ (£0.25)। ਮੁੜ-ਡਿਜ਼ਾਈਨ ਡਿਜੀਟਲ ਅਪਣਾਓ ਨੂੰ 55% ਅਤੇ ਮੁਕੰਮਲਤਾ ਨੂੰ 84% ਤੋਂ 93% ਤੱਕ ਚੁੱਕਦਾ ਹੈ:

```
Take-up shift saving = 2M × 0.25 × (3.20 − 0.25) = £1,475,000/year

Failure-demand saving: failed digital journeys fall back to phone
  before: 2M × 0.30 × 0.16 × £3.20 = £307,200
  after:  2M × 0.55 × 0.07 × £3.20 = £246,400
  net £60,800/year — completion improvements protect the take-up gains

Satisfaction is the leading indicator: dissatisfied users revert to phone,
so a satisfaction drop forecasts take-up decay before it appears.
```

## ਸਾਫ਼ਟਵੇਅਰ ਇੰਜੀਨੀਅਰਿੰਗ ਨਾਲ ਸੰਬੰਧ

ਇਹ ਚਾਰ KPI [ਲਾਗਤ-ਨਤੀਜਾ ਸਾਰਣੀ](../ਲਾਗਤ-ਨਤੀਜਾ-ਵਿਸ਼ਲੇਸ਼ਣ/) ਦੀ ਉਤਪਾਦਨ-ਦਰਜੇ ਉਦਾਹਰਨ ਹਨ: ਇੱਕ ਲਾਗਤ ਮੈਟ੍ਰਿਕ, ਤਿੰਨ ਨਤੀਜਾ ਮੈਟ੍ਰਿਕਸ, ਕਦੇ ਇੱਕ ਸਕੋਰ ਵਿੱਚ ਨਾ ਸਮੇਟੇ। ਉਤਪਾਦ ਇੰਜੀਨੀਅਰਾਂ ਲਈ ਸੰਚਾਲਨ ਸਬਕ: **ਮੁਕੰਮਲ ਦਰ ਕੀਫ਼-ਇੰਸਟਰੂਮੈਂਟੇਸ਼ਨ ਸਮੱਸਿਆ ਹੈ** (ਹਰ ਛੱਡਣ ਬਿੰਦੂ ਲੱਭਿਆ ਅਤੇ ਠੀਕ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ); **ਪ੍ਰਤੀ ਲੈਣ-ਦੇਣ ਲਾਗਤ [ਕਲਾਊਡ ਇਕਾਈ ਅਰਥ ਸ਼ਾਸਤਰ](../ਕਲਾਊਡ-ਇਕਾਈ-ਅਰਥ-ਸ਼ਾਸਤਰ/)** ਅਤੇ ਸਟਾਫ਼-ਸਹਾਇਤਾ-ਚੈਨਲ ਲਾਗਤਾਂ ਹੈ; **ਅਪਣਾਓ ਭੇਸ ਵਿੱਚ ਨਿਰਪੱਖਤਾ ਮੈਟ੍ਰਿਕ ਹੈ** — ਚੈਨਲ ਬਦਲ ਨਾ ਸਕਣ ਜਾਂ ਨਾ ਬਦਲਣ ਵਾਲੇ ਉਪਭੋਗਤਾ ਅਨੁਪਾਤ ਤੋਂ ਵੱਧ ਬਜ਼ੁਰਗ, ਅਪਾਹਜ ਅਤੇ ਵਾਂਝੇ ਹਨ, ਇਸ ਲਈ ਹਮਲਾਵਰ ਚੈਨਲ ਬੰਦੀ "ਬੱਚਤਾਂ" ਨੂੰ ਪਹੁੰਚ ਨੁਕਸਾਨ ਵਿੱਚ ਬਦਲਦੀ ਹੈ ([ਪਹੁੰਚ ਅਤੇ ਨਿਰਪੱਖਤਾ](../ਪਹੁੰਚ-ਅਤੇ-ਨਿਰਪੱਖਤਾ/) ਵੇਖੋ)। KPI ਪ੍ਰਕਾਸ਼ਿਤ ਕਰਨਾ (GOV.UK ਕਰਦਾ ਹੈ, ਪ੍ਰਤੀ ਸੇਵਾ) ਖੁਦ ਇੱਕ ਤੰਤਰ ਹੈ: ਪਾਰਦਰਸ਼ਤਾ [ਲਾਭ ਪ੍ਰਾਪਤੀ](../ਲਾਭ-ਪ੍ਰਾਪਤੀ/) ਆਡਿਟਾਂ ਵਾਂਗ ਅਨੁਮਾਨਾਂ ਨੂੰ ਅਨੁਸ਼ਾਸਿਤ ਕਰਦੀ ਹੈ।

## ਆਮ ਗਲਤੀਆਂ

- **ਜ਼ਬਰਦਸਤੀ ਅਪਣਾਓ**: ਫ਼ੋਨ ਲਾਈਨ ਬੰਦ ਕਰਨਾ ਅਪਣਾਓ ਚੁੱਕਦਾ ਅਤੇ ਅਸਫਲਤਾ ਮੰਗ ਮੂਹਰਲੇ ਸਟਾਫ਼ 'ਤੇ ਸੁੱਟਦਾ ਹੈ; ਕੁੱਲ-ਪ੍ਰਣਾਲੀ ਲਾਗਤ ਮਾਪੋ।
- **ਪੰਨਾ-2 ਤੋਂ ਮਾਪੀ ਮੁਕੰਮਲਤਾ**: ਡ੍ਰੌਪ-ਔਫ਼ ਬਿੰਦੂ ਤੋਂ ਬਾਅਦ ਕੀਫ਼ ਸ਼ੁਰੂ ਕਰਨਾ ਦਰ ਦੀ ਖੁਸ਼ਾਮਦ ਕਰਦਾ ਹੈ।
- **ਸਹਾਇਤਾ-ਡਿਜੀਟਲ ਮਦਦ** ਅਤੇ ਅਸਫਲਤਾ-ਮੰਗ ਸੰਭਾਲ ਅਣਡਿੱਠ ਕਰਦੀ ਪ੍ਰਤੀ-ਲੈਣ-ਦੇਣ ਲਾਗਤ।
- ਸਿਰਫ਼ ਸਫਲ ਮੁਕੰਮਲਤਾ 'ਤੇ **ਸੰਤੁਸ਼ਟੀ ਸਰਵੇ** — ਅਸੰਤੁਸ਼ਟ ਜ਼ਿਆਦਾਤਰ ਕਦੇ ਸਰਵੇ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚਦੇ।

## ਸਰੋਤ

- GOV.UK Service Manual, measuring success / mandatory KPIs. <https://www.gov.uk/service-manual/measuring-success/data-you-must-publish>
- Digital Efficiency Report. <https://www.gov.uk/government/publications/digital-efficiency-report/digital-efficiency-report>
