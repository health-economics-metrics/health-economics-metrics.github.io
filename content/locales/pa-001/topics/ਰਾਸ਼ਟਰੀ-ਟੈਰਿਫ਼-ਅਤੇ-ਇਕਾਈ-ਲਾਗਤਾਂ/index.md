# ਰਾਸ਼ਟਰੀ ਟੈਰਿਫ਼ ਅਤੇ ਇਕਾਈ ਲਾਗਤਾਂ

NHS ਨਿਯਮ-ਆਧਾਰਿਤ ਰਾਸ਼ਟਰੀ ਕੀਮਤ ਸੂਚੀ ਅਧੀਨ ਪ੍ਰਦਾਤਾਵਾਂ ਨੂੰ ਗਤੀਵਿਧੀ ਲਈ ਭੁਗਤਾਨ ਕਰਦੀ ਹੈ — ਇਤਿਹਾਸਕ ਤੌਰ 'ਤੇ National Tariff / Payment by Results, ਜਿਸ ਦੀ ਥਾਂ 1 ਅਪ੍ਰੈਲ 2023 ਨੂੰ **NHS Payment Scheme (NHSPS)** ਨੇ ਲਈ। ਕੀਮਤਾਂ ਪਿੱਛੇ ਰਾਸ਼ਟਰੀ ਇਕਾਈ-ਲਾਗਤ ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਹੈ: **National Cost Collection (NCC)** ਅਤੇ **PSSRU Unit Costs of Health and Social Care** ਸੰਗ੍ਰਹਿ।

## ਇਹ ਮਹੱਤਵਪੂਰਨ ਕਿਉਂ ਹੈ

ਇਹ ਹਰ ਭਰੋਸੇਯੋਗ NHS ਕਾਰੋਬਾਰੀ ਕੇਸ ਦੇ ਭਾਜਕ ਹਨ। ਜਦੋਂ ਕੋਈ ਦਾਅਵਾ ਕਹਿੰਦਾ ਹੈ "ਇੱਕ ਆਊਟਪੇਸ਼ੈਂਟ ਹਾਜ਼ਰੀ £160 ਮੁੱਲ ਦੀ ਹੈ" ਜਾਂ "ਇੱਕ Band 6 ਨਰਸ-ਘੰਟੇ ਦੀ ਲਾਗਤ £31 ਹੈ", ਤਾਂ ਉਹ ਅੰਕੜੇ ਇਸੇ ਢਾਂਚੇ ਤੋਂ ਆਉਂਦੇ ਹਨ — ਅਤੇ ਮਨਘੜਤ ਦੀ ਬਜਾਏ ਅਧਿਕਾਰਤ ਅੰਕੜੇ ਵਰਤਣਾ ਸੁਤੰਤਰ ਮੁਲਾਂਕਣਾਂ ਨੂੰ ਤੁਲਨਾਯੋਗ ਅਤੇ ਵਿੱਤ ਟੀਮਾਂ ਨੂੰ ਸਹਿਯੋਗੀ ਬਣਾਉਂਦਾ ਹੈ। ਵਿਕਰੇਤਾ ਲਈ, ਟੈਰਿਫ਼ *ਆਮਦਨ* ਪਾਸਾ ਵੀ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ: ਤੁਹਾਡੇ ਸਾਫ਼ਟਵੇਅਰ ਨਾਲ ਸਮਰੱਥ ਹੋਈ ਗਤੀਵਿਧੀ (ਵਾਧੂ ਕਲੀਨਿਕ, ਮੁੜ ਭਰੇ ਬੈੱਡ) ਯੋਜਨਾ ਕੀਮਤਾਂ 'ਤੇ ਮੁੱਲ ਰੱਖਦੀ ਹੈ।

## ਗਣਿਤ

