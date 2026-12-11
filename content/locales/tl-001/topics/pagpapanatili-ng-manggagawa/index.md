# Pagpapanatili ng Manggagawa

Sinusukat ng ekonomiya ng pagpapanatili ng manggagawa ang gastos ng pag-alis ng tauhan sa sistemang pangkalusugan — pagre-recruit, onboarding, pagtakip sa bakante — at samakatuwid ang halaga ng software na nagbabawas ng pagkapagod na administratibo. Pangunahing sanhi ng pag-alis at pagliban dahil sa sakit sa NHS ang burnout mula sa paulit-ulit na gawaing datos.

## Bakit ito mahalaga

Kapag umalis ang klinisyan, tatlong beses nagbabayad ang trust: para humanap ng kapalit (anunsiyo, bayad sa ahensiya, panayam), para sanayin ito (mga buwang mababa ang produktibidad, pagsubaybay), at para takpan pansamantala ang bakante — karaniwan sa ahensiya o locum sa 2–3× ng substantive na rate ng Agenda for Change (tingnan ang [naiiwasang gastos sa outsourcing](../naiiwasang-gastos-sa-outsourcing/) at [matitigas na tipid na naglalabas ng pera](../matitigas-na-tipid-na-naglalabas-ng-pera/)). Dahil tunay na pera ang gastos ng pag-alis, isa ang pagpapahusay ng pagpapanatili sa iilang benepisyo sa manggagawa na maiipon ng direktor ng pananalapi. Laging kabilang ang sagabal na administratibo sa mga pangunahing binabanggit na sanhi ng burnout sa klinika, kaya gastos ito na matutugunan ng software.

## Ang matematika

```
Cost per leaver = recruitment cost + onboarding/productivity-ramp cost
                + vacancy cover premium × vacancy duration

Annual turnover cost = headcount × turnover rate × cost per leaver

Value of software  = headcount × Δturnover rate × cost per leaver
                   + sickness-absence reduction × cover cost/day
```

Dalawang tinantyang kawing ang tanikala ng sanhi — software → burnout/sagabal, at burnout → pag-alis — kaya patunayan ang pareho (survey ng tauhan bago/pagkatapos; nailathalang ugnayan ng burnout at attrition) at panatilihing katamtaman ang inaangking Δ.

## Halimbawang kinuwenta

May 1,200 nars ang isang trust; 11%/taon ang umaalis. Gastos bawat umalis:

```
Recruitment ≈ £4,500;  onboarding/ramp ≈ £6,000
Vacancy cover: 4 months × 0.6 WTE covered by agency premium ≈ £8,000
Total ≈ £18,500 per leaver
Baseline turnover cost = 1,200 × 0.11 × 18,500 ≈ £2.44M/year
```

Ang software laban sa pasaning dokumentasyon (kusang napupunang pagtatasa, single sign-on, diktasyon) ay kapani-paniwalang nagpapagalaw sa pag-alis nang 1 porsiyentong punto:

```
Value = 1,200 × 0.01 × 18,500 = £222,000/year cash-relevant
```

Kapani-paniwala ang pahayag na 1 punto na may marka ng sagabal mula sa survey ng tauhan; hindi ang 4 na punto. Patakbuhin ang [tornado](../pagsusuri-ng-sensibilidad/) sa Δ ng pag-alis: nangingibabaw ito sa lahat sa modelo.

## Kaugnayan sa software engineering

Magkapareho at mas mahina ang dokumentasyon ng matematika ng pagpapanatili sa inhinyeriya: 6–12 buwan ng buong suweldo ang pagpapalit ng senior na inhinyero (recruiting, ramp, nawalang konteksto), kaya ang organisasyong 200 tao na may 15% attrition ay sumusunog ng milyon-milyon taun-taon sa pag-alis. Ang puhunan sa karanasan ng developer ([SPACE at DevEx](../space-at-devex/)) ang tuwirang kahanay ng pagpapagaan ng dokumentasyon sa nars — at dapat bigyang-katwiran sa parehong paraan: nasukat na marka ng sagabal, katamtamang inaangking epekto sa attrition, gastos bawat umalis mula sa sarili mong datos sa pananalapi. Ang disiplinang pangkalusugan na dapat gayahin ay *tapat na pagkuwenta sa umalis* sa halip na pagtatalo kung "talaga" bang umaalis ang tao dahil sa tool.

## Mga patibong

- **Pag-uugnay ng lahat ng galaw ng pag-alis sa interbensiyon mo** — malayong mas malakas gumalaw ang pamilihan ng paggawa kaysa software; gumamit ng control group o kahit pagsasaayos sa takbo ng sektor.
- **Dobleng pagbibilang**: nagsasapaw ang tipid sa pagpapanatili at tipid sa ahensiya (*gastos sa ahensiya* ang pagtakip sa bakante); pagkasunduin ang mga linya.
- **Pagbalewala sa lag**: tumutugon ang attrition na dulot ng burnout sa pagbabago ng sagabal sa loob ng 1–2 taon, hindi sa susunod na quarter.

## Mga sanggunian

- NHS England, reducing agency spend. <https://www.england.nhs.uk/long-read/reducing-agency-spend-in-the-nhs/>
- NHS Staff Survey (burnout and intention-to-leave data). <https://www.nhsstaffsurveys.com/>
