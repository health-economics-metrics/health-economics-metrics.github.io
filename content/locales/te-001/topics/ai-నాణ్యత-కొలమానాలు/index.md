# AI నాణ్యత కొలమానాలు

AI ఉత్పత్తి చేసిన అవుట్‌పుట్ ఖచ్చితత్వానికి కొలమానాలు: నిజ-సమాచారంతో ఖచ్చితత్వం, **విశ్వసనీయత/ఆధారితత** (ఇచ్చిన సందర్భం ప్రతి వాదనకూ మద్దతిస్తుందా?), **భ్రాంతి రేటు** (ఎంత భిన్నం అవుట్‌పుట్‌ల్లో మద్దతు లేని లేదా తప్పు విషయం ఉంది?). ఆరోగ్య సెట్టింగ్‌ల్లో ఇవి నాణ్యత సౌకర్యాలు కావు — హాని రేట్లు.

## ఇది ఎందుకు ముఖ్యం

వైద్య-రంగ బెంచ్‌మార్క్‌లు వైద్య పనుల్లో **ఆధారం లేని LLMలకు 60% పైన భ్రాంతి రేట్లు** (కొన్ని ఓపెన్ నమూనాలు &gt;80%) కొలిచాయి; ఆధారీకరణ, రిట్రీవల్, రీజనింగ్ రీతులు రేట్లను నాటకీయంగా కోస్తాయి (ఉదా. ఒక బెంచ్‌మార్క్‌పై GPT-5 థింకింగ్ రీతి HealthBench భ్రాంతులను 3.6% → 1.6% తగ్గించింది). క్లినికల్ వర్క్‌ఫ్లోలో భ్రాంతి మోతాదు లేదా కల్పించిన ఉటంకింపు **హాని మార్గమున్న తప్పు-సమాచార ఘటన** — ఏ ఆర్థిక నమూనాలోనైనా హాని విభాగంలో ఉండాలి, [స్క్రీనింగ్ ఆర్థికశాస్త్రం](../స్క్రీనింగ్-ఆర్థికశాస్త్రం/) తప్పుడు పాజిటివ్‌లలా ధర కట్టాలి: ప్రతిదీ దిగువ ఖర్చు ప్రేరేపిస్తుంది (తప్పు సమాచారంపై చర్య, ధ్రువీకరణ శ్రమ, వైద్య-చట్ట బహిర్గతం, కరిగిన నమ్మకం).

## గణితం

```
Hallucination rate = outputs containing unsupported/false content / total outputs
  intrinsic:  contradicts the provided context
  extrinsic:  unverifiable fabrication beyond the context

Faithfulness (RAGAS-style) = supported claims in answer / total claims in answer
Context precision/recall   = retrieval quality feeding the generator

Economic weighting — not all hallucinations cost alike:
  expected harm cost = Σ over error types (rate × P(undetected) ×
                       P(acted upon) × cost per acted-upon error)
  The human-review layer sets P(undetected) — and its cost belongs
  in the model too (reviewer minutes × volume).
```

## పరిష్కరించిన ఉదాహరణ

AI క్లినికల్-కోడింగ్ సహాయకుడు ఏటా 200,000 ఎపిసోడ్‌లు ప్రాసెస్ చేస్తుంది; ఆడిట్ 2% అవుట్‌పుట్‌ల్లో గణనీయ కోడింగ్ లోపం చూపుతుంది; మానవ కోడర్లు వాటిలో 85% పట్టుకుంటారు:

```
Errors reaching submission = 200,000 × 0.02 × 0.15 = 600/year
Cost per uncaught error (mis-billing avg + audit exposure) ≈ £250
Expected error cost         = 600 × 250 = £150,000/year
Review cost (2 min × 200k × £0.50/min)  = £200,000/year

Improvement case: retrieval grounding cuts error rate to 0.8%
→ uncaught errors 240, error cost £60,000 (−£90k/yr); review time
  can also drop (sampling instead of full review) — the quality
  investment pays before any speed claim.
```

## సాఫ్ట్‌వేర్ ఇంజనీరింగ్‌తో సంబంధం

నమూనా నాణ్యతను టెస్ట్ కవరేజ్ ఆర్థికశాస్త్రంలా, ఆరోగ్య-స్థాయి క్రమశిక్షణతో చూడండి: **మూల్యాంకన సెట్‌లే మీ క్లినికల్ ట్రయల్** — ముందే నమోదు, *మీ* కేస్ మిక్స్‌కు ప్రాతినిధ్యం, డ్రిఫ్ట్‌కు ఎదురుగా నవీకరణ; **వాస్తవ పనులకు స్కేల్ కంటే ఆధారీకరణ మిన్న** (రిట్రీవల్ + ఉటంకింపు-తప్పనిసరి ప్రాంప్టింగ్ సాధారణంగా అందుబాటులోని చౌకైన భ్రాంతి తగ్గింపు — దాని టోకెన్ భారానికి [ఇన్‌ఫరెన్స్ యూనిట్ ఆర్థికశాస్త్రం](../ఇన్-ఫరెన్స్-యూనిట్-ఆర్థికశాస్త్రం/) చూడండి); **ఆపరేటింగ్ పాయింట్ ప్రచురించండి**: [సున్నితత్వం/నిర్దిష్టత](../క్లినికల్-ai-మూల్యాంకనం/)లా, పని పంపిణీ, గుర్తింపు పరిమితి లేకుండా "97% విశ్వసనీయం" ఏమీ చెప్పదు. పై సమీక్ష-పొర గణితం ఏ స్క్రీనింగ్ గేట్‌కైనా వర్తించే [NNT/NNH](../చికిత్స-చేయాల్సిన-సంఖ్య/) గణితమే.

## పొరపాట్లు

- **బెంచ్‌మార్క్-నుంచి-ప్రొడక్షన్ నాటడం**: భ్రాంతి రేట్లు పనిని బట్టి విపరీతంగా మారతాయి; మీ కేస్ మిక్సే లెక్కయ్యే ఏకైక బెంచ్‌మార్క్.
- **ఖర్చు కట్టని మానవ సమీక్ష**: "వైద్యుడు అన్నీ చూస్తారు" ప్రయోజనాన్ని సగం చేస్తుంది, ఖర్చు పద్దులో కనబడాలి — జాగరూకత క్షీణిస్తుంది (ఆటోమేషన్ నిర్లక్ష్యం), కాబట్టి నమ్మకంతో P(undetected) పెరుగుతుంది.
- **తోక రిస్క్ హాని మోస్తుండగా సగటు నాణ్యతను ఆప్టిమైజ్ చేయడం**: ఒక కల్పిత అలర్జీ నోట్ వెయ్యి ఇబ్బందికర పదబంధాలను మించుతుంది; ఆశిత-హాని సూత్రం ప్రకారం పరిణామాన్ని బట్టి లోపాలకు భారం వేయండి.

## మూలాలు

- Hallucination evaluation methods and metrics. <https://www.braintrust.dev/articles/ai-hallucination-evaluations-metrics-methods-2026>
- Medical LLM hallucination statistics. <https://sqmagazine.co.uk/llm-hallucination-statistics/>
- RAG faithfulness metrics. <https://www.getmaxim.ai/articles/measuring-llm-hallucinations-the-metrics-that-actually-matter-for-reliable-ai-apps/>
