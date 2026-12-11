# Pag-asa sa Buhay na Inayos sa Kalusugan (HALE)

Ang HALE ay buod sa antas ng populasyon: ang bilang ng taong maaasahang mabuhay ang isang tao *sa ganap na kalusugan*, binabawasan ang mga taong ginugol sa sakit o kapansanan. Mga 61.9 taon ang pandaigdigang HALE sa kapanganakan laban sa pag-asa sa buhay na 73.3 (datos ng WHO, 2019) — sa average, nabubuhay ang sangkatauhan sa huling dekada nito sa di-ganap na kalusugan.

## Bakit ito mahalaga

HALE ang pangunahing sukatan ng pambansa at pandaigdigang patakaran sa kalusugan — numerator ng mga target ng "malusog na pagtanda," at ang agwat na inilalantad nito (pag-asa sa buhay bawas HALE) ang pasaning sinisikap isara ng pag-iwas, maagang interbensiyon, at pamamahala ng talamak na sakit. Sa antas ng ministeryo, binibigyang-katwiran sa HALE ang mga estratehiya ng digital health; dito sa huli naiipon ang portfolio ng mga app, serbisyo ng screening, at programa ng pagsubaybay.

## Ang matematika

Ang karaniwang pagkuwenta ay ang **paraang Sullivan**:

```
HALE_age_x = Σ (life-table person-years at each age ≥ x × proportion in full health)
             / survivors at age x

"proportion in full health" = 1 − Σ (prevalence_condition × disability weight)
```

Mga input: pamantayang life table at pagkalaganap at disability weight ng mga kalagayang pangkalusugan (mula sa datos ng Global Burden of Disease). Kaugnay ng HALE ang [DALY](../taon-ng-buhay-na-inayos-sa-kapansanan/) — dalawang tanaw ng iisang nawalang kalusugan ang pasaning DALY ng populasyon at ang agwat ng HALE.

## Halimbawang kinuwenta

Pambansang digital na programa sa altapresyon: 500,000 nakatala, sapat ang pagbuti ng average na kontrol sa presyon ng dugo para bawasan ang insidente ng stroke nang 0.2 porsiyentong punto/taon. Sa modelo sa buong buhay ng cohort, ang naiwasang stroke ay nakatitipid ng 15,000 taong tinimbang sa kapansanan (YLD sa timbang na 0.32 dagdag ang YLL mula sa nakamamatay na stroke).

```
HALE contribution ≈ 15,000 healthy years / 500,000 people
                  ≈ 0.03 years (≈ 11 days) of HALE per enrolled person
```

Mukhang maliit ang labing-isang araw — pero sa laki ng populasyon, ganito talaga gumagalaw ang mga pambansang sukatan: bumibili ang mga ministeryo ng milyon-milyong maliliit na dagdag bawat tao. Ipinakikita rin ng aritmetikang ito kung bakit **nangingibabaw ang abot**: ang interbensiyong doble ang bisa pero ikasampu ang nakatala ay nagpapagalaw ng HALE nang limang beses na mas kaunti. Tingnan ang [abot at pagkakapantay](../abot-at-pagkakapantay/).

## Kaugnayan sa software engineering

Huwaran ng sukatan sa kalusugan ng fleet ang HALE: **inaasahang buhay ng serbisyo × bahagi ng buhay na malusog**. Makukuwenta ng platform team ang "inaasahang malusog na buhay ng serbisyo" sa buong ari-arian — mga taong inaasahang tatakbo ang serbisyo, binabawasan ang panahong nasa mahina, lipas, o may insidenteng kalagayan (timbang mula sa kakulangan sa SLO). Binabago nito ang pagiging maaasahan mula sa availability sa isang punto tungo sa kalusugang panghabambuhay, at itinuturo ang remediation sa mga sistemang humihila pababa sa HALE ng ari-arian.

## Mga patibong

- **Mabagal gumalaw at maraming sanhi ang HALE** — walang iisang interbensiyong masusukat na "nagpapagalaw ng HALE"; angkinin ang modeladong ambag, hindi ang pambansang istatistika.
- **Nahuhuli nang maraming taon ang datos ng pagkalaganap**; hindi lalabas sa opisyal na HALE ang mga bagong dagdag.
- **Mapanlinlang ang paghahambing ng HALE sa mga bansa** na magkaiba ang pagsukat ng kalagayang pangkalusugan; gamitin nang pahaba sa panahon sa loob ng iisang sistema.

## Mga sanggunian

- WHO indicator registry: HALE. <https://www.who.int/data/gho/indicator-metadata-registry/imr-details/66>
- Global Burden of Disease study (IHME). <https://www.healthdata.org/research-analysis/gbd>
