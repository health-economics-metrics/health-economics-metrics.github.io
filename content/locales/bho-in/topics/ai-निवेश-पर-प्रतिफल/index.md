# AI निवेश पर प्रतिफल

AI ROI AI पहल के नाम नापे लायक P&amp;L प्रतिफल ह। गंभीर पैमाना: MIT के 2025 "GenAI Divide" शोध में पावल गइल कि $30–40B के संस्थागत GenAI निवेश के बावजूद **~95% पायलट में नापे लायक P&amp;L प्रतिफल ना** — आ सफल 5% में पहचाने लायक आदत साझा रहे।

## ई काहे महत्वपूर्ण बा

स्वास्थ्य प्रणाली में AI-पायलट नमूना के नाम बा: **पायलटाइटिस** — हमेशा पायलट होत आ कबो पैमाना ना पावे वाला होनहार ऐप के NHS कब्रिस्तान। MIT निष्कर्ष स्वास्थ्य तकनीक मूल्यांकन के जानल से साफ मेल खाला: मूल्य दावा के पहिले तय अंतबिंदु चाहीं, श्रेय के तुलना, आ "सब के लागत बा कि मदद करत बा" लाभ पंक्ति ना ह। MIT आँकड़ा में सफल अल्पसंख्या ट्रैक लायक लागत आधार वाला बैक-ऑफिस स्वचालन में जमा रहे, आ **खरीदल औजार ~67% बार सफल जबकि घर में बनल लगभग ओकर एक तिहाई** — पूर्वधारणा जवन हर AI निवेश केस में होखे (देखीं [बनाईं बनाम खरीदीं](../बनाईं-बनाम-खरीदीं/))।

## गणित

```
AI ROI = (attributable benefit − total AI cost) / total AI cost

Total AI cost = licences/inference (see inference-unit-economics.md)
              + integration + data readiness + evaluation
              + workflow redesign + governance/assurance
              (the licence is typically the minority of the denominator)

Attributable benefit: measured against a baseline or control, classed
cash / capacity / quality per cash-releasing-vs-non-cash-releasing.md
```

## हल कइल उदाहरण

एगो अस्पताल समूह दू उपयोग खातिर AI तैनात करेला:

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

अंतर AI के गुणवत्ता ना — ई ह कि लाभ के **आधार रेखा, मालिक आ बजट पंक्ति** रहे कि ना ([लाभ प्राप्ति](../लाभ-प्राप्ति/))।

## सॉफ्टवेयर इंजीनियरिंग से संबंध

AI निवेश के HTA-आकार वाला तरीका: **[NICE ESF स्तर](../nice-सबूत-मानक-ढाँचा/) जइसन सबूत चरणबद्ध करीं** — कम दाँव औजार खातिर डेमो-स्तर सबूत, संगठन भर खर्च से पहिले नियंत्रित पायलट, रोलआउट गेट पहिले दर्ज ([DiGA के](../जर्मनी-के-diga-फास्ट-ट्रैक/) समय-सीमा वाला अस्थायी-सूचीकरण नमूना); **लागत टालल के ओइसहीं गिनीं जइसे स्वास्थ्य अर्थशास्त्र माँग टालल गिनेला** — असली तबे जब खास बजट पंक्ति हिले; आ **पायलट के खुदे [EVPI](../पूर्ण-जानकारी-के-अपेक्षित-मूल्य/) से दाम लगाईं** — रोलआउट फैसला ना बदल सके वाला पायलट £0 के। डेवलपर-औजार हिस्सा खातिर [AI डेवलपर उत्पादकता](../ai-डेवलपर-उत्पादकता/) देखीं।

## आम गलती

- **लाभ फइलाव**: हजारन यूजर पर पतला फइलल मूल्य बनावट से नापे लायक ना; केंद्रित, ट्रैक लायक आधार वाला उपयोग चुनीं।
- **खाली लाइसेंस लागत**: एकीकरण, मूल्यांकन आ कार्यप्रवाह डिजाइन आम तौर पर असली हर पर हावी।
- **श्रेय चोरी**: प्रक्रिया डिजाइन के साथे तैनात AI पूरा अंतर आपन नाम करेला।
- **डूबल-पायलट बढ़ावल**: रोकल विफलता मानल लागे एह से फेल पायलट बढ़ावल — समाप्ति तारीख पहिले सहमत होखे।

## स्रोत

- MIT Project NANDA "GenAI Divide" coverage. <https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/>
- MIT GenAI ROI findings summary. <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- MIT Technology Review, finding ROI on AI. <https://www.technologyreview.com/2025/10/28/1126693/finding-return-on-ai-investments-across-industries/>
