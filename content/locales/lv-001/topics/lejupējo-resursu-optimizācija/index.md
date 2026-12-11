# Lejupējo resursu optimizācija

Ietaupīta stunda vecākajam speciālistam — ģimenes ārstam, vecākajam rezidentam, konsultantam — bieži novērš sastrēguma kavējumus veselai daudzdisciplīnu komandai (MDT) — māsām, administratīvajiem darbiniekiem un terapeitiem, kas gaida klīniskos apstiprinājumus. Sastrēguma atbloķēšanas vērtība ir visu aiz tā esošo caurlaide.

## Kāpēc tas ir svarīgi

Veselības aprūpe darbojas uz atļauju ķēdēm: izrakstīšana gaida konsultanta apstiprinājumu, ārstēšanas plāni — MDT pārskatu, nosūtījumi — šķirošanu. Kad aizturošā loma kavējas, izmaksas nav viena cilvēka stunda — tā ir dīkstāve vai bloķēts laiks visām atkarīgajām lomām, plus pacientu laiks neziņā (papildu [gultasdienas](../ietaupītās-gultasdienas/), garāka [RTT gaidīšana](../no-nosūtījuma-līdz-ārstēšanai/)). Tā ir ierobežojumu teorija, piemērota klīniskajiem ceļiem: stunda, kas ietaupīta *ierobežojumā*, ir visas sistēmas robežcaurlaides vērta; stunda, kas ietaupīta citur, ir daudz mazāk.

## Matemātika

```
Value of unblocking = Σ over downstream roles (blocked hours released × unit cost)
                    + pathway throughput gain × value per pathway completion

Contrast: value of the same hour saved at a non-gating role ≈ that role's
capacity value alone (see practitioner-time.md).
```

Ierobežojumu identificējiet empīriski: kur darbs rindā stāv visilgāk? Līdz kā iesūtnei kavējumi izsekojami?

## Izstrādāts piemērs

Nodaļas izrakstīšanām katru rītu vajag konsultanta pārskatu. Konsultants 90 min dienā savāc pa sistēmām izkaisītu informāciju; pārskati beidzas līdz 14:00, un 6 izrakstīšanas dienā tiek pabeigtas par vēlu tai dienai — katra izmaksājot novēršamu gultasdienu.

Izrakstīšanas kopsavilkuma panelis (analīzes, zāles, brīdinājumi vienā skatā) savākšanu saīsina līdz 20 minūtēm; pārskati beidzas līdz 11:30:

```
Bed days avoided     = 4 of the 6 late discharges × 365 ≈ 1,460 bed days/year
Downstream unblocking: 2 discharge coordinators + pharmacy + transport
                       previously idle-then-crunched each afternoon —
                       ~3 staff-hours/day of blocked time released ≈ 1,100 hrs/yr
```

Paša konsultanta 70 minūtes ir *mazākā* vērtības daļa — tā ir šīs metrikas jēga. Gultasdienas vērtējiet pēc mehānisma (skatiet [ietaupītās gultasdienas](../ietaupītās-gultasdienas/)) un personāla stundas — kā jaudu.

## Saistība ar programmatūras inženieriju

Tā ir koda recenzija, arhitektūras apstiprinājums un vadošā inženiera iesūtne. Kad pieci inženieri dienu gaida vienu cilvēku, kas var apstiprināt dizainu, izmaksas ir piecas inženiera dienas plus diena paša darba [kavējuma izmaksu](../kavējuma-izmaksas/) — nevis viena recenzenta stunda. Rīki, kas saspiež aizturošās lomas uzdevumu (labāks recenzijas konteksts, automatizētas priekšpārbaudes, paneļi, kas savāc apstiprinātājam vajadzīgo), nopērk sistēmas caurlaidi, nevis individuālu ērtību. Mēriet pacelšanas un gaidīšanas laiku ierobežojumā (skatiet [plūsmas metrikas](../plūsmas-metrikas/)) — tas ir programmatūras ekvivalents 14:00 izrakstīšanas klintij.

## Biežākās kļūdas

- **Neierobežojuma optimizēšana**: skaisti rīki lomai, aiz kuras nekas nestāv rindā, dod gandrīz nulles sistēmas vērtību.
- **Ierobežojuma migrācija**: atbloķējiet konsultantu, un ierobežojums pārvietojas (uz aptieku, transportu) — pirms pilnu caurlaides ieguvumu pieprasīšanas modelējiet *nākamo* ierobežojumu.
- **Lejupējo stundu skaitīšana kā naudu**: bloķētā laika atbrīvošana ir jauda, uz ko attiecas parastais [pārvirzīšanas tests](../naudu-atbrīvojoši-un-naudu-neatbrīvojoši-ietaupījumi/).

## Avoti

- Goldratt EM, *The Goal* (theory of constraints).
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
