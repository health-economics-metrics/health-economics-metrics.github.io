# Ir-Rata tar-Rikoveru Ripetut

Ir-rata tar-rikoveru ripetut fi 30 jum hija l-perċentwal ta' pazjenti maħruġa li jirritornaw bħala emerġenza fi 30 jum. Hija l-metrika kanonika tas-sistema tas-saħħa għall-*kwalità tal-ħruġ* — u ġġib magħha penali finanzjarji diretti.

## Għaliex huwa importanti

Rikoveru ripetut ifisser li l-ewwel ħruġ ma żammx: ħruġ prematur, handoff falliment tal-mediċini, l-ebda segwitu jew appoġġ soċjali nieqes. Min iħallas jippenalizzah b'mod espliċitu — il-Programm tal-Istati Uniti għat-Tnaqqis tar-Rikoveri Ripetuti jnaqqas sa 3% mill-ħlasijiet Medicare ta' sptar; in-NHS storikament ma ħallasx għal rikoveri ripetuti ta' emerġenza evitabbli fi 30 jum. Għalhekk l-evitar tar-rikoveru ripetut huwa waħda mill-ftit kategoriji ta' benefiċċju li huma *direttament* rilevanti għall-flus ta' fornitur, mhux biss kapaċità.

## Il-matematika

```
Readmission rate = emergency readmissions within 30 days / index discharges × 100

Risk-standardized comparisons adjust for case mix; penalty programmes
compare observed vs expected for like hospitals.

Value of avoidance = avoided readmissions × (cost per readmission spell
                     + penalty exposure per readmission)
```

## Eżempju maħdum

App ta' appoġġ għall-ħruġ tal-insuffiċjenza tal-qalb (segwitu tas-sintomi, allarmi tal-piż, tfakkiriet tal-mediċini, eskalazzjoni lill-infermiera): 2,000 ħruġ fis-sena, rata bażi tar-rikoveru ripetut 18%, il-prova turi 14% bl-app.

```
Avoided readmissions = 2,000 × (0.18 − 0.14) = 80/year
Cost per readmission spell ≈ £3,500 → £280,000/year avoided treatment cost
Plus penalty/non-payment exposure on those spells.
App cost: 2,000 × £60 = £120,000/year

Net ≈ +£160,000/year, before any QALY claim for avoided deterioration.
```

In-numru li għandek tiddefendi huwa l-effett ta' 4 punti perċentwali: irid jiġi minn tqabbil ikkontrollat, għax ir-rati tar-rikoveru ripetut jvarjaw mat-taħlita tal-każijiet u l-istaġun.

## Rabta mal-inġinerija tas-softwer

Ir-rikoveru ripetut huwa r-**rata ta' falliment tal-bidliet** tas-sistema tas-saħħa (ara [il-metriċi DORA](../il-metriċi-dora/)): xogħol li "ġie kkunsinnat" u reġa' lura fi 30 jum. L-analoġiji jmorru fil-fond — biljetti miftuħa mill-ġdid u inċidenti ta' rigressjoni jindikaw "kwalità tal-ħruġ" fqira (verifika dgħajfa, għeluq prematur, dokumenti ta' handoff nieqsa); il-kontabilità stil penali (it-tim li jsewwi jħallas, mhux it-tim li jirċievi) tbiddel l-imġiba; u ż-żewġ oqsma tgħallmu l-istess lezzjoni, li li timbotta l-fluss mhux ipproċessat (ħruġ aktar mgħaġġel, kunsinna aktar mgħaġġla) mingħajr ma tinvesti fil-handoff sempliċiment tikkonverti kjuwijiet viżibbli f'xogħol mill-ġdid inviżibbli. "Rata ta' ftuħ mill-ġdid fi 30 jum" tappartjeni f'kull dashboard ta' tim li jiċċelebra ċ-ċiklu taż-żmien.

## Nases komuni

- **Manipulazzjoni bl-ittikkettar mill-ġdid**: rikoveri ripetuti kkodifikati bħala residenzi ta' osservazzjoni jew kundizzjonijiet ġodda; awditja d-definizzjoni.
- **Kawżi kollha kontra kawżi relatati**: kawżi kollha fi 30 jum tinkludi avvenimenti verament mhux relatati; il-penali ġeneralment jużaw kawżi kollha preċiżament għax "relatati" jistgħu jiġu manipulati.
- **Għama għat-taħlita tal-każijiet**: sptar li jservi popolazzjonijiet aktar morda u ifqar jerġa' jirċievi aktar għal raġunijiet li l-ebda app ma ssewwihom — aġġusta għar-riskju qabel tqabbel.

## Sorsi

- CMS, Hospital Readmissions Reduction Program. <https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps/hospital-readmissions-reduction-program-hrrp>
- NHS Digital, emergency readmissions statistics. <https://digital.nhs.uk/data-and-information/publications/statistical/compendium-emergency-readmissions>
