# Taon ng Buhay na Inayos sa Kapansanan (DALY)

Ang DALY ay isang nawalang taon ng malusog na buhay — salamin ng [QALY](../taon-ng-buhay-na-inayos-sa-kalidad/) sa panig ng pasanin. Binibilang ng QALY ang kalusugang *nadagdag*; binibilang ng DALY ang kalusugang *nawala* sa sakit; pinahahalagahan ang mga interbensiyon ayon sa DALY na **naiwasan**.

## Bakit ito mahalaga

Ang DALY ang pamantayan sa pandaigdigang kalusugan (nagpaplano sa DALY ang WHO, ang Global Burden of Disease study, at karamihan ng ministri ng kalusugan sa mga bansang mababa at katamtaman ang kita). Kung pandaigdigang sistemang pangkalusugan, donor, o programang nakahanay sa WHO ang target ng software mo, DALY na naiwasan ang wika ng halaga, hindi QALY na nadagdag. Ang makasaysayang batayan ng WHO-CHOICE: "lubhang sulit" ang interbensiyong nakaiiwas ng DALY sa halagang mas mababa sa 1× GDP bawat tao, "sulit" kung 1–3× (hindi na hinihikayat ng WHO ang mahigpit na paggamit nito, pero laganap pa rin sa praktika).

## Ang matematika

```
DALY = YLL + YLD

YLL (years of life lost)         = deaths × standard life expectancy at age of death
YLD (years lived with disability) = prevalence × disability weight

disability weight ∈ [0, 1], 0 = full health, 1 = equivalent to death
(weights published by the Global Burden of Disease study)
```

## Halimbawang kinuwenta

Pinatataas ng platform ng paalala sa screening sa isang rehiyon ang maagang pagtuklas ng sakit. Taun-taon, napipigilan nito ang 10 maagang pagkamatay (bawat isa ay nawawalan ng 20 taon laban sa pamantayang pag-asa sa buhay) at ang 200 tao na mamuhay ng isang taon sa kondisyong may disability weight na 0.2.

```
YLL averted = 10 × 20        = 200
YLD averted = 200 × 0.2      = 40
DALYs averted               = 240 per year
```

Kung $600,000/taon ang pagpapatakbo ng platform, ang gastos bawat DALY na naiwasan ay 600,000 / 240 = **$2,500**. Sa bansang may GDP bawat tao na $8,000, malayong mababa ito sa batayang 1× GDP — "lubhang sulit" sa wika ng WHO-CHOICE.

## Kaugnayan sa software engineering

- Dapat ipahayag ng digital health na nakatuon sa mga pandaigdigang tagapondo (Gavi, Global Fund, mga pambansang programa) ang epekto bilang **gastos bawat DALY na naiwasan** — iyon ang sukatang iniisip na ng mga tagasuri ng grant.
- Kapaki-pakinabang din ang DALY bilang template ng *pagtutuos ng pasanin* sa inhinyeriya: ang mga insidente, paiba-ibang build, at sagabal ng lumang sistema ay "mga taong nabuhay nang may kapansanan" ng codebase — sinasabi ng imbentaryo ng pasaning tinimbang sa toil kung saan bumibili ng pinakamaraming "malusog na taon ng inhinyeriya" ang remediation, gaya ng paggabay ng mga talahanayan ng GBD sa gastos sa kalusugan.

## Mga patibong

- **Hindi magkapareho ang bilang ng QALY na nadagdag at DALY na naiwasan** — iba ang timbang, life table, at kombensiyon (noon, may age-weighting at diskuwento sa loob ng sukat ng DALY). Huwag basta mag-convert.
- **Paggamit ng hangganang maramihan ng GDP bilang tatak ng pag-apruba** — mismong WHO ang nagbababala na binabalewala nito ang badyet at opportunity cost; tingnan ang [mga hangganan ng kahandaang magbayad](../mga-hangganan-ng-kahandaang-magbayad/).
- **Pag-angkin ng DALY sa laki ng populasyon mula sa bisa bawat user** nang hindi pinararami sa paggamit at pagsunod — tingnan ang [abot at pagkakapantay](../abot-at-pagkakapantay/).

## Mga sanggunian

- WHO indicator registry: DALYs. <https://www.who.int/data/gho/indicator-metadata-registry/imr-details/158>
- Bertram MY, et al. "Cost-effectiveness thresholds: pros and cons." (WHO) <https://pmc.ncbi.nlm.nih.gov/articles/PMC4339959/>
- Marseille E, et al. on GDP-based thresholds, Health Policy and Planning. <https://academic.oup.com/heapol/article/32/1/141/2555408>
