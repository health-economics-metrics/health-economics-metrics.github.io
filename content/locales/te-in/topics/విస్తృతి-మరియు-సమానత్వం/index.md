# విస్తృతి మరియు సమానత్వం

RE-AIM — Reach, Effectiveness, Adoption, Implementation, Maintenance (విస్తృతి, ప్రభావశీలత, స్వీకరణ, అమలు, నిర్వహణ) — జోక్యం *జనాభా* ప్రభావాన్ని తీర్పు ఇచ్చే ప్రామాణిక చట్రం. దాని కేంద్ర గణితం: **ప్రజారోగ్య ప్రభావం ≈ విస్తృతి × ప్రభావశీలత**. డిజిటల్ టూల్స్ సమానత్వ పరిమాణం జతచేస్తాయి: డిజిటల్ విభజన వల్ల విస్తృతి క్రమబద్ధంగా అసమానం; డిజిటల్-ముందు అందజేత అది పూడ్చాలనుకునే ఆరోగ్య అంతరాలనే విస్తరించగలదు.

## ఇది ఎందుకు ముఖ్యం

mHealth కు RE-AIM వర్తింపజేసే క్రమబద్ధ సమీక్షలు స్థిరమైన ముద్ర కనుగొంటాయి: బలమైన Reach, Adoption; **బలహీన Effectiveness, Maintenance** — యాప్‌లు సులభంగా వ్యాపించి వేగంగా మసకబారతాయి. జాతీయ ఆరోగ్య సేవకు, వినియోగదారువారీగా ఆకట్టుకునే ఉత్పత్తి పేలవ జనాభా పెట్టుబడి కావచ్చు, విలోమంగానూ: లక్షలమందికి చేరే మోస్తరు ప్రభావశీల టూల్ వేలమందికి చేరే అద్భుతదానికంటే ఎక్కువ ఉత్పత్తి చేయగలదు ([HALE](../ఆరోగ్య-సర్దిన-ఆయుర్దాయం/) గణితం చూడండి). సమానత్వం పక్క పరిమితి కాదు, విలువ చోదకం: డిజిటల్ మినహాయింపు వయసు, లేమి, వైకల్యం, భాషను అనుసరిస్తుంది — సరిగ్గా అత్యంత చికిత్స చేయదగిన భారం మోసే జనాభాలు — కాబట్టి ఉపాంతంగా మినహాయించబడిన వినియోగదారుకు తరచూ *సగటు పైన* సంభావ్య ప్రయోజనం. సామాజిక-ఆర్థిక-సంబంధిత ఆరోగ్య అసమానతకు అధికారిక గణాంక కొలతకు [కేంద్రీకరణ సూచిక](../కేంద్రీకరణ-సూచిక/) చూడండి.

## గణితం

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

## పరిష్కరించిన ఉదాహరణ

డిజిటల్ మధుమేహ-నివారణ కార్యక్రమం, రెండు విధాల నివేదించబడింది:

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

## సాఫ్ట్‌వేర్ ఇంజనీరింగ్‌తో సంబంధం

విస్తృతి గణనీయంగా ఒక ఇంజనీరింగ్ కళాఖండం: పరికర, OS కనీస అవసరాలు, బ్యాండ్‌విడ్త్ ఊహలు, భాషా మద్దతు, ప్రాప్యత అనుగుణత (WCAG), గుర్తింపు-ధ్రువీకరణ అడ్డంకులు, యాప్-స్టోర్-మాత్రమే పంపిణీ — ప్రతిదీ హారం నుంచి జనాభాలను చెక్కేస్తుంది, సాధారణంగా అదృశ్యంగా, ఎందుకంటే మినహాయించబడినవారు అనలిటిక్స్‌లో ఎన్నడూ కనబడరు. సమానత్వాన్ని కదిలించే ఇంజనీరింగ్ ఆచరణలు: *హారాన్ని* కొలవండి (వినియోగదారులనే కాక అర్హ జనాభాను పరికరీకరించండి); పాత పరికరాలు, పేలవ కనెక్టివిటీకి పనితీరు బడ్జెట్ పెట్టండి; సహాయ-డిజిటల్ మార్గాలను (ఫోన్, SMS, కియోస్క్) సిగ్గు ఛానల్‌లుగా కాక ప్రథమ-శ్రేణి ప్రవాహాలుగా విడుదల చేయండి; ప్రతి డాష్‌బోర్డ్ కొలమానాన్ని సమానత్వ పరిమాణాలతో స్తరీకరించండి — స్తరీకరించని సగటులోనే అసమానత దాగుతుంది ([GDS స్వీకరణ](../gds-సేవా-కొలమానాలు/) అదే హెచ్చరిక మోస్తుంది).

## పొరపాట్లు

- **పూర్తిచేసినవారిపై ప్రభావశీలత నివేదించి, జనాభాలపై ప్రభావం కోరడం** — విస్తృతి పదాలు నిశ్శబ్దంగా వదిలేయబడతాయి.
- **సమానత్వాన్ని రూపకల్పన ఇన్‌పుట్ బదులు తర్వాతి ఆడిట్‌గా**; విస్తృతిని వెనుకనుంచి అమర్చడం దానికోసం రూపొందించడం కంటే చాలా ఖరీదు.
- **నిర్వహణ మతిమరుపు**: RE-AIM లో mHealth అత్యంత బలహీన పరిమాణం — రుజువు కాల పరిధి దాటిన ప్రభావ వాదనలు.
- మినహాయించిన వినియోగదారులు, ముందువరుస సిబ్బందిపై ఖర్చులు మళ్లించే **డిజిటల్-మాత్రమే ఛానల్ ఆదాలు** ([GDS సేవా కొలమానాలు](../gds-సేవా-కొలమానాలు/) చూడండి).

## మూలాలు

- RE-AIM framework. <https://re-aim.org/>
- RE-AIM systematic reviews of mHealth. <https://pmc.ncbi.nlm.nih.gov/articles/PMC12358350/>
- CDC, PRISM/RE-AIM for equity planning. <https://www.cdc.gov/pcd/issues/2018/17_0271.htm>
