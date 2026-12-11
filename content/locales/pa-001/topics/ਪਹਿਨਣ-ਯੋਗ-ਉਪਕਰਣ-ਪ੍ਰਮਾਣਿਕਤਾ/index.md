# ਪਹਿਨਣ ਯੋਗ ਉਪਕਰਣ ਪ੍ਰਮਾਣਿਕਤਾ

ਪ੍ਰਮਾਣਿਕਤਾ ਮੈਟ੍ਰਿਕਸ ਮਾਪਦੇ ਹਨ ਕਿ ਪਹਿਨਣ ਯੋਗ ਉਪਕਰਣ ਦੇ ਮਾਪ ਕਲੀਨਿਕੀ ਸੋਨ ਮਿਆਰ (ਦਿਲ ਦੀ ਗਤੀ ਲਈ ECG, ਨੀਂਦ ਲਈ ਪੋਲੀਸੋਮਨੋਗ੍ਰਾਫੀ) ਨਾਲ ਕਿੰਨਾ ਮਿਲਦੇ ਹਨ: **MAPE**, ਸਹਿਮਤੀ ਸਹਿਸੰਬੰਧ, Bland–Altman ਸਹਿਮਤੀ — ਨਾਲ ਹੀ ਅਸਲ-ਸੰਸਾਰ ਡੇਟਾ ਗੁਣਵੱਤਾ ਨੂੰ ਦਰਵਾਜ਼ਾ ਲਾਉਣ ਵਾਲੇ ਸੰਚਾਲਨ ਮੈਟ੍ਰਿਕਸ: **ਪਹਿਨਣ-ਸਮਾਂ ਪਾਲਣਾ** ਅਤੇ **ਡੇਟਾ ਸੰਪੂਰਨਤਾ**।

## ਇਹ ਮਹੱਤਵਪੂਰਨ ਕਿਉਂ ਹੈ

ਪ੍ਰਮਾਣਿਕਤਾ ਹੇਠਲੀ ਧਾਰਾ ਹਰ ਚੀਜ਼ ਦੀ ਪੂਰਵ-ਸ਼ਰਤ ਹੈ: ਹਵਾਲਾ ਮਾਪ ਨਾਲ ਸਹਿਮਤੀ ਸਾਬਤ ਨਾ ਕਰ ਸਕਣ ਵਾਲਾ ਉਪਕਰਣ [ਡਿਜੀਟਲ ਅੰਤ-ਬਿੰਦੂਆਂ](../ਡਿਜੀਟਲ-ਅੰਤ-ਬਿੰਦੂ-ਅਤੇ-ਬਾਇਓਮਾਰਕਰ/) ਨੂੰ ਲੰਗਰ ਨਹੀਂ ਦੇ ਸਕਦਾ, [RPM ਬਿਲਿੰਗ](../ਦੂਰ-ਮਰੀਜ਼-ਨਿਗਰਾਨੀ-ਅਰਥ-ਸ਼ਾਸਤਰ/) ਦਾ ਸਮਰਥਨ ਨਹੀਂ ਕਰ ਸਕਦਾ, ਜਾਂ ਕਲੀਨਿਕੀ ਦਾਅਵੇ ਨਹੀਂ ਚੁੱਕ ਸਕਦਾ। ਦਿਲ ਦੀ ਗਤੀ ਲਈ ਖੇਤਰ ਦੀਆਂ ਸਵੀਕਾਰ ਸੀਮਾਵਾਂ: ECG ਦੇ ਮੁਕਾਬਲੇ **MAPE ≤5%** (ਸਖ਼ਤ) ਜਾਂ **≤10%** (ਢਿੱਲਾ)। ਸਾਹਿਤ ਤੋਂ ਹਵਾਲਾ ਬਿੰਦੂ: Oura Gen 3 ਅਰਾਮ HR MAPE 1.67% (CCC 0.97); Fitbit Charge 6 MAPE ~5.5% — ਖਪਤਕਾਰ ਉਪਕਰਣ ਹੁਣ ਕਲੀਨਿਕੀ-ਦਰਜੇ ਸੀਮਾ ਦੇ ਦੋਵੇਂ ਪਾਸੇ ਹਨ, ਇਸੇ ਲਈ ਮਾਪ ਪ੍ਰਤੀ-ਉਪਕਰਣ ਅਤੇ ਪ੍ਰਤੀ-ਸਥਿਤੀ ਮਾਇਨੇ ਰੱਖਦਾ ਹੈ।

