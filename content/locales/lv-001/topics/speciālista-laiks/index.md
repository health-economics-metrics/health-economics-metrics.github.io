# Speciālista laiks

Speciālista laiks ir trūcīgākais resurss lielākajā daļā veselības sistēmu. Lai novērtētu, cik vērts ir klīnicistam ietaupīt minūtes dienā, jāpāriet no vienkāršas algu matemātikas uz **alternatīvajām izmaksām un sistēmas jaudu**: nacionālā veselības dienestā speciālista laiks ir stingrs darbības sastrēgums, nevis elastīga izmaksu rinda.

## Kāpēc tas ir svarīgi

Ģimenes ārstu, konsultantu vai specializēto māsu skaitu nevar ātri palielināt — apmācības ceļš ilgst 5–15 gadus, un vakances ir hroniskas. Tātad ietaupīta speciālista stunda nav "novērstas algas" (speciālistam joprojām maksā); tā ir *atbrīvota sastrēguma jauda*, un sastrēguma jauda ir vērta tik, cik sastrēgums saražo. Tāpēc apgalvojumi "ietaupa 10 minūtes konsultācijā" ir vienlaikus izplatītākā un visvairāk nepareizi novērtētā rinda digitālajā veselībā.

## Matemātika

Trīs vērtēšanas līmeņi augošā godīgumā:

```
1. Wage basis:        hours × loaded salary rate (PSSRU unit costs)
                      — what the time costs, not what it produces
2. Output basis:      hours → appointments/procedures enabled × scheme value
                      (see national-tariff-and-unit-costs.md)
3. Bottleneck basis:  if this role gates a whole pathway, hours × value of
                      pathway throughput released (theory of constraints)
```

Sadrumstalotības atlaide: drumstalās zem izmantojama kvanta ietaupītu laiku (piem., 3 minūtes, izkaisītas pa pieņemšanu) pārvirzīt ir grūti; piemērojiet norādītu izmantojuma koeficientu.

## Izstrādāts piemērs

Vides pierakstīšana ģimenes ārstam ietaupa 2 minūtes konsultācijā, 30 konsultācijas dienā: 60 minūtes dienā jeb **220 stundas gadā uz ārstu** 220 darba dienās.

```
Wage basis:   220 × £80 (loaded GP hour, PSSRU-region) ≈ £17,600/GP/year
Output basis: 60 min/day = 5 extra 12-min consultations/day
              = 1,100 extra appointments/GP/year × £42 ≈ £46,200/GP/year
              — or the same appointments absorbed as reduced overtime and
              safer, unhurried consultations (qualitative line)
```

50 ārstu federācijā uz izlaidi balstītā jauda ir ~£2,3 milj. gadā vērta — ja vien minūtes ir reālas (izmērītas, nevis piegādātāja apgalvotas), apvienotas (veselas konsultācijas, nevis drumslas) un pārvirzītas (skatiet [naudu atbrīvojošus un neatbrīvojošus](../naudu-atbrīvojoši-un-naudu-neatbrīvojoši-ietaupījumi/)).

## Saistība ar programmatūras inženieriju

Pieredzējuša inženiera laiks uzvedas identiski: tas ir sastrēgums, caur kuru plūst dizaini, recenzijas un incidenti, tāpēc vērtējiet to pēc tā, ko sastrēgums aiztur, nevis pēc algas. Tā pati trīs līmeņu vērtēšana der jebkuram "MI katram izstrādātājam ietaupa X minūtes" apgalvojumam — algu matemātika glaimo maziem skaitļiem; godīgie jautājumi ir, vai minūtes apvienojas izmantojamos blokos un ko atbrīvotā jauda faktiski saražo. Par reizinātāju, kad ietaupītā stunda pieder cilvēkam, uz kuru visi gaida, skatiet [lejupējo resursu optimizāciju](../lejupējo-resursu-optimizācija/).

## Biežākās kļūdas

- **Minūtes × alga = ietaupījums** — kanoniskā inflācija; tā ir jauda, un tikai pie norādītā izmantojuma.
- **Kvanta problēmas ignorēšana**: 12 × 5 minūšu ietaupījumi ≠ viena brīva stunda.
- **Visu lomu vienāda vērtēšana**: ceļa sastrēguma stunda ir daudzkārt vērtīgāka par nekavējošas lomas stundu.

## Avoti

- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
