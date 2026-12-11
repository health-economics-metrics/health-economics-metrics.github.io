# डिजिटल अंतबिंदु आ बायोमार्कर

डिजिटल बायोमार्कर सेंसर से जुटावल एगो वस्तुनिष्ठ शारीरिक भा व्यवहार माप ह (फोन से चाल के गति, पहिने वाला उपकरण से नींद, एक्सेलेरोमेट्री से कंपन)। डिजिटल अंतबिंदु अइसन माप के **परीक्षण नतीजा** तक उठावल ह — इलाज प्रभाव देखावे खातिर इस्तेमाल। "उपकरण से निकलत आँकड़ा" से "नियामक के माने वाला सबूत" तक के पदोन्नति तय सत्यापन सीढ़ी से होला।

## ई काहे महत्वपूर्ण बा

पारंपरिक परीक्षण अंतबिंदु बीच-बीच के (हर 3 महीना क्लिनिक विजिट) आ महँग होला; डिजिटल अंतबिंदु लगातार, पारिस्थितिक (असली जिनगी, क्लिनिक प्रदर्शन ना) आ प्रति अवलोकन सस्ता — परीक्षण छोट कर सकेला, प्रभाव पहिले पकड़ सकेला, आ विकेंद्रीकृत अध्ययन संभव बना सकेला। पेंच सत्यापन ह: मान्य ढाँचा (FDA-संरेखित, तीन खंभा) माँगेला **सत्यापन/विश्लेषणात्मक सत्यापन** (सेंसर भौतिक मात्रा सटीक नापेला), **नैदानिक सत्यापन** (माप दावा कइल नैदानिक अवस्था देखावेला), आ देखावल **स्वास्थ्य के सार्थक पहलू** (ई जवन पकड़ेला ओकर मरीज के परवाह)। तीनों बिना अंतबिंदु टेलीमेट्री ह, सबूत ना।

## गणित

```
Analytical validation: agreement with reference (see wearable-validation.md —
                       MAPE, CCC, Bland-Altman)
Clinical validation:   correlation/discrimination against clinical anchors
                       (known-groups validity, responsiveness to change)
Endpoint economics:
  events detected per patient-year (continuous) vs per-visit sampling
  trial power: continuous measures cut sample size when between-visit
  variance dominates — N ∝ σ²/Δ², and σ² falls with dense sampling
```

## हल कइल उदाहरण

एगो पार्किंसन परीक्षण कलाई सेंसर से चाल गति बनाम तिमाही क्लिनिक-अंकित स्कोर पर विचार करेला:

```
Clinic endpoint:  4 measurements/patient/year, high day-to-day noise
Digital endpoint: ~200 passive measurements/patient/year

Variance of the annual-change estimate falls ~5× with dense sampling →
detectable effect size at fixed power improves ~√5 ≈ 2.2×, or
equivalently sample size shrinks ~40–60% for the same hypothesis.
At £25,000 per enrolled patient, cutting 200 patients ≈ £5M saved
per trial — the commercial case for the validation investment
(itself perhaps £1–2M) across a sponsor's pipeline.
```

## सॉफ्टवेयर इंजीनियरिंग से संबंध

डिजिटल अंतबिंदु नैदानिक कपड़ा पहिनले डेटा-इंजीनियरिंग अनुशासन ह: **उद्गम आ संस्करण** (बीच-अध्ययन एल्गोरिद्म अद्यतन तुलना खतरा में डालेला — परीक्षण रूप में [PCCP](../ai-नियामक-मूल्यांकन/) समस्या; संस्करण-लॉक आ पुल-सत्यापन करीं); **गायब-आँकड़ा डिजाइन** (पहिने के समय अंतर जानकारी वाला ह, यादृच्छिक ना — देखीं [पहिने वाला उपकरण सत्यापन](../पहिने-वाला-उपकरण-सत्यापन/); भरपाई चुनाव वैज्ञानिक दावा ह); आ **एज/क्लाउड बँटवारा फैसला** जवन तय करेला कि बाद में कवन कच्चा संकेत वापस मिल भी सकी। जवन टीम माप पाइपलाइन के पहिले दिन से विनियमित सॉफ्टवेयर मानेले — जाँचल, संस्करण वाला, दर्ज — आपन अंतबिंदु के भरोसेमंदी सस्ता में खरीदेले; तेज-चले वाली पाइपलाइन पर बाद में सत्यापन जोड़ल डिजिटल-अंतबिंदु कार्यक्रम के कब्र ह।

## आम गलती

- **क्लिनिक से सहसंबंध के पूरा सत्यापन मानल**: खामी वाला क्लिनिक माप से मेल विरासत साबित करेला, सच ना; सार्थक स्वास्थ्य पहलू के खिलाफ सत्यापित करीं।
- **नया-अंतबिंदु नियामक जोखिम**: अभूतपूर्व अंतबिंदु वैज्ञानिक रूप से बढ़िया होके भी जमा डुबा सकेला — नियामक के जल्दी जोड़ीं (योग्यता कार्यक्रम बा)।
- **सेंसर-आबादी बेमेल**: जवान स्वस्थ कलाई पर सत्यापन, कंपन आ त्वचा रंग अंतर वाला बुजुर्ग मरीज पर तैनाती जेकरा के PPG कबो ना देखलस।
- **फीचर बहाव**: नया आँकड़ा पर चाल एल्गोरिद्म फेर सिखावल चुपचाप बीच-अध्ययन अंतबिंदु के परिभाषा बदलेला।

## स्रोत

- Coravos A, Khozin S, Mandl KD. "Developing and adopting safe and effective digital biomarkers to improve patient outcomes." npj Digital Medicine 2019. <https://www.nature.com/articles/s41746-019-0090-4>
- Digital Medicine Society (DiMe), digital endpoints resources. <https://dimesociety.org/>