```
Tariff price per unit of activity (HRG-coded spell, outpatient attendance)
  = national average unit cost (from NCC) × Market Forces Factor (local adjustment)
  under NHSPS: blended fixed + variable ("aligned payment and incentive") elements

NCC unit cost = trust-reported total cost of an activity type / activity volume
                (built on Patient-Level Information and Costing Systems, PLICS)

PSSRU compendium: ~80 standard unit costs (GP consultation, nurse-hour by band,
ED attendance…) — the default source in UK economic evaluations.
```

## ਹੱਲ ਕੀਤੀ ਉਦਾਹਰਨ

ਤੁਹਾਡਾ ਸਾਫ਼ਟਵੇਅਰ 250-ਦਿਨ ਕੰਮਕਾਜੀ ਸਾਲ ਵਿੱਚ Band 6 ਨਰਸ ਦੇ ਸਮੇਂ ਦਾ ਪ੍ਰਤੀ ਦਿਨ 1 ਘੰਟਾ ਖਾਲੀ ਕਰਦਾ ਹੈ:

```
PSSRU-based Band 6 cost incl. overheads ≈ £31/hour (check current edition)
Capacity value = 250 × £31 = £7,750/nurse/year (non-cash-releasing)
```

ਬਦਲਵੇਂ ਤੌਰ 'ਤੇ ਨਰਸ ~£160 ਯੋਜਨਾ ਮੁੱਲ 'ਤੇ ਪ੍ਰਤੀ ਦਿਨ 2 ਵਾਧੂ ਆਊਟਪੇਸ਼ੈਂਟ ਫਾਲੋ-ਅੱਪ ਮੁਲਾਕਾਤਾਂ ਕਰਦੀ ਹੈ: 500 × £160 = **ਪ੍ਰਤੀ ਸਾਲ £80,000 ਫੰਡ ਕੀਤੀ ਗਤੀਵਿਧੀ** — ਮੁੜ ਤੈਨਾਤੀ ਅਨੁਸਾਰ ਦਾਅਵਾ ਕੀਤੇ ਮੁੱਲ ਵਿੱਚ ਦਸ ਗੁਣਾ ਅੰਤਰ, ਸਭ ਅਧਿਕਾਰਤ ਇਕਾਈ ਲਾਗਤਾਂ ਤੋਂ। ਦੋਵੇਂ ਦਾਅਵੇ ਆਡਿਟ ਯੋਗ ਹਨ ਕਿਉਂਕਿ ਭਾਜਕ ਪ੍ਰਕਾਸ਼ਿਤ ਹਨ; ਇਹੀ ਸਾਰਾ ਮਕਸਦ ਹੈ।

## ਸਾਫ਼ਟਵੇਅਰ ਇੰਜੀਨੀਅਰਿੰਗ ਨਾਲ ਸੰਬੰਧ

