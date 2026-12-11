# AI डेवलपर उत्पादकता

AI कोडिंग सहायता इंजीनियरिंग आउटपुट के साथ असल में का करेले, एकर मीट्रिक: सुझाव स्वीकार दर, नियंत्रित-अध्ययन तेजी, PR थ्रूपुट आ कोड टिकाव। सबूत आधार सच में विरोधाभासी बा — जवन एकरा के प्रभावकारिता-बनाम-प्रभावशीलता अंतर के सही अध्ययन बनावेला, जेकरा के सँभाले खातिर स्वास्थ्य अर्थशास्त्र बनल रहे।

## ई काहे महत्वपूर्ण बा

सबसे जादे उद्धृत दू नियंत्रित अध्ययन उलटा दिशा में इशारा करेलें:

- **Peng et al. 2023 (GitHub Copilot RCT)**: डेवलपर नया HTTP-सर्वर काम Copilot के साथ **55.8% तेज** पूरा कइलें (1 घंटा 11 मिनट बनाम 2 घंटा 41 मिनट, n=95)।
- **METR 2025 RCT**: *आपन पुरान रिपॉजिटरी* पर काम करे वाला अनुभवी ओपन-सोर्स डेवलपर 2025 के शुरू के AI औजार से **19% धीमा** रहलें (16 डेव, 246 काम) — जबकि *मानत* रहलें कि 20% तेज बाड़ें।

दुनू बढ़िया अध्ययन ह। विरोधाभास ही निष्कर्ष ह: नया-काम के प्रभावकारिता पुरान कोडबेस के प्रभावशीलता में ना आवे, आ *महसूस* लाभ नापल लाभ के जगह ना ले सके। चिकित्सा में दुनू घटना के नाम बा (व्याख्यात्मक बनाम व्यावहारिक परीक्षण; प्लेसीबो समस्या) आ सँभाले के मशीनरी।

## गणित

```
Acceptance rate  = accepted suggestions / shown suggestions
                   (GitHub telemetry ~30% avg; varies: SQL 45%, Python 35%, JS 28%)
Retention rate   = AI code surviving to merge / accepted AI code (~88% reported)
Speedup          = (t_control − t_AI) / t_control  (from controlled comparison ONLY)
Throughput delta = Δ merged PRs/dev/week (GitHub/Accenture field data: +8.7%)

Value model     = devs × time saved × loaded rate × utilization factor
                  — every term needs local measurement; see the tornado in
                  sensitivity-analysis.md, where time-saved dominates all
                  other parameters combined
```

## हल कइल उदाहरण

500 डेवलपर के संगठन सही नियंत्रण (मिलान टीम, 3 महीना, पहिले दर्ज मीट्रिक) के साथ सहायक के पायलट करेला:

```
Pilot result: PR cycle time −18%; merged PRs +6%; CFR unchanged;
              self-reported time saved 45 min/day; measured task-level ≈ 15 min/day

Value the MEASURED number: 500 × 0.25h × 220d × £60 × 0.6 utilization
                          ≈ £990,000/year capacity (non-cash-releasing)
Cost: 500 × £39/mo × 12 ≈ £234,000/year
Net capacity ratio ≈ 4:1 — fundable, at one-third the self-reported claim.
```

महसूस आ नापल के बीच 3× अंतर जंगल में METR निष्कर्ष ह; खुद-रिपोर्ट पर बजट बनावल लाभ पंक्ति तिगुना कर देत।

## सॉफ्टवेयर इंजीनियरिंग से संबंध

AI औजार आँके वाला खातिर स्वास्थ्य-अर्थशास्त्र आयात: **व्यावहारिक परीक्षण** चलाईं (रउआ कोडबेस, रउआ इंजीनियर, असली टिकट — विक्रेता डेमो काम ना); **स्वीकार दर के प्रॉक्सी मानीं, नतीजा ना** (डेवलपर के नजर से ई सुझाव के [PPV](../नैदानिक-ai-मूल्यांकन/) ह — कम टिकाव के साथ ऊँच स्वीकार अति-निदान ह); हर थ्रूपुट लाभ के साथ **स्थिरता जाँच** जोड़ीं (DORA 2025: AI थ्रूपुट बढ़ावेला, स्थिरता घटावेला — दुष्प्रभाव वाला हस्तक्षेप के शुद्ध-लाभ विश्लेषण चाहीं, [DORA मीट्रिक](../dora-मीट्रिक/) के हिसाब से); आ लाभ के ईमानदारी से क्षमता के रूप में वर्गीकृत करीं ([नकद देवे वाला बनाम बिना नकद वाला](../नकद-देवे-वाला-बनाम-बिना-नकद-वाला-बचत/))।

## आम गलती

- **विक्रेता-अध्ययन रोपल**: नया-काम RCT संख्या पुरान कोडबेस पर — ठीक उहे गलती जेकरा के METR अध्ययन उजागर कइलस।
- **खुद-रिपोर्ट के नाप मानल**: 20 प्रतिशत-अंक धारणा अंतर एह साहित्य में जानल सबसे बड़ पक्षपात।
- **गतिविधि फुलावल**: जादे PR आ जादे कोड गतिविधि ह, नतीजा ना ([SPACE](../space-आ-devex/)); दोबारा काम आ CFR के साथ जोड़ीं।
- **सीखे के वक्र अनदेखी**: दोसर हफ्ता के नाप कवनो दिशा में नयापन प्रभाव पकड़ेला; स्थिर अवस्था पर नापीं ([समय सीमा](../समय-सीमा/))।

## स्रोत

- Peng S, et al. "The Impact of AI on Developer Productivity: Evidence from GitHub Copilot." 2023. <https://arxiv.org/abs/2302.06590>
- METR, "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity." 2025. <https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/>
- DORA 2025 report. <https://dora.dev/dora-report-2025/>
