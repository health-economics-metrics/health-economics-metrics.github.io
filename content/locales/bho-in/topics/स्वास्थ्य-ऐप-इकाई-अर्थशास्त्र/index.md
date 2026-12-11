# स्वास्थ्य ऐप इकाई अर्थशास्त्र

उपभोक्ता स्वास्थ्य उत्पाद के कारोबारी गणित: ग्राहक अधिग्रहण लागत (CAC), जीवनकाल मूल्य (LTV), प्रति यूजर औसत आमदनी (ARPU), प्रति-सदस्य-प्रति-महीना (PMPM) दाम, आ नियोक्ता-बाजार में **ROI आ VOI** (निवेश पर मूल्य) के अंतर।

## ई काहे महत्वपूर्ण बा

स्वास्थ्य ऐप ढाँचागत दबाव झेलेलें: अधिग्रहण महँग (विनियमित दावा, भरोसा बाधा, अनुपालन लागत) आ टिकाव कवनो सॉफ्टवेयर क्षेत्र में सबसे खराब (30 दिन में ~90% छोड़ल — देखीं [टिकाव आ छोड़े के दर](../टिकाव-आ-छोड़े-के-दर/))। एह से मानक व्यवहार्यता परीक्षा — **LTV:CAC ≥ 3:1** — उपभोक्ता स्वास्थ्य में क्रूर रूप से कठिन बा, एही से उद्योग B2B2C मॉडल की ओर: नियोक्ता, बीमाकर्ता आ स्वास्थ्य प्रणाली आबादी खातिर PMPM देलें, जहाँ खरीदार छोड़े वाला व्यक्ति ना।

## गणित

```
CAC   = sales + marketing spend / new paying customers
ARPU  = revenue / active users (per period)
LTV   = ARPU × average lifetime  =  ARPU / churn rate
Viability: LTV : CAC ≥ 3, payback period ≤ 12–18 months

Effective CAC per retained user = CAC / retention(t)
  — at 4% D30 retention, £5 per install = £125 per 30-day-retained user

PMPM revenue = rate × enrolled members × months
  vendor margin = PMPM − cost-to-serve per member per month
  — engagement flips sign: under B2C subscriptions engagement drives
    revenue; under PMPM, engaged members COST more to serve than
    dormant ones, and outcomes contracts flip it back again
```

## हल कइल उदाहरण

एगो B2C नींद ऐप: £6.99/महीना, मासिक छोड़े के दर 18%, मिश्रित CAC £38।

```
LTV = 6.99 / 0.18 ≈ £38.8 → LTV:CAC ≈ 1.0 — non-viable

Pivot to employer PMPM: £1.20 PMPM × 40,000 covered lives = £48k/month
Cost-to-serve: infrastructure £0.15 + support £0.10 + content £0.05
  per member ≈ £0.30 → margin ~75%, sales cycle long but churn is
  contract-level (annual), not user-level (daily)

The employer's question shifts the metric: hard-dollar ROI (reduced
claims, absenteeism) is rarely demonstrable for wellness products —
the industry answer is VOI: productivity, recruitment appeal,
engagement — which is honest only when labelled as VOI, not dressed
as ROI (see return-on-investment.md and social-return-on-investment.md).
```

## सॉफ्टवेयर इंजीनियरिंग से संबंध

इंजीनियरिंग विकल्प अनुपात के दुनू तरफ तय करेला: **सेवा-लागत** वास्तुकला ह ([क्लाउड इकाई अर्थशास्त्र](../क्लाउड-इकाई-अर्थशास्त्र/) — PMPM मार्जिन प्रति-सदस्य ढाँचा लागत पर जीयेला-मरेला), आ **LTV** टिकाव इंजीनियरिंग (हर छोड़े-अंक गणितीय आमदनी — [टिकाव](../टिकाव-आ-छोड़े-के-दर/) दस्तावेज के QALY गणित के ठीक आमदनी जुड़वाँ बा)। खास करके स्वास्थ्य उत्पाद खातिर इकाई-अर्थशास्त्र डैशबोर्ड पर LTV आ CAC के बगल में तीसरा पंक्ति होखे: **प्रति जुटावल यूजर स्वास्थ्य मूल्य** (टिकाव-भारित QALY × सीमा) — काहे कि भुगतानकर्ता आ DiGA-शैली बाजार बढ़त रूप से एही पर दाम लगावेलें, आ जेकर कारोबारी आ नैदानिक इकाई अर्थशास्त्र अलग होखे (लाभदायक बाकिर स्वास्थ्य-निष्क्रिय, भा असरदार बाकिर बिना-फंड) ओकरा जाने के पड़ी कि कवन समस्या बा।

## आम गलती

- **शुरुआती-समूह छोड़े के दर से LTV**: छोड़े के दर नीचे की ओर स्थिर होला; बाकिर बचल-पक्षपात भी — शुरुआती अपनावे वाला पैमाना श्रोता से बढ़िया टिकेलें। समूह-परिपक्व आँकड़ा लीं।
- **चैनल पार मिश्रित CAC**: पेड-सोशल CAC आ क्लिनिशियन-रेफरल CAC 10× अलग, उलटा टिकाव प्रोफाइल — बाँटीं ना त भरमाईं।
- **बिना उपयोग सीमा PMPM**: बाहरी-जुड़ल सदस्य मार्जिन उलटा सकेलें; माध्य ना, वितरण मॉडल करीं।
- **CFO के VOI के ROI बता के पेश कइल** — भरोसा विफलता जेकरा के नियोक्ता-कल्याण उद्योग दशक भर में कमवलस।

## स्रोत

- Healthtech unit economics primers. <https://smart-it.io/blog/how-to-calculate-unit-economics-for-healthcare-startups/>
- PMPM pricing frameworks for digital health. <https://www.quintupleaim.com/blog/strategic-pricing-for-digital-health-startups-in-value-based-care-per-member-per-month-pmpm-frameworks>
