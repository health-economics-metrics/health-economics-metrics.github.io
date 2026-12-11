# AI ਨਿਵੇਸ਼ 'ਤੇ ਵਾਪਸੀ

AI ROI AI ਪਹਿਲਕਦਮੀਆਂ ਕਾਰਨ ਹੋਣ ਵਾਲੀ ਮਾਪਣ ਯੋਗ P&amp;L ਵਾਪਸੀ ਹੈ। ਸੰਜੀਦਾ ਮਾਪਦੰਡ: MIT ਦੀ 2025 "GenAI Divide" ਖੋਜ ਨੇ ਪਾਇਆ ਕਿ $30–40B ਐਂਟਰਪ੍ਰਾਈਜ਼ GenAI ਨਿਵੇਸ਼ ਦੇ ਬਾਵਜੂਦ, **~95% ਪਾਇਲਟਾਂ ਨੇ ਕੋਈ ਮਾਪਣ ਯੋਗ P&amp;L ਵਾਪਸੀ ਨਹੀਂ ਦਿਖਾਈ** — ਅਤੇ ਸਫਲ 5% ਦੀਆਂ ਪਛਾਣਨ ਯੋਗ ਸਾਂਝੀਆਂ ਆਦਤਾਂ ਸਨ।

## ਇਹ ਮਹੱਤਵਪੂਰਨ ਕਿਉਂ ਹੈ

ਸਿਹਤ ਪ੍ਰਣਾਲੀਆਂ ਕੋਲ AI-ਪਾਇਲਟ ਪੈਟਰਨ ਲਈ ਇੱਕ ਨਾਮ ਹੈ: **pilotitis** — ਹੋਣਹਾਰ ਐਪਾਂ ਦਾ NHS ਕਬਰਿਸਤਾਨ ਜਿਨ੍ਹਾਂ ਨੂੰ ਸਦਾ ਪਾਇਲਟ ਕੀਤਾ ਅਤੇ ਕਦੇ ਫੈਲਾਇਆ ਨਹੀਂ। MIT ਖੋਜਾਂ ਸਿਹਤ ਤਕਨਾਲੋਜੀ ਮੁਲਾਂਕਣ ਪਹਿਲਾਂ ਹੀ ਜਾਣਦੇ ਗਿਆਨ 'ਤੇ ਸਾਫ਼ ਢੁੱਕਦੀਆਂ ਹਨ: ਮੁੱਲ ਦਾਅਵਿਆਂ ਨੂੰ ਪਹਿਲਾਂ-ਨਿਰਧਾਰਤ ਅੰਤ-ਬਿੰਦੂ ਚਾਹੀਦੇ ਹਨ, ਸਿਹਰਾ ਦੇਣ ਨੂੰ ਤੁਲਨਾਕਾਰ, ਅਤੇ "ਸਭ ਮਹਿਸੂਸ ਕਰਦੇ ਹਨ ਕਿ ਮਦਦ ਹੋ ਰਹੀ ਹੈ" ਲਾਭ ਲਾਈਨ ਨਹੀਂ। MIT ਡੇਟਾ ਵਿੱਚ ਸਫਲ ਘੱਟ ਗਿਣਤੀ ਟਰੈਕ ਹੋਣ ਯੋਗ ਲਾਗਤ ਆਧਾਰ ਵਾਲੇ ਬੈਕ-ਔਫ਼ਿਸ ਸਵੈ-ਚਾਲਨ ਵਿੱਚ ਕੇਂਦਰਿਤ ਸੀ, ਅਤੇ **ਖਰੀਦੇ ਟੂਲ ~67% ਵਾਰ ਸਫਲ ਹੋਏ ਬਨਾਮ ਅੰਦਰੂਨੀ ਬਿਲਡ ਇਸ ਦੇ ਲਗਭਗ ਇੱਕ-ਤਿਹਾਈ** — ਪੂਰਵ-ਅੰਦਾਜ਼ੇ ਜੋ ਹਰ AI ਨਿਵੇਸ਼ ਕੇਸ ਵਿੱਚ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ ([ਬਣਾਓ ਬਨਾਮ ਖਰੀਦੋ](../ਬਣਾਓ-ਬਨਾਮ-ਖਰੀਦੋ/) ਵੇਖੋ)।

## ਗਣਿਤ

```
AI ROI = (attributable benefit − total AI cost) / total AI cost

Total AI cost = licences/inference (see inference-unit-economics.md)
              + integration + data readiness + evaluation
              + workflow redesign + governance/assurance
              (the licence is typically the minority of the denominator)

Attributable benefit: measured against a baseline or control, classed
cash / capacity / quality per cash-releasing-vs-non-cash-releasing.md
```

## ਹੱਲ ਕੀਤੀ ਉਦਾਹਰਨ

ਇੱਕ ਹਸਪਤਾਲ ਸਮੂਹ ਦੋ ਵਰਤੋਂ ਕੇਸਾਂ ਲਈ AI ਤੈਨਾਤ ਕਰਦਾ ਹੈ:

```
Use case A — clinical-letter drafting (back office, trackable):
  baseline: outsourced transcription £380k/yr
  after:    transcription contract cancelled; clinician review time +£60k
  AI cost:  £120k/yr all-in
  ROI = (380k − 60k − 120k) / 120k ≈ 167% — cash-releasing, auditable ✓

Use case B — "AI copilot for clinicians" (broad, untracked):
  benefit claim: "saves time across 4,000 staff" — no baseline captured
  measured P&L effect: none demonstrable
  → the 95% bucket, regardless of whether it actually helps
```

