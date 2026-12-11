# जुड़ाव मीट्रिक

जुड़ाव मीट्रिक नापेला कि यूजर स्वास्थ्य ऐप के असल में केतना इस्तेमाल करेलें: DAU/MAU चिपचिपाहट, सत्र आवृत्ति आ अवधि, फीचर उपयोग। डिजिटल स्वास्थ्य में जुड़ाव घमंड ना — ई **खुराक** ह: ऊ संपर्क जवना से कवनो नैदानिक प्रभाव बहे के पड़े।

## ई काहे महत्वपूर्ण बा

बोतल में पड़ल दवाई केहू के ठीक ना करे; बिना इंस्टॉल भा बिना खोलल ऐप उहे विफलता तरीका ह। उपभोक्ता स्वास्थ्य उत्पाद के हर स्वास्थ्य-अर्थशास्त्र दावा जुड़ाव से गुणा होला — परीक्षण में देखावल प्रभावकारिता कवनो उपयोग स्तर पर नापल गइल, आ असली-दुनिया मूल्य एह पर बढ़ेला कि तैनाती उपयोग ओह स्तर के केतना लगे। मानक उत्पाद बेंचमार्क: मोबाइल ऐप खातिर आम तौर पर DAU/MAU लगभग **20% स्वस्थ**, &gt;25% असाधारण; स्वास्थ्य ऐप अक्सर कम।

## गणित

```
Stickiness (DAU/MAU) = daily active users / monthly active users × 100
Session metrics      = sessions/user/period; avg duration = total time / sessions
Feature engagement   = users performing key action / active users

Dose-response framing (the health-economics upgrade):
  realized effect ≈ trial effect × f(actual usage / trial usage)
  where f comes from dose-response analysis — see the "effective
  engagement" concept in adherence-and-persistence.md: enough usage
  to achieve the intended outcome, which may be modest and finite
```

## हल कइल उदाहरण

एगो रक्तचाप ऐप के निर्णायक अध्ययन में हफ्ता में ≥4 रीडिंग दर्ज करे वाला यूजर में सिस्टोलिक 6 mmHg घटाव देखावल गइल। 50,000 पंजीकृत यूजर पर तैनाती में:

```
MAU 20,000 (40%); of those, logging ≥4×/week: 7,000
Effective-dose users = 7,000 / 50,000 = 14% of the registered base

Population-level effect ≈ trial effect delivered to 14%, not 100%:
any economic model quoting "50,000 users × 6 mmHg" overstates ~7×.
Honest model: 7,000 × full effect + partial credit (from dose-response
data, if any) for the 13,000 sub-threshold users.
```

ई गुणा — जुड़ाव फनल से असरदार खुराक तक — डिजिटल-स्वास्थ्य अर्थशास्त्र के फुले के सबसे आम जगह ह।

## सॉफ्टवेयर इंजीनियरिंग से संबंध

इंजीनियर जुड़ाव फनल के मालिक हवें, एह से *नैदानिक* चर के मालिक: ऑनबोर्डिंग घर्षण, सूचना रणनीति, लोड समय आ ऑफलाइन टिकाव सब पहुँचल खुराक हिलावेला। दू गो डिजाइन निहितार्थ: **नैदानिक रूप से सार्थक काम** (दर्ज रीडिंग, पूरा पाठ) के उपकरण करीं, खोलल के ना — सूचना-उछाल सत्र पर बनल DAU खुराक-धोखा ह; आ जुड़ाव लक्ष्य के अधिकतम ना, *पर्याप्तता* लक्ष्य मानीं — हफ्ता में 5 मिनट में नतीजा पाके रास्ता से हट जाए वाला ऐप नैदानिक रूप से आदर्श आ मीट्रिक में "खराब" ह ([पालन आ निरंतरता](../पालन-आ-निरंतरता/) में असरदार जुड़ाव देखीं)। ऊपर के जनसंख्या-प्रभाव मॉडल से जुड़ाव काम के आँकीं: असरदार-खुराक हिस्सा में 2 अंक लाभ नापे लायक QALY पंक्ति ह।

## आम गलती

- **जुड़ाव के नतीजा मानल**: उपयोग साधन ह; नतीजा [PROM](../मरीज-बतावल-नतीजा/) भा नैदानिक अंतबिंदु ह।
- **दू-चोटी उपयोग पर औसत**: स्वास्थ्य-ऐप आबादी समर्पित यूजर आ भूत में बँटेले; औसत केहू के ना बतावे — समूह में बाँटीं।
- **डार्क-पैटर्न खुराक फुलाव**: स्ट्रीक आ अपराधबोध सूचना मीट्रिक उठावेला आ स्वास्थ्य ऐप के सेवा पावे वाला चिंतित आबादी के नुकसान कर सकेला; नैदानिक उत्पाद नैदानिक नैतिकता ढोवेला।
- **विक्रेता-बेंचमार्क स्रोत**: जादातर छपल जुड़ाव बेंचमार्क विश्लेषण विक्रेता के, साथी-समीक्षा के ना; आपन परीक्षण से अंशांकन करीं।

## स्रोत

- App engagement benchmarks. <https://getstream.io/blog/app-retention-guide/>
- Health app KPI guides. <https://www.darly.solutions/blog/key-metrics-for-health-apps-success-a-guide-to-kpis-and-outcomes>
- Yardley L, et al. on effective engagement. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8726056/>
