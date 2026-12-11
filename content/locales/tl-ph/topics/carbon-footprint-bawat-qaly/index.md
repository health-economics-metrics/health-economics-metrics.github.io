# Carbon Footprint bawat QALY

Ang carbon bawat QALY ay ratio ng kahusayan — carbon emission ng interbensiyon (o naiwasang emission) na hinati sa QALY na inihahatid nito — tuwirang kahanay ng gastos bawat QALY, kaya natatasa ang kahusayan sa carbon katabi ng kahusayan sa gastos. Isang hakbang pa ang "carbon-adjusted net monetary benefit": isinasapera ang epekto sa carbon gamit ang opisyal na non-traded carbon value ng UK Green Book at ibinabawas sa karaniwang [netong benepisyong pera](../netong-benepisyong-pera/).

## Bakit ito mahalaga

Inaasahan na ngayon ng NICE at NHS England na isasaalang-alang ang epekto sa kapaligiran katabi ng gastos at QALY. May pampublikong pangakong net-zero ang NHS: net zero sa tuwirang emission pagsapit ng 2040, at net zero sa buong supply chain pagsapit ng 2045. Binabanggit ng manwal ng ebalwasyon ng teknolohiyang pangkalusugan ng NICE (PMG36) ang pagpapanatiling pangkapaligiran bilang lumilitaw na konsiderasyon sa pagtatasa. Para sa produktong digital health, nangangahulugan itong nagiging ikaapat na haligi ng kaso ng halaga ang carbon, kasabay ng gastos, QALY, at [dominasyon sa hangganan ng kahusayan](../dominasyon-at-ang-hangganan-ng-kahusayan/) — hindi kapalit ng alinman, kundi dimensiyong lalong kailangang iulat ng mahusay na business case.

## Ang matematika

```
Carbon per QALY = total_emissions_tonnes_co2e / total_qalys
  (a negative value means net emissions AVOIDED per QALY gained — a
  double win: better health and lower carbon)

Monetized carbon impact = emissions_tonnes_co2e × carbon_value_per_tonne
  (negative emissions × positive value = a negative cost, i.e. a benefit)

Carbon-adjusted NMB = net_monetary_benefit − monetized_carbon_impact
```

Pinalalawak nito ang ideya ng hangganan ng kahusayan sa gastos/QALY sa ikalawang axis — carbon bawat QALY — parehong lohikang "iplot ang bawat opsiyon at tingnan ang nadodomina" ng [dominasyon at ang hangganan ng kahusayan](../dominasyon-at-ang-hangganan-ng-kahusayan/), inilapat sa carbon sa halip na gastos.

## Halimbawang kinuwenta

Pinapalitan ng serbisyong telehealth ang harapang pagbisita, nakaiiwas ng 5,000 biyahe ng sasakyan/taon sa mga 8kg CO2e bawat isa — 40 toneladang CO2e na naiwasan, kinakatawan bilang negatibong emission (−40.0 tonelada), at naghahatid ng 25 QALY/taon:

```
Carbon per QALY = −40.0 / 25.0 = −1.6 tonnes CO2e avoided per QALY gained
```

Gamit ang non-traded carbon value ng Green Book (halimbawang bilang, sentral na non-traded value ng 2023 ≈ £269/tonelada CO2e — taun-taong ina-update ng Green Book ang halaga ng carbon, patunayang muli bago banggitin sa aktuwal na pagsusuri):

```
Monetized carbon impact = −40.0 × £269 = −£10,760
```

Benepisyong £10,760 ang "gastos" na −£10,760. Kung £500,000 ang netong benepisyong pera ng interbensiyon:

```
Carbon-adjusted NMB = £500,000 − (−£10,760) = £510,760
```

Nagdaragdag sa kaso ang tipid sa carbon sa halip na bumawas — ang dobleng panalo na nilalayong ilantad ng balangkas ng negatibong emission.

## Kaugnayan sa software engineering

Buhay at kasalukuyang salubungan ito sa ekonomiya ng AI/cloud: tunay nang linya sa pagbili ng NHS ang compute carbon footprint ng pagsasanay at pagpapatakbo ng AI model, dahil kailangan ng Carbon Reduction Plan sa mga kontrata ng supplier ng NHS na lampas sa ilang halaga. Sinusubaybayan na ng [ekonomiya ng yunit sa cloud](../ekonomiya-ng-yunit-sa-cloud/) ang gastos bawat yunit ng output ng compute; ang carbon bawat QALY ang likas na template para sa sukatang "gastos sa carbon bawat inference" sa hinaharap na magpapalawak sa modyul na iyon at sa ekonomiya ng yunit ng inference tungo sa dimensiyong pangkapaligiran, bagaman wala pa ang sukatang iyon.

## Mga patibong

- **Pandaraya sa hangganan ng saklaw**: pagbibilang lang ng tuwirang (Scope 1) emission at pag-alis ng supply chain (Scope 3), na karaniwang mayorya ng aktuwal na footprint ng produktong digital health.
- **Paggamit ng lipas na halaga ng carbon**: taun-taong ina-update ng Green Book ang non-traded value, kaya dapat may petsa ang anumang £/tonelada, hindi takdang constant.
- **Pagtrato sa "mahusay sa carbon" bilang kapalit ng "sulit"**: mahinang gamit pa rin ng rekurso ng NHS ang interbensiyong mababa ang carbon at halaga. Ikaapat na haligi ang carbon katabi ng gastos at QALY, hindi kapalit.

## Mga sanggunian

- NHS England, "Delivering a Net Zero National Health Service" (2020, updated 2022). <https://www.england.nhs.uk/greenernhs/publication/delivering-a-net-zero-national-health-service/>
- HM Treasury, The Green Book: Carbon Values supplementary guidance (updated annually; non-traded central value ≈ £269/tCO2e, 2023 — date any citation). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
