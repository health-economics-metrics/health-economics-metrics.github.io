# ਦੂਰ ਮਰੀਜ਼ ਨਿਗਰਾਨੀ ਅਰਥ ਸ਼ਾਸਤਰ

ਘਰ ਵਿੱਚ ਮਰੀਜ਼ਾਂ ਦੀ ਨਿਗਰਾਨੀ ਦਾ ਅਦਾਇਗੀ ਅਤੇ ਲਾਗਤ-ਭਰਪਾਈ ਅਰਥ ਸ਼ਾਸਤਰ: ਅਮਰੀਕਾ ਵਿੱਚ, ਪਰਿਭਾਸ਼ਿਤ CPT-ਕੋਡ ਆਮਦਨ ਢੇਰ; ਰਾਸ਼ਟਰੀ ਸਿਹਤ ਸੇਵਾਵਾਂ ਵਿੱਚ, ਪੂਰੇ **ਘਰ-ਵਿੱਚ-ਹਸਪਤਾਲ** ਬਦਲ ਤੱਕ ਦਾਖਲਾ-ਟਾਲਣ ਅਤੇ ਵਰਚੁਅਲ-ਵਾਰਡ ਅਰਥ ਸ਼ਾਸਤਰ।

## ਇਹ ਮਹੱਤਵਪੂਰਨ ਕਿਉਂ ਹੈ

RPM ਉਹ ਥਾਂ ਹੈ ਜਿੱਥੇ ਉਪਕਰਣ ਡੇਟਾ ਬਿੱਲ ਯੋਗ ਸਿਹਤ ਸੰਭਾਲ ਬਣਦਾ ਹੈ। ਅਮਰੀਕੀ Medicare ਢਾਂਚਾ (2025 ਰਾਸ਼ਟਰੀ ਔਸਤਾਂ) ਅਸਾਧਾਰਨ ਤੌਰ 'ਤੇ ਸਪਸ਼ਟ ਹੈ:

```
99453  setup & patient education     ~$19.73  one-time (after 16 days of data)
99454  device supply + transmission  ~$43.03  per 30 days — REQUIRES ≥16 days
                                              of readings in the 30
99457  first 20 min/month management ~$47.87  requires ≥20 logged minutes
99458  each additional 20 min        ~$38.49
```

ਪਾਲਣਾ ਵਾਲਾ ਮਰੀਜ਼-ਮਹੀਨਾ ਲਗਭਗ **$90–130 PMPM** ਤੱਕ ਜੁੜਦਾ ਹੈ। ਲਾਗਤ-ਭਰਪਾਈ ਪਾਸੇ, ਘਰ-ਵਿੱਚ-ਹਸਪਤਾਲ ਪ੍ਰੋਗਰਾਮ (CMS Acute Hospital Care at Home ਛੋਟ: 300+ ਹਸਪਤਾਲ) ਘੱਟ ਮੁੜ-ਦਾਖਲਿਆਂ ਅਤੇ ਸੰਕਰਮਣਾਂ ਨਾਲ ਦਾਖਲ ਦੇਖਭਾਲ ਮੁਕਾਬਲੇ ਪ੍ਰਤੀ ਘਟਨਾ ~$1,800–$3,000 ਬੱਚਤ ਦਿਖਾਉਂਦੇ ਹਨ — ਇਸ ਗੱਲ ਦਾ ਸਭ ਤੋਂ ਸਪਸ਼ਟ ਪ੍ਰਦਰਸ਼ਨ ਕਿ ਨਿਗਰਾਨੀ ਅਤੇ ਵਰਚੁਅਲ ਦੇਖਭਾਲ ਪ੍ਰਣਾਲੀ ਦੇ ਸਭ ਤੋਂ ਮਹਿੰਗੇ ਸਰੋਤ, ਸਟਾਫ਼ ਵਾਲੇ ਬੈੱਡ, ਦਾ ਬਦਲ ਹੋ ਸਕਦੀ ਹੈ।

## ਗਣਿਤ

