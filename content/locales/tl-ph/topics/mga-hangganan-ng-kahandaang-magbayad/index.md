# Mga Hangganan ng Kahandaang Magbayad

Ang hangganan ng kahandaang magbayad (willingness-to-pay, WTP) ang pinakamalaking babayaran ng nagpapasya bawat yunit ng dagdag-kalusugan — ang linyang nagpapasya mula sa [ICER](../incremental-cost-effectiveness-ratio/) kung gagamitin o tatanggihan.

## Bakit ito mahalaga

Sa hangganan humihinto ang pagsukat at nagiging patakaran ang ekonomiyang pangkalusugan. Bawat pambansang sistema ay mayroon nito, hayag man o hindi, at ang pag-alam sa lokal na bilang ang nagsasabi kung paano presyuhan ang pahayag ng halaga sa kalusugan:

| Lupon | Hangganan (ayon sa pananaliksik, 2024–2025) |
|---|---|
| NICE (England) | £20,000–£30,000 bawat QALY; empirikal na average na hangganan ng pasya ≈ £24,400 (2022–24); itinataas ng severity modifier ang epektibong kisame sa ~£36k–£51k; hanggang £100k+ ang mga highly specialized technology |
| ICER (US, di-pampamahalaan) | $100,000–$150,000 bawat QALY/evLYG na batayang presyo; nag-uulat ng saklaw na $50k–$200k |
| Canada (CADTH / CDA-AMC) | ≈ CAD$50,000 bawat QALY na gumaganang hangganan |
| WHO-CHOICE (makasaysayan, pandaigdig) | 1–3× GDP bawat tao bawat DALY na naiwasan (hindi na hinihikayat dahil masyadong mapurol) |
| Empirikal na panig ng suplay sa UK (Claxton et al.) | ≈ £13,000 bawat QALY na aktuwal na napapalitan sa gilid ng NHS |

## Ang matematika

Pumapasok ang hangganang λ sa bawat tuntunin ng pasya:

```
Adopt if ICER = ΔC/ΔE < λ
Equivalently: adopt if NMB = λ×ΔE − ΔC > 0
```

Dalawang teorya ng kung ano ang λ:

- **Panig ng demand**: ang handang bayaran ng lipunan para sa kalusugan (paghuhusga ng halaga).
- **Panig ng suplay**: ang kalusugang kasalukuyang nalilikha ng badyet sa gilid (empirikal na dami — ang ~£13k/QALY ni Claxton). Kung mas mataas ang λ na ginagamit sa pasya kaysa sa rate ng suplay, mas maraming kalusugan ang napapalitan ng pag-apruba ng bagong teknolohiya kaysa sa idinaragdag nito.

## Halimbawang kinuwenta

Naghahatid ang digital therapeutic mo ng 0.05 QALY bawat ginamot na pasyente sa netong gastos (presyo bawas ang offset) na £800.

```
ICER = 800 / 0.05 = £16,000 per QALY
```

- England: mas mababa sa £20k → mapopondohan. Pinakamataas na maipagtatanggol na presyo: sa λ = £20,000, price_max = 0.05 × 20,000 + mga offset = £1,000 + mga offset.
- Komersiyal na balangkas ng US sa $150k/QALY: malayong mas mataas ang value-based na presyo.
- Hangganang bansa na $4,000 na GDP bawat tao: dapat mas mura sa ~$200 neto ang parehong produkto.

Iisang produkto, tatlong pamilihan, tatlong presyo — ang hangganan *ang* modelo ng pagpepresyo. Ito ang value-based pricing, pinatakbo nang pabaligtad mula sa λ.

## Kaugnayan sa software engineering

May pahiwatig na λ ang bawat organisasyon ng inhinyeriya: ang hadlang kung saan nila pinopondohan ang tool bawat natipid na oras ng inhinyero. Ang paggawa nitong hayag — "pinopondohan namin ang anumang mas mababa sa £40 bawat kapani-paniwalang natipid na oras" — ay nagpapahintulot ng league table ng puhunan sa platform, gaya ng pagraranggo ng gastos sa kalusugan ng cost-per-QALY league table. Nalilipat din ang aral ng panig ng suplay: ang tunay mong panloob na λ ay ang nalilikha ng *kasalukuyang* backlog sa gilid, hindi ang sinasabi ng pamunuan na halaga ng oras.

## Mga patibong

- **Pamimili ng hangganan** sa iba't ibang hurisdiksiyon o pagbanggit sa kisame ng HST para sa karaniwang produkto.
- **Pagtrato sa λ bilang sahig ng presyo**: kailangan pero hindi sapat ang pagpasa sa hangganan — maaari pa ring pabagsakin ng [epekto sa badyet](../pagsusuri-ng-epekto-sa-badyet/) ang produktong abot-kaya bawat yunit.
- **Pagbalewalang gumagalaw ang mga hangganan**: binabago ng severity modifier ng NICE (2022) at mga pana-panahong pagsusuri ang epektibong λ; lagyan ng petsa ang mga pahayag.
- **Paghahambing ng ICER sa hangganang nasa ibang pera nang hindi muna kino-convert**: tingnan ang [paghahambing ng ICER sa magkaibang pera](../paghahambing-ng-icer-sa-magkaibang-pera/) — mahalaga sa metodolohiya ang paraan ng conversion (purchasing power parity laban sa palitan sa pamilihan), hindi detalye ng pag-round.
- **Pagkalito ng pagpapahalagang batay sa λ sa tradisyon ng VSL/VPF ng pamilihan ng paggawa**: magkaibang tradisyong teoretikal ang pinagmulan (metodolohiyang limitado ng badyet sa kalusugan laban sa revealed preference mula sa palitan ng sahod at panganib) at hindi laging napagkakasundo — para sa alternatibong paraan ng pagpapahalaga sa buhay, tingnan ang [Halaga ng Istatistikal na Buhay](../halaga-ng-istatistikal-na-buhay/).

## Mga sanggunian

- NICE: changes to cost-effectiveness thresholds. <https://www.nice.org.uk/news/articles/changes-to-nice-s-cost-effectiveness-thresholds-confirmed>
- Empirical NICE threshold analysis, Value in Health 2024. <https://www.sciencedirect.com/science/article/pii/S1098301524000858>
- Claxton K, et al. HTA 2015;19(14). <https://www.journalslibrary.nihr.ac.uk/hta/hta19140/>
- ICER 2023 Value Assessment Framework. <https://icer.org/wp-content/uploads/2023/09/ICER_2023_VAF_For-Publication_092523.pdf>
