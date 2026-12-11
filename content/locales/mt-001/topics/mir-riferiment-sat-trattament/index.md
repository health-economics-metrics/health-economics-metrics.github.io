# Mir-Riferiment sat-Trattament (RTT)

Mir-riferiment sat-trattament huwa ż-żmien li jgħaddi mir-riferiment tat-tabib tal-familja sal-bidu tat-trattament immexxi minn konsulent. Il-Kostituzzjoni tan-NHS tistabbilixxi l-istandard: **92% tal-pazjenti għandhom jibdew it-trattament fi żmien 18-il ġimgħa**. L-RTT hija l-aktar metrika operazzjonali politikament viżibbli fin-NHS Ingliż.

## Għaliex huwa importanti

It-trusts li jitilfu l-miri tal-RTT jiffaċċjaw skrutinju regolatorju, intervent u ħsara lir-reputazzjoni; il-lista ta' stennija nazzjonali hija numru ta' paġna ewlenija. Kull ġimgħa li pazjent jistenna hija saħħa mitlufa (stennija fi stat ta' saħħa agħar — ara l-matematika tal-QALY aktar 'l isfel) u spiss kost miksub (il-kundizzjonijiet jiddeterjoraw; ara [intervent aktar kmieni](../intervent-aktar-kmieni/)). Softwer li jiffranka ħin kullimkien fil-mogħdija mir-riferiment sat-trattament — triaġġ, ħin ta' risposta dijanjostika, kapaċità tal-kliniċi, skedar — jimmitiga direttament il-konsegwenzi operazzjonali u finanzjarji ta' nuqqas li jintlaħaq l-istandard, u għalhekk l-impatt fuq l-RTT huwa linja ta' benefiċċju tal-ewwel klassi fil-każijiet ta' negozju diġitali tan-NHS.

## Il-matematika

```
RTT performance = patients treated within 18 weeks / total treated × 100
Waiting-time health cost per patient = wait duration × (utility_treated − utility_waiting)

Pathway view: RTT = Σ stage durations (referral triage → first appointment →
diagnostics → decision → treatment) — improve the longest queue, not the
busiest stage (see flow-metrics.md).
```

## Eżempju maħdum

Speċjalità tittratta 5,000 pazjent tal-mogħdija fis-sena; stennija medja ta' 24 ġimgħa; utilità waqt l-istennija 0.68 kontra 0.80 ittrattat.

Triaġġ diġitali flimkien ma' protokolli straight-to-test ineħħu 5 ġimgħat ta' stennija pura fil-kju:

```
QALY gain = 5,000 × (5/52) × (0.80 − 0.68) = 57.7 QALYs/year
Monetized at £20,000–£30,000/QALY (see willingness-to-pay-thresholds.md):
  ≈ £1.15M–£1.73M/year of health value
```

— flimkien ma' li t-trust jgħaddi minn ksur għal twettiq tal-istandard ta' 18-il ġimgħa, li għandu valur ta' governanza li l-ebda spreadsheet ma jaqbad bis-sħiħ.

## Rabta mal-inġinerija tas-softwer

L-RTT hija **metrika ta' lead time fuq kju b'ħafna stadji** — il-verżjoni tal-isptar tal-lead time mill-commit sal-produzzjoni (ara [il-metriċi DORA](../il-metriċi-dora/)). Il-metodu ta' titjib huwa identiku: instrumenta kull stadju, sib fejn il-ħin tal-kalendarju jakkumula (kważi dejjem huma handoffs u kjuwijiet, mhux xogħol kliniku), u neħħi l-istati ta' stennija. Rebħiet tipiċi tas-softwer: triaġġ elettroniku li jidderieġi r-riferimenti f'sigħat minflok f'gruppi ta' kull ġimgħa, riżultati dijanjostiċi mibgħuta minflok appuntamenti ta' segwitu, u kriterji awtomatizzati straight-to-test. Agħti valur lit-titjib bil-[kost tad-dewmien](../il-kost-tad-dewmien/) imfisser f'QALYs/ġimgħa.

## Nases komuni

- **Ittejjeb stadju li mhux il-limitazzjoni** — li tnaqqas l-istennija għall-ewwel appuntament waqt li l-kjuwijiet dijanjostiċi jikbru sempliċiment iċaqlaq il-ġabra.
- **Manipulazzjoni**: it-tisfir mill-ġdid tal-mogħdijiet u l-waqfiet tal-arloġġ jistgħu jtejbu l-RTT irrappurtat mingħajr ma jittrattaw lil ħadd aktar kmieni; awditja d-distribuzzjoni sottostanti.
- **Tiddikjara t-titjib kollu tal-mogħdija** għal għodda waħda meta bosta bidliet waslu flimkien — l-attribuzzjoni teħtieġ komparatur.

## Sorsi

- NHS England, RTT waiting times statistics. <https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
