# राष्ट्रीय टैरिफ आ इकाई लागत

NHS गतिविधि खातिर सेवा देवे वाला के नियम-आधारित राष्ट्रीय दाम सूची के तहत भुगतान करेला — ऐतिहासिक रूप से National Tariff / Payment by Results, जेकर जगह 1 अप्रैल 2023 के **NHS Payment Scheme (NHSPS)** लिहलस। दाम के पीछे राष्ट्रीय इकाई-लागत ढाँचा बा: **National Cost Collection (NCC)** आ **PSSRU Unit Costs of Health and Social Care** संकलन।

## ई काहे महत्वपूर्ण बा

ई हर भरोसेमंद NHS बिजनेस केस के हर हवें। जब दावा कहे "एक बाहरी-रोगी आगमन £160 के बा" भा "Band 6 नर्स-घंटा £31 के बा", ऊ संख्या एही ढाँचा से आवेला — आ मनगढ़ंत के बदले आधिकारिक आंकड़ा से स्वतंत्र मूल्यांकन तुलना लायक आ वित्त टीम सहयोगी बनेला। विक्रेता खातिर टैरिफ *आमदनी* पक्ष भी तय करेला: रउआ सॉफ्टवेयर से संभव भइल गतिविधि (अतिरिक्त क्लिनिक, भरल बेड) योजना दाम पर आँकल जाला।

## गणित

```
Tariff price per unit of activity (HRG-coded spell, outpatient attendance)
  = national average unit cost (from NCC) × Market Forces Factor (local adjustment)
  under NHSPS: blended fixed + variable ("aligned payment and incentive") elements

NCC unit cost = trust-reported total cost of an activity type / activity volume
                (built on Patient-Level Information and Costing Systems, PLICS)

PSSRU compendium: ~80 standard unit costs (GP consultation, nurse-hour by band,
ED attendance…) — the default source in UK economic evaluations.
```

## हल कइल उदाहरण

रउआ सॉफ्टवेयर 250 दिन के काम साल में Band 6 नर्स के रोज 1 घंटा खाली करेला:

```
PSSRU-based Band 6 cost incl. overheads ≈ £31/hour (check current edition)
Capacity value = 250 × £31 = £7,750/nurse/year (non-cash-releasing)
```

वैकल्पिक रूप से नर्स रोज 2 अतिरिक्त बाहरी-रोगी अनुवर्ती अपॉइंटमेंट ~£160 योजना मूल्य पर लेव: 500 × £160 = **सालाना £80,000 के फंडेड गतिविधि** — पुनर्तैनाती के हिसाब से दावा मूल्य में दस गुना अंतर, सब आधिकारिक इकाई लागत से। दुनू दावा ऑडिट लायक बा काहे कि हर छपल बा; इहे पूरा बात ह।

## सॉफ्टवेयर इंजीनियरिंग से संबंध

ई **भीतरी दाम-बही** नमूना ह। ब्रिटेन के स्वास्थ्य अर्थशास्त्र चलेला काहे कि हर मूल्यांकन एके छपल इकाई लागत लेला; इंजीनियरिंग संगठन में अक्सर ई ना होला, एह से हर बिजनेस केस इंजीनियर-घंटा, घटना, डिप्लॉय के लागत खुदे गढ़ेला। प्लेटफॉर्म टीम ठीक अइसन बही छाप सकेले — स्तर के हिसाब से प्रति इंजीनियर-घंटा भारित लागत, गंभीरता के हिसाब से प्रति घटना, प्रति बिल्ड-मिनट — आ सब प्रस्ताव में एकर इस्तेमाल अनिवार्य करे। चार्जबैक/शोबैक प्रणाली टैरिफ के जानल विफलता तरीका भी दोहरावेले: औसत-लागत दाम मात्रा के खेल पैदा करेला, तय भुगतान कम आपूर्ति। NHSPS के शुद्ध गतिविधि भुगतान से मिश्रित तय+बदलत तक के विकास भीतरी प्लेटफॉर्म दाम के प्रोत्साहन डिजाइन के बीस साल के सबक ह।

## आम गलती

- **पुरान आंकड़ा**: NCC, PSSRU आ NHSPS के दाम सालाना ताजा होला — हर संख्या पर तारीख लिखीं।
- **टैरिफ दाम ≠ लागत**: दाम समायोजन वाला राष्ट्रीय औसत ह; रउआ स्थानीय सीमांत लागत अलग बा (देखीं [सीमांत बनाम औसत लागत](../सीमांत-बनाम-औसत-लागत/))।
- **बिना तंत्र के टैरिफ पर क्षमता आँकल** कि अतिरिक्त गतिविधि सच में होखे आ भुगतान मिले।

## स्रोत

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
