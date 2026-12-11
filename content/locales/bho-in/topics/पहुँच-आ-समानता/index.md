# पहुँच आ समानता

RE-AIM — Reach (पहुँच), Effectiveness (प्रभावशीलता), Adoption (अपनावे), Implementation (लागू करे), Maintenance (टिकाव) — हस्तक्षेप के *जनसंख्या* प्रभाव आँके के मानक ढाँचा ह। एकर केंद्रीय गणित: **सार्वजनिक-स्वास्थ्य प्रभाव ≈ पहुँच × प्रभावशीलता**। डिजिटल औजार समानता आयाम जोड़ेला: डिजिटल खाई के मतलब पहुँच व्यवस्थित रूप से असमान, आ डिजिटल-पहिले डिलीवरी ओह स्वास्थ्य अंतर के चौड़ा कर सकेले जेकरा के भरे के लक्ष्य बा।

## ई काहे महत्वपूर्ण बा

mHealth पर RE-AIM लगावे वाली व्यवस्थित समीक्षा एक जइसन निशान पावेली: मजबूत पहुँच आ अपनावे, **कमजोर प्रभावशीलता आ टिकाव** — ऐप आसानी से फइलेलें आ तेजी से मुरझालें। राष्ट्रीय स्वास्थ्य सेवा खातिर एकर मतलब प्रति-यूजर प्रभावशाली उत्पाद खराब जनसंख्या निवेश हो सकेला, आ उलटा: लाखन तक पहुँचे वाला मामूली असरदार औजार हजारन तक पहुँचे वाला शानदार से जादे पैदा कर सकेला (देखीं [HALE](../स्वास्थ्य-समायोजित-जीवन-प्रत्याशा/) गणित)। समानता बगल के बाधा ना, मूल्य चालक ह: डिजिटल बहिष्कार उम्र, वंचना, विकलांगता आ भाषा के साथ चलेला — ठीक ऊ आबादी जेकरा पर सबसे जादे इलाज लायक बोझ — एह से सीमांत बहिष्कृत यूजर के अक्सर *औसत से ऊपर* संभावित लाभ। सामाजिक-आर्थिक से जुड़ल स्वास्थ्य असमानता के औपचारिक सांख्यिकीय माप खातिर [संकेंद्रण सूचकांक](../संकेंद्रण-सूचकांक/) देखीं।

## गणित

```
Population impact ≈ reach × effectiveness
  reach         = participants / eligible population (see activation-and-uptake.md)
  effectiveness = real-world effect among participants (retention-weighted —
                  see retention-and-churn.md)

Equity-stratified version:
  impact_group_g = reach_g × effectiveness_g, reported per deprivation
  quintile / age band / language group
  equity gap = impact_top quintile − impact_bottom quintile

Distributional cost-effectiveness: apply equity weights to QALYs by
recipient group — a QALY to the worst-off counts more (an increasingly
mainstream HTA extension).
```

## हल कइल उदाहरण

एगो डिजिटल मधुमेह-रोकथाम कार्यक्रम, दू तरीका से बतावल:

```
Aggregate: reach 12%, effect 0.02 QALYs/participant → 0.0024 QALYs/eligible person

Stratified (deprivation quintiles):
  Q1 (least deprived): reach 22%, effect 0.02 → 0.0044
  Q5 (most deprived):  reach 4%,  effect 0.025 → 0.0010

The programme delivers 4.4× more health to the least deprived —
while Q5's per-participant effect is HIGHER (more headroom). An
assisted-digital arm (phone coaching + community access) costing 20%
more per Q5 participant that lifts Q5 reach to 12% triples Q5 impact
and improves the aggregate — the equity investment IS the efficiency
investment here.
```

## सॉफ्टवेयर इंजीनियरिंग से संबंध

पहुँच काफी हद तक इंजीनियरिंग उपज ह: उपकरण आ OS न्यूनतम शर्त, बैंडविड्थ धारणा, भाषा सहायता, सुलभता अनुपालन (WCAG), पहचान-सत्यापन बाधा आ खाली ऐप-स्टोर वितरण हर एक हर से आबादी काटेला — आम तौर पर अदृश्य, काहे कि बहिष्कृत यूजर विश्लेषण में कबो ना लउकेलें। समानता हिलावे वाला इंजीनियरिंग व्यवहार: *हर* नापीं (खाली यूजर ना, योग्य आबादी के उपकरण करीं); पुरान उपकरण आ खराब कनेक्शन खातिर प्रदर्शन बजट; सहायक-डिजिटल रास्ता (फोन, SMS, कियोस्क) शर्म वाला चैनल ना, पहिला दर्जा के प्रवाह बना के भेजीं; आ हर डैशबोर्ड मीट्रिक के समानता आयाम से बाँटीं — बिना बँटल औसत उहे ह जहाँ असमानता छिपेले ([GDS अपनावे](../gds-सेवा-मीट्रिक/) भी इहे चेतावेला)।

## आम गलती

- **पूरा करे वाला पर प्रभावशीलता, आबादी पर प्रभाव के दावा** — पहुँच पद चुपचाप गायब।
- **समानता के बाद के ऑडिट** मानल, डिजाइन इनपुट ना; बाद में पहुँच जोड़ल खातिर डिजाइन से बहुत महँग।
- **टिकाव विस्मृति**: RE-AIM के सबसे कमजोर mHealth आयाम — सबूत के समय सीमा से आगे प्रभाव दावा।
- **खाली-डिजिटल चैनल बचत** जवन लागत बहिष्कृत यूजर आ अग्रिम स्टाफ पर सरकावे (देखीं [GDS सेवा मीट्रिक](../gds-सेवा-मीट्रिक/))।

## स्रोत

- RE-AIM framework. <https://re-aim.org/>
- RE-AIM systematic reviews of mHealth. <https://pmc.ncbi.nlm.nih.gov/articles/PMC12358350/>
- CDC, PRISM/RE-AIM for equity planning. <https://www.cdc.gov/pcd/issues/2018/17_0271.htm>
