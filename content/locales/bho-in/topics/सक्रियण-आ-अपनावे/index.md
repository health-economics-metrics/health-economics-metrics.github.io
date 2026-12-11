# सक्रियण आ अपनावे

सक्रियण दर साइन-अप करे वाला के ऊ हिस्सा ह जे पहिला सार्थक मूल्य ("अहा" काम — पहिला रीडिंग दर्ज, पहिला पाठ पूरा) तक पहुँचे। अपनावे जनसंख्या रूप ह: *योग्य* आबादी के ऊ हिस्सा जे जरा भी अपनावे। साथे ई मूल्य फनल के अगिला फाटक हवें: अधिग्रहण → अपनावे → सक्रियण → [टिकाव](../टिकाव-आ-छोड़े-के-दर/) → नतीजा।

## ई काहे महत्वपूर्ण बा

गैर-सक्रिय यूजर शुद्ध लागत हवें: अधिग्रहण खर्च, प्रावधान, सहायता सतह — शून्य नैदानिक मूल्य। बेंचमार्क स्वास्थ्य सॉफ्टवेयर के सक्रियण के पार-उद्योग औसत से *नीचे* रखेला (एक SaaS बेंचमार्क सेट में नया-यूजर सक्रियण ≈24% बनाम ≈37%; ऑनबोर्डिंग-चेकलिस्ट पूरा ~20%), भारी ऑनबोर्डिंग (पहचान, सहमति, नैदानिक सुरक्षा) के झलक। अपनावे जनसंख्या दाँव ढोवेला: [RE-AIM ढाँचा](../पहुँच-आ-समानता/) में सार्वजनिक-स्वास्थ्य प्रभाव ≈ पहुँच × प्रभावशीलता — योग्य आबादी के 3% के अपनावल शानदार ऐप आबादी के सुई 3% भर हिलावेला। नुस्खा वाला डिजिटल चिकित्सा खातिर अपनावे फाटक राष्ट्रीय आँकड़ा में लउकेला: **~81% जर्मन DiGA नुस्खा सक्रिय होला** — हर पाँच लिखल-आ-भुगतान इलाज में एक कबो शुरू ना होला (देखीं [DiGA फास्ट-ट्रैक](../जर्मनी-के-diga-फास्ट-ट्रैक/))।

## गणित

```
Activation rate = users completing key action within window / sign-ups × 100
Uptake rate     = adopters / eligible population × 100
DTx fill rate   = activated prescription codes / issued prescriptions × 100

Funnel value model:
  eligible × uptake × activation × retention-weighted benefit = population value
  — four multiplications; improving the smallest factor usually
  dominates (theory-of-constraints for funnels)
```

## हल कइल उदाहरण

एगो कमिश्नर 80,000 योग्य निवासी के मधुमेह-रोकथाम ऐप देला:

```
Invited → registered:  80,000 → 12,000  (uptake 15%)
Registered → activated (first session + goal set, 7 days): 12,000 → 5,400 (45%)
Activated → completed 6-month programme: 5,400 → 1,600 (30%)

Programme effect (trial, completers): 0.03 QALYs + £180 avoided costs
Population value = 1,600 × (0.03 × £20,000 + £180) ≈ £1.25M
Per-eligible-person value = £15.6 — versus £780 if every eligible person completed.

Where to invest? Doubling uptake (15→30%) doubles value; raising
activation 45→65% adds ~44%; both beat further polishing the programme
content the 1,600 already complete.
```

## सॉफ्टवेयर इंजीनियरिंग से संबंध

सक्रियण फनल के सबसे इंजीनियरिंग-काबू वाला चरण ह: पहचान-सत्यापन घर्षण, सहमति प्रवाह, खाली-अवस्था डिजाइन आ पहिला-मूल्य तक समय कोड ह, नीति ना (बेंचमार्क में स्वास्थ्य मध्य मूल्य-तक-समय ≈ 1 दिन 7 घंटा — ओकर हर घंटा छोड़े के जोखिम)। अपनावे वितरण-प्रणाली समस्या ह: रेफरल रास्ता में एकीकरण (नुस्खा के क्षण), GP-समर्थित निमंत्रण (भरोसा हस्तांतरण), आ सुलभता (भाषा, डिजिटल कौशल — देखीं [पहुँच आ समानता](../पहुँच-आ-समानता/))। ऊपर के फनल-मूल्य मॉडल दुनू खातिर बिजनेस केस जनरेटर ह: कारक गुणा करीं, बाधा खोजीं, इलाज के ओकरा से निकले वाला जनसंख्या मूल्य से दाम लगाईं।

## आम गलती

- **सुविधा से परिभाषित सक्रियण** (ईमेल सत्यापित) नैदानिक अर्थ (पहिला चिकित्सीय काम) के बदले — मीट्रिक फुलावेला, मूल्य श्रृंखला तोड़ेला।
- **अपनावे हर के खेल**: "साइट देखे वाला में" बनाम सच योग्य आबादी — कमिश्नर के दोसर के फिक्र।
- **चयन प्रभाव**: आसानी से सक्रिय यूजर सबसे कम बेमार आ कम वंचित; फनल सुधार औसत बढ़ावत समानता अंतर चौड़ा कर सकेला।

## स्रोत

- Activation benchmarks (healthcare SaaS). <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
- DiGA activation data, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
- RE-AIM framework. <https://re-aim.org/>
