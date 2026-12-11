# बनाईं बनाम खरीदीं

बनाईं-बनाम-खरीदीं खुद के विकास बनाम कारोबारी खरीद के व्यवस्थित तुलना ह — डिस्काउंटेड [TCO](../कुल-स्वामित्व-लागत/), डिलीवरी समय आ जोखिम पर। अनुभवजन्य पूर्वधारणा एकतरफा बा: **असली निर्माण लागत आम तौर पर अनुमान से 30–40% जादे**, खरीदल हल 40–60% तेज तैनात, आ MIT के 2025 GenAI शोध में खरीदल AI औजार ~67% बार सफल भइल जबकि घर में बनल लगभग एक तिहाई बार।

## ई काहे महत्वपूर्ण बा

स्वास्थ्य प्रणाली ई फैसला लगातार झेलेलें (NHS भाषा में "बनाईं बनाम कमीशन"), आ इंजीनियरिंग संगठन निर्माण की ओर लगातार गलत करेलें — काहे कि बनावे वाला निर्माण आँकेलें, [TCO](../कुल-स्वामित्व-लागत/) ना, आ काहे कि बनावल जादे मजेदार बा। आर्थिक ढाँचा ईमानदार तुलना थोपेला: दुनू विकल्प के एके सीमा पर दाम, दुनू जोखिम-समायोजित, आ *समय के अंतर [देरी के लागत](../देरी-के-लागत/) के रूप में दाम* — ऊ पद जवन अक्सर जवाब तय करेला आ अक्सर छोड़ल जाला।

## गणित

```
Compare over the same 3–5 year horizon, discounted:

NPV_option = PV(benefits, shifted by time-to-value) − PV(TCO)

Risk adjustments (Green Book "optimism bias" pattern):
  build cost × 1.3–1.4        (overrun prior)
  build time-to-value + 40–60% (deployment delay prior)
  buy: add integration reality-check and exit costs instead

Decision drivers, in the order they usually decide:
  1. differentiation — is this capability your product, or plumbing?
  2. time-to-value × CoD
  3. risk-adjusted TCO
```

## हल कइल उदाहरण

एगो ट्रस्ट के ई-सहमति प्रणाली चाहीं। खरीद: £150k/साल SaaS, 3 महीना में चालू। निर्माण: अनुमान £600k + £120k/साल रखरखाव, 12 महीना में चालू।

```
Risk-adjusted build: 600k × 1.35 = £810k; time-to-value ≈ 18 months
5-yr TCO:  buy = 150k × 5 = £750k
           build = 810k + 120k × 5 = £1,410k
Delay term: consent digitization saves £25k/month; build arrives 15 months
            later → CoD = 15 × 25k = £375k

Effective comparison: £750k vs £1,785k — buy wins by ~£1M, and the largest
single term after the build itself is the delay cost nobody had priced.
```

निर्माण तबहूँ सही जब क्षमता अलगाव देवे वाली होखे (रउआ उत्पाद के मूल एल्गोरिद्म), जब कवनो विक्रेता कड़ा बाधा (नैदानिक सुरक्षा, डेटा निवास) ना पूरा करे, भा विक्रेता-बँधन जोखिम गंभीर आ दाम लागल होखे।

## सॉफ्टवेयर इंजीनियरिंग से संबंध

लागू होखे वाला स्वास्थ्य-अर्थशास्त्र अनुशासन तीन ह: **पूर्वधारणा-आधारित जोखिम समायोजन** (30–40% अधिक-खर्च वृद्धि सॉफ्टवेयर के Green Book आशावाद पक्षपात ह — मशीन जइसन लगाईं, अपवाद के तर्क दीं, अपवाद से ना); **तुलना के ईमानदारी** (बनावे के विकल्प "कुछ ना" ना, सबसे बढ़िया उपलब्ध खरीद ह — देखीं [अवसर लागत](../अवसर-लागत/)); आ **लागत तुलना से पहिले बराबरी परीक्षा** (अगर खरीद आ निर्माण सच में एके विनिर्देश पूरा करे त ई [लागत-न्यूनीकरण विश्लेषण](../लागत-न्यूनीकरण-विश्लेषण/) ह आ सस्ता जीतेला; ना त नतीजा अंतर के आँके के पड़ी, बस बतावे के ना)।

## आम गलती

- **विक्रेता सूची दाम के बिना जोखिम-समायोजन निर्माण अनुमान से तुलना** — निर्माण की ओर दुगुना खुशामद।
- **शून्य-दाम आंतरिक श्रम** ("टीम त पहिलहीं बा")।
- **दुनू दिशा में बिना दाम के बँधन**: विक्रेता निकास लागत, बाकिर निर्माण के बस-फैक्टर आ रखरखाव कार्यकाल भी।
- **पहचान से चलल निर्माण**: पाइपलाइन खातिर "ई हमार मूल बा" दावा — अलगाव के एह से जाँचीं कि ग्राहक ध्यान दीहें कि ना।

## स्रोत

- Build-vs-buy TCO analyses. <https://neontri.com/blog/build-vs-buy-software/>
- MIT GenAI divide findings (buy-vs-build success rates). <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- HM Treasury Green Book (optimism bias). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