## ਗਣਿਤ

```
MAPE = (1/n) Σ |measured_i − reference_i| / reference_i × 100

CCC (concordance correlation) = agreement including both correlation
      and systematic bias (Pearson r penalized by location/scale shift)

Bland–Altman: mean bias ± 1.96 SD limits of agreement — shows whether
      error depends on the value's magnitude

Operational gates:
Wear-time compliance = time worn / protocol time × 100
Data completeness    = observed data points / expected × 100
```

ਪ੍ਰਮਾਣਿਕਤਾ **ਪ੍ਰਤੀ ਗਤੀਵਿਧੀ ਸਥਿਤੀ** (ਅਰਾਮ, ਹਿੱਲਜੁੱਲ, ਨੀਂਦ) ਅਤੇ ਪ੍ਰਤੀ ਆਬਾਦੀ ਰਿਪੋਰਟ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ — PPG ਆਪਟੀਕਲ ਸੈਂਸਿੰਗ ਹਿੱਲਜੁੱਲ ਵਿਗਾੜ, ਮਾੜੇ ਸੰਪਰਕ ਅਤੇ ਗੂੜ੍ਹੇ ਚਮੜੀ ਰੰਗਾਂ ਨਾਲ ਵਿਗੜਦੀ ਹੈ, ਇੱਕ ਦਰਜ ਨਿਰਪੱਖਤਾ-ਸੰਬੰਧਿਤ ਅਸਫਲਤਾ ਰੂਪ।

## ਹੱਲ ਕੀਤੀ ਉਦਾਹਰਨ

ਇੱਕ ਵਰਚੁਅਲ-ਵਾਰਡ ਪ੍ਰੋਗਰਾਮ ਨਿਗਰਾਨੀ ਪਹਿਨਣ ਯੋਗ ਉਪਕਰਣ ਚੁਣਦਾ ਹੈ। ਉਮੀਦਵਾਰ A: ਅਰਾਮ MAPE 2.1%, ਕਸਰਤ MAPE 11.4%। ਉਮੀਦਵਾਰ B: ਅਰਾਮ 3.8%, ਕਸਰਤ 6.9%।

```
Use case: deteriorating-patient detection at home — alerts trigger on
sustained elevated HR, often during activity.
Candidate A's headline (2.1%) wins the brochure; candidate B wins the
use case: at the alert-relevant condition (motion), A's 11.4% error
at HR 100 = ±11 bpm — spanning the entire alert threshold band,
generating false escalations (each a nurse callout, ~£40) or misses.

False-alert economics: 500 patients × 2 extra false alerts/week × £40
= £2.08M/year of error cost from choosing the wrong validation number.
```

## ਸਾਫ਼ਟਵੇਅਰ ਇੰਜੀਨੀਅਰਿੰਗ ਨਾਲ ਸੰਬੰਧ

