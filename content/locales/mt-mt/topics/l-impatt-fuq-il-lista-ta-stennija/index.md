# L-Impatt fuq il-Lista ta' Stennija

L-impatt fuq il-lista ta' stennija jikkonverti l-kapaċità klinika ffrankata f'pazjenti mneħħija mil-lista ta' stennija (jew imċaqalqa aktar malajr minnha). Il-konverżjoni ta' sigħat iffrankati f'ħinijiet żejda tal-klinika tnaqqas direttament id-daqs tal-lista ta' stennija ta' trust — l-aktar mod tanġibbli biex turi lil sistema tas-saħħa għal *xiex* tkun il-kapaċità maħlula.

## Għaliex huwa importanti

Il-lista ta' stennija elettiva hija l-isfida definenti tan-NHS wara l-pandemija (id-daqs tagħha huwa metrika politika nazzjonali), u kull trust imexxi programm ta' rkupru elettiv kontriha. Każ ta' negozju li jgħid "jiffranka 2,000 siegħa ta' infermiera" huwa astratt; wieħed li jgħid "joħloq 4,000 ħin ta' appuntament addizzjonali, jara 3,800 pazjent li qed jistennew, jaqta' l-lista tal-ispeċjalità b'9%" huwa storja li Chief Operating Officer jista' jieħu lill-bord tiegħu. L-impatt fuq il-lista ta' stennija huwa l-*unità tal-kont* naturali għall-[kapaċità li ma tinħelsx bħala flus](../iffrankar-li-jħoll-il-flus-kontra-dak-li-ma-jħollhomx/).

## Il-matematika

```
Extra slots        = hours released / slot duration × utilization
Patients seen      = extra slots × (1 − DNA rate)
List reduction     = patients seen − induced new demand
Waiting-time gain  = queueing improvement from higher service rate
                     (for stable queues, cutting the backlog N by ΔN at
                     service rate μ pulls everyone forward ~ΔN/μ)
```

Il-valur tas-saħħa ta' stennija aktar qasira: il-pazjenti jqattgħu anqas ġimgħat fl-istat ta' utilità aktar baxx qabel it-trattament — l-aritmetika tal-QALY f'[mir-riferiment sat-trattament](../mir-riferiment-sat-trattament/).

## Eżempju maħdum

Softwer ta' dokumentazzjoni ambjentali jiffranka lil kull waħda minn 20 infermiera tal-klinika 45 minuta kuljum. Fuq 250 jum: 20 × 0.75 × 250 = 3,750 siegħa fis-sena.

```
Slots (30 min, 85% usable) = 3,750 / 0.5 × 0.85 = 6,375 slots
Patients seen (7% DNA)     = 6,375 × 0.93       ≈ 5,929/year
```

Għal speċjalità b'lista ta' 12,000 pazjent u 24,000 appuntament fis-sena ta' kapaċità mqabbla mad-domanda, ~5,900 appuntament addizzjonali jaqtgħu l-istennija medja b'madwar kwart — jmexxu lit-trust materjalment lejn l-istandard ta' 18-il ġimgħa mingħajr ma jimpjegaw. B'~£160 valur tal-iskema għal kull attendenza l-attività tiswa ~£949,000 fis-sena (ara [it-tariffa nazzjonali u l-kostijiet unitarji](../it-tariffa-nazzjonali-u-l-kostijiet-unitarji/)) — iżda ippreżenta l-qafas tal-*lista ta' stennija* l-ewwel; huwa dak li s-sistema titmexxa fuqu.

## Rabta mal-inġinerija tas-softwer

Lista ta' stennija hija backlog, u l-ekonomija tat-tnaqqis tal-backlog titrasferixxi fiż-żewġ direzzjonijiet. Mis-saħħa għas-softwer: agħti valur lit-tnaqqis tal-backlog skont kemm *l-utenti* jistennew għall-valur, mhux skont l-oġġetti magħluqa ([kost tad-dewmien](../il-kost-tad-dewmien/) għal kull oġġett fil-kju). Mis-softwer għas-saħħa: il-Liġi ta' Little tgħid li l-lista tiċkien biss jekk ir-rata tas-servizz taqbeż ir-rata tal-wasla — gwadanji ta' kapaċità assorbiti minn riferimenti li qed jiżdiedu jħallu l-istennija l-istess, għalhekk immudella l-wasliet ukoll. U fiż-żewġ oqsma, ippreżiedi skont il-valur peżat bis-severità (kategoriji ta' urġenza klinika ↔ [modifikaturi tas-severità](../in-nuqqas-ta-qaly-u-l-modifikaturi-tas-severità/)), mhux l-ewwel li daħal l-ewwel li joħroġ.

## Nases komuni

- **Ħinijiet ≠ pazjenti**: tinsa r-rati DNA u l-frammenti ta' ħin maħlul li ma jistgħux jintużaw.
- **Domanda indotta**: kapaċità żejda viżibbli tattira riferimenti; l-impatt nett fuq il-lista huwa iżgħar mill-gross.
- **Tiddikjara flus**: l-impatt fuq il-lista ta' stennija huwa valur ta' kapaċità; il-pretensjoni ta' flus (outsourcing evitat tax-xogħol tal-backlog) hija linja differenti — ara [il-kostijiet ta' outsourcing li jistgħu jiġu evitati](../il-kostijiet-ta-outsourcing-li-jistgħu-jiġu-evitati/).

## Sorsi

- NHS England, RTT waiting times statistics. <https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