ਇਹ **ਅੰਦਰੂਨੀ ਕੀਮਤ ਕਿਤਾਬ** ਪੈਟਰਨ ਹੈ। ਯੂਕੇ ਸਿਹਤ ਅਰਥ ਸ਼ਾਸਤਰ ਇਸ ਲਈ ਕੰਮ ਕਰਦਾ ਹੈ ਕਿਉਂਕਿ ਹਰ ਮੁਲਾਂਕਣ ਇੱਕੋ ਪ੍ਰਕਾਸ਼ਿਤ ਇਕਾਈ ਲਾਗਤਾਂ ਵਰਤਦਾ ਹੈ; ਇੰਜੀਨੀਅਰਿੰਗ ਸੰਗਠਨਾਂ ਵਿੱਚ ਇਹ ਜ਼ਿਆਦਾਤਰ ਨਹੀਂ ਹੁੰਦੀ, ਇਸ ਲਈ ਹਰ ਕਾਰੋਬਾਰੀ ਕੇਸ ਇੰਜੀਨੀਅਰ-ਘੰਟੇ, ਘਟਨਾ, ਤੈਨਾਤੀ ਦੀ ਆਪਣੀ ਲਾਗਤ ਘੜਦਾ ਹੈ। ਪਲੇਟਫਾਰਮ ਟੀਮ ਬਿਲਕੁਲ ਅਜਿਹੀ ਕਿਤਾਬ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰ ਸਕਦੀ ਹੈ — ਪੱਧਰ ਅਨੁਸਾਰ ਪ੍ਰਤੀ ਇੰਜੀਨੀਅਰ-ਘੰਟਾ ਭਾਰਿਤ ਲਾਗਤ, ਗੰਭੀਰਤਾ ਅਨੁਸਾਰ ਪ੍ਰਤੀ ਘਟਨਾ, ਪ੍ਰਤੀ ਬਿਲਡ-ਮਿੰਟ — ਅਤੇ ਸਾਰੇ ਪ੍ਰਸਤਾਵਾਂ ਵਿੱਚ ਇਸ ਦੀ ਵਰਤੋਂ ਲਾਜ਼ਮੀ ਕਰ ਸਕਦੀ ਹੈ। ਚਾਰਜਬੈਕ/ਸ਼ੋਅਬੈਕ ਪ੍ਰਣਾਲੀਆਂ ਟੈਰਿਫ਼ ਦੇ ਜਾਣੇ ਅਸਫਲਤਾ ਰੂਪ ਵੀ ਦੁਹਰਾਉਂਦੀਆਂ ਹਨ: ਔਸਤ-ਲਾਗਤ ਕੀਮਤ ਮਾਤਰਾ ਹੇਰਾਫੇਰੀ ਚਲਾਉਂਦੀ ਹੈ, ਸਥਿਰ ਭੁਗਤਾਨ ਘੱਟ-ਸਪਲਾਈ। ਸ਼ੁੱਧ ਗਤੀਵਿਧੀ ਭੁਗਤਾਨ ਤੋਂ ਮਿਸ਼ਰਿਤ ਸਥਿਰ+ਪਰਿਵਰਤਨਸ਼ੀਲ ਤੱਕ NHSPS ਦਾ ਵਿਕਾਸ ਅੰਦਰੂਨੀ ਪਲੇਟਫਾਰਮ ਕੀਮਤ ਲਈ ਪ੍ਰੋਤਸਾਹਨ ਡਿਜ਼ਾਈਨ ਵਿੱਚ ਵੀਹ ਸਾਲਾਂ ਦੇ ਸਬਕ ਹਨ।

## ਆਮ ਗਲਤੀਆਂ

- **ਬੇਹੇ ਅੰਕੜੇ**: NCC, PSSRU ਅਤੇ NHSPS ਕੀਮਤਾਂ ਸਾਲਾਨਾ ਤਾਜ਼ਾ ਹੁੰਦੀਆਂ ਹਨ — ਹਰ ਅੰਕੜੇ 'ਤੇ ਤਾਰੀਖ਼ ਪਾਓ।
- **ਟੈਰਿਫ਼ ਕੀਮਤ ≠ ਲਾਗਤ**: ਕੀਮਤਾਂ ਸਮਾਯੋਜਨਾਂ ਨਾਲ ਰਾਸ਼ਟਰੀ ਔਸਤ ਹਨ; ਤੁਹਾਡੀ ਸਥਾਨਕ ਹਾਸ਼ੀਆ ਲਾਗਤ ਵੱਖਰੀ ਹੁੰਦੀ ਹੈ ([ਹਾਸ਼ੀਆ ਬਨਾਮ ਔਸਤ ਲਾਗਤ](../ਹਾਸ਼ੀਆ-ਬਨਾਮ-ਔਸਤ-ਲਾਗਤ/) ਵੇਖੋ)।
- **ਵਾਧੂ ਗਤੀਵਿਧੀ ਅਸਲ ਵਿੱਚ ਦੇਣ ਅਤੇ ਉਸ ਦਾ ਭੁਗਤਾਨ ਲੈਣ ਦੇ ਤੰਤਰ ਤੋਂ ਬਿਨਾਂ ਸਮਰੱਥਾ ਦਾ ਟੈਰਿਫ਼ 'ਤੇ ਮੁੱਲ ਲਗਾਉਣਾ**।

## ਸਰੋਤ

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
