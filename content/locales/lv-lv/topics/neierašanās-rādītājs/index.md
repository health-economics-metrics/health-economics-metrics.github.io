# Neierašanās rādītājs (DNA)

DNA rādītājs ir to pierakstīto vizīšu procentuālā daļa, kurās pacients ne ierodas, ne atceļ. Klīnicists, telpa un laiks ir apmaksāti; nekas nenotiek. Tā ir tīrākā izšķērdēšanas metrika veselības aprūpē — un viena no visvairāk ar programmatūru labojamām.

## Kāpēc tas ir svarīgi

NHS England dati (2019): kavētas ģimenes ārsta vizītes pārsniedz 15 miljonus gadā pa ~£30 katra — vairāk nekā **£216 milj. gadā** —, un slimnīcu ambulatoro DNA ir ~8 milj. gadā (~6,4% pierakstu) ar vidēji ~**£160** par kavētu laiku. Tā kā atgādinājuma robežizmaksas ir santīmi un atgūtā vērtība ir pilnībā nokomplektēts klīniskais laiks, DNA samazināšanai ir viena no labākajām ROI aritmētikām digitālajā veselībā, tāpēc īsziņu atgādinājumi, viegla pārrezervēšana un prognozējoša pārrezervācija bija vieni no pirmajiem pierādītajiem digitālās veselības panākumiem.

## Matemātika

```
DNA rate = DNAs / booked appointments × 100

Value of reduction = appointments × ΔDNA rate × value per recovered slot

value per recovered slot: the slot is refilled (activity value / waiting-list
reduction) or it is not (staff time partially reusable) — mechanism matters,
as with bed-days-saved.md.
```

## Izstrādāts piemērs

Ambulatorā nodaļa: 200 000 pierakstu gadā, DNA rādītājs 8%. Atgādinājuma un pārrezervēšanas pakalpojums (īsziņa ar pārrezervēšanu vienā pieskārienā, transporta informācija, pieejami formāti) samazina DNA līdz 5,5%.

```
Recovered slots = 200,000 × 0.025 = 5,000/year
Refilled from the waiting list at ~£160 average outpatient value:
  5,000 × £160 = £800,000/year of recovered activity
Service cost: 200,000 × £0.40 = £80,000/year

Return ≈ 10:1, plus 5,000 waiting-list patients seen sooner
(see waiting-list-impact.md and referral-to-treatment.md).
```

Efekta lielums (2,5 punkti) ir reālistisks: atgādinājumu randomizētie pētījumi konsekventi rāda 25–40% relatīvu DNA samazinājumu.

## Saistība ar programmatūras inženieriju

- **Tā ir plānošanas sistēmu problēma**: atgādinājumi, pašapkalpošanās pārrezervēšana, gaidīšanas saraksta automātiska aizpildīšana no atcelšanām un neierašanās prognozēšanas modeļi, kas virza mērķētu dubultrezervēšanu. Katrs ir parasta programmatūras inženierija ar neparasti skaidru ekonomisko pamatojumu.
- **Inženierijas analogs**: neierašanās uz rezervētu jaudu — rezervēti, bet dīkā CI laiki, rezervēta mākoņa jauda, sanāksmju telpas, interviju paneļi. Ekonomika pārnesama: lēts automatizēts pamudinājums (vai neizmantotu rezervāciju automātiska atbrīvošana) atgūst dārgu apņemtu jaudu.
- **Prognozēšanas ētikas priekšskatījums**: neierašanās modeļi, kas trenēti uz apmeklējuma datiem, kodē trūkumu un piekļuves šķēršļus; lietojot tos, lai iespējamiem neieradējiem *pazeminātu prioritāti*, nevienlīdzība pastiprinās, bet lietojot tos apmeklējuma *atbalstam* (transporta palīdzība, telefona alternatīvas), tā mazinās. Skatiet [sasniedzamību un vienlīdzību](../sasniedzamība-un-vienlīdzība/).

## Biežākās kļūdas

- **Atcelto un pārrezervēto atgūtās vērtības skaitīšana divreiz.**
- **Atgūtu, bet neaizpildītu laiku vērtēšana** — tukšs laiks ar nosūtītu atgādinājumu joprojām ir tukšs.
- **DNA dzīšana līdz nullei**: pēdējie DNA punkti ir pacienti ar reāliem šķēršļiem; soda pieejas (izrakstīšana pēc N DNA) metriku samazina, pametot pacientus.

## Avoti

- NHS England, "Missed GP appointments costing NHS millions" (2019). <https://www.england.nhs.uk/2019/01/missed-gp-appointments-costing-nhs-millions/>
- DNA cost summaries. <https://www.deep-medical.ai/cost-of-missed-nhs-appointments/>
