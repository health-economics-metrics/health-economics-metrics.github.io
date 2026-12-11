# In-Nuqqas ta' QALY u l-Modifikaturi tas-Severità

In-nuqqas ta' QALY ikejjel kemm saħħa futura marda tieħu mill-pazjenti meta mqabbla mal-popolazzjoni ġenerali. NICE jużah biex japplika **modifikaturi tas-severità**: iktar ma tkun marida l-popolazzjoni, iktar kull QALY miksuba tiswa — sa 1.7× il-limitu standard.

## Għaliex huwa importanti

Mill-manwal ta' NICE tal-2022, is-severità hija multiplikatur espliċitu fuq il-valur tal-gwadanji tas-saħħa, li ħa post il-primjum antik tat-tmiem il-ħajja. Teknoloġija għal kundizzjoni severa tiġi ġġudikata kontra limitu effettiv sa ~£51,000/QALY minflok £30,000. Jekk is-softwer tiegħek iservi popolazzjoni affettwata serjament (insuffiċjenza avvanzata tal-qalb, mard mentali serju), il-modifikatur tas-severità jista' jkun id-differenza bejn każ ekonomiku li jista' jiġi ffinanzjat u wieħed li ma jistax — u għandek bżonn il-matematika tan-nuqqas biex tiddikjarah.

## Il-matematika

Żewġ miżuri, ikkalkulati fuq il-ħajja li fadal bl-istandard attwali ta' kura:

```
Absolute shortfall     = QALYs_general_population − QALYs_with_condition
Proportional shortfall = Absolute shortfall / QALYs_general_population
```

Il-piżijiet ta' NICE 2022 (tapplika l-miżura li tagħti l-piż ogħla):

```
Weight ×1.0: absolute < 12 and proportional < 0.85
Weight ×1.2: absolute ≥ 12 or proportional ≥ 0.85
Weight ×1.7: absolute ≥ 18 or proportional ≥ 0.95
```

Il-piż jimmultiplika ΔE (jew b'mod ekwivalenti l-limitu): λ effettiv isir £24k–£36k b'×1.2 u £34k–£51k b'×1.7.

## Eżempju maħdum

Pazjenti b'kundizzjoni aggressiva, età medja 60. Il-popolazzjoni ġenerali ta' 60 tistenna 14.2 QALYs diskontati; bil-kundizzjoni bil-kura attwali, 2.1.

```
Absolute shortfall     = 14.2 − 2.1 = 12.1  (≥ 12 → qualifies for ×1.2)
Proportional shortfall = 12.1 / 14.2 = 0.852 (≥ 0.85 → also ×1.2)
```

L-ICER tal-pjattaforma ta' monitoraġġ tiegħek huwa £26,000/QALY — 'il fuq mill-ġudizzju standard ta' nofs bejn £20k–£30k, fil-limitu. Bil-piż ×1.2: ICER effettiv = 26,000 / 1.2 ≈ **£21,700/QALY** — komdu li jista' jiġi ffinanzjat. Il-kalkolu tan-nuqqas għadu kif ċaqlaq id-deċiżjoni.

## Rabta mal-inġinerija tas-softwer

Il-ponderazzjoni tas-severità hija verżjoni formali ta' xi ħaġa li l-organizzazzjonijiet tal-inġinerija jagħmlu b'istint: jonfqu aktar għal kull titjib ta' unità fuq is-sistemi l-aktar fi stat ħażin. Il-mudell trasferibbli — ikkalkula n-"nuqqas tal-SLO" ta' kull servizz (kemm 'l isfel mil-linja bażi b'saħħitha mistennija jaħdem, b'mod assolut u proporzjonali), u peża l-valur tar-rimedjazzjoni skont dan. Dan jiġġustifika, b'aritmetika minflok argumenti, għaliex is-sistema l-qadima li taħraq tieħu aktar investiment għal kull siegħa ffrankata minn waħda b'saħħitha. Iġorr ukoll l-istess lezzjoni ta' governanza: ippubblika l-piżijiet *qabel* il-laqgħa tal-prijoritizzazzjoni, jew kull tim jiddikjara severità.

## Nases komuni

- **Tikkalkula n-nuqqas kontra l-linja bażi żbaljata**: jitkejjel taħt l-*istandard attwali ta' kura*, mhux l-istorja naturali mhux trattata.
- **Sensittività għall-età**: in-nuqqas jiddependi ħafna mill-età tal-popolazzjoni (pazjenti iżgħar għandhom aktar QALYs x'jitilfu → nuqqas assolut ogħla); uża d-distribuzzjoni tal-età tal-popolazzjoni verament trattata.
- **Tassumi li l-modifikatur japplika x'imkien ieħor** — huwa mekkaniżmu ta' NICE (l-Ingilterra); korpi HTA oħra jittrattaw is-severità b'mod differenti (jew xejn).

## Sorsi

- Analysis of NICE severity modifier decisions, Value in Health 2024. <https://www.sciencedirect.com/science/article/pii/S1098301524000858>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- Mtech Access, NICE HTA decision modifiers explainer. <https://mtechaccess.co.uk/nice-hta-decision-modifier/>
