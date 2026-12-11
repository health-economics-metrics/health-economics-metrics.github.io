# Indeks ng Konsentrasyon

Ang Concentration Index (Wagstaff, Paci, van Doorslaer, 1991) ang pamantayang estadistikal na sukat ng di-pagkakapantay na kaugnay ng sosyo-ekonomiya sa isang variable ng kalusugan, mula -1 hanggang 1. Ang negatibo ay nangangahulugang nakakonsentra ang variable sa mga dehado sa sosyo-ekonomiya, ang positibo ay sa mga nakaaangat, at ang sero ay walang pare-parehong sosyo-ekonomiyang gradient — ginagawa nitong iisang maihahambing na bilang ang hinala tungkol sa di-pantay na distribusyon.

## Bakit ito mahalaga

Maaaring mukhang mabisa sa kabuuan ang programa at ihatid pa rin ang benepisyo halos lahat sa mga dati nang nakaaangat. Ang ganitong alalahanin sa distribusyon ang mismong sinusubaybayan ng [abot at pagkakapantay](../abot-at-pagkakapantay/) nang palarawan — abot na hinati sa quintile ng kahirapan, agwat ng pagkakapantay sa pagitan ng pinakamataas at pinakamababang grupo — pero hindi naipipiga sa iisang linya ng takbo ang hinating talahanayan, at hindi madaling maihambing sa dalawang lubos na magkaibang interbensiyon na magkaiba ang iskala. Nilulutas ng Concentration Index ang dalawa: pareho ang pagkuwenta sa anumang variable ng kalusugan laban sa anumang ranggong sosyo-ekonomiya, kaya masusubaybayan ng pambansang serbisyo kung lumalawak o kumikitid ang di-pagkakapantay ng isang digital na serbisyo sa bawat release, at maihahambing ang pagkamakatarungan ng distribusyon ng pagpapakalat ng app laban sa, halimbawa, programa ng screening, sa iisang normalisadong iskala.

## Ang matematika

```
CI = (2 / mean(health_values)) × Cov(health_values, socioeconomic_ranks)

Cov(X, Y) = mean(X × Y) − mean(X) × mean(Y)   (population covariance)

socioeconomic_ranks: each person's fractional rank in the socioeconomic
distribution, in [0, 1] (0 = most disadvantaged, 1 = most advantaged;
for grouped/banded data, conventionally the midpoint rank of each group)
```

Ito ang "maginhawang pormula ng covariance" (O'Donnell, van Doorslaer, Wagstaff, Lindelow, World Bank 2008) — ang karaniwang pintasan ng mga praktisyoner para tuwirang kuwentahin ang Concentration Index mula sa magkapares na obserbasyon, nang hindi muna gumuguhit at nag-iintegrate sa ilalim ng concentration curve.

## Halimbawang kinuwenta

Sariling-ulat na marka ng mabuting kalusugan (1 = pinakamasama, 4 = pinakamabuti) na naobserbahan sa apat na magkakasinlaking sosyo-ekonomiyang quartile, bawat isa ay kinakatawan ng gitnang ranggo ng quartile:

```
health_values        = [1.0, 2.0, 3.0, 4.0]
socioeconomic_ranks  = [0.125, 0.375, 0.625, 0.875]

mean(health_values)        = 2.5
mean(health × rank)        = mean([0.125, 0.75, 1.875, 3.5]) = 1.5625
mean(socioeconomic_ranks)  = 0.5

Cov = 1.5625 − 2.5 × 0.5 = 0.3125

CI = 2 × 0.3125 / 2.5 = 0.25
```

Nangangahulugan ang positibong `0.25` na nakakonsentra ang markang ito sa grupong nakaaangat sa sosyo-ekonomiya — mas nakahilig sa nakaaangat na dulo ng ranggo ang mga tumutugong mas mataas ang marka.

## Kaugnayan sa software engineering

Ito ang parehong sukat ng di-pagkakapantay na batay sa covariance na ginagamit sa ekonomiks sa pangkalahatan (pinsan ng Gini coefficient), at tumutugma sa pagsukat kung nakakonsentra ba ang benepisyo ng produktong software sa mga segment ng user na dati nang may kalamangan sa halip na pantay na nakakalat — tuwirang pagpapalawak ng [abot at pagkakapantay](../abot-at-pagkakapantay/) (dimensiyong "reach" ng RE-AIM) tungo sa pormal na estadistikal na sukat sa halip na inilarawang agwat. Kung saan iniuulat ng abot-at-pagkakapantay ang epekto bawat stratum, pinipiga ng Concentration Index ang buong distribusyon sa iisang may-tandang bilang, angkop bilang iisang sinusubaybayang KPI sa mga release — praktikal sa dashboard, kung saan hindi praktikal ang buong hinating paghahati.

## Mga patibong

- **Pag-iiba ng kombensiyon ng tanda**: nakasalalay ang tanda sa pagtukoy ng variable ng kalusugan at ng ranggo — binabaligtad ito ng pagbaligtad ng alinman, kaya dapat laging hayagang isaad ang kombensiyon katabi ng anumang iniulat na halaga.
- **Ranggong hangganan sa halip na gitna**: kailangan ng nakagrupo o nakabandang datos (hal. quintile) ang praksiyonal na ranggo ng bawat grupo sa *gitna* nito, hindi sa hangganan, kung hindi, may pagkiling ang indeks.
- **Pagbasa sa "malapit sa sero" bilang "walang di-pagkakapantay"**: ang indeks na malapit sa sero ay "walang pare-parehong sosyo-ekonomiyang gradient," hindi "walang di-pagkakapantay" sa ganap na diwa — maaaring magkansela ang mga di-pagkakapantay sa magkasalungat na direksiyon.

## Mga sanggunian

- Wagstaff A, Paci P, van Doorslaer E. "On the measurement of inequalities in health." Soc Sci Med. 1991;33(5):545-57.
- O'Donnell O, van Doorslaer E, Wagstaff A, Lindelow M. "Analyzing Health Equity Using Household Survey Data." World Bank. 2008 — the standard practitioner handbook, source of the convenient covariance formula used here. <https://openknowledge.worldbank.org/entities/publication/98380884-0d1d-53d2-b95f-ec6be2019414>
