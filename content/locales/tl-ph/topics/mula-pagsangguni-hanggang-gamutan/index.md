# Mula Pagsangguni Hanggang Gamutan (RTT)

Ang referral to treatment ay ang lumipas na panahon mula sa pagsangguni ng GP hanggang sa simula ng gamutang pinamumunuan ng consultant. Itinatakda ng NHS Constitution ang pamantayan: **92% ng pasyente ang dapat magsimula ng gamutan sa loob ng 18 linggo**. RTT ang pinakanakikita sa politika na sukatang operasyonal sa NHS ng England.

## Bakit ito mahalaga

Ang mga trust na hindi nakaaabot sa target ng RTT ay humaharap sa pagsisiyasat ng regulator, interbensiyon, at pinsala sa reputasyon; balita sa unang pahina ang pambansang listahan ng paghihintay. Bawat linggong naghihintay ang pasyente ay nawawalang kalusugan (naghihintay sa mas masamang kalagayan — tingnan ang matematika ng QALY sa ibaba) at madalas nadaragdagang gastos (lumalala ang kondisyon; tingnan ang [mas maagang interbensiyon](../mas-maagang-interbensiyon/)). Ang software na nakatitipid ng oras saanman sa daanang pagsangguni-hanggang-gamutan — triage, bilis ng diagnostic, kapasidad ng klinika, pag-iiskedyul — ay tuwirang nagpapagaan sa operasyonal at pampinansiyang bunga ng pagbagsak sa pamantayan, kaya pangunahing linya ng benepisyo ang epekto sa RTT sa mga digital na business case ng NHS.

## Ang matematika

```
RTT performance = patients treated within 18 weeks / total treated × 100
Waiting-time health cost per patient = wait duration × (utility_treated − utility_waiting)

Pathway view: RTT = Σ stage durations (referral triage → first appointment →
diagnostics → decision → treatment) — improve the longest queue, not the
busiest stage (see flow-metrics.md).
```

## Halimbawang kinuwenta

Gumagamot ang isang espesyalidad ng 5,000 pasyente sa daanan/taon; average na paghihintay 24 linggo; utility habang naghihintay 0.68 laban sa nagamot na 0.80.

Inaalis ng digital triage at mga protokol na diretso-sa-pagsusuri ang 5 linggo ng purong pagpila:

```
QALY gain = 5,000 × (5/52) × (0.80 − 0.68) = 57.7 QALYs/year
Monetized at £20,000–£30,000/QALY (see willingness-to-pay-thresholds.md):
  ≈ £1.15M–£1.73M/year of health value
```

— at lumilipat pa ang trust mula sa paglabag tungo sa pagtugon sa 18-linggong pamantayan, na may halaga sa pamamahala na hindi lubos na nahuhuli ng anumang spreadsheet.

## Kaugnayan sa software engineering

**Sukatang lead time sa pilang maraming yugto** ang RTT — bersiyon ng ospital ng lead time mula commit hanggang production (tingnan ang [mga sukatang DORA](../mga-sukatang-dora/)). Magkapareho ang paraan ng pagpapahusay: instrumentuhan ang bawat yugto, hanapin kung saan naiipon ang oras sa kalendaryo (halos laging handoff at pila, hindi klinikal na gawain), at alisin ang mga estado ng paghihintay. Karaniwang tagumpay ng software: e-triage na nagruruta ng referral sa loob ng ilang oras sa halip na lingguhang batch, pagtulak ng resulta ng diagnostic sa halip na follow-up na appointment, at awtomatikong pamantayan ng diretso-sa-pagsusuri. Pahalagahan ang pagpapahusay gamit ang [gastos ng pagkaantala](../gastos-ng-pagkaantala/) sa QALY/linggo.

## Mga patibong

- **Pagpapahusay ng yugtong hindi limitasyon** — ang pagbawas ng paghihintay sa unang appointment habang humahaba ang pila sa diagnostic ay naglilipat lang ng naiipon.
- **Pandaraya**: mapabubuti ng pag-reset ng daanan at paghinto ng orasan ang iniulat na RTT nang walang nagagamot nang mas maaga; i-audit ang pinagbabatayang distribusyon.
- **Pag-angkin ng buong pagpapahusay ng daanan** para sa iisang tool gayong sabay-sabay ang ilang pagbabago — kailangan ng pinaghahambingan ang attribution.

## Mga sanggunian

- NHS England, RTT waiting times statistics. <https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
