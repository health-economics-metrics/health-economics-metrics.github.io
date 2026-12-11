# Pagkuha ng Utility sa Time Trade-Off (TTO)

Ang TTO ay pamantayang paraan ng tuwirang pagkuha ng halaga ng utility ng kalagayang pangkalusugan mula sa tumutugon, sa halip na umimbento. Isa ito sa mga paraan — kasama ang standard gamble at discrete-choice experiment — na naglalabas ng mga value set sa likod ng mga instrumentong gaya ng [EQ-5D](../eq-5d/), at samakatuwid sa karamihan ng kuwenta ng [QALY](../taon-ng-buhay-na-inayos-sa-kalidad/).

## Bakit ito mahalaga

Bawat timbang ng utility na pumapasok sa kuwenta ng QALY ay may pinanggalingan. TTO ang paraan: para sa kalagayang itinuturing na mas mabuti kaysa kamatayan, tinatanong ang tumutugon kung ilang taong `X` sa ganap na kalusugan ang ituturing niyang katumbas ng `T` taon sa may-kapansanang kalagayan (`X &lt; T`); ang utility ay `X / T`. Para sa kalagayang itinuturing ng ilan na mas masahol pa sa kamatayan, bumibigay ang karaniwang pormula (hindi nito malinis na maipakikita ang utility na mas mababa sa sero), kaya pinalawak na TTO ang ginagamit. Ang software engineer o analyst na tumatanggap sa timbang ng utility bilang ibinigay na input, nang hindi alam na kailangan ng napatunayang protokol para malikha ito, ay may hawak na bilang na hindi niya maipagtatanggol kapag hinamon.

## Ang matematika

```
Standard TTO (state better than death):
  utility = time_in_full_health / time_in_impaired_state

Extended TTO (state worse than death):
  utility = -time_traded_for_death / (total_duration - time_traded_for_death)
```

`time_in_full_health` / `time_in_impaired_state` — mga taong `X` sa ganap na kalusugan na hinusgahang katumbas ng `T` taon sa may-kapansanang kalagayan. `time_traded_for_death` / `total_duration` — sa pormulang mas-masahol-sa-kamatayan, ang mga taong `a` mula sa `T` taong natitirang buhay na ipagpapalit ng tumutugon sa agarang kamatayan, na mas pinipili ang `T − a` taon sa ganap na kalusugan na susundan ng kamatayan kaysa `T` taon sa kalagayang mas masahol sa kamatayan. Negatibo ang resulta, nakaangkla na kamatayan = 0.

## Halimbawang kinuwenta

**Karaniwan**: nasa may-kapansanang kalagayan ang tumutugon nang 10 taon at pantay sa kanya ang 7 taon sa ganap na kalusugan: utility = 7 / 10 = **0.7**.

**Mas masahol sa kamatayan**: sa 10 taong natitirang buhay, ipagpapalit ng tumutugon ang 2 taon sa agarang kamatayan — mas pinipili ang 8 taon sa ganap na kalusugan na susundan ng kamatayan kaysa 10 taon sa kalagayang mas masahol: utility = −2 / (10 − 2) = −2 / 8 = **−0.25**.

## Kaugnayan sa software engineering

Baligtad na lumalapat dito ang puntong nararanasan ng DevEx o engagement survey kapag pinamamarkahan ang tao sa di-nasuring iskalang 0–10: umiiral ang TTO mismo dahil hindi napatunayang paraan ang "ipamarka lang sa tao." Bago magtayo ng pinagsamang index — marka ng DevEx, index ng engagement, iskala ng burnout — sa ibabaw ng sariling markang bilang, itanong kung ano ang kumuha nito at kung napatunayan ang paraang iyon, ang parehong tanong ng mga ekonomista sa kalusugan sa timbang ng utility bago ito pumasok sa QALY.

## Mga patibong

- **Paglalahat ng halaga ng indibiduwal**: ang halaga ng TTO ay kinukuha sa *sample* ng publiko (o pasyente), hindi sa taong pinagpapasyahan ang pangangalaga — sampling error ang paggamit sa halaga ng isang tumutugon na parang pangkalahatan.
- **Maling pormula para sa kalagayan**: ipinagpapalagay ng karaniwang pormula na malinaw na mas mabuti ang kalagayan kaysa kamatayan; ang paglalapat nito sa kalagayang itinuturing ng ilan na mas masahol, nang hindi lumilipat sa pinalawak na pormula, ay tahimik na naglalabas ng maling (positibong) utility.
- **Di-maihahambing na tagal**: ang mga halagang kinuha gamit ang magkaibang tagal na `T` sa paghahambing na mas-masahol ay hindi tuwirang maihahambing nang hindi tinitiyak na pare-pareho ang `T` sa disenyo.

## Mga sanggunian

- Torrance GW. "Social preferences for health states: an empirical evaluation of three measurement techniques." Socioecon Plan Sci. 1976;10(3):129-36.
- Patrick DL, Starks HE, Cain KC, Uhlmann RF, Pearlman RA. "Measuring preferences for health states worse than death." Med Decis Making. 1994;14(1):9-18.
