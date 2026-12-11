# Il-Kost tad-Dewmien (CoD)

Il-Kost tad-Dewmien huwa l-valur ekonomiku mitluf għal kull unità ta' żmien li funzjoni, prodott jew servizz *ma* jiġix ikkunsinnat. Huwa l-aktar pont b'saħħtu wieħed bejn il-metriċi tal-kunsinna tas-softwer u l-ekonomija tas-saħħa: jikkonverti "bgħatna tard" f'munita — jew f'QALYs.

## Għaliex huwa importanti

Ir-regola ta' Reinertsen: "Jekk tikkwantifika ħaġa waħda biss, ikkwantifika l-Kost tad-Dewmien." Il-biċċa l-kbira tal-organizzazzjonijiet jafu kemm jiswa proġett iżda mhux kemm jiswa xahar ta' dewmien, għalhekk jottimizzaw baġits filwaqt li jinfirxu valur tal-ħin. Għal softwer tal-kura tas-saħħa l-imħatra hija litterali: kull ġimgħa li titjib fil-mogħdija jittardja, il-pazjenti jistennew aktar fi stati ta' saħħa agħar. Is-CoD huwa l-aktar qafas matematiku b'saħħtu biex tippreżenta lill-partijiet interessati tan-NHS għax jagħti prezz lill-*assenza* tas-softwer tiegħek.

## Il-matematika

```
CoD = benefit per unit time forgone while undelivered   (£/week or QALYs/week)

Total delay loss = CoD × delay duration

For prioritization, see wsjf-and-cd3.md: CD3 = CoD / duration.
```

Għal softwer kliniku, iddenomina f'saħħa kif ukoll fi flus:

```
CoD_health = patients affected per week × QALY gain per patient
CoD_money  = CoD_health × λ (willingness-to-pay threshold, £20k–30k/QALY)
             + operational savings per week forgone
```

## Eżempju maħdum

**Operazzjonali**: is-softwer jiffranka £200 għal kull pazjent fuq mogħdija; trust jipproċessa 50 pazjent bħal dawn fil-ġimgħa.

```
CoD = 200 × 50 = £10,000/week
A 10-week procurement delay costs 200 × 50 × 10 = £100,000 in avoidable waste.
```

**Kliniku**: titjib fit-triaġġ ineħħi 5 ġimgħat ta' stennija (utilità 0.68 → 0.80 aktar kmieni) għal 100 pazjent fil-ġimgħa:

```
QALY gain per patient = (5/52) × 0.12 ≈ 0.0115
CoD_health = 100 × 0.0115 = 1.15 QALYs/week
CoD_money  = 1.15 × £20,000 ≈ £23,000/week of health value
```

Dewmien tal-implimentazzjoni ta' 6 xhur "jiswa" ~30 QALY — l-argument li jerġa' jifframmja dewmien fil-go-live tal-IT bħala avveniment kliniku. (Punt ta' referenza għall-iskala: l-analiżi famuża ta' Black Swan Farming tal-Maersk sabet funzjonijiet waħdiena b'CoD ≈ $200k fil-ġimgħa li kienu stennew 38 ġimgħa.)

## Rabta mal-inġinerija tas-softwer

Is-CoD huwa l-metrika li tagħmel [il-lead time DORA](../il-metriċi-dora/) u [l-effiċjenza tal-fluss](../il-metriċi-tal-fluss/) leġibbli finanzjarjament: lead time × CoD = flus (jew saħħa) maħruqa fil-kjuwijiet. Użi:

- **Prijoritizzazzjoni**: ikklassifika x-xogħol skont CoD/tul ([WSJF/CD3](../wsjf-u-cd3/)) minflok skont min jgħajjat l-aktar.
- **Ekonomija tal-proċess**: ritmu ta' rilaxx ta' ġimagħtejn għandu kost ta' dewmien mistenni ta' ~ġimgħa × CoD għal kull funzjoni meta mqabbel ma' kunsinna kontinwa — agħti prezz lill-grupp.
- **Akkwist**: iċ-ċikli tal-akkwist tan-NHS ta' 6–18-il xahar għandhom CoD; li turih ibiddel il-konversazzjonijiet dwar l-urġenza (ara [l-analiżi tal-impatt fuq il-baġit](../l-analiżi-tal-impatt-fuq-il-baġit/) għall-kontroparti tal-affordabbiltà).

## Nases komuni

- **Tassumi CoD lineari**: xi xogħol għandu valur f'forma ta' skadenza (dati regolatorji — CoD infinit wara d-data, żero qabel) jew valur li jonqos (twieqi ta' min jidħol l-ewwel). Ikklassifika l-profil tal-urġenza qabel timmultiplika.
- **CoD fuq outputs li ħadd ma jrid**: id-dewmien jiswa biss jekk il-ħaġa għandha valur; żibel imdewweb huwa b'xejn.
- **Għadd doppju tad-dewmien u d-diskontar**: [id-diskontar](../id-diskontar-u-l-preferenza-taż-żmien/) diġà jagħti prezz liż-żmien fuq orizzonti ta' bosta snin; is-CoD hija l-verżjoni operazzjonali fi ħdan l-orizzont. Uża s-CoD għal ġimgħat/xhur, il-bidla fl-NPV għal snin.

## Sorsi

- Reinertsen DG, *The Principles of Product Development Flow*.
- Black Swan Farming, Cost of Delay. <https://blackswanfarming.com/cost-of-delay/>
- Cost of delay overview. <https://en.wikipedia.org/wiki/Cost_of_delay>
