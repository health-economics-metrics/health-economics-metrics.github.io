# ਲਾਭ ਪ੍ਰਾਪਤੀ

ਲਾਭ ਪ੍ਰਾਪਤੀ ਪ੍ਰਬੰਧਨ (BRM) ਇਹ ਪਛਾਣਨ, ਆਧਾਰ ਲੈਣ, ਟਰੈਕ ਕਰਨ ਅਤੇ *ਸਬੂਤ ਦੇਣ* ਦਾ ਅਨੁਸ਼ਾਸਨ ਹੈ ਕਿ ਕਾਰੋਬਾਰੀ ਕੇਸ ਵਿੱਚ ਵਾਅਦੇ ਕੀਤੇ ਲਾਭ ਡਿਲੀਵਰੀ ਬਾਅਦ ਅਸਲ ਵਿੱਚ ਸਾਕਾਰ ਹੋਏ। ਯੂਕੇ ਜਨਤਕ ਨਿਵੇਸ਼ ਵਿੱਚ ਇਹ HM Treasury ਦੀ Green Book **ਪੰਜ ਕੇਸ ਮਾਡਲ** ਅੰਦਰ ਰਹਿੰਦਾ ਹੈ; ਦਵਾਈ ਵਿੱਚ ਇਸ ਦਾ ਚਚੇਰਾ ਭਰਾ ਬਾਜ਼ਾਰ-ਬਾਅਦ ਨਿਗਰਾਨੀ ਹੈ।

## ਇਹ ਮਹੱਤਵਪੂਰਨ ਕਿਉਂ ਹੈ

ਕਾਰੋਬਾਰੀ ਕੇਸ ਵਾਅਦੇ ਹਨ; ਲਾਭ ਪ੍ਰਾਪਤੀ ਆਡਿਟ ਹੈ। ਵੱਡੇ NHS ਡਿਜੀਟਲ ਪ੍ਰੋਗਰਾਮਾਂ ਦੇ ਮੁਲਾਂਕਣਾਂ ਨੇ ਵਾਰ-ਵਾਰ ਅਨੁਮਾਨਿਤ ਲਾਭ ਪਾਏ ਜੋ ਕਦੇ ਸਾਕਾਰ ਨਹੀਂ ਹੋਏ — ਅਤੇ ਜਦੋਂ ਲਾਭ ਨਕਦ ਜਾਰੀ ਕਰਨ ਵਾਲੇ ਨਹੀਂ ਸਨ, ਉਨ੍ਹਾਂ ਨੇ ਟਰੱਸਟ ਦੀ ਅੰਤਮ ਰੇਖਾ ਲਈ ਕੁਝ ਨਹੀਂ ਕੀਤਾ। Green Book ਦਾ ਜਵਾਬ: ਹਰ ਖਰਚ ਕੇਸ ਨੂੰ **ਪੰਜ ਕੇਸ** (ਰਣਨੀਤਕ, ਆਰਥਿਕ, ਵਪਾਰਕ, ਵਿੱਤੀ, ਪ੍ਰਬੰਧਨ) ਪਾਸ ਕਰਨੇ ਪੈਂਦੇ ਹਨ, ਲਾਭ ਪ੍ਰਾਪਤੀ ਪ੍ਰਬੰਧਨ ਕੇਸ ਵਿੱਚ *ਮਨਜ਼ੂਰੀ ਤੋਂ ਪਹਿਲਾਂ* ਯੋਜਨਾਬੱਧ — ਮਾਲਕ ਨਾਮਿਤ, ਆਧਾਰ ਦਰਜ, ਮਾਪ ਤਾਰੀਖ਼ਾਂ ਤੈਅ। ਇਸ ਤੋਂ ਬਿਨਾਂ, "ਸਾਫ਼ਟਵੇਅਰ ਨੇ ਪ੍ਰਤੀ ਨਰਸ 30 ਮਿੰਟ ਬਚਾਏ" ਸਦਾ ਲਈ ਵਿਕਰੇਤਾ ਕਲਪਨਾ ਰਹਿੰਦਾ ਹੈ।

