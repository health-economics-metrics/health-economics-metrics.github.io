# Mga Kinalabasang Iniulat ng Pasyente (PROM, PREM, MCID)

Ang PROM ay pamantayang instrumento kung saan iniuulat ng pasyente ang sariling kalagayan ng kalusugan (sintomas, paggana, kalidad ng buhay); kinukuha ng PREM ang *karanasan* sa pangangalaga. Ang **MCID** — pinakamaliit na mahalagang pagkakaibang klinikal — ang pinakamaliit na pagbabago sa marka na talagang nadarama ng pasyente na kapaki-pakinabang: ang antas na dapat lampasan ng anumang inaangking pagbuti.

## Bakit ito mahalaga

PROM ang pangunahing salapi ng bisa sa digital health: bihirang gumalaw sa pagkamatay ang app, pero kapani-paniwalang gumagalaw ang napatunayang marka ng sintomas. Kakaunti at pamantayan ang mahahalagang instrumento — **PHQ-9** (depresyon, 0–27; antas ng tindi sa 5/10/15/20), **GAD-7** (pagkabalisa, 0–21; sa 5/10/15), **EQ-5D** (utility para sa [QALY](../taon-ng-buhay-na-inayos-sa-kalidad/)) — at tinatanggap ng regulator, lupon ng HTA, at nagbabayad ang mga ito mismo dahil maihahambing sa mga produkto at pagsubok. MCID ang tarangkahan ng katapatan: PHQ-9 MCID ≈ 5 puntos, GAD-7 ≈ 4, EQ-5D index karaniwang ~0.03–0.08 — *tunay pero walang klinikal na saysay* ang estadistikal na makabuluhang 1.5-puntong pagbabago sa PHQ-9 sa malaking sample, at sasabihin iyon ng tagasuri ng ebidensiya.

## Ang matematika

```
PROM scoring: instrument-specific sums (e.g., PHQ-9 = Σ 9 items × 0–3)

MCID estimation:
  anchor-based:      score change among patients who report "somewhat better"
  distribution-based: ≈ 0.5 × SD of baseline scores (rough heuristic)

Response rate framing (for trials and dossiers):
  responder = patient improving ≥ MCID (or ≥50% for PHQ-9 convention)
  NNT = 1 / (responder rate_treatment − responder rate_control)
  — see number-needed-to-treat.md
```

## Halimbawang kinuwenta

App ng suporta sa depresyon, RCT laban sa listahan ng paghihintay, 12 linggo:

```
PHQ-9 change: app −6.2 points, control −2.1 → adjusted difference −4.1
MCID check: 4.1 < 5 → mean difference below MCID; report responders instead:
  responders (≥5-point drop): app 48%, control 22% → ARR 26%
  NNT = 1/0.26 ≈ 4 — four users treated per additional clinical response

Economic bridge: responders' EQ-5D gain 0.06 sustained 6 months
  = 0.03 QALYs; per 1,000 users: 260 extra responders × 0.03 = 7.8 QALYs
  ≈ £156,000–£234,000 of health value at NICE thresholds
```

Nakapapasa sa pagsusuri ang balangkas na responder/NNT kung saan itatakwil sana ang mean na pagkakaibang mas mababa sa MCID.

## Kaugnayan sa software engineering

Problema sa pangangalap ng datos ang PROM na natatanging kayang lutasin ng software: nakakakuha ang mga instrumentong nasa app ng rate ng pagkumpleto at densidad sa panahon na hindi nakamit ng papel, ginagawang ebidensiyang pang-HTA ang karaniwang telemetry ng produkto (limang screen ang [EQ-5D](../eq-5d/)). Mga tuntunin sa inhinyeriya: gamitin ang napatunayang instrumento *salita-sa-salita* (pinawawalang-bisa ng pagbabago ng salita — may lisensiya); iiskedyul ang pagsukat ayon sa protokol, hindi sa kaginhawahan ng pakikilahok (pagkiling sa nanatili ang pagsukat lang sa aktibong user — tingnan ang [retention](../pagpapanatili-at-pag-alis/)); at i-version-lock ang datos ng instrumento gaya ng anumang schema — katiwalian ng datos ang pagbabago ng salita sa gitna ng pag-aaral. Tumutugma ang PREM sa mga instrumentong estilong CSAT/NPS, at parehong aral ang lumalapat: tinatalo ng pamantayan ang sariling-gawa saanman nagbabayad ang tagapakinig. Para sa instrumentong partikular sa produktibidad sa trabaho, tingnan ang [WPAI](../kapansanan-sa-produktibidad-sa-trabaho-at-gawain/).

## Mga patibong

- **Estadistikal na kabuluhang mas mababa sa MCID** na inilalahad bilang klinikal na benepisyo — ang pinakakaraniwang pagpapalobo sa larangan.
- **Pagbabalik sa mean**: nag-e-enrol ang user sa rurok ng sintomas; sobrang laki ng bago/pagkatapos na isang braso — hindi maipagpapalit ang pinaghahambingan.
- **Pamimili ng instrumento**: pagpapatakbo ng PHQ-9, GAD-7, at WHO-5, saka iuulat ang alinmang gumalaw — itakda nang maaga ang pangunahin.
- **Presyon sa digital na survey ng pahintulot**: sinisira ng pagtulak sa user tungo sa paborableng sagot ang instrumento (at alam ng mga tagasuri ang karaniwang rate).

## Mga sanggunian

- MCID estimation review (EQ-5D). <https://pmc.ncbi.nlm.nih.gov/articles/PMC10526144/>
- PROMs vs PREMs primer. <https://www.forcetherapeutics.com/blog/whats-the-difference-between-pros-proms-pro-pms-and-prems>
- Kroenke K, et al. PHQ-9 validation literature. <https://pubmed.ncbi.nlm.nih.gov/11556941/>
