# टिकाव आ छोड़े के दर

टिकाव नापेला कि यूजर समूह के कतना अंश शुरू के N दिन बाद भी सक्रिय बा (D1/D7/D30 वक्र); छोड़े के दर ओकर पूरक। डिजिटल-स्वास्थ्य के क्रूर आधार: **लगभग 90% स्वास्थ्य-ऐप यूजर 30 दिन में छोड़ देलें** — डिजिटल स्वास्थ्य D30 टिकाव ~3–4% बनाम सब-ऐप औसत ~6%।

## ई काहे महत्वपूर्ण बा

Eysenbach 2005 में एकर नाम रखलें: **क्षरण के नियम** — ऊँच दर पर यूजर खोवल eHealth हस्तक्षेप के अंतर्निहित, ढाँचागत गुण ह, लागू करे के बग ना, eHealth परीक्षण में क्षरण नियमित रूप से 50% पार। आर्थिक नतीजा पूरा बा: टिकाव ऊ *इलाज खिड़की* तय करेला जवना में कवनो लाभ पहुँचावल जा सके, आ [इकाई अर्थशास्त्र](../स्वास्थ्य-ऐप-इकाई-अर्थशास्त्र/) — 12 दिन टिके वाला प्रति यूजर देल CAC ना LTV देला ना QALY। लाभ के टिकाव वक्र से भार ना देवे वाला उपभोक्ता स्वास्थ्य आर्थिक मॉडल अइसन उत्पाद बतावेला जवन नइखे।

## गणित

```
Retention_Dn = users active on day n / cohort size × 100
Churn rate   = users lost in period / users at period start × 100

Benefit weighting (the health-economics move):
  expected benefit per acquired user = Σ_t retention(t) × benefit rate(t)
  ≈ area under the retention curve × per-time benefit
  — NOT trial benefit × 100% of acquired users

Cost per retained-at-D30 user = CAC / D30 retention
  (at 4% D30, a £5 CAC is really £125 per retained user)
```

## हल कइल उदाहरण

मानसिक-स्वास्थ्य ऐप: परीक्षण में 8 हफ्ता पूरा करे वाला प्रति यूजर 0.02 QALY लाभ। तैनाती समूह 100,000 डाउनलोड, टिकाव D7 25%, D30 8%, हफ्ता-8 4%:

```
Completers          = 100,000 × 0.04 = 4,000
QALYs delivered     = 4,000 × 0.02 = 80  (not 100,000 × 0.02 = 2,000)
At £20,000/QALY     = £1.6M of health value (not £40M)

Per-download health value = £16 — the number that should set what a
payer will pay per download, and it is 4% of the naive claim.
Retention improvement case: moving week-8 completion 4% → 6% adds
40 QALYs/year ≈ £800k — retention engineering IS health production.
```

## सॉफ्टवेयर इंजीनियरिंग से संबंध

टिकाव ऊ मीट्रिक ह जहाँ प्रोडक्ट इंजीनियरिंग सबसे सीधे स्वास्थ्य मूल्य बनावेला, ऊपर के गणित के हिसाब से। एकरा के हिलावे वाला तरीका साधारण: पहिला-मूल्य तक ऑनबोर्डिंग समय, फेर-जोड़े डिजाइन, प्रदर्शन, आ खास करके **योजनाबद्ध खुराक पूरा होखल** — तय अंत वाला कार्यक्रम (8 हफ्ता, फिर स्नातक) *पूरा होखे* नापे, हमेशा-DAU ना, मीट्रिक के विज्ञापन-ध्यान मॉडल के बदले नैदानिक मॉडल से मिलावत। उत्तरजीविता विश्लेषण सही औजार ह ([अर्जित जीवन-वर्ष](../अर्जित-जीवन-वर्ष/) वाला उहे Kaplan-Meier गणित); वक्र के अधिग्रहण चैनल से बाँटीं, काहे कि चैनल मिश्रण जादातर फीचर से जादे टिकाव बदलेला।

## आम गलती

- **उलटा intention-to-treat धुलाई**: परीक्षण पूरा करे वाला बतावेलें; तैनाती अर्थशास्त्र के हर जुटावल आदमी गिने के पड़े (Eysenbach के मूल चेतावनी)।
- **टिकाव नाटक**: सूचना से "सक्रिय" यूजर जे कबो चिकित्सीय काम ना करे (देखीं [जुड़ाव मीट्रिक](../जुड़ाव-मीट्रिक/))।
- **अलग परिभाषा पार वक्र तुलना**: "सक्रिय" खोलल बनाम सार्थक काम D30 के कई गुना बदलेला।
- **के छोड़त बा अनदेखी**: अगर सबसे बेमार सबसे तेज छोड़े, त स्वस्थ में टिकाव सुधरत प्रति-यूजर लाभ घटेला — वक्र के केस-मिश्रण के साथ जोड़ीं (देखीं [पहुँच आ समानता](../पहुँच-आ-समानता/))।

## स्रोत

- Eysenbach G. "The law of attrition." JMIR 2005;7(1):e11. <https://www.jmir.org/2005/1/e11/>
- Mobile app retention benchmarks. <https://uxcam.com/blog/mobile-app-retention-benchmarks/>
- Healthcare product benchmarks. <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
