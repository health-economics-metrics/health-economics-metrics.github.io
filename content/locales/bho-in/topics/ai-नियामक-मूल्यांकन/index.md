# AI नियामक मूल्यांकन

स्वास्थ्य सेवा में AI के शासित करे वाला नियामक ढाँचा — **पूर्वनिर्धारित बदलाव नियंत्रण योजना (PCCP)** वाला FDA के Software as a Medical Device (SaMD) व्यवस्था, आ NHS AI in Health and Care Award जइसन असली-दुनिया मूल्यांकन कार्यक्रम — आ ऊ आर्थिक रूप से का महँगा करेला आ का संभव बनावेला।

## ई काहे महत्वपूर्ण बा

नियमन **बाजार प्रवेश के सबूत लागत** आ **हर बाद के मॉडल अद्यतन के लागत** दुनू तय करेला — AI उत्पाद खातिर दोसर अक्सर जादे मायने रखेला। FDA के पारंपरिक तरीका (मॉडल लॉक; बदलाव खातिर फेर मंजूरी) लगातार सुधार के आर्थिक रूप से क्रूर बनवलस। **PCCP मार्गदर्शन (दिसंबर 2024 में अंतिम)** अर्थशास्त्र बदल दिहलस: निर्माता *बतावल* भविष्य के मॉडल अद्यतन पहिले से मंजूर करा सकेला — योजनाबद्ध बदलाव के विवरण, संशोधन प्रोटोकॉल (हर के कइसे सत्यापित करब), आ प्रभाव मूल्यांकन — एह से मंजूर सुधार बिना नया जमा भेजल जाला। 1,000 से जादे AI-सक्षम उपकरण के FDA मंजूरी बा; FDA अब असली-दुनिया प्रदर्शन निगरानी भी जाँचेला (पहिले तय मीट्रिक: आधार FP/FN दर, अंशांकन बहाव, क्षेत्र-बदलाव संकेत)।

## गणित

PCCP विनियमित मॉडल पर लागू [DORA लीड टाइम](../dora-मीट्रिक/) अर्थशास्त्र ह:

```
Cost per model update (traditional) = re-submission cost + review delay × CoD
Cost per model update (PCCP-scoped) = protocol-execution cost only

Update economics over a product life:
  N updates × (submission cost + months of review × cost-of-delay per month)
  vs one-time PCCP authoring cost + N × protocol executions
```

NHS AI पुरस्कार नमूना खातिर मीट्रिक सेट सटीकता से चौड़ा बा: स्वतंत्र असली-दुनिया मूल्यांकन नैदानिक प्रदर्शन, कार्यप्रवाह/लागू करे के प्रभाव, आ आर्थिक प्रभाव आँकेला — पूरा [प्रभावकारिता → प्रभावशीलता → लागत-प्रभावशीलता](../ai-डेवलपर-उत्पादकता/) पाइपलाइन संस्थागत।

## हल कइल उदाहरण

एगो रेडियोलॉजी-AI विक्रेता 3 साल में तिमाही मॉडल सुधार (12 अद्यतन) के योजना बनावेला:

```
Traditional: 12 × (£80k submission + 4 months × £50k/month delayed-benefit CoD)
           = 12 × £280k = £3.36M
PCCP route:  £250k PCCP authoring + 12 × £30k protocol execution = £610k
Saving ≈ £2.75M — and patients receive each improvement ~4 months sooner:
12 × 4 months × the update's clinical benefit, a QALY line in its own right.
```

PCCP नियामक मान्यता ह कि **तैनाती आवृत्ति के नैदानिक मूल्य बा** — एह रिपॉजिटरी के मूल कारण-श्रृंखला, नियामक से समर्थित।

## सॉफ्टवेयर इंजीनियरिंग से संबंध

PCCP के बढ़िया इंजीनियरिंग सॉफ्टवेयर समस्या ह: पहिले तय मूल्यांकन सूट, संस्करण वाला डेटासेट, स्वचालित सत्यापन पाइपलाइन, बहाव निगरानी — लगातार तैनाती के विनियमित चचेरा, जहाँ "तैनाती गेट" कोड समीक्षा के बदले सत्यापित प्रोटोकॉल ह। परिपक्व मूल्यांकन ढाँचा ([AI गुणवत्ता मीट्रिक](../ai-गुणवत्ता-मीट्रिक/)) वाली टीम सस्ता में PCCP पावेले; बिना वाली पावेले कि नियामक बाधा असल में इंजीनियरिंग-परिपक्वता बाधा ह। NHS में घुसे वाला उत्पाद खातिर समानांतर ढेर DTAC (नैदानिक सुरक्षा, डेटा सुरक्षा, अंतर-संचालन) आउर [NICE ESF](../nice-सबूत-मानक-ढाँचा/) सबूत स्तर ह — सब के बाजार-प्रवेश [TCO](../कुल-स्वामित्व-लागत/) के रूप में बजट करीं।

## आम गलती

- **PCCP दायरा-फइलाव के सपना**: खाली *बतावल* संशोधन प्रकार पहिले से मंजूर; वास्तुकला बदलाव भा नया उद्देश्य के पूरा समीक्षा चाहीं।
- **असली-दुनिया बहाव बिना निगरानी**: लॉन्च-प्रदर्शन पर मंजूरी + चुप आबादी बहाव = मंजूर दायरा से बाहर चलत उत्पाद; निगरानी नियामक उम्मीद आ आत्मरक्षा दुनू ह।
- **मंजूरी के मूल्य मानल**: FDA/UKCA मंजूरी ≠ केहू पइसा देई — ऊ [HTA](../स्वास्थ्य-तकनीक-मूल्यांकन/) बाधा ह, अलग चलेले।

## स्रोत

- FDA, AI-enabled device software / SaMD. <https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-software-medical-device>
- PCCP implementation guidance analysis. <https://intuitionlabs.ai/articles/fda-pccp-implementation-guide-ai-ml-samd>
- NHS England, lessons from AI in Health and Care Award real-world evaluations. <https://www.england.nhs.uk/long-read/planning-and-implementing-real-world-ai-evaluations-lessons-from-the-ai-in-health-and-care-award/>
