# ਸਿਹਤ ਐਪ ਇਕਾਈ ਅਰਥ ਸ਼ਾਸਤਰ

ਖਪਤਕਾਰ ਸਿਹਤ ਉਤਪਾਦਾਂ ਦਾ ਵਪਾਰਕ ਗਣਿਤ: ਗਾਹਕ ਪ੍ਰਾਪਤੀ ਲਾਗਤ (CAC), ਜੀਵਨ-ਭਰ ਮੁੱਲ (LTV), ਪ੍ਰਤੀ ਉਪਭੋਗਤਾ ਔਸਤ ਆਮਦਨ (ARPU), ਪ੍ਰਤੀ-ਮੈਂਬਰ-ਪ੍ਰਤੀ-ਮਹੀਨਾ (PMPM) ਕੀਮਤ, ਅਤੇ **ROI ਅਤੇ VOI** (ਨਿਵੇਸ਼ 'ਤੇ ਮੁੱਲ) ਵਿਚਕਾਰ ਮਾਲਕ-ਬਾਜ਼ਾਰ ਅੰਤਰ।

## ਇਹ ਮਹੱਤਵਪੂਰਨ ਕਿਉਂ ਹੈ

ਸਿਹਤ ਐਪਾਂ ਬਣਤਰੀ ਦਬਾਅ ਦਾ ਸਾਹਮਣਾ ਕਰਦੀਆਂ ਹਨ: ਪ੍ਰਾਪਤੀ ਮਹਿੰਗੀ ਹੈ (ਨਿਯਮਿਤ ਦਾਅਵੇ, ਭਰੋਸਾ ਰੁਕਾਵਟਾਂ, ਪਾਲਣਾ ਲਾਗਤਾਂ) ਜਦਕਿ ਧਾਰਨ ਕਿਸੇ ਵੀ ਸਾਫ਼ਟਵੇਅਰ ਖੇਤਰ ਵਿੱਚ ਸਭ ਤੋਂ ਮਾੜਾ ਹੈ (30 ਦਿਨਾਂ ਵਿੱਚ ~90% ਛੱਡਣ — [ਧਾਰਨ ਅਤੇ ਛੱਡਣ](../ਧਾਰਨ-ਅਤੇ-ਛੱਡਣ/) ਵੇਖੋ)। ਮਿਆਰੀ ਵਿਵਹਾਰਕਤਾ ਪਰਖ — **LTV:CAC ≥ 3:1** — ਇਸ ਲਈ ਖਪਤਕਾਰ ਸਿਹਤ ਵਿੱਚ ਬੇਰਹਿਮੀ ਨਾਲ ਔਖੀ ਹੈ, ਇਸੇ ਲਈ ਉਦਯੋਗ B2B2C ਮਾਡਲਾਂ ਵੱਲ ਜਾਂਦਾ ਹੈ: ਆਬਾਦੀਆਂ ਲਈ PMPM ਭੁਗਤਾਨ ਕਰਨ ਵਾਲੇ ਮਾਲਕ, ਬੀਮਾਕਰਤਾ ਅਤੇ ਸਿਹਤ ਪ੍ਰਣਾਲੀਆਂ, ਜਿੱਥੇ ਖਰੀਦਦਾਰ ਛੱਡਣ ਵਾਲਾ ਵਿਅਕਤੀ ਨਹੀਂ।

## ਗਣਿਤ

```
CAC   = sales + marketing spend / new paying customers
ARPU  = revenue / active users (per period)
LTV   = ARPU × average lifetime  =  ARPU / churn rate
Viability: LTV : CAC ≥ 3, payback period ≤ 12–18 months

Effective CAC per retained user = CAC / retention(t)
  — at 4% D30 retention, £5 per install = £125 per 30-day-retained user

PMPM revenue = rate × enrolled members × months
  vendor margin = PMPM − cost-to-serve per member per month
  — engagement flips sign: under B2C subscriptions engagement drives
    revenue; under PMPM, engaged members COST more to serve than
    dormant ones, and outcomes contracts flip it back again
```

## ਹੱਲ ਕੀਤੀ ਉਦਾਹਰਨ

ਇੱਕ B2C ਨੀਂਦ ਐਪ: £6.99/ਮਹੀਨਾ, ਮਹੀਨਾਵਾਰ ਛੱਡਣ 18%, ਮਿਸ਼ਰਿਤ CAC £38।

```
LTV = 6.99 / 0.18 ≈ £38.8 → LTV:CAC ≈ 1.0 — non-viable

Pivot to employer PMPM: £1.20 PMPM × 40,000 covered lives = £48k/month
Cost-to-serve: infrastructure £0.15 + support £0.10 + content £0.05
  per member ≈ £0.30 → margin ~75%, sales cycle long but churn is
  contract-level (annual), not user-level (daily)

The employer's question shifts the metric: hard-dollar ROI (reduced
claims, absenteeism) is rarely demonstrable for wellness products —
the industry answer is VOI: productivity, recruitment appeal,
engagement — which is honest only when labelled as VOI, not dressed
as ROI (see return-on-investment.md and social-return-on-investment.md).
```

## ਸਾਫ਼ਟਵੇਅਰ ਇੰਜੀਨੀਅਰਿੰਗ ਨਾਲ ਸੰਬੰਧ

ਇੰਜੀਨੀਅਰਿੰਗ ਚੋਣਾਂ ਅਨੁਪਾਤ ਦੇ ਦੋਵੇਂ ਪਾਸੇ ਤੈਅ ਕਰਦੀਆਂ ਹਨ: **ਸੇਵਾ ਕਰਨ ਦੀ ਲਾਗਤ** ਆਰਕੀਟੈਕਚਰ ਹੈ ([ਕਲਾਊਡ ਇਕਾਈ ਅਰਥ ਸ਼ਾਸਤਰ](../ਕਲਾਊਡ-ਇਕਾਈ-ਅਰਥ-ਸ਼ਾਸਤਰ/) — PMPM ਮਾਰਜਿਨ ਪ੍ਰਤੀ-ਮੈਂਬਰ ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਲਾਗਤ 'ਤੇ ਜਿਉਂਦਾ-ਮਰਦਾ ਹੈ), ਅਤੇ **LTV** ਧਾਰਨ ਇੰਜੀਨੀਅਰਿੰਗ ਹੈ (ਹਰ ਛੱਡਣ-ਅੰਕ ਗਣਿਤਕ ਆਮਦਨ ਹੈ — [ਧਾਰਨ](../ਧਾਰਨ-ਅਤੇ-ਛੱਡਣ/) ਦਸਤਾਵੇਜ਼ ਦੇ QALY ਗਣਿਤ ਦਾ ਸਟੀਕ ਆਮਦਨ ਜੁੜਵਾਂ ਹੈ)। ਖਾਸ ਕਰਕੇ ਸਿਹਤ ਉਤਪਾਦਾਂ ਲਈ, ਇਕਾਈ-ਅਰਥ ਡੈਸ਼ਬੋਰਡ ਨੂੰ LTV ਅਤੇ CAC ਨਾਲ ਤੀਜੀ ਲਾਈਨ ਰੱਖਣੀ ਚਾਹੀਦੀ ਹੈ: **ਪ੍ਰਤੀ ਪ੍ਰਾਪਤ ਉਪਭੋਗਤਾ ਸਿਹਤ ਮੁੱਲ** (ਧਾਰਨ-ਭਾਰਿਤ QALY × ਸੀਮਾ) — ਕਿਉਂਕਿ ਭੁਗਤਾਨਕਰਤਾ ਅਤੇ DiGA-ਸ਼ੈਲੀ ਬਾਜ਼ਾਰ ਵੱਧ ਤੋਂ ਵੱਧ ਇਸ 'ਤੇ ਕੀਮਤ ਲਾਉਂਦੇ ਹਨ, ਅਤੇ ਕਿਉਂਕਿ ਜਿਸ ਉਤਪਾਦ ਦੇ ਵਪਾਰਕ ਅਤੇ ਕਲੀਨਿਕੀ ਇਕਾਈ ਅਰਥ ਸ਼ਾਸਤਰ ਵੱਖ ਹੋ ਜਾਣ (ਮੁਨਾਫ਼ਾਦਾਇਕ ਪਰ ਸਿਹਤ-ਨਿਰਜੀਵ, ਜਾਂ ਪ੍ਰਭਾਵੀ ਪਰ ਫੰਡ ਨਾ ਹੋਣ ਯੋਗ) ਉਸ ਨੂੰ ਜਾਣਨਾ ਚਾਹੀਦਾ ਹੈ ਕਿ ਕਿਹੜੀ ਸਮੱਸਿਆ ਹੈ।

## ਆਮ ਗਲਤੀਆਂ

- **ਸ਼ੁਰੂਆਤੀ-ਸਮੂਹ ਛੱਡਣ ਤੋਂ LTV**: ਛੱਡਣ ਹੇਠਾਂ ਵੱਲ ਸਥਿਰ ਹੁੰਦਾ ਹੈ; ਪਰ ਬਚੇ-ਪੱਖਪਾਤ ਵੀ — ਸ਼ੁਰੂਆਤੀ ਅਪਣਾਉਣ ਵਾਲੇ ਫੈਲਾਏ ਸਰੋਤਿਆਂ ਨਾਲੋਂ ਬਿਹਤਰ ਟਿਕਦੇ ਹਨ। ਸਮੂਹ-ਪੱਕਿਆ ਡੇਟਾ ਵਰਤੋ।
- **ਚੈਨਲਾਂ ਵਿੱਚ ਮਿਸ਼ਰਿਤ CAC**: ਭੁਗਤਾਨ-ਸੋਸ਼ਲ CAC ਅਤੇ ਡਾਕਟਰ-ਰੈਫਰਲ CAC 10× ਵੱਖਰੇ ਹਨ, ਉਲਟ ਧਾਰਨ ਪ੍ਰੋਫਾਈਲਾਂ ਨਾਲ — ਵੰਡੋ ਜਾਂ ਗੁੰਮਰਾਹ ਹੋਵੋ।
- **ਵਰਤੋਂ ਸੀਮਾਵਾਂ ਤੋਂ ਬਿਨਾਂ PMPM**: ਅਸਾਧਾਰਨ-ਸ਼ਾਮਲ ਮੈਂਬਰ ਮਾਰਜਿਨ ਉਲਟਾ ਸਕਦੇ ਹਨ; ਔਸਤ ਨਹੀਂ, ਵੰਡ ਮਾਡਲ ਕਰੋ।
- CFO ਨੂੰ **ROI ਵਜੋਂ ਪੇਸ਼ VOI** — ਭਰੋਸੇਯੋਗਤਾ ਅਸਫਲਤਾ ਜੋ ਮਾਲਕ-ਤੰਦਰੁਸਤੀ ਉਦਯੋਗ ਨੇ ਦਹਾਕਾ ਲਾ ਕੇ ਕਮਾਈ।

## ਸਰੋਤ

- Healthtech unit economics primers. <https://smart-it.io/blog/how-to-calculate-unit-economics-for-healthcare-startups/>
- PMPM pricing frameworks for digital health. <https://www.quintupleaim.com/blog/strategic-pricing-for-digital-health-startups-in-value-based-care-per-member-per-month-pmpm-frameworks>
