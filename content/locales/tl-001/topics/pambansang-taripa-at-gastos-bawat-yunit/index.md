# Pambansang Taripa at Gastos bawat Yunit

Binabayaran ng NHS ang mga tagapagbigay para sa aktibidad sa ilalim ng pambansang listahan ng presyo na nakabatay sa tuntunin — noon ang National Tariff / Payment by Results, pinalitan ng **NHS Payment Scheme (NHSPS)** noong 1 Abril 2023. Sa likod ng mga presyo ay pambansang imprastruktura ng pagkuwenta ng gastos: ang **National Cost Collection (NCC)** at ang kalipunang **PSSRU Unit Costs of Health and Social Care**.

## Bakit ito mahalaga

Ito ang mga denominator ng bawat kapani-paniwalang business case ng NHS. Kapag sinasabing "£160 ang isang pagbisita sa outpatient" o "£31 ang oras ng nars na Band 6," galing sa imprastrukturang ito ang mga bilang — at ang paggamit ng opisyal na bilang sa halip na imbento ang nagpapahambing sa mga independiyenteng ebalwasyon at nagpapatulong sa mga koponan ng pananalapi. Para sa vendor, tinutukoy din ng taripa ang panig ng *kita*: pinahahalagahan sa presyo ng scheme ang aktibidad na pinahihintulutan ng software mo (dagdag na klinika, napunong kama).

## Ang matematika

```
Tariff price per unit of activity (HRG-coded spell, outpatient attendance)
  = national average unit cost (from NCC) × Market Forces Factor (local adjustment)
  under NHSPS: blended fixed + variable ("aligned payment and incentive") elements

NCC unit cost = trust-reported total cost of an activity type / activity volume
                (built on Patient-Level Information and Costing Systems, PLICS)

PSSRU compendium: ~80 standard unit costs (GP consultation, nurse-hour by band,
ED attendance…) — the default source in UK economic evaluations.
```

## Halimbawang kinuwenta

Naglilibre ang software mo ng 1 oras/araw ng nars na Band 6 sa 250-araw na taon ng trabaho:

```
PSSRU-based Band 6 cost incl. overheads ≈ £31/hour (check current edition)
Capacity value = 250 × £31 = £7,750/nurse/year (non-cash-releasing)
```

Bilang alternatibo, gumagawa ang nars ng 2 dagdag na follow-up sa outpatient/araw sa ~£160 na halaga ng scheme: 500 × £160 = **£80,000/taon na pinondohang aktibidad** — sampung beses ang pagkakaiba ng inaangking halaga depende sa muling pagtatalaga, lahat mula sa opisyal na gastos bawat yunit. Parehong masusuri ang dalawang pahayag dahil nailathala ang mga denominator; iyon ang buong punto.

## Kaugnayan sa software engineering

Ito ang huwaran ng **panloob na aklat ng presyo**. Gumagana ang ekonomiyang pangkalusugan sa UK dahil iisang nailathalang gastos bawat yunit ang gamit ng bawat ebalwasyon; karaniwang wala nito ang mga organisasyon ng inhinyeriya, kaya iniimbento ng bawat business case ang sariling gastos ng oras ng inhinyero, insidente, deploy. Maaaring ilathala ng platform team ang ganitong aklat — buong gastos bawat oras ng inhinyero ayon sa antas, bawat insidente ayon sa tindi, bawat minuto ng build — at iatas ang paggamit nito sa lahat ng panukala. Inuulit din ng mga chargeback/showback na sistema ang mga kilalang pagkabigo ng taripa: nagtutulak ng pandaraya sa dami ang presyong average, ng kulang na pagbibigay ang takdang bayad. Ang pag-unlad ng NHSPS mula sa purong bayad ayon sa aktibidad tungo sa halong takda at pabagu-bago ay dalawampung taon ng aral sa disenyo ng insentibo para sa panloob na pagpepresyo ng platform.

## Mga patibong

- **Lipas na bilang**: taun-taong nagbabago ang presyo ng NCC, PSSRU, at NHSPS — lagyan ng petsa ang bawat bilang.
- **Hindi gastos ang presyo ng taripa**: pambansang average na may pagsasaayos ang mga presyo; iba ang lokal mong marginal na gastos (tingnan ang [marginal laban sa average cost](../marginal-laban-sa-karaniwang-gastos/)).
- **Pagpapahalaga sa kapasidad sa taripa nang walang mekanismo** para talagang maihatid at mabayaran ang dagdag na aktibidad.

## Mga sanggunian

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