ਅੰਤਰ AI ਦੀ ਗੁਣਵੱਤਾ ਨਹੀਂ — ਇਹ ਹੈ ਕਿ ਲਾਭ ਦਾ **ਆਧਾਰ, ਮਾਲਕ, ਅਤੇ ਬਜਟ ਮੱਦ** ਸੀ ਜਾਂ ਨਹੀਂ ([ਲਾਭ ਪ੍ਰਾਪਤੀ](../ਲਾਭ-ਪ੍ਰਾਪਤੀ/))।

## ਸਾਫ਼ਟਵੇਅਰ ਇੰਜੀਨੀਅਰਿੰਗ ਨਾਲ ਸੰਬੰਧ

AI ਨਿਵੇਸ਼ ਲਈ HTA-ਆਕਾਰ ਦੀ ਰਣਨੀਤੀ: **[NICE ESF ਪੱਧਰਾਂ](../nice-ਸਬੂਤ-ਮਿਆਰ-ਢਾਂਚਾ/) ਵਾਂਗ ਸਬੂਤ ਪੜਾਅ ਵਿੱਚ ਲਾਓ** — ਘੱਟ-ਦਾਅ ਟੂਲਾਂ ਲਈ ਡੈਮੋ-ਦਰਜੇ ਸਬੂਤ, ਸੰਗਠਨ-ਵਿਆਪੀ ਖਰਚ ਤੋਂ ਪਹਿਲਾਂ ਨਿਯੰਤਰਿਤ ਪਾਇਲਟ, ਪਹਿਲਾਂ-ਦਰਜ ਰੋਲਆਊਟ ਦਰਵਾਜ਼ਿਆਂ ਨਾਲ ([DiGA ਦਾ](../ਜਰਮਨੀ-ਦਾ-diga-ਤੇਜ਼-ਮਾਰਗ/) ਮਿਆਦ ਨਾਲ ਅਸਥਾਈ-ਸੂਚੀਕਰਨ ਪੈਟਰਨ); **ਲਾਗਤ ਟਾਲਣ ਨੂੰ ਉਸੇ ਤਰ੍ਹਾਂ ਗਿਣੋ ਜਿਵੇਂ ਸਿਹਤ ਅਰਥ ਸ਼ਾਸਤਰ ਮੰਗ ਟਾਲਣ ਗਿਣਦਾ ਹੈ** — ਅਸਲ ਸਿਰਫ਼ ਉਦੋਂ ਜਦੋਂ ਖਾਸ ਬਜਟ ਮੱਦ ਹਿੱਲੇ; ਅਤੇ **ਪਾਇਲਟ ਦੀ ਕੀਮਤ [EVPI](../ਸੰਪੂਰਨ-ਜਾਣਕਾਰੀ-ਦਾ-ਅਨੁਮਾਨਿਤ-ਮੁੱਲ/) ਨਾਲ ਲਾਓ** — ਰੋਲਆਊਟ ਫੈਸਲਾ ਨਾ ਬਦਲ ਸਕਣ ਵਾਲਾ ਪਾਇਲਟ £0 ਮੁੱਲ ਦਾ ਹੈ। ਖਾਸ ਕਰਕੇ ਡਿਵੈਲਪਰ-ਟੂਲ ਹਿੱਸੇ ਲਈ [AI ਡਿਵੈਲਪਰ ਉਤਪਾਦਕਤਾ](../ai-ਡਿਵੈਲਪਰ-ਉਤਪਾਦਕਤਾ/) ਵੇਖੋ।

## ਆਮ ਗਲਤੀਆਂ

- **ਲਾਭ ਪਸਾਰ**: ਹਜ਼ਾਰਾਂ ਉਪਭੋਗਤਾਵਾਂ ਵਿੱਚ ਪਤਲਾ ਫੈਲਿਆ ਮੁੱਲ ਬਣਤਰ ਦੁਆਰਾ ਮਾਪ ਤੋਂ ਬਾਹਰ ਹੈ; ਕੇਂਦਰਿਤ, ਟਰੈਕ ਹੋਣ ਯੋਗ ਆਧਾਰਾਂ ਵਾਲੇ ਵਰਤੋਂ ਕੇਸ ਚੁਣੋ।
- **ਸਿਰਫ਼-ਲਾਇਸੈਂਸ ਲਾਗਤ**: ਏਕੀਕਰਨ, ਮੁਲਾਂਕਣ ਅਤੇ ਕੰਮ-ਪ੍ਰਵਾਹ ਮੁੜ-ਡਿਜ਼ਾਈਨ ਆਮ ਤੌਰ 'ਤੇ ਅਸਲ ਭਾਜਕ 'ਤੇ ਹਾਵੀ ਹੁੰਦੇ ਹਨ।
- **ਸਿਹਰਾ ਚੋਰੀ**: ਪ੍ਰਕਿਰਿਆ ਮੁੜ-ਡਿਜ਼ਾਈਨ ਨਾਲ ਤੈਨਾਤ AI ਪੂਰੇ ਅੰਤਰ ਦਾ ਦਾਅਵਾ ਕਰਦਾ ਹੈ।
- **ਡੁੱਬੇ-ਪਾਇਲਟ ਵਧਾਓ**: ਅਸਫਲ ਪਾਇਲਟਾਂ ਨੂੰ ਇਸ ਲਈ ਵਧਾਉਣਾ ਕਿ ਰੋਕਣਾ ਅਸਫਲਤਾ ਮੰਨਣਾ ਹੈ — ਸਮਾਪਤੀ ਤਾਰੀਖ਼ ਪਹਿਲਾਂ ਤੈਅ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ।

## ਸਰੋਤ

- MIT Project NANDA "GenAI Divide" coverage. <https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/>
- MIT GenAI ROI findings summary. <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- MIT Technology Review, finding ROI on AI. <https://www.technologyreview.com/2025/10/28/1126693/finding-return-on-ai-investments-across-industries/>
