# Kakulangan sa QALY at mga Severity Modifier

Sinusukat ng QALY shortfall kung gaano karaming kalusugan sa hinaharap ang kinukuha ng sakit sa mga pasyente kumpara sa pangkalahatang populasyon. Ginagamit ito ng NICE para maglapat ng **severity modifier**: habang mas malubha ang populasyon, mas mahalaga ang bawat nadagdag na QALY — hanggang 1.7× ng karaniwang hangganan.

## Bakit ito mahalaga

Mula sa manwal ng NICE noong 2022, hayag nang multiplier sa halaga ng dagdag-kalusugan ang kalubhaan, pumalit sa lumang premium sa katapusan ng buhay. Ang teknolohiya para sa malubhang kondisyon ay hinahatulan laban sa epektibong hangganang hanggang ~£51,000/QALY sa halip na £30,000. Kung malubhang apektadong populasyon ang pinaglilingkuran ng software mo (malubhang heart failure, matinding sakit sa isip), maaaring ang severity modifier ang pagkakaiba ng mapopondohan at hindi — at kailangan mo ng matematika ng shortfall para angkinin ito.

## Ang matematika

Dalawang sukat, kinukuwenta sa natitirang buhay sa kasalukuyang pamantayang pangangalaga:

```
Absolute shortfall     = QALYs_general_population − QALYs_with_condition
Proportional shortfall = Absolute shortfall / QALYs_general_population
```

Mga timbang ng NICE 2022 (alinmang sukat na nagbibigay ng mas mataas na timbang ang ilalapat):

```
Weight ×1.0: absolute < 12 and proportional < 0.85
Weight ×1.2: absolute ≥ 12 or proportional ≥ 0.85
Weight ×1.7: absolute ≥ 18 or proportional ≥ 0.95
```

Pinararami ng timbang ang ΔE (o katumbas, ang hangganan): nagiging £24k–£36k ang epektibong λ sa ×1.2 at £34k–£51k sa ×1.7.

## Halimbawang kinuwenta

Mga pasyenteng may agresibong kondisyon, average na edad 60. Umaasa ang pangkalahatang populasyon sa edad 60 ng 14.2 nadiskuwentong QALY; sa kondisyon sa kasalukuyang pangangalaga, 2.1.

```
Absolute shortfall     = 14.2 − 2.1 = 12.1  (≥ 12 → qualifies for ×1.2)
Proportional shortfall = 12.1 / 14.2 = 0.852 (≥ 0.85 → also ×1.2)
```

£26,000/QALY ang ICER ng platform mo sa pagsubaybay — lampas sa karaniwang gitnang paghuhusga ng £20k–£30k, alanganin. Sa timbang na ×1.2: epektibong ICER = 26,000 / 1.2 ≈ **£21,700/QALY** — komportableng mapopondohan. Kagagalaw lang ng pasya dahil sa kuwenta ng shortfall.

## Kaugnayan sa software engineering

Pormal na bersiyon ang pagtimbang sa kalubhaan ng kutob na ginagawa ng mga organisasyon ng inhinyeriya: mas malaki ang gastos bawat yunit ng pagpapahusay sa mga sistemang pinakamalala. Ang nalilipat na huwaran — kuwentahin ang "SLO shortfall" ng bawat serbisyo (gaano kababa sa inaasahang malusog na baseline, absoluto at proporsiyonal), at timbangin ang halaga ng remediation ayon dito. Binibigyang-katwiran nito, sa aritmetika sa halip na pagtatalo, kung bakit mas malaki ang puhunan bawat natipid na oras sa nagliliyab na lumang sistema kaysa sa malusog. Dala rin nito ang parehong aral sa pamamahala: ilathala ang mga timbang *bago* ang pulong sa pagpaprayoridad, kung hindi, bawat koponan ay aangkin ng kalubhaan.

## Mga patibong

- **Pagkuwenta ng shortfall laban sa maling baseline**: sinusukat ito sa *kasalukuyang pamantayang pangangalaga*, hindi sa likas na takbo nang walang gamot.
- **Sensitibo sa edad**: lubos na nakasalalay ang shortfall sa edad ng populasyon (mas maraming QALY ang mawawala sa mas bata → mas mataas na absolutong shortfall); gamitin ang aktuwal na distribusyon ng edad ng ginagamot.
- **Pag-aakalang lumalapat ang modifier sa iba** — mekanismo ito ng NICE (England); iba (o wala) ang pagtrato ng ibang lupon ng HTA sa kalubhaan.

## Mga sanggunian

- Analysis of NICE severity modifier decisions, Value in Health 2024. <https://www.sciencedirect.com/science/article/pii/S1098301524000858>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- Mtech Access, NICE HTA decision modifiers explainer. <https://mtechaccess.co.uk/nice-hta-decision-modifier/>
