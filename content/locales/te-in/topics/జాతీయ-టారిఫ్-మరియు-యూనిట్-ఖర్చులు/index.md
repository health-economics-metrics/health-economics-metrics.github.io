# జాతీయ టారిఫ్ మరియు యూనిట్ ఖర్చులు

NHS నియమ-ఆధారిత జాతీయ ధరల జాబితా ప్రకారం కార్యకలాపానికి ప్రొవైడర్‌లకు చెల్లిస్తుంది — చారిత్రకంగా National Tariff / Payment by Results, 1 ఏప్రిల్ 2023న **NHS Payment Scheme (NHSPS)**తో భర్తీ. ధరల వెనుక జాతీయ యూనిట్-ఖర్చు మౌలిక సదుపాయం ఉంది: **National Cost Collection (NCC)**, **PSSRU Unit Costs of Health and Social Care** సంకలనం.

## ఇది ఎందుకు ముఖ్యం

ప్రతి విశ్వసనీయ NHS వ్యాపార కేసు హారాలు ఇవే. "అవుట్‌పేషెంట్ హాజరు £160 విలువ" లేదా "Band 6 నర్స్-గంట £31" అనే వాదన సంఖ్యలు ఈ మౌలిక సదుపాయం నుంచే వస్తాయి — కల్పించినవి కాక అధికారిక సంఖ్యలు వాడడమే స్వతంత్ర మూల్యాంకనాలను పోల్చదగినవిగా, ఆర్థిక బృందాలను సహకారంగా చేస్తుంది. విక్రేతకు టారిఫ్ *ఆదాయ* వైపునూ నిర్వచిస్తుంది: మీ సాఫ్ట్‌వేర్ సాధ్యం చేసే కార్యకలాపం (అదనపు క్లినిక్‌లు, నింపిన పడకలు) స్కీమ్ ధరలతో విలువకట్టబడుతుంది.

## గణితం

```
Tariff price per unit of activity (HRG-coded spell, outpatient attendance)
  = national average unit cost (from NCC) × Market Forces Factor (local adjustment)
  under NHSPS: blended fixed + variable ("aligned payment and incentive") elements

NCC unit cost = trust-reported total cost of an activity type / activity volume
                (built on Patient-Level Information and Costing Systems, PLICS)

PSSRU compendium: ~80 standard unit costs (GP consultation, nurse-hour by band,
ED attendance…) — the default source in UK economic evaluations.
```

## పరిష్కరించిన ఉదాహరణ

మీ సాఫ్ట్‌వేర్ 250 రోజుల పని సంవత్సరంలో Band 6 నర్స్ సమయంలో రోజుకు 1 గంట విడిపిస్తుంది:

```
PSSRU-based Band 6 cost incl. overheads ≈ £31/hour (check current edition)
Capacity value = 250 × £31 = £7,750/nurse/year (non-cash-releasing)
```

ప్రత్యామ్నాయంగా నర్స్ రోజుకు ~£160 స్కీమ్ విలువతో 2 అదనపు అవుట్‌పేషెంట్ ఫాలో-అప్ అపాయింట్‌మెంట్లు నడిపితే: 500 × £160 = **ఏటా £80,000 నిధులున్న కార్యకలాపం** — పునర్వినియోగాన్ని బట్టి కోరిన విలువలో పదిరెట్ల తేడా, అన్నీ అధికారిక యూనిట్ ఖర్చుల నుంచే. హారాలు ప్రచురితం కాబట్టి రెండు వాదనలూ ఆడిట్ చేయదగినవి; అదే అసలు ఉద్దేశం.

## సాఫ్ట్‌వేర్ ఇంజనీరింగ్‌తో సంబంధం

ఇది **అంతర్గత ధరల పుస్తకం** నమూనా. ప్రతి మూల్యాంకనం ఒకే ప్రచురిత యూనిట్ ఖర్చులు వాడడం వల్లే UK ఆరోగ్య ఆర్థికశాస్త్రం పనిచేస్తుంది; ఇంజనీరింగ్ సంస్థలకు సాధారణంగా అది లేదు, కాబట్టి ప్రతి వ్యాపార కేసు ఇంజనీర్-గంట, సంఘటన, విడుదల ఖర్చును తానే కల్పిస్తుంది. ప్లాట్‌ఫారమ్ బృందం సరిగ్గా అలాంటి పుస్తకం ప్రచురించవచ్చు — స్థాయివారీ ఇంజనీర్-గంట పూర్తి ఖర్చు, తీవ్రతవారీ సంఘటనకు, బిల్డ్-నిమిషానికి — అన్ని ప్రతిపాదనల్లో దాని వాడకం తప్పనిసరి చేయవచ్చు. ఛార్జ్‌బ్యాక్/షోబ్యాక్ వ్యవస్థలు టారిఫ్ తెలిసిన వైఫల్య రీతులనూ పునరావృతం చేస్తాయి: సగటు-ఖర్చు ధరలు పరిమాణ ఆటను, స్థిర చెల్లింపులు తక్కువ సరఫరాను నడిపిస్తాయి. NHSPS స్వచ్ఛ కార్యకలాప చెల్లింపు నుంచి మిశ్రమ స్థిర+చర చెల్లింపుకు పరిణామం అంతర్గత ప్లాట్‌ఫారమ్ ధరల ప్రోత్సాహక రూపకల్పనకు ఇరవై ఏళ్ల పాఠాలు.

## పొరపాట్లు

- **పాత సంఖ్యలు**: NCC, PSSRU, NHSPS ధరలు ఏటా నవీకరిస్తాయి — ప్రతి సంఖ్యకూ తేదీ వేయండి.
- **టారిఫ్ ధర ≠ ఖర్చు**: ధరలు సర్దుబాట్లతో జాతీయ సగటులు; మీ స్థానిక ఉపాంత ఖర్చు భిన్నం ([ఉపాంత vs సగటు వ్యయం](../ఉపాంత-vs-సగటు-వ్యయం/) చూడండి).
- అదనపు కార్యకలాపాన్ని నిజంగా అందించి చెల్లింపు పొందే **విధానం లేకుండా టారిఫ్‌తో సామర్థ్యానికి విలువకట్టడం**.

## మూలాలు

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