ਇੰਜੀਨੀਅਰ ਸੈਂਸਰ ਚੁਣਦੇ ਸਮੇਂ ਪ੍ਰਮਾਣਿਕਤਾ ਡੇਟਾ ਖਪਤ ਕਰਦੇ ਹਨ ਅਤੇ ਮਾਪ ਫੀਚਰ ਬਣਾਉਂਦੇ ਸਮੇਂ ਇਸ ਨੂੰ *ਪੈਦਾ* ਕਰਦੇ ਹਨ — ਦੋਵੇਂ ਭੂਮਿਕਾਵਾਂ ਨੂੰ ਉਹੀ ਅਨੁਸ਼ਾਸਨ ਚਾਹੀਦਾ ਹੈ: ਡੈਮੋ ਸਥਿਤੀ ਨਹੀਂ, ਤੈਨਾਤੀ ਸਥਿਤੀ 'ਤੇ ਟੈਸਟ ਕਰੋ (ਸਾਫ਼ਟਵੇਅਰ ਸਮਾਨ: ਵਿਕਰੇਤਾ ਦੇ ਨਹੀਂ, ਆਪਣੇ ਉਤਪਾਦਨ ਕੰਮ-ਬੋਝ 'ਤੇ ਮਾਪਦੰਡ ਲਓ)। ਪਹਿਨਣ-ਸਮਾਂ ਅਤੇ ਸੰਪੂਰਨਤਾ ਉਤਪਾਦ-ਇੰਜੀਨੀਅਰਿੰਗ ਨਤੀਜੇ ਹਨ — ਆਰਾਮ, ਬੈਟਰੀ ਜੀਵਨ, ਚਾਰਜਿੰਗ ਰੁਟੀਨ ਡਿਜ਼ਾਈਨ ਅਤੇ ਸਿੰਕ ਭਰੋਸੇਯੋਗਤਾ ਤੈਅ ਕਰਦੇ ਹਨ ਕਿ 30 ਵਿੱਚੋਂ 16 ਦਿਨਾਂ ਦਾ RPM ਬਿਲਿੰਗ ਦਰਵਾਜ਼ਾ ਪਾਰ ਹੁੰਦਾ ਹੈ ([ਦੂਰ ਮਰੀਜ਼ ਨਿਗਰਾਨੀ ਅਰਥ ਸ਼ਾਸਤਰ](../ਦੂਰ-ਮਰੀਜ਼-ਨਿਗਰਾਨੀ-ਅਰਥ-ਸ਼ਾਸਤਰ/)) ਅਤੇ ਪਰਖ ਡੇਟਾਸੈਟ ਵਿਸ਼ਲੇਸ਼ਣ ਯੋਗ ਹਨ ਜਾਂ ਨਹੀਂ। ਗਾਇਬਪਣ ਨੂੰ ਡਿਜ਼ਾਈਨ ਕੀਤਾ ਸੰਕੇਤ ਮੰਨੋ: ਪਹਿਲੇ ਦਿਨ ਤੋਂ ਸਕੀਮਾ ਵਿੱਚ "ਨਹੀਂ ਪਾਇਆ," "ਪਾਇਆ ਪਰ ਸੰਕੇਤ ਨਹੀਂ," ਅਤੇ "ਸਿੰਕ ਅਸਫਲ" ਵੱਖ ਕਰੋ — null ਵਿੱਚ ਸਮੇਟਣ 'ਤੇ, ਉਹ ਹਰ ਹੇਠਲੇ ਵਿਸ਼ਲੇਸ਼ਣ ਨੂੰ ਜ਼ਹਿਰੀਲਾ ਕਰਦੇ ਹਨ।

## ਆਮ ਗਲਤੀਆਂ

- **ਸਥਿਤੀ-ਵਿਸ਼ੇਸ਼ ਅਸਫਲਤਾ ਲੁਕਾਉਂਦਾ ਇਕੱਠਾ MAPE** — ਹੱਲ ਕੀਤੀ ਉਦਾਹਰਨ ਦਾ ਜਾਲ।
- **ਪ੍ਰਮਾਣਿਕਤਾ ਆਬਾਦੀ ≠ ਤੈਨਾਤੀ ਆਬਾਦੀ**: ਉਮਰ, ਚਮੜੀ ਰੰਗ, ਕੰਬਣੀ, ਮੋਟਾਪਾ ਸਭ ਆਪਟੀਕਲ-ਸੈਂਸਰ ਗਲਤੀ ਬਦਲਦੇ ਹਨ; ਅਧਿਐਨ ਜਨਸੰਖਿਆ ਜਾਂਚੋ।
- **ਜਿੱਥੇ ਸਹਿਮਤੀ ਚਾਹੀਦੀ ਹੋਵੇ ਸਹਿਸੰਬੰਧ ਰਿਪੋਰਟ**: ਯੋਜਨਾਬੱਧ ਪੱਖਪਾਤ ਨਾਲ ਉੱਚ Pearson r ਅਜੇ ਵੀ ਪੂਰਨ ਸੀਮਾਵਾਂ ਦੇ ਮੁਕਾਬਲੇ ਗਲਤ ਵਰਗੀਕਰਨ ਕਰਦਾ ਹੈ — CCC/Bland–Altman 'ਤੇ ਜ਼ੋਰ ਦਿਓ।
- **ਭਰਨ ਨਾਲ ਵਧੀ ਸੰਪੂਰਨਤਾ**: ਭਰੀਆਂ ਖਾਲੀ ਥਾਵਾਂ ਨਿਰੀਖਣ ਡੇਟਾ ਵਜੋਂ ਰਿਪੋਰਟ।

## ਸਰੋਤ

- Consumer wearable HR validation (Oura Gen 3/4). <https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097/>
- Wearable validity thresholds (MAPE standards). <https://formative.jmir.org/2025/1/e70835>
- Multi-device validation studies. <https://pmc.ncbi.nlm.nih.gov/articles/PMC6431828/>
