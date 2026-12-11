# Koncentrācijas indekss

Koncentrācijas indekss (Wagstaff, Paci, van Doorslaer, 1991) ir standarta statistiskais mērs ar sociāli ekonomisko stāvokli saistītai veselības rādītāja nevienlīdzībai, no -1 līdz 1. Negatīvs nozīmē, ka veselības rādītājs koncentrēts sociāli ekonomiski nelabvēlīgajos, pozitīvs — labāk situētajos, un nulle nozīmē, ka konsekventa sociāli ekonomiska gradienta nav — tas aizdomas par nevienmērīgu sadalījumu pārvērš vienā salīdzināmā skaitlī.

## Kāpēc tas ir svarīgi

Programma kopumā var izskatīties efektīva un tomēr gandrīz visu labumu dot cilvēkiem, kas jau bija labāk situēti. Tieši šādas sadalījuma bažas aprakstoši izseko [sasniedzamība un vienlīdzība](../sasniedzamība-un-vienlīdzība/) — sasniedzamība pa trūkuma kvintilēm, vienlīdzības plaisa starp augšējo un apakšējo grupu —, taču sadalīta tabula nesaspiežas vienā tendences līnijā, un to nevar viegli salīdzināt starp divām pilnīgi atšķirīgām intervencēm, ko mēra dažādās skalās. Koncentrācijas indekss atrisina abas problēmas: to aprēķina vienādi jebkuram veselības rādītājam pret jebkuru sociāli ekonomisko ranžējumu, tāpēc nacionāls veselības dienests var izsekot, vai konkrēta digitāla pakalpojuma nevienlīdzība no laidiena uz laidienu paplašinās vai sašaurinās, un tajā pašā normalizētajā skalā salīdzināt lietotnes ieviešanas sadalījuma taisnīgumu, piemēram, ar skrīninga programmu.

## Matemātika

```
CI = (2 / mean(health_values)) × Cov(health_values, socioeconomic_ranks)

Cov(X, Y) = mean(X × Y) − mean(X) × mean(Y)   (population covariance)

socioeconomic_ranks: each person's fractional rank in the socioeconomic
distribution, in [0, 1] (0 = most disadvantaged, 1 = most advantaged;
for grouped/banded data, conventionally the midpoint rank of each group)
```

Šī ir "ērtā kovariācijas formula" (O'Donnell, van Doorslaer, Wagstaff, Lindelow, Pasaules Banka, 2008) — praktiķu standarta saīsne koncentrācijas indeksa aprēķinam tieši no sapāriem novērojumiem, vispirms nezīmējot un neintegrējot zem koncentrācijas līknes.

## Izstrādāts piemērs

Pašnovērtēts labas veselības punkts (1 = sliktākais, 4 = labākais), novērots četrās vienāda lieluma sociāli ekonomiskajās kvartilēs, katru pārstāvot ar kvartiles viduspunkta rangu:

```
health_values        = [1.0, 2.0, 3.0, 4.0]
socioeconomic_ranks  = [0.125, 0.375, 0.625, 0.875]

mean(health_values)        = 2.5
mean(health × rank)        = mean([0.125, 0.75, 1.875, 3.5]) = 1.5625
mean(socioeconomic_ranks)  = 0.5

Cov = 1.5625 − 2.5 × 0.5 = 0.3125

CI = 2 × 0.3125 / 2.5 = 0.25
```

Pozitīvs `0.25` nozīmē, ka šis veselības punkts koncentrēts sociāli ekonomiski labvēlīgākajā grupā — augstākus punktus devušie respondenti sliecas uz ranžējuma labāk situēto galu.

## Saistība ar programmatūras inženieriju

Šis ir tas pats uz kovariāciju balstītais nevienlīdzības mērījums, ko lieto ekonomikā vispār (Džini koeficienta radinieks), un tas atbilst mērīšanai, vai programmatūras produkta labumi koncentrējas jau labvēlīgākos lietotāju segmentos, nevis izkliedējas taisnīgi — tiešs [sasniedzamības un vienlīdzības](../sasniedzamība-un-vienlīdzība/) (RE-AIM "sasniedzamības" dimensijas) paplašinājums par formālu statistisku mēru, nevis aprakstītu plaisu. Kur sasniedzamība un vienlīdzība ziņo ietekmi pa slāņiem, koncentrācijas indekss visu sadalījumu saspiež vienā skaitlī ar zīmi, kas der kā viens izsekots KPI pa laidieniem — praktiski panelim, kur pilns sadalījums neder.

## Biežākās kļūdas

- **Zīmes konvencijas dreifs**: zīme atkarīga no tā, kā definēts gan veselības rādītājs, gan rangs — apgriežot vienu, zīme apgriežas, tāpēc lietotā konvencija vienmēr skaidri jānorāda līdzās katrai ziņotai vērtībai.
- **Robežu rangi viduspunktu vietā**: grupētiem vai joslās sadalītiem sociāli ekonomiskiem datiem (piem., kvintilēm) vajag katras grupas daļskaitļa rangu tās *viduspunktā*, nevis robežā, citādi indekss ir nobīdīts.
- **"Tuvu nullei" lasīšana kā "nevienlīdzības nav"**: koncentrācijas indekss tuvu nullei nozīmē "nav konsekventa sociāli ekonomiska gradienta", nevis absolūtā nozīmē "nav nevienlīdzības" — pretēju virzienu nevienlīdzības var viena otru kompensēt.

## Avoti

- Wagstaff A, Paci P, van Doorslaer E. "On the measurement of inequalities in health." Soc Sci Med. 1991;33(5):545-57.
- O'Donnell O, van Doorslaer E, Wagstaff A, Lindelow M. "Analyzing Health Equity Using Household Survey Data." World Bank. 2008 — the standard practitioner handbook, source of the convenient covariance formula used here. <https://openknowledge.worldbank.org/entities/publication/98380884-0d1d-53d2-b95f-ec6be2019414>
