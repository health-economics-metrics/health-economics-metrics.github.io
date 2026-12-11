# SPACE మరియు DevEx

SPACE (Satisfaction &amp; well-being, Performance, Activity, Communication &amp; collaboration, Efficiency &amp; flow — సంతృప్తి, శ్రేయస్సు; పనితీరు; కార్యకలాపం; సంప్రదింపు, సహకారం; సామర్థ్యం, ప్రవాహం), DevEx (ఫీడ్‌బ్యాక్ లూప్‌లు, అభిజ్ఞా భారం, ఫ్లో స్థితి) డెవలపర్ ఉత్పాదకతను **బహుళ-పరిమాణంగా** కొలిచే చట్రాలు — ఏ ఒక్క కొలమానమూ వాస్తవాన్ని ఎదుర్కొని బతకదనే ఆవిష్కరణకు రంగం ఇచ్చిన సమాధానం.

## ఇది ఎందుకు ముఖ్యం

ఆరోగ్య ఫలిత పరిశోధన దశాబ్దాల ముందే నేర్చుకున్న కష్టపాఠాన్నే రెండు చట్రాలూ మోస్తాయి: ఒక సంఖ్య (కోడ్ పంక్తులు; రక్తపోటు) బహుళ-పరిమాణ వాస్తవాన్ని తప్పుగా చూపుతుంది; దాన్ని ఆప్టిమైజ్ చేస్తే మెరుగుదల కాక ఆట వస్తుంది. SPACE కనీసం మూడు పరిమాణాల కొలమానాలను కలపాలని, టెలిమెట్రీని స్వీయ-నివేదికతో మిళితం చేయాలని నిర్దేశిస్తుంది — ఏ సూచికనైనా లెక్కించే ముందు [EQ-5D](../eq-5d/) ఐదు పరిమాణాలను ప్రొఫైల్ చేయడం, వైద్య కొలతల పక్కన [PROMలు](../రోగి-నివేదిత-ఫలితాలు/) ఎందుకు ఉంటాయో — నిర్మాణపరంగా అదే. సంతృప్తి/శ్రేయస్సు అలంకారం కూడా కాదు: అది [సిబ్బంది నిలుపుదల](../సిబ్బంది-నిలుపుదల/) ఆర్థికశాస్త్రాన్ని పోషిస్తుంది, అక్కడ నిష్క్రమణకు పూర్తి జీతపు నెలల్లో ధర కడతారు.

## గణితం

ఏ చట్రమూ సూత్రం కాదు; రెండూ కొలత రూపకల్పనలు:

```
SPACE rule: ≥ 3 dimensions, ≥ 1 perceptual (survey) + ≥ 1 system (telemetry) metric

DevEx dimensions and example pairings:
  feedback loops  → CI duration (telemetry) + "waiting feels slow" (survey)
  cognitive load  → docs findability, onboarding time + perceived effort
  flow state      → meeting/interrupt density + self-reported focus

Derived indices (e.g., DX's DXI) map survey composites to time:
vendor claim ≈ 13 min/dev/week per index point — treat as a vendor
benchmark to validate locally, not a constant of nature.
```

## పరిష్కరించిన ఉదాహరణ

ఒక ప్లాట్‌ఫారమ్ బృందం 300 మంది డెవలపర్‌లకు DevEx పెట్టుబడిని (CI వేగవంతం + డాక్స్ పునరుద్ధరణ) సమర్థిస్తుంది:

```
Baseline: CI p75 = 28 min; survey "I lose focus waiting for builds": 62% agree
After:    CI p75 = 9 min;  agreement 24%

Time reclaimed (telemetry): 6 builds/day × 19 min × 0.4 usable = ~45 min/day/dev
Capacity value: 300 × 0.75h × 220d × £60/h ≈ £2.97M/year (non-cash-releasing —
see cash-releasing-vs-non-cash-releasing.md; the 0.4 usability factor is the
fragmentation discount from practitioner-time.md)
Perceptual corroboration is what makes the telemetry claim credible — either
alone is gameable; together they triangulate.
```

## సాఫ్ట్‌వేర్ ఇంజనీరింగ్‌తో సంబంధం

ఈ పత్రమే *సాఫ్ట్‌వేర్ వైపు*; బదిలీ ఆరోగ్య ఆర్థికశాస్త్రం వైపు సాగుతుంది. "నాణ్యత-సర్దిన ఇంజనీర్ సంవత్సరం" — ప్రామాణిక అనుభవ సూచికతో భారం వేసిన సమయం — ఇంజనీరింగ్ సామర్థ్యానికి వర్తించిన [QALY](../నాణ్యత-సర్దిన-జీవిత-సంవత్సరం/) నిర్మాణం; QALY నియమాలూ దానికి వారసత్వం: ధ్రువీకరించిన సాధనం నుంచి భారాలు (స్థిరమైన సర్వే, ప్రచురిత స్కోరింగ్), పోలికకు *ముందే* రాబట్టినవి, ఇష్టమైన టూల్‌ను పొగడడానికి ఎన్నడూ సర్దనివి. [SF-6D vs EQ-5D](../eq-5d/) పాఠమూ వర్తిస్తుంది: వేర్వేరు సాధనాలు క్రమబద్ధంగా భిన్న సంఖ్యలు ఇస్తాయి, కాబట్టి విక్రేతల సాధనాల మధ్య DevEx సూచికలను ఎన్నడూ పోల్చవద్దు.

## పొరపాట్లు

- **ఏక-కొలమాన కుదింపు**: SPACE ను ఒకే స్కోర్‌కు కుదించే డాష్‌బోర్డ్‌లు చట్రం నివారించడానికి ఉన్న సమస్యనే తిరిగి సృష్టిస్తాయి.
- **కార్యకలాప కొలమానాలు ఫలితాలుగా**: కమిట్‌లు, PRలు, స్టోరీ పాయింట్‌లు Activity — SPACE అత్యంత ఆడదగినదని స్పష్టంగా హెచ్చరించే పరిమాణం (ఆరోగ్య సారూప్యం: కోలుకోవడాలు కాక శస్త్రచికిత్సలు లెక్కించడం).
- **సర్వే అలసట, Hawthorne ప్రభావాలు**: వారపు విచారణ కంటే త్రైమాసిక తేలికపాటి సాధనాలు మేలు.
- **బృందాలను పోల్చడం**: కేస్-మిక్స్ సర్దుబాటు లేని ఆసుపత్రి లీగ్ పట్టికల్లా — సందర్భ తేడాలు (రంగం, లెగసీ భారం, ఆన్-కాల్) ఆధిపత్యం చూపుతాయి.

## మూలాలు

- Forsgren N, et al. "The SPACE of Developer Productivity." ACM Queue 2021. <https://queue.acm.org/detail.cfm?id=3454124>
- Noda A, Forsgren N, Storey MA, Greiler M. "DevEx: What Actually Drives Productivity." ACM Queue 2023. <https://queue.acm.org/detail.cfm?id=3595878>
