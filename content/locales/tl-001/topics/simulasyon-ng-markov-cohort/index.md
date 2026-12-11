# Simulasyon ng Markov Cohort

Ang modelong Markov cohort ang pamantayang teknik ng HTA para sa mga interbensiyong lumalabas ang epekto sa maraming panahon (siklo), hindi sa isang bagsakan. Nagsisimula ang isang hipotetikal na cohort nang buo sa iisang kalagayang pangkalusugan, at sa bawat siklo, inililipat ng takdang hanay ng probabilidad ng paglipat ang mga bahagi ng cohort sa mga kalagayan; naiipon ang gastos at QALY bawat siklo ayon sa dami ng cohort sa bawat kalagayan, at idinidiskuwento pabalik sa kasalukuyang halaga. Parehong istruktura ang itinatayo ng sinumang software engineer na nagmomodelo ng maraming-taong business case ng digital health — kung saan lumilipat ang user o pasyente sa mga kalagayang gaya ng "aktibo", "tumigil", o "umalis" sa paglipas ng panahon.

## Bakit ito mahalaga

Karamihan ng tunay na pasya sa teknolohiyang pangkalusugan ay hindi minsanang paghahambing ng gastos at kinalabasan ng iisang panahon. Ang talamak na kondisyon ay lumalala, bumabalik, tumutugon sa gamot, o pumapatay, sa loob ng maraming taon — at hindi iyon maipakikita ng iisang-panahong [pagsusuri ng pagiging sulit](../pagsusuri-ng-pagiging-sulit/). Halos laging modelong Markov cohort na may panghabambuhay na saklaw ang mga pagsusumite sa NICE, ICER, at CADTH para sa talamak na sakit, na tinatasa sa [pagtatasa ng teknolohiyang pangkalusugan](../pagtatasa-ng-teknolohiyang-pangkalusugan/), dahil di-makakaya sa malaking antas ang alternatibong imodelo ang bawat posibleng daan ng indibiduwal na pasyente. Isinasakripisyo ng modelong Markov sa antas ng cohort ang kaunting pagkatotoo sa indibiduwal (hindi nito madaling maipakita ang alaala ng nakaraang kalagayan, kaya "Markov": sa kasalukuyang kalagayan lang nakasalalay ang hinaharap) kapalit ng modelong bukas, masusuri, at sapat na mabilis para patakbuhin nang libu-libong beses sa [probabilistikong pagsusuri ng sensibilidad](../probabilistikong-pagsusuri-ng-sensibilidad/).

## Ang matematika

```
One cycle's cohort update (row-vector x transition matrix):
  new_state[j] = sum_i state[i] * transition_matrix[i][j]

One cycle's cost:
  cycle_cost = sum_s state[s] * cost_per_cycle[s]

One cycle's QALYs:
  cycle_qalys = sum_s state[s] * utility[s] * cycle_length_years

Full simulation over `cycles` cycles, discounted at `discount_rate`:
  total_discounted_cost  = sum_{t=0}^{cycles-1} cycle_cost(state_t)  / (1 + discount_rate)^t
  total_discounted_qalys = sum_{t=0}^{cycles-1} cycle_qalys(state_t) / (1 + discount_rate)^t
  where state_0 = initial_distribution, state_{t+1} = advance_cohort(state_t, transition_matrix)
```

Ginagamit ng pagdidiskuwento ng bawat siklo ang mismong pormula ng [pagdidiskuwento at pagpili sa panahon](../pagdidiskuwento-at-pagpili-sa-panahon/), inilalapat bawat siklo sa halip na bawat taon.

## Halimbawang kinuwenta

**Klinikal**: modelong 2 kalagayan — `Well` at `Dead` — kung saan 10% ng cohort ang namamatay bawat siklo at sumisipsip ang `Dead` (1.0 ang probabilidad ng pananatili; kung aalisin ang pag-ikot sa sarili, maglalaho ang masa ng cohort makalipas ang isang siklo sa `Dead`). Nagsisimula ang cohort nang buo sa `Well`, nagkakahalaga ng £1,000 bawat siklo habang `Well` (£0 kapag `Dead`), at nakakukuha ng 0.8 QALY bawat taon habang `Well`. Sinimulahan sa 3 taunang siklo sa 3.5% diskuwento ng NICE:

```
Cycle 0: state = [1.00, 0.00] (100% Well)
  cost = £1,000.00, qalys = 0.800, discount factor = 1.000000
  discounted: cost = £1,000.00, qalys = 0.8000

Cycle 1: state = [0.90, 0.10] (90% Well, 10% Dead)
  cost = £900.00, qalys = 0.720, discount factor = 0.966184
  discounted: cost = £869.57, qalys = 0.6957

Cycle 2: state = [0.81, 0.19] (81% Well, 19% Dead)
  cost = £810.00, qalys = 0.648, discount factor = 0.933511
  discounted: cost = £756.14, qalys = 0.6049

Total discounted cost  ≈ £2,625.71
Total discounted QALYs ≈ 2.1006
```

