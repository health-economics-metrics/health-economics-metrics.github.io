# AI गुणवत्ता मीट्रिक

AI से पैदा आउटपुट के सही होखे के मीट्रिक: जमीनी सच के बनिस्बत सटीकता, **वफादारी/आधारितता** (का हर दावा दिहल संदर्भ से समर्थित बा?), आ **मतिभ्रम दर** (कतना आउटपुट में बिना समर्थन भा झूठ सामग्री बा?)। स्वास्थ्य में ई गुणवत्ता के बारीकी ना — ई नुकसान दर ह।

## ई काहे महत्वपूर्ण बा

चिकित्सा-क्षेत्र बेंचमार्क में चिकित्सा काम पर **बिना आधार वाला LLM में 60% से ऊपर** मतिभ्रम दर नापल गइल (कुछ खुला मॉडल &gt;80%), जबकि आधार, पुनर्प्राप्ति आ तर्क मोड दर के नाटकीय रूप से घटावेला (जइसे एक बेंचमार्क पर GPT-5 के सोचे वाला मोड HealthBench मतिभ्रम 3.6% → 1.6% कइलस)। नैदानिक कार्यप्रवाह में मतिभ्रम वाली खुराक भा गढ़ल हवाला **नुकसान-रास्ता वाली झूठ-जानकारी घटना** ह — ई कवनो आर्थिक मॉडल के नुकसान पक्ष में आवे के चाहीं, [जाँच अर्थशास्त्र](../जाँच-अर्थशास्त्र/) के झूठा सकारात्मक जइसन दाम लगावल: हर एक आगे के लागत शुरू करेला (गलत जानकारी पर काम, पुष्टि मेहनत, कानूनी जोखिम, घिसल भरोसा)।

## गणित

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

## हल कइल उदाहरण

एगो AI नैदानिक-कोडिंग सहायक सालाना 200,000 प्रकरण प्रोसेस करेला; ऑडिट देखावेला कि 2% आउटपुट में महत्वपूर्ण कोडिंग गलती बा; मानव कोडर 85% पकड़ेलें:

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

## सॉफ्टवेयर इंजीनियरिंग से संबंध

मॉडल गुणवत्ता के टेस्ट कवरेज अर्थशास्त्र जइसन मानीं, स्वास्थ्य-स्तर अनुशासन के साथ: **मूल्यांकन सेट रउआ नैदानिक परीक्षण ह** — पहिले दर्ज, *रउआ* केस-मिश्रण के प्रतिनिधि, बहाव के खिलाफ ताजा; **तथ्य वाला काम में आधार पैमाना से जीतेला** (पुनर्प्राप्ति + हवाला-जरूरी प्रॉम्प्ट आम तौर पर सबसे सस्ता मतिभ्रम घटाव ह — टोकन बोझ खातिर [इन्फरेंस इकाई अर्थशास्त्र](../इन्फरेंस-इकाई-अर्थशास्त्र/) देखीं); आ **संचालन बिंदु छापीं**: [संवेदनशीलता/विशिष्टता](../नैदानिक-ai-मूल्यांकन/) जइसन, काम वितरण आ पहचान सीमा बिना "97% वफादार" के कवनो मतलब ना। ऊपर के समीक्षा-परत गणित कवनो जाँच गेट के उहे [NNT/NNH](../इलाज-खातिर-जरूरी-संख्या/) गणित ह।

## आम गलती

- **बेंचमार्क के प्रोडक्शन पर रोपल**: मतिभ्रम दर काम पर बहुत निर्भर; रउआ केस-मिश्रण एकमात्र गिनाए वाला बेंचमार्क।
- **बिना लागत मानव समीक्षा**: "क्लिनिशियन सब जाँचेला" लाभ आधा करेला आ लागत पंक्ति में होखे के चाहीं — आ सतर्कता घटेला (स्वचालन आत्मसंतोष), एह से भरोसा के साथ P(अनपकड़ल) बढ़ेला।
- **पूँछ जोखिम नुकसान ढोवत घरी औसत गुणवत्ता अनुकूलन**: एगो गढ़ल एलर्जी नोट हजार अटपटा वाक्य से भारी; अपेक्षित-नुकसान सूत्र के हिसाब से गलती के नतीजा से भार दीं।

## स्रोत

- Hallucination evaluation methods and metrics. <https://www.braintrust.dev/articles/ai-hallucination-evaluations-metrics-methods-2026>
- Medical LLM hallucination statistics. <https://sqmagazine.co.uk/llm-hallucination-statistics/>
- RAG faithfulness metrics. <https://www.getmaxim.ai/articles/measuring-llm-hallucinations-the-metrics-that-actually-matter-for-reliable-ai-apps/>
