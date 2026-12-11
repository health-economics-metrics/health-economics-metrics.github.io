# Laika maiņas (TTO) lietderības noskaidrošana

TTO ir standarta metode, kā veselības stāvokļa lietderības vērtību iegūt tieši no respondenta, nevis izdomāt. Tā ir viena no noskaidrošanas metodēm — līdzās standarta azartspēlei un diskrētās izvēles eksperimentiem —, kas rada vērtību kopas aiz tādiem instrumentiem kā [EQ-5D](../eq-5d/) un tātad aiz lielākās daļas turpmāko [QALY](../kvalitātei-koriģēts-dzīves-gads/) aprēķinu.

## Kāpēc tas ir svarīgi

Katram lietderības svaram, kas ieiet QALY aprēķinā, no kaut kurienes bija jārodas. TTO ir veids, kā: par stāvokli, ko uzskata par labāku nekā nāve, respondentam jautā, cik gadus `X` pilnīgā veselībā viņš uzskatītu par līdzvērtīgiem `T` gadiem pasliktinātā stāvoklī (`X &lt; T`); lietderība ir `X / T`. Stāvoklim, ko daži respondenti uzskata par sliktāku nekā nāvi, standarta formula sabrūk (tā nevar tīri attēlot lietderības zem nulles), tāpēc lieto paplašināto TTO. Programmatūras inženieris vai analītiķis, kas lietderības svaru uztver kā dotu ieeju, nezinot, ka tā iegūšanai vajadzēja validētu noskaidrošanas protokolu, ir viena soļa attālumā no skaitļa, ko nespēs aizstāvēt, ja to apstrīdēs.

## Matemātika

```
Standard TTO (state better than death):
  utility = time_in_full_health / time_in_impaired_state

Extended TTO (state worse than death):
  utility = -time_traded_for_death / (total_duration - time_traded_for_death)
```

`time_in_full_health` / `time_in_impaired_state` — `X` gadi pilnīgā veselībā, ko uzskata par līdzvērtīgiem `T` gadiem pasliktinātā stāvoklī. `time_traded_for_death` / `total_duration` — formulējumā "sliktāk nekā nāve" — `a` gadi no `T` gadu atlikušā mūža, ko respondents apmainītu pret tūlītēju nāvi, dodot priekšroku `T − a` gadiem pilnīgā veselībā, kam seko nāve, nevis `T` gadiem stāvoklī, kas sliktāks par nāvi. Rezultāts ir negatīvs, noenkurots tā, ka nāve = 0.

## Izstrādāts piemērs

**Standarta**: respondents 10 gadus ir pasliktinātā stāvoklī un viņam ir vienalga starp to un 7 gadiem pilnīgā veselībā: lietderība = 7 / 10 = **0,7**.

**Sliktāk nekā nāve**: no 10 gadu atlikušā mūža respondents 2 gadus apmainītu pret tūlītēju nāvi — viņš dod priekšroku 8 gadiem pilnīgā veselībā, kam seko nāve, nevis 10 gadiem stāvoklī, kas sliktāks par nāvi: lietderība = −2 / (10 − 2) = −2 / 8 = **−0,25**.

## Saistība ar programmatūras inženieriju

Tas pats, ar ko saskaras DevEx vai iesaistes aptauja, kad liek cilvēkiem kaut ko novērtēt neizpētītā 0–10 skalā, šeit darbojas pretējā virzienā: TTO pastāv tieši tāpēc, ka "vienkārši lūgt cilvēkiem novērtēt" pats par sevi nav validēta noskaidrošanas metode. Pirms būvēt saliktu indeksu — DevEx vērtējumu, iesaistes indeksu, izdegšanas skalu — virs pašnovērtēta skaitļa, pajautājiet, kas to ieguva un vai metode bija validēta, tieši to pašu, ko veselības ekonomisti jautā par lietderības svaru, pirms tas nonāk QALY.

## Biežākās kļūdas

- **Individuālu vērtību vispārināšana**: TTO vērtības iegūst no sabiedrības (vai pacientu) *izlases*, nevis no cilvēka, par kura aprūpi lemj — viena respondenta TTO vērtības lietošana, it kā tā vispārinātos, ir izlases kļūda.
- **Nepareizs formulējums stāvoklim**: standarta TTO formula pieņem, ka stāvoklis nepārprotami ir labāks nekā nāve; piemērojot to stāvoklim, ko daži uzskatītu par sliktāku par nāvi, un nepārejot uz paplašināto formulējumu, klusi iegūst nepareizu (pozitīvu) lietderību.
- **Nesalīdzināmi ilgumi**: TTO vērtības, kas iegūtas ar atšķirīgu atlikušā mūža ilgumu `T` salīdzinājumam "sliktāk nekā nāve", nav tieši salīdzināmas, ja pētījuma dizains `T` nesaglabāja nemainīgu.

## Avoti

- Torrance GW. "Social preferences for health states: an empirical evaluation of three measurement techniques." Socioecon Plan Sci. 1976;10(3):129-36.
- Patrick DL, Starks HE, Cain KC, Uhlmann RF, Pearlman RA. "Measuring preferences for health states worse than death." Med Decis Making. 1994;14(1):9-18.
