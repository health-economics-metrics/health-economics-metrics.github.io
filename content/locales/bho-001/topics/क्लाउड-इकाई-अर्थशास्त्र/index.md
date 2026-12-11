# क्लाउड इकाई अर्थशास्त्र (FinOps)

क्लाउड इकाई अर्थशास्त्र कच्चा क्लाउड खर्च के **आउटपुट के प्रति इकाई लागत** में बदलेला — प्रति ग्राहक, प्रति लेन-देन, प्रति सुलझल केस, प्रति टोकन। ई FinOps क्षमता "हमार AWS बिल £400k/महीना" के "एक मरीज के सेवा £0.83" में बदलेला।

## ई काहे महत्वपूर्ण बा

कुल खर्च के संख्या मायने वाला सवाल के जवाब ना दे सके: उत्पाद जादे भा कम दक्ष हो रहल बा? बढ़त मार्जिन सुधारेला कि बिगाड़ेला? का दाम लीं? इकाई लागत तीनों के जवाब देला। डिजिटल स्वास्थ्य खातिर "प्रति सुलझल केस लागत" *खुदे* स्वास्थ्य सेवा इकाई लागत ह — कमिश्नर के हर दोसर सेवा खातिर इस्तेमाल [National Cost Collection](../राष्ट्रीय-टैरिफ-आ-इकाई-लागत/) आंकड़ा से सीधा तुलना लायक, एह से पारंपरिक रास्ता के बनिस्बत डिजिटल रास्ता के दाम लगावे के प्राकृतिक भाषा।

## गणित

```
Unit cost = total allocated cost (incl. shared/platform costs) / units delivered

Two families:
  resource-efficiency units: cost/GB stored, cost/vCPU-hour, cost/token,
                             cost/build-minute
  business units:            cost/customer, cost/transaction, cost/consultation,
                             cost/case-resolved

Marginal vs average discipline applies (marginal-vs-average-cost.md):
committed/reserved spend makes marginal unit cost ≈ 0 until the next
commitment step — price expansion decisions at marginal, efficiency
trends at average.
```

## हल कइल उदाहरण

एगो डिजिटल ट्रायज सेवा: क्लाउड खर्च £62,000/महीना (कंप्यूट £30k, डेटा £18k, साझा प्लेटफॉर्म आवंटन £14k), महीना में 380,000 ट्रायज प्रकरण:

```
Average cost per episode = 62,000 / 380,000 ≈ £0.163

Commissioner comparison: telephone triage ≈ £8–12/call, GP consultation ≈ £42
→ digital episode runs at ~2% of the cheapest human alternative — the
channel-shift economics of gds-service-metrics.md, from the cost side.

Trend check: last year £0.21/episode at 240k episodes → improving scale
economics (fixed platform costs amortizing), worth a headline in the QBR.
```

## सॉफ्टवेयर इंजीनियरिंग से संबंध

इकाई अर्थशास्त्र ऊ जगह ह जहाँ इंजीनियरिंग विकल्प वित्त के पढ़े लायक होला: प्रति प्रकरण लागत आधा करे वाली वास्तुकला दाम फायदा ह; अति-रैखिक बढ़े वाली खाली एह मीट्रिक में लउके वाला टाइम बम। स्वास्थ्य लागत से आवे वाला व्यवहार: **आवंटन नियम छापीं** (PLICS मरीज-स्तर लागत मानक करे से पहिले साझा लागत प्रति-इकाई आंकड़ा बिगाड़त रहे — रउआ प्लेटफॉर्म-लागत आवंटन के उहे कठोरता चाहीं); **खरीदार जवन इकाई में सोचेला उहे चुनीं** (कमिश्नर प्रकरण खरीदेलें, vCPU ना); आ इकाई लागत हर [ICER](../वृद्धिशील-लागत-प्रभावशीलता-अनुपात/) आ [बजट प्रभाव](../बजट-प्रभाव-विश्लेषण/) मॉडल में आधिकारिक लागत हर के रूप में डालीं। AI फीचर खातिर इकाई टोकन ह — देखीं [इन्फरेंस इकाई अर्थशास्त्र](../इन्फरेंस-इकाई-अर्थशास्त्र/)।

## आम गलती

- **साझा लागत अनदेखी**: प्लेटफॉर्म/सुरक्षा/ऑन-कॉल आवंटन बिना इकाई लागत 30–50% कम बतावेला आ ऑडिट में ढह जाला।
- **दिखावा वाला हर**: "प्रति API कॉल लागत" खुशामद करेला; "प्रति पूरा मरीज प्रकरण लागत" जानकारी देला।
- **सीमांत फैसला के औसत-लागत दाम**: सीमांत रूप से मुफ्त उपयोग खातिर टीम से औसत इकाई लागत लिहल बर्बादी-टालल के नाटक चलावेला (एह प्रोत्साहन बग के NHS रूप खातिर [राष्ट्रीय टैरिफ](../राष्ट्रीय-टैरिफ-आ-इकाई-लागत/) देखीं)।

## स्रोत

- FinOps Foundation, unit economics. <https://www.finops.org/framework/capabilities/unit-economics/>
- FinOps Foundation, introduction to cloud unit economics. <https://www.finops.org/wg/introduction-cloud-unit-economics/>
