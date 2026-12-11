# క్లౌడ్ యూనిట్ ఆర్థికశాస్త్రం (FinOps)

క్లౌడ్ యూనిట్ ఆర్థికశాస్త్రం ముడి క్లౌడ్ వ్యయాన్ని **అవుట్‌పుట్ యూనిట్‌కు ఖర్చు**గా అనువదిస్తుంది — కస్టమర్‌కు, లావాదేవీకి, పరిష్కరించిన కేసుకు, టోకెన్‌కు. "మా AWS బిల్ నెలకు £400k" ను "ఒక రోగికి సేవ £0.83" గా మార్చే FinOps సామర్థ్యం ఇది.

## ఇది ఎందుకు ముఖ్యం

మొత్తం వ్యయ సంఖ్యలు ముఖ్యమైన ప్రశ్నలకు సమాధానమివ్వలేవు: ఉత్పత్తి మరింత సమర్థమవుతోందా, తక్కువా? వృద్ధి మార్జిన్‌ను పెంచుతుందా, నాశనం చేస్తుందా? ఎంత వసూలు చేయాలి? యూనిట్ ఖర్చులు మూడింటికీ సమాధానమిస్తాయి. డిజిటల్ ఆరోగ్యానికి ప్రత్యేకంగా, "పరిష్కరించిన కేసుకు ఖర్చు" *స్వయంగా* ఆరోగ్య-సేవ యూనిట్ ఖర్చు — కమిషనర్ ప్రతి ఇతర సేవకూ వాడే [National Cost Collection](../జాతీయ-టారిఫ్-మరియు-యూనిట్-ఖర్చులు/) సంఖ్యలతో నేరుగా పోల్చదగినది; డిజిటల్ మార్గాలను సంప్రదాయ మార్గాలతో ధర పోల్చడానికి అది సహజ భాష.

## గణితం

```
Unit cost = total allocated cost (incl. shared/platform costs) / units delivered

Two families:
  resource-efficiency units: cost/GB stored, cost/vCPU-hour, cost/token,
                             cost/build-minute
  business units:            cost/customer, cost/transaction, cost/consultation,
                             cost/case-resolved

Marginal vs average discipline applies (marginal-vs-average-cost.md):
committed/reserved spend makes marginal unit cost ≈ 0 until the next
commitment step — price expansion decisions at marginal, efficiency
trends at average.
```

## పరిష్కరించిన ఉదాహరణ

ఒక డిజిటల్ ట్రయాజ్ సేవ: క్లౌడ్ వ్యయం నెలకు £62,000 (కంప్యూట్ £30k, డేటా £18k, ఉమ్మడి ప్లాట్‌ఫారమ్ కేటాయింపు £14k), నెలకు 380,000 ట్రయాజ్ ఎపిసోడ్‌లు:

```
Average cost per episode = 62,000 / 380,000 ≈ £0.163

Commissioner comparison: telephone triage ≈ £8–12/call, GP consultation ≈ £42
→ digital episode runs at ~2% of the cheapest human alternative — the
channel-shift economics of gds-service-metrics.md, from the cost side.

Trend check: last year £0.21/episode at 240k episodes → improving scale
economics (fixed platform costs amortizing), worth a headline in the QBR.
```

## సాఫ్ట్‌వేర్ ఇంజనీరింగ్‌తో సంబంధం

యూనిట్ ఆర్థికశాస్త్రంలోనే ఇంజనీరింగ్ ఎంపికలు ఆర్థికంగా చదవదగినవవుతాయి: ఎపిసోడ్‌కు ఖర్చును సగం చేసే నిర్మాణం ధరల ఆధిక్యం; సూపర్-లీనియర్‌గా పెరిగేది ఈ కొలమానంలోనే కనిపించే టైమ్ బాంబ్. ఆరోగ్య ఖర్చు లెక్కింపు నుంచి బదిలీ అయ్యే ఆచరణలు: **కేటాయింపు నియమాలు ప్రచురించండి** (PLICS రోగి-స్థాయి ఖర్చు లెక్కింపును ప్రామాణీకరించేవరకు ఉమ్మడి ఖర్చులు యూనిట్-వారీ సంఖ్యలను వక్రీకరించాయి — మీ ప్లాట్‌ఫారమ్-ఖర్చు కేటాయింపుకు అదే కఠినత); **కొనుగోలుదారు ఆలోచించే యూనిట్‌లు ఎంచుకోండి** (కమిషనర్లు vCPUలు కాక ఎపిసోడ్‌లు కొంటారు); యూనిట్ ఖర్చులను ప్రతి [ICER](../పెరుగుదల-ఖర్చు-ప్రభావశీలత-నిష్పత్తి/), [బడ్జెట్ ప్రభావ](../బడ్జెట్-ప్రభావ-విశ్లేషణ/) నమూనాలో అధికారిక ఖర్చు హారంగా పోషించండి. AI ఫీచర్లకు యూనిట్ టోకెన్ — [ఇన్‌ఫరెన్స్ యూనిట్ ఆర్థికశాస్త్రం](../ఇన్-ఫరెన్స్-యూనిట్-ఆర్థికశాస్త్రం/) చూడండి.

## పొరపాట్లు

- **ఉమ్మడి ఖర్చులు విస్మరించడం**: ప్లాట్‌ఫారమ్/భద్రత/ఆన్-కాల్ కేటాయింపులు మినహాయించిన యూనిట్ ఖర్చులు 30–50% తక్కువ చూపి, ఆడిట్‌లో కూలిపోతాయి.
- **డంబపు హారాలు**: "API కాల్‌కు ఖర్చు" పొగుడుతుంది; "పూర్తయిన రోగి ఎపిసోడ్‌కు ఖర్చు" తెలియజేస్తుంది.
- **ఉపాంత నిర్ణయాలకు సగటు-ఖర్చు ధర**: ఉపాంతంగా ఉచితమైన వినియోగానికి బృందాలకు సగటు యూనిట్ ఖర్చు వసూలు చేయడం వృథా-నివారణ నాటకాన్ని నడుపుతుంది (ఈ ప్రోత్సాహక బగ్ NHS రూపానికి [జాతీయ టారిఫ్](../జాతీయ-టారిఫ్-మరియు-యూనిట్-ఖర్చులు/) చూడండి).

## మూలాలు

- FinOps Foundation, unit economics. <https://www.finops.org/framework/capabilities/unit-economics/>
- FinOps Foundation, introduction to cloud unit economics. <https://www.finops.org/wg/introduction-cloud-unit-economics/>
