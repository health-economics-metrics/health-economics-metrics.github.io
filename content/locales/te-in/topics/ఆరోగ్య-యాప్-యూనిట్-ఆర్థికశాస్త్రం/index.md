# ఆరోగ్య యాప్ యూనిట్ ఆర్థికశాస్త్రం

వినియోగదారు ఆరోగ్య ఉత్పత్తుల వాణిజ్య గణితం: కస్టమర్ సేకరణ ఖర్చు (CAC), జీవితకాల విలువ (LTV), వినియోగదారుకు సగటు ఆదాయం (ARPU), సభ్యునికి-నెలకు (PMPM) ధరలు, యజమాని మార్కెట్‌లో **ROI, VOI** (value on investment) తేడా.

## ఇది ఎందుకు ముఖ్యం

ఆరోగ్య యాప్‌లు నిర్మాణాత్మక నలుగుడు ఎదుర్కొంటాయి: సేకరణ ఖరీదు (నియంత్రిత వాదనలు, నమ్మక అడ్డంకులు, సమ్మతి ఖర్చులు), నిలుపుదల ఏ సాఫ్ట్‌వేర్ రంగంలోకెల్లా హీనం (30 రోజుల్లో ~90% వదిలివేత — [నిలుపుదల మరియు నిష్క్రమణ](../నిలుపుదల-మరియు-నిష్క్రమణ/) చూడండి). ప్రామాణిక సాధ్యత పరీక్ష — **LTV:CAC ≥ 3:1** — అందుకే వినియోగదారు ఆరోగ్యంలో క్రూరంగా కష్టం; అందుకే రంగం B2B2C నమూనాల వైపు మారుతోంది: కొనుగోలుదారు నిష్క్రమించే వ్యక్తి కాని, జనాభాలకు PMPM చెల్లించే యజమానులు, బీమాదారులు, ఆరోగ్య వ్యవస్థలు.

## గణితం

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

## పరిష్కరించిన ఉదాహరణ

B2C నిద్ర యాప్: నెలకు £6.99, నెలవారీ నిష్క్రమణ 18%, మిశ్రమ CAC £38.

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

## సాఫ్ట్‌వేర్ ఇంజనీరింగ్‌తో సంబంధం

ఇంజనీరింగ్ ఎంపికలు నిష్పత్తి రెండు వైపులూ నిర్ణయిస్తాయి: **సేవ ఖర్చు** నిర్మాణం ([క్లౌడ్ యూనిట్ ఆర్థికశాస్త్రం](../క్లౌడ్-యూనిట్-ఆర్థికశాస్త్రం/) — PMPM మార్జిన్ సభ్యునివారీ మౌలిక వసతి ఖర్చుపై బతుకుతుంది లేదా చస్తుంది); **LTV** నిలుపుదల ఇంజనీరింగ్ (ప్రతి నిష్క్రమణ పాయింట్ గణిత ఆదాయం — [నిలుపుదల](../నిలుపుదల-మరియు-నిష్క్రమణ/) పత్రపు QALY గణితానికి ఖచ్చితమైన ఆదాయ కవల ఉంది). ఆరోగ్య ఉత్పత్తులకు ప్రత్యేకంగా, యూనిట్-ఆర్థిక డాష్‌బోర్డ్ LTV, CAC పక్కన మూడో పంక్తి మోయాలి: **సేకరించిన వినియోగదారుకు ఆరోగ్య విలువ** (నిలుపుదల-భారిత QALYలు × పరిమితి) — చెల్లింపుదారు, DiGA తరహా మార్కెట్లు రానురాను దానిపై ధర కడుతున్నాయి, వాణిజ్య, క్లినికల్ యూనిట్ ఆర్థికశాస్త్రం విడిపోయే (లాభదాయకం కానీ ఆరోగ్యానికి నిష్క్రియం, లేదా ప్రభావశీలం కానీ నిధులివ్వలేనిది) ఉత్పత్తి ఏ సమస్య ఉందో తెలుసుకోవాలి కాబట్టి.

## పొరపాట్లు

- **ముందస్తు-సమూహ నిష్క్రమణ నుంచి LTV**: నిష్క్రమణ దిగువకు స్థిరపడుతుంది; అలాగే సజీవ-పక్షపాతం — తొలి స్వీకర్తలు విస్తరించిన శ్రోతల కంటే ఎక్కువ నిలుస్తారు. సమూహం పరిణతి చెందిన డేటా వాడండి.
- **ఛానల్‌లపై మిశ్రమ CAC**: పెయిడ్-సోషల్ CAC, వైద్యుడి-రిఫరల్ CAC 10× భిన్నం, విరుద్ధ నిలుపుదల ప్రొఫైల్‌లతో — విభజించండి, లేకపోతే తప్పుదోవ.
- **వినియోగ పరిమితులు లేని PMPM**: అసాధారణంగా నిమగ్నమైన సభ్యులు మార్జిన్‌లను తిరగబెట్టగలరు; సగటు కాక పంపిణీని మోడల్ చేయండి.
- CFO కు **VOI ని ROIగా చూపడం** — యజమాని-శ్రేయస్సు రంగం దశాబ్దం పాటు సంపాదించుకున్న విశ్వసనీయత వైఫల్యం.

## మూలాలు

- Healthtech unit economics primers. <https://smart-it.io/blog/how-to-calculate-unit-economics-for-healthcare-startups/>
- PMPM pricing frameworks for digital health. <https://www.quintupleaim.com/blog/strategic-pricing-for-digital-health-startups-in-value-based-care-per-member-per-month-pmpm-frameworks>