```
RPM revenue (US)  = enrolled × billing-compliant fraction × code stack PMPM
  — the 16-day rule makes wear-time compliance (wearable-validation.md)
    a revenue variable, and the 20-minute rule makes clinical-time
    logging an engineering requirement

NHS-style value   = admissions avoided × marginal admission cost
                  + bed days substituted × (inpatient − virtual-ward day cost)
                  − service cost (devices, platform, monitoring staff)
  (see emergency-attendance-avoidance.md and bed-days-saved.md for the
   attribution and marginal-cost rules)
```

## ਹੱਲ ਕੀਤੀ ਉਦਾਹਰਨ

ਇੱਕ ਅਮਰੀਕੀ ਪ੍ਰੈਕਟਿਸ 400 ਹਾਈ ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ ਮਰੀਜ਼ ਦਾਖਲ ਕਰਦੀ ਹੈ; ਆਮ ਮਹੀਨੇ ਵਿੱਚ 70% 16-ਦਿਨ ਸੀਮਾ ਪੂਰੀ ਕਰਦੇ ਹਨ; 60% ਲਈ ਪ੍ਰਬੰਧਨ ਮਿੰਟ ਦਰਜ:

```
Monthly revenue ≈ 400 × [0.70 × 43.03 + 0.60 × 47.87] = 400 × 58.84 ≈ $23,500
Annual ≈ $282,000; service cost (devices $12/mo, staff 0.8 FTE) ≈ $180,000
Margin ≈ $100k/year — and note the levers are engineering levers:
raising the 16-day compliance from 70% → 85% adds ~$31k/year
(device comfort, sync reliability, reminder design).
```

NHS ਪ੍ਰਤੀਬਿੰਬ: 80% ਕਬਜ਼ੇ 'ਤੇ 50-ਬੈੱਡ ਵਰਚੁਅਲ ਵਾਰਡ £150 ਸ਼ੁੱਧ ਬੱਚਤ/ਦਿਨ 'ਤੇ ਦਾਖਲ ਦਿਨਾਂ ਦਾ ਬਦਲ ≈ 50 × 0.8 × 365 × 150 ≈ **£2.19M/ਸਾਲ** ਕੁੱਲ — ਪਲੇਟਫਾਰਮ, ਉਪਕਰਣਾਂ ਅਤੇ ਇਸ ਨੂੰ ਚਲਾਉਣ ਵਾਲੀ ਭਾਈਚਾਰਕ ਨਰਸਿੰਗ ਟੀਮ ਦੇ ਮੁਕਾਬਲੇ।

## ਸਾਫ਼ਟਵੇਅਰ ਇੰਜੀਨੀਅਰਿੰਗ ਨਾਲ ਸੰਬੰਧ

RPM ਪਲੇਟਫਾਰਮ ਉਹ ਦੁਰਲੱਭ ਉਤਪਾਦ ਹਨ ਜਿੱਥੇ **ਅਪਟਾਈਮ ਅਤੇ ਸਿੰਕ ਭਰੋਸੇਯੋਗਤਾ ਸਿੱਧੇ ਆਮਦਨ ਵਿੱਚ ਬਦਲਦੀ ਹੈ** (ਅਸਫਲ ਸਿੰਕ ਦਾ ਇੱਕ ਹਫ਼ਤਾ ਸਮੂਹ ਲਈ 16-ਦਿਨ ਦਰਵਾਜ਼ਾ ਤੋੜਦਾ ਹੈ) ਅਤੇ ਜਿੱਥੇ ਆਡਿਟ-ਦਰਜੇ ਸਮਾਂ-ਟਰੈਕਿੰਗ (20-ਮਿੰਟ ਨਿਯਮ) ਪਹਿਲੀ-ਸ਼੍ਰੇਣੀ ਫੀਚਰ ਹੈ, ਬਾਅਦ ਦਾ ਵਿਚਾਰ ਨਹੀਂ। ਇਸ ਲਈ ਬਣਾਓ: ਪ੍ਰਤੀ-ਮਰੀਜ਼ ਪਾਲਣਾ ਡੈਸ਼ਬੋਰਡ ਜੋ ਖਤਰੇ ਵਾਲੇ ਬਿਲਿੰਗ ਮਹੀਨੇ ਸੁਧਾਰ ਯੋਗ ਹੁੰਦੇ ਸਮੇਂ ਸਾਹਮਣੇ ਲਿਆਉਣ; ਸਮਾਂ-ਮੋਹਰ, ਛੇੜਛਾੜ-ਸਪਸ਼ਟ ਡੇਟਾ ਲੜੀਆਂ (ਭੁਗਤਾਨਕਰਤਾ ਆਡਿਟ ਆਮ ਹਨ); ਅਤੇ ਅਲਰਟ-ਅਰਥ ਸ਼ਾਸਤਰ ਸੁਰ-ਬੰਦੀ — ਹਰ ਅਲਰਟ ਨਿਗਰਾਨੀ ਟੀਮ ਦੇ ਮਿੰਟ ਖਾਂਦਾ ਹੈ, ਜੋ ਬਿੱਲ ਯੋਗ ਇਕਾਈ ਅਤੇ ਦੁਰਲੱਭ ਸਰੋਤ ਦੋਵੇਂ ਹਨ ([ਸਕ੍ਰੀਨਿੰਗ ਅਰਥ ਸ਼ਾਸਤਰ](../ਸਕ੍ਰੀਨਿੰਗ-ਅਰਥ-ਸ਼ਾਸਤਰ/) ਸੀਮਾ ਚੋਣ ਸ਼ਾਸਿਤ ਕਰਦਾ ਹੈ)।

