# Taon ng Buhay na Inayos sa Kalidad (QALY)

Ang QALY ay isang taon ng buhay na nasa perpektong kalusugan. Pinagsasama nito ang *tagal* at *kalidad* ng buhay, kaya ang isang taong mahina ang kalusugan ay mas mababa sa isang QALY — naipaghahambing sa iisang sukatan ang lubos na magkakaibang interbensiyong pangkalusugan.

## Bakit ito mahalaga

Ang QALY ang karaniwang salapi ng health technology assessment. Pinahahalagahan ng NICE (England) ang dagdag-kalusugan sa **£20,000–£30,000 bawat QALY**: karaniwang inirerekomenda ang interbensiyong bumibili ng QALY nang mas mura sa hangganan; karaniwang tinatanggihan ang mas mahal. Sa bilang na ito ikinukumpara ng pambansang serbisyong pangkalusugan ang gamot sa kanser, pagpapalit ng balakang, at triage app sa iisang axis. Kung kapani-paniwalang makaaangkin ng QALY ang iyong software — sa pagpigil ng paglala, pagpapabilis ng gamutan, o pagpapahusay ng kaligtasan — mapepresyuhan mo ang halaga nito sa kalusugan sa parehong salapi ng medisina.

## Ang matematika

```
QALYs = Σ_i (duration_i × utility_i)

duration_i = years spent in health state i
utility_i  = quality weight of state i, anchored at 1 = perfect health, 0 = dead
             (negative values allowed for states worse than death)
```

Galing sa mga napatunayang instrumento ang mga timbang ng utility, kadalasan ang [EQ-5D](../eq-5d/). Ang *dagdag* na QALY ng interbensiyon ay pagkakaiba ng daloy ng QALY na mayroon at wala nito, [idiniskuwento](../pagdidiskuwento-at-pagpili-sa-panahon/) sa 3.5%/taon sa reference case ng NICE.

## Halimbawang kinuwenta

Naghihintay ng gamutan sa puso ang isang pasyente sa kalagayang may utility na 0.6. Ibinabalik siya ng gamutan sa utility na 0.85.

- **Ginamot ngayon**: 1 taon sa 0.85 = 0.85 QALY ngayong taon.
- **Ginamot matapos ang 6 na buwang pagkaantala**: 0.5 × 0.6 + 0.5 × 0.85 = 0.725 QALY.
- **Nawalang QALY bawat pasyente dahil sa pagkaantala**: 0.85 − 0.725 = **0.125 QALY**.

Sa pera ayon sa hangganan ng NICE: 0.125 × £20,000–£30,000 = **£2,500–£3,750 na halaga ng kalusugang nawawala bawat pasyente bawat 6 na buwang pagkaantala**. Kung inaalis ng software na nagpapabilis ng daloy ang pagkaantalang iyon sa 400 pasyente/taon, ang halaga sa kalusugan ay 50 QALY ≈ **£1.0–£1.5 milyon/taon** — bago pa bilangin ang anumang tipid sa operasyon.

## Kaugnayan sa software engineering

- **Mas mabilis na daloy = mas maagang QALY.** Anumang nagpapaikli sa [pagsangguni hanggang gamutan](../mula-pagsangguni-hanggang-gamutan/) ay ginagawang dagdag-kalusugan ang pinsala ng paghihintay, na pinahahalagahan gaya sa itaas.
- **Kaligtasan = napanatiling QALY.** Ang naiwasang pagkakamali sa gamot at nakaligtaang diagnosis ay naiwasang pagkawala ng QALY.
- **Template din sa disenyo ng sukatan ang QALY**: pinagsamang dami × kalidad, na may timbang ng kalidad mula sa pamantayang instrumento. Parehong pagkakabuo ang "taon ng inhinyero na inayos sa kalidad" (oras × timbang mula sa DevEx survey) — tingnan ang [SPACE at DevEx](../space-at-devex/).
- Para gawing pera ang QALY sa business case, gamitin ang [netong benepisyong pera](../netong-benepisyong-pera/); para gawing pasya, gamitin ang [mga hangganan ng kahandaang magbayad](../mga-hangganan-ng-kahandaang-magbayad/).

## Mga patibong

- **Pag-imbento ng timbang ng utility.** Dapat galing sa napatunayang instrumento (EQ-5D) at nailathalang value set ang mga timbang, hindi sa kutob.
- **Pag-angkin ng QALY nang walang daang sanhi.** Hindi pahayag ng QALY ang "pinabubuti ng app namin ang kagalingan"; pahayag ang "inaalis ang X linggong paghihintay sa kalagayang may utility na 0.6."
- **Dobleng pagbibilang**: ang pag-angkin kapwa ng dagdag na QALY at tipid sa gastos ng iisang naiwasang paglala ay nangangailangan ng ingat na tunay na magkahiwalay ang mga ito.
- **Bulag na bahagi sa pagkakapantay**: pinahahalagahan ng QALY ang dagdag na taon ng buhay ayon sa baseline na utility, na maaaring maging disbentaha sa mga may kapansanan — dahilan kung bakit iniuulat din ng ICER (US) ang evLYG (tingnan ang [nadagdag na taon ng buhay](../nadagdag-na-taon-ng-buhay/)).

## Mga sanggunian

- NICE glossary: QALY. <https://www.nice.org.uk/glossary?letter=q>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- ICER, "Cost-Effectiveness, the QALY, and the evLYG." <https://icer.org/our-approach/methods-process/cost-effectiveness-the-qaly-and-the-evlyg/>
