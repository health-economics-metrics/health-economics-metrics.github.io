# GDS सेवा मीट्रिक

ब्रिटेन के Government Digital Service (GDS) सेवा मैनुअल हर सरकारी डिजिटल सेवा खातिर चार KPI अनिवार्य करेला: **प्रति लेन-देन लागत, यूजर संतुष्टि, पूरा होखे के दर, आ डिजिटल अपनावे**। साथे ई सार्वजनिक डिजिटल सेवा के न्यूनतम अर्थशास्त्र ह — आ NHS डिजिटल सेवा के विरासत में साँचा।

## ई काहे महत्वपूर्ण बा

GDS मीट्रिक चैनल-बदलाव बिजनेस केस समेटेला जवन सरकारी डिजिटलीकरण के दशक के पइसा दिहलस: Digital Efficiency Report में डिजिटल लेन-देन फोन से ~20× आ आमने-सामने से ~50× सस्ता मिलल (स्थानीय-सरकार आंकड़ा: वेब £0.15, फोन £2.83, आमने-सामने £8.62)। बाकिर बचत तबे आवेले जब लोग महँग चैनल के *बदले* (अपनावे) डिजिटल यात्रा *पूरा करे* (पूरा होखे के दर) — चारो KPI एक आर्थिक मॉडल हवें, चार डैशबोर्ड ना।

## गणित

```
Cost per transaction = total service cost / completed transactions
Completion rate      = completed / started transactions × 100
Digital take-up      = digital transactions / all-channel transactions × 100
User satisfaction    = % satisfied+very satisfied (5-point, in-service survey)

Channel-shift saving = volume × take-up shift × (cost_old_channel − cost_digital)
… minus failure demand: (1 − completion rate) × fallback channel cost
```

## हल कइल उदाहरण

NHS अपॉइंटमेंट-प्रबंधन सेवा: सालाना 20 लाख लेन-देन, अभी 70% फोन (£3.20/कॉल) / 30% डिजिटल (£0.25)। नया डिजाइन डिजिटल अपनावे 55% आ पूरा होखे के 84% से 93% करेला:

```
Take-up shift saving = 2M × 0.25 × (3.20 − 0.25) = £1,475,000/year

Failure-demand saving: failed digital journeys fall back to phone
  before: 2M × 0.30 × 0.16 × £3.20 = £307,200
  after:  2M × 0.55 × 0.07 × £3.20 = £246,400
  net £60,800/year — completion improvements protect the take-up gains

Satisfaction is the leading indicator: dissatisfied users revert to phone,
so a satisfaction drop forecasts take-up decay before it appears.
```

## सॉफ्टवेयर इंजीनियरिंग से संबंध

ई चार KPI [लागत-परिणाम तालिका](../लागत-परिणाम-विश्लेषण/) के प्रोडक्शन-स्तर उदाहरण ह: एक लागत मीट्रिक, तीन नतीजा मीट्रिक, कबो अंक में ना समेटल। प्रोडक्ट इंजीनियर खातिर संचालन सबक: **पूरा होखे के दर फनल-उपकरण समस्या ह** (हर छोड़े के बिंदु खोजे लायक आ सुधारे लायक); **प्रति लेन-देन लागत [क्लाउड इकाई अर्थशास्त्र](../क्लाउड-इकाई-अर्थशास्त्र/)** आउर स्टाफ-सहायक चैनल लागत ह; **अपनावे भेष में समानता मीट्रिक ह** — जवन यूजर चैनल ना बदल सके भा ना बदले ऊ अनुपातहीन रूप से बुजुर्ग, विकलांग आ वंचित हवें, एह से आक्रामक चैनल बंद करल "बचत" के पहुँच नुकसान में बदल देला (देखीं [पहुँच आ समानता](../पहुँच-आ-समानता/))। KPI छापल (GOV.UK हर सेवा के करेला) खुदे तंत्र ह: पारदर्शिता पूर्वानुमान के ओइसहीं अनुशासित करेले जइसे [लाभ प्राप्ति](../लाभ-प्राप्ति/) ऑडिट।

## आम गलती

- **जबरदस्ती से अपनावे**: फोन लाइन बंद करल अपनावे बढ़ावेला आ विफलता माँग अग्रिम स्टाफ पर फेंकेला; कुल-प्रणाली लागत नापीं।
- **पन्ना-2 से पूरा होखे नापल**: छोड़े के बिंदु के बाद फनल शुरू कइल दर के खुशामद करेला।
- **सहायक-डिजिटल सहायता आ विफलता-माँग छोड़ के प्रति-लेन-देन लागत**।
- **खाली सफल पूरा होखे पर संतुष्टि सर्वेक्षण** — असंतुष्ट अक्सर सर्वेक्षण तक पहुँचे ही ना।

## स्रोत

- GOV.UK Service Manual, measuring success / mandatory KPIs. <https://www.gov.uk/service-manual/measuring-success/data-you-must-publish>
- Digital Efficiency Report. <https://www.gov.uk/government/publications/digital-efficiency-report/digital-efficiency-report>