## ਆਮ ਗਲਤੀਆਂ

- **ਦਾਖਲਾ ≠ ਆਮਦਨ**: ਪਾਲਣਾ ਵਾਲਾ ਅੰਸ਼ ਹੀ ਅੰਕੜਾ ਹੈ; ਇਸ ਨੂੰ ਮਾਡਲ ਕਰੋ, ਮੰਨੋ ਨਾ।
- **NHS ਕੇਸਾਂ ਵਿੱਚ ਅਮਰੀਕੀ ਕੋਡ ਟ੍ਰਾਂਸਪਲਾਂਟ** — ਰਾਸ਼ਟਰੀ ਸਿਹਤ ਸੇਵਾਵਾਂ CPT ਢੇਰ ਨਹੀਂ, ਦਾਖਲਾ ਟਾਲਣ ਖਰੀਦਦੀਆਂ ਹਨ; ਦੂਜਾ ਮਾਡਲ ਚਲਾਓ।
- ਉਨ੍ਹਾਂ ਦਾਖਲਿਆਂ ਲਈ **ਔਸਤ ਲਾਗਤ 'ਤੇ ਭਰਪਾਈ ਦਾਅਵੇ** ਜਿਨ੍ਹਾਂ ਦੀਆਂ ਨਿਸ਼ਚਿਤ ਲਾਗਤਾਂ ਰਹਿੰਦੀਆਂ ਹਨ ([ਹਾਸ਼ੀਆ ਬਨਾਮ ਔਸਤ ਲਾਗਤ](../ਹਾਸ਼ੀਆ-ਬਨਾਮ-ਔਸਤ-ਲਾਗਤ/) ਵੇਖੋ)।
- **ਨਿਗਰਾਨੀ-ਟੀਮ ਸੰਤ੍ਰਿਪਤਤਾ**: ਅਲਰਟ ਮਾਤਰਾ ਦਾਖਲੇ ਨਾਲ ਵਧਦੀ ਹੈ; ਸਟਾਫ਼ਿੰਗ ਮੱਦ ਉਹ ਬੰਨ੍ਹਣ ਵਾਲੀ ਸੀਮਾ ਹੈ ਜੋ ਜ਼ਿਆਦਾਤਰ ਮਾਡਲ ਛੱਡਦੇ ਹਨ।

## ਸਰੋਤ

- RPM CPT codes and 2025 rates. <https://blog.prevounce.com/quick-guide-remote-patient-monitoring-rpm-cpt-codes-to-know>
- CMS hospital-at-home outcomes reporting. <https://www.mcknightshomecare.com/news/hospital-at-home-achieved-cost-savings-among-all-top-diagnosis-groups-cms-reports/>
- Telehealth.HHS.gov, billing for RPM. <https://telehealth.hhs.gov/providers/best-practice-guides/telehealth-and-remote-patient-monitoring/billing-remote-patient>
