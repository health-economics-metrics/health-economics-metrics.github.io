# Kapasidad na Lumilikha ng Halaga (Pagbawi sa Operasyon)

Ang kapasidad na lumilikha ng halaga ay ang "benepisyo ng pagkakataon" ng nalibreng oras: kung ano ang *magagawa* na ngayon ng ospital sa mga oras na pinakawalan ng software mo. Ito ang sukatang pinakamahalaga sa mga Chief Operating Officer at Medical Director, dahil nagsasalita ito sa salaping batayan ng pamamahala sa kanila — aktibidad, target, at bilis ng pagbawi.

## Bakit ito mahalaga

Humaharap ang NHS sa napakalaking backlog ng pagsangguni-hanggang-gamutan, at ang mga trust na bumabagsak sa pambansang pamantayan ng paghihintay ay humaharap sa pagsisiyasat at interbensiyon (tingnan ang [pagsangguni hanggang gamutan](../mula-pagsangguni-hanggang-gamutan/)). Mabagal at limitado ang pagkuha ng tauhan; takda ang ari-arian. Ang tanging mabilis na pingga ay ang pagkuha ng mas maraming aktibidad na may halaga mula sa umiiral na tauhan at espasyo. Ang software na bumabawi ng oras ng espesyalista ay hindi lang "nakatitipid ng pera" — *lumilikha ito ng kapasidad*: mga klinikang hindi sana umiiral, mga pagtatasang hindi sana maiiskedyul, nang walang bagong tauhan o gusali.

## Ang matematika

```
Hidden capacity created = time released → activity units enabled × scheme value

Activity units: outpatient attendances, pre-op assessments, monitoring reviews
Scheme value:   national tariff / NHS Payment Scheme prices
                (see national-tariff-and-unit-costs.md)
```

Ito ang pagpapahalaga batay sa output ng [oras ng practitioner](../oras-ng-practitioner/), pinalaki sa antas ng linya ng serbisyo at ipinahayag sa yunit ng aktibidad na pinagpaplanuhan na ng koponan ng operasyon.

## Halimbawang kinuwenta

Nagpapatakbo ang mga espesyalistang nars na Band 6 ng klinika ng pagtatasa bago operasyon. Binabawi ng awtomasyon ng dokumentasyon ang 1 oras/araw sa bawat isa sa 25 nars; kasya ang 2 pagtatasa bawat oras.

```
Extra assessments = 25 nurses × 2/day × 250 days = 12,500/year
At ~£120 scheme value per pre-op assessment:
  12,500 × £120 = £1.5M/year of care capacity created
```

— nang walang ni isang bagong nars o silid. (Inilagay ng malawakang binabanggit na modelong orihinal na pinagbatayan nito ang bilang na £766,920/taon para sa mas maliit na pangkat; pareho ang huwaran ng aritmetika — lumalaki ang bilang ayon sa nars × sesyon × taripa.) Ang balangkas na operasyonal para sa COO: hindi na limitasyon ng listahan ng theatre ang pagtatasa bago operasyon — bumababa ang kanselasyon sa araw mismo, at tumataas ang paggamit ng theatre, kung saan nagsisimula ang *susunod* na linya ng benepisyo (tingnan ang [pag-optimize ng rekurso sa ibaba ng daloy](../pag-optimize-ng-rekurso-sa-ibaba-ng-daloy/)).

## Kaugnayan sa software engineering

Parehong muling pagbabalangkas ang sumasagip sa mga pahayag ng produktibidad ng developer mula sa matematika ng sahod: ang nalibreng oras ng inhinyeriya, ipinahayag bilang *naipadalang kakayahang hindi sana kayang bilhin ng organisasyon* — feature, migration, gawaing pagiging maaasahan — pinahahalagahan sa binabayaran ng organisasyon para sa ganitong kakayahan sa gilid (rate ng kontratista, o katumbas ng ipinagpalibang pagkuha). May aral din ang balangkas ng COO sa pagpi-pitch ng gawaing platform: ipahayag ang benepisyo sa yunit na pinamamahalaan ang tagapakinig. Aktibidad at target ang iniisip ng pinuno ng operasyon, hindi abstraktong oras; aytem sa roadmap at bilang ng tauhan ang sa pinuno ng inhinyeriya, hindi natipid na minuto.

## Mga patibong

- **Pahayag ng kapasidad na walang demand**: may saysay lang ang 12,500 dagdag na puwang kung pupunuin ng daluyan ng operasyon — suriin ang limitasyon sa ibaba.
- **Halaga ng taripa na walang mekanismo ng bayad**: sa blended payment, maaaring walang dagdag na kita ang dagdag na aktibidad; maaaring pagbawas ng listahan ang halaga (tingnan ang [epekto sa listahan ng paghihintay](../epekto-sa-listahan-ng-paghihintay/)).
- **Paglalahad ng kapasidad bilang pera** — ito ang pangunahing benepisyong hindi naglalabas ng pera; lagyan ng label (tingnan ang [naglalabas ng pera at hindi](../pagtitipid-na-naglalabas-ng-pera-at-hindi/)).

## Mga sanggunian

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
