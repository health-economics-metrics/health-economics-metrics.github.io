# Il-Kostijiet ta' Outsourcing li Jistgħu Jiġu Evitati

Meta trust ma jistax jilħaq il-miri b'kapaċità interna, jixtri kapaċità b'rati primjum: overtime ta' tmiem il-ġimgħa għall-persunal tiegħu, jew outsourcing ta' proċeduri lil fornituri privati. Il-valur ekonomiku ta' softwer li jeħles kapaċità jinkludi l-**kost evitabbli ta' dak ix-xogħol b'rata primjum**.

## Għaliex huwa importanti

Taħt pressjoni ta' rkupru elettiv, it-trusts rutinarjament iħallsu prezzijiet spot tas-settur privat (spiss 1.2–1.5× il-prezz tal-iskema tan-NHS) jew rati primjum ta' inizjattiva tal-lista ta' stennija lill-konsulenti tagħhom stess għal listi ta' tmiem il-ġimgħa. Għall-kuntrarju ta' pretensjonijiet ordinarji ta' kapaċità, l-outsourcing evitat huwa **maħlul bħala flus**: il-fattura lill-fornitur privat verament ma tinħariġx. Dan jagħmilha waħda mill-aktar linji ta' benefiċċju b'saħħithom disponibbli għal softwer li jżid il-fluss intern — u waħda mill-aktar faċli biex tiġi ppruvata, għax l-infiq fuq l-outsourcing diġà huwa linja viżibbli fil-baġit.

## Il-matematika

```
Avoidable outsourcing cost = activity moved in-house × (outsourced unit price
                             − internal marginal cost per case)

Internal marginal cost: consumables + variable staffing for the extra activity
— the fixed estate is already paid for (see marginal-vs-average-cost.md).
```

Il-pretensjoni teħtieġ li l-kapaċità interna maħlula verament tassorbi l-attività: sessjonijiet tat-teatru, sodod u persunal iridu jkunu kollha disponibbli (il-limitazzjoni vinkolanti tiggverna — it-teorija tal-limitazzjonijiet mill-ġdid).

## Eżempju maħdum

Trust jagħmel outsourcing ta' 800 proċedura tal-katarretta fis-sena b'£900 kull waħda: £720,000 fis-sena ta' infiq estern, kontra prezz tal-iskema ~£750.

Softwer tal-iskedar tat-teatru (ottimizzazzjoni tal-lista, mili tal-vojt mill-kanċellazzjonijiet, segwitu tal-ħin tat-tibdil) jgħolli l-użu intern tat-teatru biżżejjed biex iġib lura 500 proċedura:

```
Internal marginal cost per case ≈ £350 (consumables + sessional staffing)
Saving = 500 × (900 − 350) = £275,000/year — cash-releasing
Remaining outsourcing: 300 × £900 = £270,000 (was £720,000)
```

Kost tas-softwer £90,000 fis-sena → nett ≈ **+£185,000 fis-sena fi flus li jistgħu jiġu ddepożitati**, flimkien mal-benefiċċji ta' kwalità interna u taħriġ minn li x-xogħol jinżamm in-house.

## Rabta mal-inġinerija tas-softwer

L-analoġija diretta hija l-**primjum tal-kuntratturi u l-konsulenza**: meta l-kapaċità interna tal-inġinerija ma tistax tilħaq l-impenji, l-organizzazzjonijiet jixtru kapaċità esterna b'1.5–3× ir-rati interni mgħobbija. L-investimenti fil-pjattaforma u l-produttività li jżidu l-fluss intern għandhom jiddikjaraw infiq evitat fuq il-kuntratturi eżattament kif hawn fuq — rata ta' kuljum esterna nieqes il-kost marġinali intern, multiplikata bix-xogħol li jerġa' jinġieb lura — għax hija waħda mill-ftit linji verament maħlula bħala flus f'każ ta' negozju tal-produttività tal-iżviluppatur. L-istess twissija tapplika: il-kapaċità interna trid verament teżisti u tiġi skedata fuq ix-xogħol li reġa' nġieb, jew il-pretensjoni hija fantasija.

## Nases komuni

- **Tiddikjara l-ġbir lura mingħajr il-katina sħiħa tal-kapaċità** — kirurgi meħlusa iżda l-ebda slots tat-teatru (jew inġiniera meħlusa iżda l-ebda bandwidth tal-immaniġġjar tal-prodott) ma jġibu lura xejn.
- **Tqabbel il-prezz tal-outsourcing mal-kost medju intern** minflok mal-marġinali — jissottovaluta l-iffrankar, b'mod stramb; il-kostijiet fissi jimxu f'kull każ.
- **Asimmetrija ta' kwalità/kumplessità**: il-każijiet outsourced spiss huma dawk sempliċi; li ġġibhom lura jbiddel it-taħlita interna tal-każijiet u l-kostijiet unitarji.

## Sorsi

- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
