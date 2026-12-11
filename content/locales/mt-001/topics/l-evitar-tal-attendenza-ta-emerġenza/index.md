# L-Evitar tal-Attendenza ta' Emerġenza

L-evitar tal-attendenza ta' emerġenza jgħodd iż-żjarat fl-ED (A&amp;E) u r-rikoveri ta' emerġenza evitati permezz ta' intervent aktar kmieni — apps tat-triaġġ, monitoraġġ mill-bogħod, swali virtwali, direzzjoni mill-ġdid tal-kura urġenti. Jikkonverti "qbadnieh aktar kmieni" f'pretensjoni bil-kost.

## Għaliex huwa importanti

Il-kura ta' emerġenza hija l-aktar ambjent rutinali għali fis-sistema (il-kostijiet unitarji tal-attendenza fl-ED fil-medda £250–£400 skont iċ-ċifri tan-National Cost Collection / PSSRU; rikoveru ta' emerġenza huwa eluf), u l-affollament fl-ED jikkaskata fi dewmien tal-ambulanzi u elettivi kkanċellati. Kull ħaġa li ssolvi d-domanda aktar kmieni b'mod sikur — parir dwar il-kura personali, kura primarja fl-istess jum, risposta tal-komunità — tixtri kapaċità lis-sistema fl-aktar punt imġebbed tagħha. Din hija l-linja ta' benefiċċju standard għall-verifikaturi tas-sintomi, is-servizzi ta' triaġġ stil 111, u [il-monitoraġġ tal-pazjent mill-bogħod](../l-ekonomija-tal-monitoraġġ-tal-pazjent-mill-bogħod/).

## Il-matematika

```
Avoided attendances = population × (baseline rate − intervention rate)
Gross saving        = avoided attendances × unit cost per attendance
                      (+ avoided admissions × admission cost, counted separately)

Net saving          = gross saving − intervention cost − cost of new pathway usage
                      (redirected demand isn't free: a 111 call, a GP slot,
                       a virtual-ward day all have unit costs)
```

Il-pretensjoni kawżali teħtieġ komparatur: ir-rati tal-attendenza għandhom tendenzi u jvarjaw staġjonalment, għalhekk qabel/wara waħdu ma jipprova xejn.

## Eżempju maħdum

Servizz ta' monitoraġġ mill-bogħod għall-COPD għal 3,000 pazjent f'riskju għoli. Evalwazzjoni b'kontroll imqabbel turi li l-attendenza fl-ED relatata ma' aggravament tinżel minn 0.9 għal 0.7 għal kull pazjent-sena, u r-rikoveri ta' emerġenza minn 0.5 għal 0.42.

```
Avoided attendances = 3,000 × 0.2  = 600 × £300   = £180,000
Avoided admissions  = 3,000 × 0.08 = 240 × £3,800 = £912,000
Gross                                              £1,092,000/year

Costs: monitoring service £600,000; extra community-nurse responses £150,000
Net ≈ +£342,000/year — plus the QALY gains of exacerbations treated earlier.
```

Innota li l-linja tar-rikoveri tiddomina: l-evitar tal-attendenza waħdu rarament iħallas għal servizz ta' monitoraġġ; l-evitar tar-*rikoveri* huwa fejn jinsabu l-flus.

## Rabta mal-inġinerija tas-softwer

Din hija l-**ekonomija tal-evitar tal-inċidenti**. Il-valur tal-osservabbiltà, id-deployments canary u s-sistemi ta' twissija bikrija huwa "attendenzi ta' emerġenza" evitati — pages, war rooms, sev-1s — kull wieħed b'kost mgħobbi (sigħat tal-inġiniera × rata + impatt fuq il-klijenti). Japplikaw l-istess regoli ta' mudellar: naqqas il-kost tal-mogħdija l-ġdida aktar kmieni (it-triaġġ tal-allarmi mhux b'xejn), oqgħod attent mis-sostituzzjoni (allarmi li joħolqu xogħol mingħajr ma jipprevjenu inċidenti huma ansjetà dwar is-saħħa, mhux saħħa), u pprova l-kontrofattwali b'kontroll (ir-rati ta' inċidenti tat-timijiet għandhom tendenzi u jirritornaw lejn il-medja, eżattament bħall-attendenza fl-ED).

## Nases komuni

- **Rigressjoni lejn il-medja**: koorti b'riskju għoli magħżula f'sena ħażina titjieb mingħajr trattament; huma essenzjali kontrolli mqabbla jew disinni stepped-wedge.
- **Domanda indotta mill-provvista**: triaġġ diġitali faċli jista' *jżid* il-kuntatti totali (limitu aktar baxx biex tfittex għajnuna) filwaqt li jnaqqas is-sehem tal-ED — għodd il-kost totali tas-sistema.
- **Tivvaluta l-attendenzi bil-kost medju** meta l-kostijiet fissi tal-ED ma jinżlux — ara [il-kost marġinali kontra l-medju](../il-kost-marġinali-kontra-l-kost-medju/).

## Sorsi

- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
