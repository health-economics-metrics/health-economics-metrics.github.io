# SPACE आ DevEx

SPACE (संतुष्टि आ भलाई, प्रदर्शन, गतिविधि, संचार आ सहयोग, दक्षता आ प्रवाह) आ DevEx (फीडबैक लूप, संज्ञानात्मक भार, प्रवाह अवस्था) डेवलपर उत्पादकता **बहु-आयामी** नापे के ढाँचा ह — क्षेत्र के ई खोज के जवाब कि कवनो अकेला मीट्रिक हकीकत से टकरा के ना बचेला।

## ई काहे महत्वपूर्ण बा

दुनू ढाँचा उहे कठिन सबक समेटेला जवन स्वास्थ्य नतीजा शोध दशकन पहिले सिखलस: एक संख्या (कोड पंक्ति; रक्तचाप) बहु-आयामी हकीकत के गलत देखावेला, आ ओकरा के अनुकूल करल सुधार ना, खेल पैदा करेला। SPACE कम से कम तीन आयाम के मीट्रिक, टेलीमेट्री आ खुद-रिपोर्ट मिला के, जोड़े के कहेला — ढाँचागत रूप से ओइसहीं जइसे [EQ-5D](../eq-5d/) कवनो सूचकांक से पहिले पाँच आयाम के रूप देखावेला, आ काहे [PROM](../मरीज-बतावल-नतीजा/) नैदानिक माप के साथे रहेलें। संतुष्टि/भलाई नरम सजावट भी ना: ई [कार्यबल टिकाव](../कार्यबल-के-टिकाव/) अर्थशास्त्र खिलावेला, जहाँ पलायन के दाम महीनन के भारित तनखाह में लागेला।

## गणित

कवनो ढाँचा सूत्र ना ह; दुनू माप डिजाइन ह:

```
SPACE rule: ≥ 3 dimensions, ≥ 1 perceptual (survey) + ≥ 1 system (telemetry) metric

DevEx dimensions and example pairings:
  feedback loops  → CI duration (telemetry) + "waiting feels slow" (survey)
  cognitive load  → docs findability, onboarding time + perceived effort
  flow state      → meeting/interrupt density + self-reported focus

Derived indices (e.g., DX's DXI) map survey composites to time:
vendor claim ≈ 13 min/dev/week per index point — treat as a vendor
benchmark to validate locally, not a constant of nature.
```

## हल कइल उदाहरण

एगो प्लेटफॉर्म टीम 300 डेवलपर खातिर DevEx निवेश (CI तेज करल + दस्तावेज सुधार) के जायज ठहरावेले:

```
Baseline: CI p75 = 28 min; survey "I lose focus waiting for builds": 62% agree
After:    CI p75 = 9 min;  agreement 24%

Time reclaimed (telemetry): 6 builds/day × 19 min × 0.4 usable = ~45 min/day/dev
Capacity value: 300 × 0.75h × 220d × £60/h ≈ £2.97M/year (non-cash-releasing —
see cash-releasing-vs-non-cash-releasing.md; the 0.4 usability factor is the
fragmentation discount from practitioner-time.md)
Perceptual corroboration is what makes the telemetry claim credible — either
alone is gameable; together they triangulate.
```

## सॉफ्टवेयर इंजीनियरिंग से संबंध

ई दस्तावेज *खुदे* सॉफ्टवेयर पक्ष ह; हस्तांतरण स्वास्थ्य अर्थशास्त्र की ओर चलेला। "गुणवत्ता-समायोजित इंजीनियर वर्ष" — मानक अनुभव सूचकांक से भारित समय — इंजीनियरिंग क्षमता पर लागू [QALY](../गुणवत्ता-समायोजित-जीवन-वर्ष/) के बनावट ह, आ QALY के नियम विरासत में लेला: जाँचल औजार से भार (लगातार सर्वेक्षण, छपल अंकन), तुलना से *पहिले* निकालल, पसंदीदा औजार के खुशामद खातिर कबो ना ट्यून। [SF-6D बनाम EQ-5D](../eq-5d/) के सबक भी लागू: अलग औजार लगातार अलग संख्या देला, एह से विक्रेता-पार औजार के DevEx सूचकांक कबो तुलना मत करीं।

## आम गलती

- **एक-मीट्रिक ढहल**: SPACE के एक अंक में घटावे वाला डैशबोर्ड ऊ समस्या फेर बनावेला जेकरा रोके खातिर ढाँचा बा।
- **गतिविधि मीट्रिक के नतीजा मानल**: कमिट, PR आ स्टोरी पॉइंट गतिविधि ह — ऊ आयाम जेकरा के SPACE साफ चेतावेला कि सबसे आसान खेल लायक (स्वास्थ्य समानता: ठीक होखल के बदले प्रक्रिया गिनल)।
- **सर्वेक्षण थकान आ Hawthorne प्रभाव**: तिमाही हल्का-स्पर्श औजार साप्ताहिक पूछताछ से बढ़िया।
- **टीम तुलना**: केस-मिश्रण समायोजन बिना अस्पताल लीग तालिका जइसन — संदर्भ अंतर (क्षेत्र, पुरान बोझ, ऑन-कॉल) हावी।

## स्रोत

- Forsgren N, et al. "The SPACE of Developer Productivity." ACM Queue 2021. <https://queue.acm.org/detail.cfm?id=3454124>
- Noda A, Forsgren N, Storey MA, Greiler M. "DevEx: What Actually Drives Productivity." ACM Queue 2023. <https://queue.acm.org/detail.cfm?id=3595878>