Ang kalagayan ng bawat siklo ay ang nakaraang kalagayan na dinaan sa transition matrix — 90% ng 90% na `Well` pa sa siklo 1 ay nananatiling `Well` sa siklo 2 (0.9 × 0.9 = 0.81), samantalang namatay na ang iba pang 19% (0.9 × 0.1 + 0.1 × 1.0 = 0.19). Pansining hindi lubos na nauubos ang `Well`: sa pare-parehong 10% na pagkamatay bawat siklo at walang pagbalik, nabubulok nang heometrikal ang bahaging `Well` sa halip na umabot sa sero sa anumang may-hangganang bilang ng siklo.

## Kaugnayan sa software engineering

Para sa kung paano ginagamit ang maraming-siklong modelong HTA sa tunay na pagtatasa, tingnan ang [pagtatasa ng teknolohiyang pangkalusugan](../pagtatasa-ng-teknolohiyang-pangkalusugan/) — ang reference case na namamahala kung aling rate ng diskuwento, pinagmumulan ng utility, at saklaw ng panahon ang dapat gamitin ng isinumiteng modelong Markov.

Sa istruktura, ang modelong Markov cohort ay state machine na may probabilistikong paglipat, pinatatakbo sa takdang bilang ng tick, dinidiskuwentuhan ang halaga ng bawat tick. Parehong hugis ang sumisimula sa pagpapanatili at paglipat ng kalagayan ng cohort ng user sa paglipas ng panahon — tingnan ang [mga sukatang DORA](../mga-sukatang-dora/) para sa bersiyon ng pagiging maaasahan sa operasyon ng "gaanong bahagi ng sistema ang nasa mahinang kalagayan ngayong panahon, at magkano iyon." Sa kongkreto:

- Ang **pagmomodelo ng pagpapanatili/pag-alis** ay modelong Markov cohort na may kalagayang gaya ng "aktibo", "nanganganib", "umalis": sinasabi ng takdang buwanang transition matrix, pinatakbo sa 12 o 24 na buwanang siklo, ang inaasahang bilang ng aktibong user (at kita) sa anumang buwan sa hinaharap, gaya ng pagsasabi ng `Well`/`Dead` ng inaasahang nakaligtas.
- **Pagiging maaasahan at ekonomiya ng insidente**: maaaring imodelo sa parehong paraan ang mga kalagayan ng sistema (malusog, mahina, patay), na may "gastos bawat siklo" ng pinsala ng downtime habang nasa mahina/patay na kalagayan — ginagawang argumento ng nadiskuwentong gastos ang argumento ng dalas ng insidente, na maihahambing sa gastos ng gawaing pagiging maaasahan na magbabago sa probabilidad ng paglipat.
- **Mga sumisipsip na kalagayan bilang panghuling kalagayan**: ang `Dead` sa klinikal na modelo ay mismong "kinanselang subscription" o "permanenteng offline" sa modelo ng software — parehong kailangan ng hayag na 1.0 na probabilidad ng pananatili, kung hindi, tahimik na nawawalan ng masa ang simulasyon.

## Mga patibong

- **Mga probabilidad ng paglipat na hindi sumusuma sa 1 bawat hanay.** Ang hanay na higit o kulang sa 1 ay tahimik na nagpapatagas o nagpapalaki ng masa ng cohort bawat siklo — laging suriin ang suma ng hanay bago magtiwala sa output, dahil walang bahagi ng istruktura ang magbababala.
- **Masyadong magaspang ang haba ng siklo para sa tunay na dinamika ng sakit.** Minamaliit ng taunang siklo sa kondisyong makabuluhang nagbabago sa loob ng ilang linggo ang mga paglipat sa gitna ng siklo; pumili ng maikling siklo kumpara sa bilis ng prosesong minomodelo.
- **Pagkalimot sa pag-ikot sa sarili ng sumisipsip na kalagayan.** Kailangan ng eksaktong 1.0 na probabilidad ng pananatili ang sumisipsip na kalagayan (kamatayan, permanenteng pagtigil). Kung wala, sumisingaw ang masa matapos ang isang siklo, minamaliit ang naipong gastos o nawalang QALY.
- **Pagtrato sa modelo bilang napatunayan dahil tumatakbo.** Maaaring mali pa rin sa istruktura ang modelong may mukhang kapani-paniwalang probabilidad (kulang na kalagayan, maling asal ng pagsipsip); patunayan laban sa kilalang batayang epidemiyolohikal (hal. tumutugma ba ang modeladong kaligtasan sa 5 taon sa nailathalang kurba) bago magtiwala.

## Mga sanggunian

- Sonnenberg FA, Beck JR. "Markov models in medical decision making: a practical guide." Medical Decision Making. 1993;13(4):322-38. <https://pubmed.ncbi.nlm.nih.gov/8246705/>
- Briggs A, Sculpher M. "An introduction to Markov modelling for economic evaluation." PharmacoEconomics. 1998;13(4):397-409. <https://pubmed.ncbi.nlm.nih.gov/10178664/>
