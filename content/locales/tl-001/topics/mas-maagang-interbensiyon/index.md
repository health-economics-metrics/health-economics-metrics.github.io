# Mas Maagang Interbensiyon

Kung dahil sa natipid na kapasidad ay mas maagang masusuri ng practitioner ang naipong diagnostic, mas mabilis lumilipat ang pasyente mula listahan ng paghihintay tungo sa aktibong gamutan — at karaniwang mas mura at mas mahusay ang maagang paggamot kaysa huli, dahil lumalala ang di-nagagamot na kondisyon.

## Bakit ito mahalaga

Ang paglala ng sakit ang compound interest ng pangangalagang pangkalusugan. Hindi nananatili sa iisang kalagayan ang pasyenteng naghihintay na may di-nagagamot na kondisyon: umaakyat ang yugto ng kanser, bumibigay ang heart failure, nagiging malubha ang banayad na depresyon. Kaya dobleng dibidendo ang maagang interbensiyon — **mas mahusay na kinalabasan** (mas maraming QALY, ginamot mula sa mas malusog na baseline) at madalas **mas mababang gastos sa paggamot** (mas magaan ang paggamot sa maagang yugto kaysa pagsagip sa huli). Ang mekanismong ito ang nag-aangat sa "mas mabilis na daanan" mula sa kaginhawahan sa operasyon tungo sa klinikal at pang-ekonomiyang pangangailangan — at ito ang malalim na dahilan kung bakit lumalapat ang [gastos ng pagkaantala](../gastos-ng-pagkaantala/) sa klinikal na software.

## Ang matematika

```
Value of earlier intervention (per patient) =
    [Cost_late − Cost_early]                       (treatment-cost offset)
  + [QALYs_early − QALYs_late] × λ                 (health gain × threshold)
  × P(progression during the delay)                 (probability weighting)
```

Mahalaga ang pagtimbang sa probabilidad: hindi lahat ng naghihintay ay lumalala. Imodelo ang probabilidad ng paglipat bawat yunit ng panahon (mula sa datos ng likas na takbo), hindi ang pinakamasamang kaso. Pagkatapos, magdiskuwento: mas mababa ngayon ang halaga ng gastos na maiiwasan makalipas ang ilang taon ([pagdidiskuwento](../pagdidiskuwento-at-pagpili-sa-panahon/)) — at tandaang karamihan ng maagang interbensiyon ay *sulit* sa halip na *nakatitipid* (tingnan ang [ekonomiya ng pag-iwas](../ekonomiya-ng-pag-iwas/)).

## Halimbawang kinuwenta

Naipong screening ng diabetic retinopathy: 4,000 pasyente, 6 na buwang huli. Triniple ng AI-assisted na pagmamarka ang bilis at naubos ang pila sa loob ng 8 linggo. Likas na takbo: ~2% ng naghihintay/taon ang umaabot sa yugtong banta sa paningin habang di-nasusuri.

```
Progression events avoided by ~4 months' acceleration:
  4,000 × 2% × (4/12) ≈ 27 patients

Per avoided progression:
  treatment offset (intravitreal therapy vs laser) ≈ £4,000
  QALY gain (vision preserved) ≈ 0.8 QALYs × £20,000 = £16,000

Value ≈ 27 × (4,000 + 16,000) ≈ £540,000 — from one backlog cleared once,
before counting the permanent throughput gain.
```

## Kaugnayan sa software engineering

Dalawang paglilipat. Una, ang halata: ang software na nagpapabilis ng daanan ng diagnostic at gamutan (triage, AI na pagmamarka, pagruta ng resulta) ay napapahalagahan sa mismong modelong ito — at sinasabi ng modelo kung aling daanan ang pabibilisin: ang may pinakamatarik na kurba ng paglala, hindi ang pinakamahabang pila. Ikalawa, ang salamin sa inhinyeriya: **lumalala rin ang depekto**. Usapan ang gastos ng bug na nahuli sa disenyo; insidente sa production; progression model ang kurba ng gastos na "shift-left" (10–100× bawat yugto), at may parehong paalala ang tapat na bersiyon — karaniwang sulit ang maagang pagtuklas, hindi libreng pera, dahil may tunay na gastos ang review at test at karamihan ng nahuling isyu ay hindi sana lumala.

## Mga patibong

- **Pag-aakala ng pinakamasamang paglala sa lahat** — ang pagtimbang sa probabilidad ang pagkakaiba ng pagsusuri at pagtataguyod.
- **Lead-time bias**: mukhang benepisyo ang mas maagang pagtuklas ng sakit nang hindi nagbabago ang kinalabasan, pero hindi; ang pahayag ay mas maagang *mabisang interbensiyon*, hindi pagtuklas lang (tingnan ang [ekonomiya ng screening](../ekonomiya-ng-screening/)).
- **Dobleng pagbibilang** sa mga pahayag ng listahan at RTT na nakabatay sa iisang pagpapabilis — iisang pagpapahusay ng daanan, iisang hanay ng benepisyo, inilalaan nang minsan.

## Mga sanggunian

- Cohen JT, Neumann PJ, Weinstein MC. "Does preventive care save money?" NEJM 2008. <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
- NHS England, diabetic eye screening programme. <https://www.gov.uk/topic/population-screening-programmes/diabetic-eye>
