# ప్రయోజనాల సాకారం

ప్రయోజనాల సాకార నిర్వహణ (BRM) అంటే వ్యాపార కేసులో వాగ్దానం చేసిన ప్రయోజనాలు విడుదల తర్వాత నిజంగా సాకారమయ్యాయని గుర్తించి, ఆధార రేఖ కట్టి, ట్రాక్ చేసి, *రుజువు చూపే* క్రమశిక్షణ. UK ప్రభుత్వ పెట్టుబడిలో ఇది HM Treasury Green Book **Five Case Model** లోపల ఉంటుంది; వైద్యంలో దాని సమీప బంధువు మార్కెట్-అనంతర పర్యవేక్షణ.

## ఇది ఎందుకు ముఖ్యం

వ్యాపార కేసులు వాగ్దానాలు; ప్రయోజనాల సాకారం ఆడిట్. ప్రధాన NHS డిజిటల్ కార్యక్రమాల మూల్యాంకనాలు ఎన్నడూ సాకారం కాని అంచనా ప్రయోజనాలను పదేపదే కనుగొన్నాయి — ప్రయోజనాలు నగదు విడుదల చేయనప్పుడు ట్రస్ట్ అడుగు పంక్తికి ఏమీ చేయలేదు. Green Book స్పందన: ప్రతి వ్యయ కేసూ **ఐదు కేసులు** (వ్యూహాత్మక, ఆర్థిక, వాణిజ్య, ఆర్థిక నిర్వహణ, యాజమాన్య) దాటాలి; ప్రయోజనాల సాకారం యాజమాన్య కేసులో *ఆమోదానికి ముందే* ప్రణాళిక వేయాలి — యజమానులు పేరుతో, ఆధార రేఖలు సేకరించి, కొలత తేదీలు పెట్టి. ఇది లేకుంటే "సాఫ్ట్‌వేర్ నర్స్‌కు 30 నిమిషాలు ఆదా చేసింది" శాశ్వతంగా విక్రేత కల్పనగానే మిగులుతుంది.

## గణితం

```
Realization rate = benefits realized / benefits forecast   (per benefit, per period)

Mechanics that make it computable:
  baseline captured BEFORE go-live (else the delta is unmeasurable)
  each benefit: owner, metric, data source, measurement schedule
  forecast adjusted for optimism bias at appraisal (Green Book mandate)
  benefits classed cash / non-cash / qualitative and tracked separately
  (see cash-releasing-vs-non-cash-releasing.md)
```

## పరిష్కరించిన ఉదాహరణ

ఇ-రోస్టరింగ్ వ్యాపార కేసు ఏటా వాగ్దానం చేసింది: £450k ఏజెన్సీ-వ్యయ తగ్గింపు (నగదు), 8,000 వార్డ్-మేనేజర్ గంటలు (సామర్థ్యం), మెరుగైన భర్తీ-రేటు సమ్మతి (గుణాత్మక). లైవ్ అయిన పన్నెండు నెలల తర్వాత:

```
Benefit           Forecast    Realized    Rate   Evidence
Agency spend      £450,000    £287,000    64%    ledger vs baseline year
Manager hours     8,000       5,100       64%    time-motion sample
Fill compliance   +10pp       +12pp       120%   rostering system data

Actions from the review (the point of BRM):
agency shortfall traced to two wards never onboarded → onboard them;
forecast model's 30%-optimism error logged → applied to the next case.
```

64% సాకారం వైఫల్యం కాదు — *జ్ఞానం*. కొలవని కేసులు శాశ్వతంగా 100% కోరతాయి.

## సాఫ్ట్‌వేర్ ఇంజనీరింగ్‌తో సంబంధం

ఇంజనీరింగ్ సంస్థలు అంచనా ప్రయోజనాలపై ప్లాట్‌ఫారమ్ పెట్టుబడులు ఆమోదిస్తాయి, దాదాపు ఎన్నడూ ఆడిట్ చేయవు — BRM సరిచేసే వ్యాధే ఇది. తేలికపాటి బదిలీ: పరిమితి దాటిన ప్రతి ప్రతిపాదనా ప్రయోజన యజమానులు, ఆధార కొలమానాలు, T+6-నెల సమీక్ష తేదీ పేర్కొనాలి; సాకార రేట్లు ఆ బృందపు (లేదా విక్రేత) తదుపరి అంచనాకు సంస్థ ఎంత తగ్గింపు వేస్తుందో తిరిగి పోషిస్తాయి. AI-టూలింగ్ సందేహానికీ ఇదే సమాధానం: [~95% GenAI పైలట్‌లు కొలవదగిన P&amp;L రాబడి చూపలేదనే MIT ఆవిష్కరణ](../ai-పెట్టుబడిపై-రాబడి/) ఒక ప్రయోజనాల-సాకార ఫలితం — రాబడి *ఇచ్చిన* పైలట్‌లకు ట్రాక్ చేయదగిన, యజమాన్య ప్రయోజన పద్దులున్నాయి. అంచనా → కొలత → పునఃక్రమాంకనం [EVPI](../సంపూర్ణ-సమాచారపు-ఆశిత-విలువ/)తో ధర కట్టిన పైలట్‌ల లూపే, పోర్ట్‌ఫోలియో స్థాయిలో నడిచేది.

## పొరపాట్లు

- **లైవ్‌కు ముందు ఆధార రేఖ లేకపోవడం** — ప్రాణాంతక, సరిచేయలేని లోపం.
- **ప్రయోజన అనాథత**: పేరున్న యజమాని లేకపోతే ఎవరూ డేటా సేకరించరు, ప్రతి సమీక్ష "స్థూలంగా దారిలోనే" అంటుంది.
- ఒకే విడుదల సామర్థ్యాన్ని కోరే **కార్యక్రమాల మధ్య రెండుసార్లు లెక్కించిన ప్రయోజనాలు** — పోర్ట్‌ఫోలియో అంతటా ప్రయోజన రిజిస్టర్ ఉంచండి.
- **సాకార నాటకం**: సులభ గుణాత్మక విజయాలు కొలుస్తూ నగదు పద్దులను నిశ్శబ్దంగా పరిశీలించకపోవడం.

## మూలాలు

- HM Treasury, Green Book and Five Case Model guidance. <https://www.gov.uk/government/collections/the-green-book-and-accompanying-guidance-and-documents>
- Global Digital Exemplar programme evaluation (NHS digital benefits lessons). <https://pmc.ncbi.nlm.nih.gov/articles/PMC8685936/>