## ਗਣਿਤ

```
Realization rate = benefits realized / benefits forecast   (per benefit, per period)

Mechanics that make it computable:
  baseline captured BEFORE go-live (else the delta is unmeasurable)
  each benefit: owner, metric, data source, measurement schedule
  forecast adjusted for optimism bias at appraisal (Green Book mandate)
  benefits classed cash / non-cash / qualitative and tracked separately
  (see cash-releasing-vs-non-cash-releasing.md)
```

## ਹੱਲ ਕੀਤੀ ਉਦਾਹਰਨ

ਇੱਕ ਈ-ਰੋਸਟਰਿੰਗ ਕਾਰੋਬਾਰੀ ਕੇਸ ਨੇ ਪ੍ਰਤੀ ਸਾਲ ਵਾਅਦਾ ਕੀਤਾ: £450k ਏਜੰਸੀ-ਖਰਚ ਕਮੀ (ਨਕਦ), 8,000 ਵਾਰਡ-ਮੈਨੇਜਰ ਘੰਟੇ (ਸਮਰੱਥਾ), ਬਿਹਤਰ ਭਰਨ-ਦਰ ਪਾਲਣਾ (ਗੁਣਾਤਮਕ)। ਚਾਲੂ ਹੋਣ ਤੋਂ ਬਾਰਾਂ ਮਹੀਨੇ ਬਾਅਦ:

```
Benefit           Forecast    Realized    Rate   Evidence
Agency spend      £450,000    £287,000    64%    ledger vs baseline year
Manager hours     8,000       5,100       64%    time-motion sample
Fill compliance   +10pp       +12pp       120%   rostering system data

Actions from the review (the point of BRM):
agency shortfall traced to two wards never onboarded → onboard them;
forecast model's 30%-optimism error logged → applied to the next case.
```

64% ਪ੍ਰਾਪਤੀ ਅਸਫਲਤਾ ਨਹੀਂ — ਇਹ *ਗਿਆਨ* ਹੈ। ਨਾ ਮਾਪੇ ਕੇਸ ਸਦਾ ਲਈ 100% ਦਾ ਦਾਅਵਾ ਕਰਦੇ ਹਨ।

## ਸਾਫ਼ਟਵੇਅਰ ਇੰਜੀਨੀਅਰਿੰਗ ਨਾਲ ਸੰਬੰਧ

