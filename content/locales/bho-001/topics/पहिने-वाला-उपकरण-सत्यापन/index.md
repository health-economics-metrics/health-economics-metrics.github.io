# पहिने वाला उपकरण सत्यापन

सत्यापन मीट्रिक नापेला कि पहिने वाला उपकरण के नाप नैदानिक स्वर्ण मानक (हृदय गति खातिर ECG, नींद खातिर पॉलीसोम्नोग्राफी) से केतना मेल खाला: **MAPE**, सामंजस्य सहसंबंध, Bland–Altman सहमति — आउर असली-दुनिया आँकड़ा गुणवत्ता के द्वार वाला संचालन मीट्रिक: **पहिने-समय अनुपालन** आ **आँकड़ा पूर्णता**।

## ई काहे महत्वपूर्ण बा

सत्यापन आगे के सब चीज के पूर्वशर्त ह: संदर्भ माप से सहमति साबित ना करे वाला उपकरण [डिजिटल अंतबिंदु](../डिजिटल-अंतबिंदु-आ-बायोमार्कर/) के लंगर ना बन सके, [RPM बिलिंग](../दूर-से-मरीज-निगरानी-अर्थशास्त्र/) के समर्थन ना कर सके, भा नैदानिक दावा ना ढो सके। हृदय गति खातिर क्षेत्र के मान्य सीमा: ECG के बनिस्बत **MAPE ≤5%** (कड़ा) भा **≤10%** (ढील)। साहित्य से संदर्भ: Oura Gen 3 आराम हृदय गति MAPE 1.67% (CCC 0.97); Fitbit Charge 6 MAPE ~5.5% — उपभोक्ता उपकरण अब नैदानिक-स्तर सीमा के आर-पार, एही से प्रति-उपकरण आ प्रति-हालत नाप मायने रखेला।

## गणित

```
MAPE = (1/n) Σ |measured_i − reference_i| / reference_i × 100

CCC (concordance correlation) = agreement including both correlation
      and systematic bias (Pearson r penalized by location/scale shift)

Bland–Altman: mean bias ± 1.96 SD limits of agreement — shows whether
      error depends on the value's magnitude

Operational gates:
Wear-time compliance = time worn / protocol time × 100
Data completeness    = observed data points / expected × 100
```

सत्यापन **हर गतिविधि हालत** (आराम, गति, नींद) आ हर आबादी खातिर बतावल जाव — PPG ऑप्टिकल संवेदन गति विकृति, खराब संपर्क आ गहिरा त्वचा रंग से खराब होला, समानता से जुड़ल दर्ज विफलता तरीका।

## हल कइल उदाहरण

एगो वर्चुअल-वार्ड कार्यक्रम निगरानी पहिने वाला उपकरण चुनत बा। उम्मीदवार A: आराम MAPE 2.1%, व्यायाम MAPE 11.4%। उम्मीदवार B: आराम 3.8%, व्यायाम 6.9%।

```
Use case: deteriorating-patient detection at home — alerts trigger on
sustained elevated HR, often during activity.
Candidate A's headline (2.1%) wins the brochure; candidate B wins the
use case: at the alert-relevant condition (motion), A's 11.4% error
at HR 100 = ±11 bpm — spanning the entire alert threshold band,
generating false escalations (each a nurse callout, ~£40) or misses.

False-alert economics: 500 patients × 2 extra false alerts/week × £40
= £2.08M/year of error cost from choosing the wrong validation number.
```

## सॉफ्टवेयर इंजीनियरिंग से संबंध

इंजीनियर सेंसर चुनत घरी सत्यापन आँकड़ा *खपत* करेलें आ माप फीचर बनावत घरी *पैदा* — दुनू भूमिका के उहे अनुशासन चाहीं: डेमो हालत ना, तैनाती हालत पर जाँचीं (सॉफ्टवेयर समानता: विक्रेता के ना, आपन प्रोडक्शन कार्यभार पर बेंचमार्क)। पहिने-समय आ पूर्णता प्रोडक्ट-इंजीनियरिंग नतीजा ह — आराम, बैटरी जीवन, चार्ज रिवाज डिजाइन आ सिंक विश्वसनीयता तय करेला कि 30 में 16-दिन वाला RPM बिलिंग द्वार पार होला कि ना ([दूर से मरीज निगरानी अर्थशास्त्र](../दूर-से-मरीज-निगरानी-अर्थशास्त्र/)) आ परीक्षण डेटासेट विश्लेषण लायक बा कि ना। गायब होखल के डिजाइन कइल संकेत मानीं: पहिले दिन से स्कीमा में "ना पहिनल", "पहिनल बाकिर संकेत ना", आ "सिंक फेल" अलग करीं — null में समेटला पर ई हर आगे के विश्लेषण के जहर बनावेला।

## आम गलती

- **कुल MAPE में हालत-विशेष विफलता छिपल** — उदाहरण वाला जाल।
- **सत्यापन आबादी ≠ तैनाती आबादी**: उम्र, त्वचा रंग, कंपन, मोटापा सब ऑप्टिकल-सेंसर त्रुटि हिलावेला; अध्ययन जनसांख्यिकी जाँचीं।
- **सहमति चाहीं जहाँ सहसंबंध बतावल**: व्यवस्थित पक्षपात के साथ ऊँच Pearson r पूर्ण सीमा पर गलत वर्गीकरण करेला — CCC/Bland–Altman पर अड़ीं।
- **भरपाई से पूर्णता फुलावल**: भरल अंतर के देखल आँकड़ा बतावल।

## स्रोत

- Consumer wearable HR validation (Oura Gen 3/4). <https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097/>
- Wearable validity thresholds (MAPE standards). <https://formative.jmir.org/2025/1/e70835>
- Multi-device validation studies. <https://pmc.ncbi.nlm.nih.gov/articles/PMC6431828/>
