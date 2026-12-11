# Pagtitipid na Naglalabas ng Pera at Hindi

Ang pagtitipid na naglalabas ng pera (cash-releasing) ay nagbabawas ng aktuwal na gastusin — lumiliit ang isang linya ng badyet. Ang pagtitipid na hindi naglalabas ng pera ay naglilibre ng oras o kapasidad na *muling nagagamit* sa halip na naiipon. Itinuturing ng mga direktor ng pananalapi sa sistemang pangkalusugan na magkaibang uri ang mga ito, at dapat ganoon din ikaw.

## Bakit ito mahalaga

Ito ang pinakamatalas na pagsubok ng katapatan sa anumang digital na business case sa pambansang serbisyong pangkalusugan. Hayagang inuuri ng mga balangkas ng benepisyo ng NHS ang bawat inaangking benepisyo bilang naglalabas ng pera, hindi naglalabas ng pera, o husay-uri. Karamihan sa "tipid" ng digital health — natipid na minuto ng klinisyan bawat pasyente, mas mabilis na dokumentasyon — ay hindi naglalabas ng pera: may halaga, pero hindi binabawasan ang depisit. Pera lang ang magagastos ng CFO ng trust na may kakulangan sa pondo. Tingnan din ang [matitigas na pagtitipid na naglalabas ng pera](../matitigas-na-tipid-na-naglalabas-ng-pera/).

## Ang matematika

```
Cash-releasing saving   = budget line before − budget line after
                          (must be extractable: a cancelled contract, closed ward,
                           reduced agency spend, avoided purchase)

Non-cash-releasing value = time released × unit cost of that time
                          (valued at opportunity cost; the money is NOT extractable)
```

Ang iisang pangyayari (isang oras na natipid) ay napupunta sa isa o sa kabilang uri depende sa susunod na mangyayari:

```
hour saved → overtime/agency shift cancelled        → cash-releasing
hour saved → clinician sees one more waiting patient → non-cash-releasing (capacity)
hour saved → absorbed into slack, nothing changes    → no benefit at all
```

## Halimbawang kinuwenta

Nakatitipid ang software ng 30 minuto bawat shift sa bawat isa sa 100 nars. Iyon ay 100 × 0.5 × 5 shift/linggo × 46 linggo ≈ 11,500 oras/taon. Sa gastos ng amo sa Band 5 na mga £25/oras, ang nakatutuksong pambungad ay £287,500/taon.

Ang tapat na paghahati:

- 20% ng oras ay tumatama kung saan nagbabayad ang mga ward ng premium na bank/agency para takpan ang lampas-oras na dokumentasyon: 2,300 oras × £35 na rate ng ahensiya = **£80,500 na naglalabas ng pera** (mga shift na talagang hindi na na-book).
- 60% ay inililipat sa tuwirang pag-aalaga ng pasyente: 6,900 oras × £25 = **£172,500 na kapasidad na hindi naglalabas ng pera** — tunay na halaga, iniuulat nang hiwalay, hindi kailanman tinatawag na "tipid."
- 20% ay naglalaho sa mga pahinga at abala: **£0**. Kathang-isip kung aangkinin.

Kapani-paniwala ang business case na naglalahad ng £80.5k pera + £172.5k kapasidad. Ang naglalahad ng £287.5k na "tipid" ay itatakwil ng unang accountant na magbasa.

## Kaugnayan sa software engineering

Magkaparehong lohika ang namamahala sa ROI ng AI coding assistant: ang "30 minuto bawat developer bawat araw" ay kapasidad na hindi naglalabas ng pera maliban kung talagang bumaba ang bilang ng tauhan, gastos sa kontratista, o gastos sa cloud. Iulat nang hiwalay ang mga uri:

- Naglalabas ng pera: kinanselang kontratista, itinigil na lisensiya ng tool, bumabang gastos sa cloud.
- Kapasidad: mga feature na naipadala nang mas maaga (halaga sa pamamagitan ng [gastos ng pagkaantala](../gastos-ng-pagkaantala/)), nabawasang backlog.
- Wala: mga natipid na minutong nagkapira-piraso sa pagpapalit-konteksto.

Subaybayan din kung *saan talaga napunta ang nalibreng oras* — umiiral ang pagsasakatuparan ng benepisyo ([benefits-realization.md](../pagsasakatuparan-ng-benepisyo/)) dahil madalas sumingaw sa audit ang inaangking dagdag na kapasidad.

## Mga patibong

- **Pagpaparami ng minuto sa suweldo at pagtawag dito na tipid** — ang pangunahing kasalanan.
- **Pagpapahalaga sa nalibreng oras sa karaniwang buong gastos** gayong mababa ang halaga ng marginal na gamit nito — tingnan ang [marginal laban sa average cost](../marginal-laban-sa-karaniwang-gastos/).
- **Pagbibilang ng iisang oras nang dalawang beses**: bilang pera (naiwasang shift) at bilang kapasidad (dagdag na pasyenteng natingnan).

## Mga sanggunian

- NHS Digital connectivity business case guidance, economic case (benefit categories). <https://digital.nhs.uk/services/networks-and-connectivity-transformation-frontline-capabilities/connectivity-hub/advice-and-guidance/making-the-business-case-for-connectivity-infrastructure-investment---guidance/economic-case>
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
