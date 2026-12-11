# मरीज-बतावल नतीजा (PROM, PREM, MCID)

PROM मानक औजार ह जहाँ मरीज आपन स्वास्थ्य स्थिति (लक्षण, काम-काज, जीवन-गुणवत्ता) बतावेलें; PREM देखभाल के *अनुभव* पकड़ेला। **MCID** — न्यूनतम नैदानिक महत्वपूर्ण अंतर — सबसे छोट अंक बदलाव ह जेकरा के मरीज सच में फायदेमंद महसूस करेलें: कवनो दावा सुधार के पार करे वाली सीमा।

## ई काहे महत्वपूर्ण बा

PROM डिजिटल स्वास्थ्य के मुख्य प्रभावकारिता मुद्रा ह: ऐप शायदे मृत्यु दर हिलावेलें, बाकिर जाँचल लक्षण अंक भरोसे से हिला सकेलें। मायने वाला औजार कम आ मानक — **PHQ-9** (अवसाद, 0–27; गंभीरता पट्टी 5/10/15/20), **GAD-7** (चिंता, 0–21; पट्टी 5/10/15), **EQ-5D** ([QALY](../गुणवत्ता-समायोजित-जीवन-वर्ष/) खातिर उपयोगिता) — आ नियामक, HTA संस्था आ भुगतानकर्ता एह से मानेलें कि ई उत्पाद आ परीक्षण पार तुलना लायक। MCID ईमानदारी फाटक ह: PHQ-9 MCID ≈ 5 अंक, GAD-7 ≈ 4, EQ-5D सूचकांक आम तौर ~0.03–0.08 — बड़ नमूना पर सांख्यिकीय रूप से महत्वपूर्ण 1.5-अंक PHQ-9 बदलाव *असली बाकिर नैदानिक रूप से बेमतलब* ह, आ सबूत समीक्षक इहे कही।

## गणित

```
PROM scoring: instrument-specific sums (e.g., PHQ-9 = Σ 9 items × 0–3)

MCID estimation:
  anchor-based:      score change among patients who report "somewhat better"
  distribution-based: ≈ 0.5 × SD of baseline scores (rough heuristic)

Response rate framing (for trials and dossiers):
  responder = patient improving ≥ MCID (or ≥50% for PHQ-9 convention)
  NNT = 1 / (responder rate_treatment − responder rate_control)
  — see number-needed-to-treat.md
```

## हल कइल उदाहरण

अवसाद-सहायता ऐप, प्रतीक्षा सूची के बनिस्बत RCT, 12 हफ्ता:

```
PHQ-9 change: app −6.2 points, control −2.1 → adjusted difference −4.1
MCID check: 4.1 < 5 → mean difference below MCID; report responders instead:
  responders (≥5-point drop): app 48%, control 22% → ARR 26%
  NNT = 1/0.26 ≈ 4 — four users treated per additional clinical response

Economic bridge: responders' EQ-5D gain 0.06 sustained 6 months
  = 0.03 QALYs; per 1,000 users: 260 extra responders × 0.03 = 7.8 QALYs
  ≈ £156,000–£234,000 of health value at NICE thresholds
```

जवन MCID से नीचे के औसत अंतर खारिज होइत, ओहिजा responder/NNT ढाँचा समीक्षा से बच जाला।

## सॉफ्टवेयर इंजीनियरिंग से संबंध

PROM डेटा-संग्रह समस्या ह जेकरा के सॉफ्टवेयर अनूठा तरीका से सुलझा सकेला: ऐप-भीतर औजार अइसन पूरा होखे दर आ लमहर घनत्व पावेला जवन कागज कबो ना पवलस, रोज के उत्पाद टेलीमेट्री के HTA-स्तर सबूत में बदलत ([EQ-5D](../eq-5d/) पाँच स्क्रीन ह)। इंजीनियरिंग नियम: जाँचल औजार *शब्दशः* इस्तेमाल करीं (शब्द बदलल एकरा के अवैध करेला — लाइसेंस लागू); जुड़ाव सुविधा से ना, प्रोटोकॉल से नाप तय करीं (खाली सक्रिय यूजर नापल बचल-पक्षपात ह — देखीं [टिकाव](../टिकाव-आ-छोड़े-के-दर/)); आ औजार आँकड़ा के कवनो स्कीमा जइसन संस्करण-लॉक करीं — बीच-अध्ययन शब्द बदलाव डेटा भ्रष्टाचार ह। PREM CSAT/NPS-शैली औजार पर मैप होला, आ उहे सबक लागू: जहाँ श्रोता भुगतानकर्ता होखे उहाँ मानक घर-बनल से जीतेला। कार्य-उत्पादकता विशेष औजार खातिर [WPAI](../कार्य-उत्पादकता-आ-गतिविधि-क्षति/) देखीं।

## आम गलती

- **MCID से नीचे सांख्यिकीय महत्व** के नैदानिक लाभ बता के पेश कइल — क्षेत्र के सबसे आम फुलाव।
- **माध्य की ओर वापसी**: यूजर लक्षण चोटी पर जुड़ेलें; एक-भुजा पहिले/बाद बहुत बढ़ा के बतावेला — तुलना अनिवार्य।
- **औजार खरीदारी**: PHQ-9, GAD-7 आ WHO-5 चला के जवन हिलल उहे बतावल — मुख्य पहिले दर्ज करीं।
- **डिजिटल-सहमति सर्वेक्षण दबाव**: अनुकूल जवाब की ओर ठेलल औजार भ्रष्ट करेला (आ समीक्षक आधार दर जानेलें)।

## स्रोत

- MCID estimation review (EQ-5D). <https://pmc.ncbi.nlm.nih.gov/articles/PMC10526144/>
- PROMs vs PREMs primer. <https://www.forcetherapeutics.com/blog/whats-the-difference-between-pros-proms-pro-pms-and-prems>
- Kroenke K, et al. PHQ-9 validation literature. <https://pubmed.ncbi.nlm.nih.gov/11556941/>