ਇੰਜੀਨੀਅਰਿੰਗ ਸੰਗਠਨ ਅਨੁਮਾਨਿਤ ਲਾਭਾਂ 'ਤੇ ਪਲੇਟਫਾਰਮ ਨਿਵੇਸ਼ ਮਨਜ਼ੂਰ ਕਰਦੇ ਹਨ ਅਤੇ ਲਗਭਗ ਕਦੇ ਉਨ੍ਹਾਂ ਦਾ ਆਡਿਟ ਨਹੀਂ ਕਰਦੇ — ਬਿਲਕੁਲ ਉਹ ਰੋਗ ਜੋ BRM ਠੀਕ ਕਰਦਾ ਹੈ। ਹਲਕਾ ਤਬਾਦਲਾ: ਸੀਮਾ ਤੋਂ ਉੱਪਰ ਹਰ ਪ੍ਰਸਤਾਵ ਲਾਭ ਮਾਲਕ, ਆਧਾਰ ਮੈਟ੍ਰਿਕਸ ਅਤੇ T+6-ਮਹੀਨੇ ਸਮੀਖਿਆ ਤਾਰੀਖ਼ ਦੱਸੇ; ਪ੍ਰਾਪਤੀ ਦਰਾਂ ਇਸ ਵਿੱਚ ਵਾਪਸ ਜਾਣ ਕਿ ਸੰਗਠਨ ਉਸ ਟੀਮ (ਜਾਂ ਵਿਕਰੇਤਾ) ਦੇ ਅਗਲੇ ਅਨੁਮਾਨ 'ਤੇ ਕਿੰਨੀ ਛੋਟ ਲਾਉਂਦਾ ਹੈ। AI-ਟੂਲਿੰਗ ਸ਼ੱਕ ਦਾ ਜਵਾਬ ਵੀ ਇਹੀ ਹੈ: [MIT ਦੀ ਖੋਜ ਕਿ ~95% GenAI ਪਾਇਲਟਾਂ ਨੇ ਕੋਈ ਮਾਪਣ ਯੋਗ P&amp;L ਵਾਪਸੀ ਨਹੀਂ ਦਿਖਾਈ](../ai-ਨਿਵੇਸ਼-ਤੇ-ਵਾਪਸੀ/) ਲਾਭ-ਪ੍ਰਾਪਤੀ ਨਤੀਜਾ ਹੈ — ਜਿਨ੍ਹਾਂ ਪਾਇਲਟਾਂ ਨੇ *ਵਾਪਸੀ ਦਿੱਤੀ* ਉਨ੍ਹਾਂ ਦੀਆਂ ਟਰੈਕ ਹੋਣ ਯੋਗ, ਮਾਲਕ ਵਾਲੀਆਂ ਲਾਭ ਲਾਈਨਾਂ ਸਨ। ਅਨੁਮਾਨ → ਮਾਪ → ਮੁੜ-ਮਿਲਾਓ [EVPI](../ਸੰਪੂਰਨ-ਜਾਣਕਾਰੀ-ਦਾ-ਅਨੁਮਾਨਿਤ-ਮੁੱਲ/)-ਕੀਮਤ ਲੱਗੇ ਪਾਇਲਟਾਂ ਵਾਲਾ ਹੀ ਲੂਪ ਹੈ, ਪੋਰਟਫੋਲੀਓ ਪੈਮਾਨੇ 'ਤੇ ਚਲਾਇਆ।

## ਆਮ ਗਲਤੀਆਂ

- **ਚਾਲੂ-ਪੂਰਵ ਆਧਾਰ ਨਹੀਂ** — ਘਾਤਕ, ਠੀਕ ਨਾ ਹੋ ਸਕਣ ਵਾਲੀ ਛੁੱਟ।
- **ਲਾਭ ਅਨਾਥਪਣ**: ਨਾਮਿਤ ਮਾਲਕ ਨਹੀਂ ਮਤਲਬ ਕੋਈ ਡੇਟਾ ਇਕੱਠਾ ਨਹੀਂ ਕਰਦਾ ਅਤੇ ਹਰ ਸਮੀਖਿਆ ਕਹਿੰਦੀ ਹੈ "ਮੋਟੇ ਤੌਰ 'ਤੇ ਲੀਹ 'ਤੇ।"
- **ਪ੍ਰੋਗਰਾਮਾਂ ਵਿੱਚ ਦੋਹਰੇ ਗਿਣੇ ਲਾਭ** ਉਸੇ ਖਾਲੀ ਸਮਰੱਥਾ ਦਾ ਦਾਅਵਾ ਕਰਦੇ — ਪੋਰਟਫੋਲੀਓ ਵਿੱਚ ਲਾਭ ਰਜਿਸਟਰ ਰੱਖੋ।
- **ਪ੍ਰਾਪਤੀ ਨਾਟਕ**: ਸੌਖੀਆਂ ਗੁਣਾਤਮਕ ਜਿੱਤਾਂ ਮਾਪਣਾ ਜਦਕਿ ਨਕਦ ਲਾਈਨਾਂ ਚੁੱਪਚਾਪ ਅਣਜਾਂਚੀਆਂ ਰਹਿੰਦੀਆਂ ਹਨ।

## ਸਰੋਤ

- HM Treasury, Green Book and Five Case Model guidance. <https://www.gov.uk/government/collections/the-green-book-and-accompanying-guidance-and-documents>
- Global Digital Exemplar programme evaluation (NHS digital benefits lessons). <https://pmc.ncbi.nlm.nih.gov/articles/PMC8685936/>
