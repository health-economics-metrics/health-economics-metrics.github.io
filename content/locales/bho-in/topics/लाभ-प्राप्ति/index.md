# लाभ प्राप्ति

लाभ प्राप्ति प्रबंधन (BRM) पहचान, आधार रेखा, ट्रैक आ *सबूत* देवे के अनुशासन ह कि बिजनेस केस में वादा कइल लाभ डिलीवरी के बाद सच में आइल। ब्रिटेन के सरकारी निवेश में ई HM Treasury के Green Book के **पाँच केस मॉडल** के भीतर बा; चिकित्सा में एकर चचेरा भाई बाजार-बाद निगरानी ह।

## ई काहे महत्वपूर्ण बा

बिजनेस केस वादा ह; लाभ प्राप्ति ऑडिट। बड़ NHS डिजिटल कार्यक्रम के मूल्यांकन में बार-बार पावल गइल कि पूर्वानुमान लाभ कबो ना आइल — आ जब लाभ नकद देवे वाला ना रहे त ट्रस्ट के निचला पंक्ति खातिर कुछ ना कइलस। Green Book के जवाब: हर खर्च केस **पाँच केस** (रणनीतिक, आर्थिक, कारोबारी, वित्तीय, प्रबंधन) पास करे, प्रबंधन केस में *मंजूरी से पहिले* लाभ प्राप्ति योजना — मालिक नामित, आधार रेखा दर्ज, नाप तारीख तय। एकरा बिना "सॉफ्टवेयर हर नर्स के 30 मिनट बचवलस" हमेशा विक्रेता के कल्पना रहेला।

## गणित

```
Realization rate = benefits realized / benefits forecast   (per benefit, per period)

Mechanics that make it computable:
  baseline captured BEFORE go-live (else the delta is unmeasurable)
  each benefit: owner, metric, data source, measurement schedule
  forecast adjusted for optimism bias at appraisal (Green Book mandate)
  benefits classed cash / non-cash / qualitative and tracked separately
  (see cash-releasing-vs-non-cash-releasing.md)
```

## हल कइल उदाहरण

एगो ई-रोस्टरिंग बिजनेस केस सालाना वादा कइलस: £450k एजेंसी-खर्च घटाव (नकद), 8,000 वार्ड-प्रबंधक घंटा (क्षमता), बेहतर भराव-दर अनुपालन (गुणात्मक)। चालू भइला के बारह महीना बाद:

```
Benefit           Forecast    Realized    Rate   Evidence
Agency spend      £450,000    £287,000    64%    ledger vs baseline year
Manager hours     8,000       5,100       64%    time-motion sample
Fill compliance   +10pp       +12pp       120%   rostering system data

Actions from the review (the point of BRM):
agency shortfall traced to two wards never onboarded → onboard them;
forecast model's 30%-optimism error logged → applied to the next case.
```

64% प्राप्ति विफलता ना — *ज्ञान* ह। बिना नापल केस हमेशा 100% के दावा करेलें।

## सॉफ्टवेयर इंजीनियरिंग से संबंध

इंजीनियरिंग संगठन पूर्वानुमान लाभ पर प्लेटफॉर्म निवेश मंजूर करेलें आ लगभग कबो ऑडिट ना करेलें — ठीक BRM के सुधारे वाला रोग। हल्का रूप: सीमा से ऊपर हर प्रस्ताव लाभ मालिक, आधार मीट्रिक, आ T+6 महीना समीक्षा तारीख नामित करे; प्राप्ति दर एह में फीड करे कि संगठन ओह टीम (भा विक्रेता) के अगिला पूर्वानुमान केतना छूट पर लेव। AI-औजार संदेह के भी इहे जवाब: [MIT के निष्कर्ष कि ~95% GenAI पायलट नापे लायक P&amp;L प्रतिफल ना देखवलस](../ai-निवेश-पर-प्रतिफल/) लाभ-प्राप्ति नतीजा ह — जवन पायलट *लौटवलस* ओकर ट्रैक लायक, मालिक वाली लाभ पंक्ति रहे। पूर्वानुमान → नापीं → फेर अंशांकन [EVPI](../पूर्ण-जानकारी-के-अपेक्षित-मूल्य/)-दाम वाला पायलट वाला उहे लूप ह, पोर्टफोलियो पैमाना पर।

## आम गलती

- **चालू-पूर्व आधार रेखा ना** — घातक, ना सुधरे वाला चूक।
- **लाभ अनाथता**: बिना नामित मालिक केहू आँकड़ा ना जुटावे आ हर समीक्षा "मोटा-मोटी पटरी पर" कहे।
- **कार्यक्रम पार दू बार गिनल लाभ** उहे खाली क्षमता के दावा करत — पोर्टफोलियो भर लाभ रजिस्टर रखीं।
- **प्राप्ति नाटक**: आसान गुणात्मक जीत नापल जबकि नकद पंक्ति चुपचाप अनजाँचल।

## स्रोत

- HM Treasury, Green Book and Five Case Model guidance. <https://www.gov.uk/government/collections/the-green-book-and-accompanying-guidance-and-documents>
- Global Digital Exemplar programme evaluation (NHS digital benefits lessons). <https://pmc.ncbi.nlm.nih.gov/articles/PMC8685936/>
