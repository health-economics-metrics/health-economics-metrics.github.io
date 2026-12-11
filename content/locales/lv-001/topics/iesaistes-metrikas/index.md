# Iesaistes metrikas

Iesaistes metrikas mēra, cik daudz lietotāji patiešām lieto veselības lietotni: DAU/MAU lipīgums, sesiju biežums un ilgums, funkciju lietojums. Digitālajā veselībā iesaiste nav iedomība — tā ir **deva**: ekspozīcija, caur kuru jāplūst jebkuram klīniskam efektam.

## Kāpēc tas ir svarīgi

Zāles, kas paliek pudelītē, neārstē nevienu; lietotne, kas paliek neinstalēta vai neatvērta, ir tas pats neveiksmes veids. Katrs patērētāju veselības produkta veselības ekonomikas apgalvojums reizinās caur iesaisti — pētījumos parādīto efektivitāti mērīja pie kāda lietojuma līmeņa, un reālās pasaules vērtība mērogojas ar to, cik tuvu ieviešanas lietojums nonāk tam līmenim. Standarta produkta atskaites punkti: DAU/MAU ap **20% mobilajām lietotnēm kopumā uzskata par veselīgu**, &gt;25% ir izcili; veselības lietotnēm bieži zemāk.

## Matemātika

```
Stickiness (DAU/MAU) = daily active users / monthly active users × 100
Session metrics      = sessions/user/period; avg duration = total time / sessions
Feature engagement   = users performing key action / active users

Dose-response framing (the health-economics upgrade):
  realized effect ≈ trial effect × f(actual usage / trial usage)
  where f comes from dose-response analysis — see the "effective
  engagement" concept in adherence-and-persistence.md: enough usage
  to achieve the intended outcome, which may be modest and finite
```

## Izstrādāts piemērs

Asinsspiediena lietotnes noslēdzošajā pētījumā lietotājiem, kas reģistrēja ≥4 mērījumus nedēļā, sistoliskais spiediens samazinājās par 6 mmHg. Ieviešanā ar 50 000 reģistrētiem lietotājiem:

```
MAU 20,000 (40%); of those, logging ≥4×/week: 7,000
Effective-dose users = 7,000 / 50,000 = 14% of the registered base

Population-level effect ≈ trial effect delivered to 14%, not 100%:
any economic model quoting "50,000 users × 6 mmHg" overstates ~7×.
Honest model: 7,000 × full effect + partial credit (from dose-response
data, if any) for the 13,000 sub-threshold users.
```

Šī reizināšana — caur iesaistes piltuvi līdz efektīvajai devai — ir visbiežākā atsevišķā vieta, kur digitālās veselības ekonomika uzpūšas.

## Saistība ar programmatūras inženieriju

Inženieriem pieder iesaistes piltuve, tātad pieder *klīnisks* mainīgais: ievadīšanas berze, paziņojumu stratēģija, ielādes laiks un bezsaistes noturība visi maina piegādāto devu. Divas dizaina sekas: instrumentējiet **klīniski nozīmīgo darbību** (reģistrēti mērījumi, pabeigtas nodarbības), nevis atvēršanas — DAU, kas būvēts uz paziņojumu atlēciena sesijām, ir devas krāpšana; un iesaistes mērķus uztveriet kā *pietiekamības*, nevis maksimizēšanas mērķus — lietotne, kas sasniedz iznākumu ar 5 minūtēm nedēļā un pavirzās malā, ir klīniski ideāla un metriski "vāja" (par efektīvu iesaisti skatiet [līdzestību un noturību](../līdzestība-un-noturība/)). Pašu iesaistes darbu vērtējiet ar iepriekšējo populācijas efekta modeli: 2 punktu ieguvums efektīvās devas daļā ir kvantificējama QALY rinda.

## Biežākās kļūdas

- **Iesaiste kā iznākums**: lietojums ir līdzeklis; iznākums ir [PROM](../pacientu-ziņotie-iznākumi/) vai klīniskais galapunkts.
- **Vidējie pār bimodālu lietojumu**: veselības lietotņu populācijas sadalās uzticīgos lietotājos un spokos; vidējie neapraksta nevienu — dalieties kohortās.
- **Tumšo paraugu devas uzpūšana**: sērijas un vainas apziņas paziņojumi ceļ metrikas un var kaitēt satraukušajām populācijām, ko veselības lietotnes apkalpo; klīniskiem produktiem ir klīniska ētika.
- **Piegādātāju atskaites punktu izcelsme**: lielākā daļa publicēto iesaistes atskaites punktu nāk no analītikas piegādātājiem, nevis recenzētas literatūras; kalibrējiet pret saviem pētījumiem.

## Avoti

- App engagement benchmarks. <https://getstream.io/blog/app-retention-guide/>
- Health app KPI guides. <https://www.darly.solutions/blog/key-metrics-for-health-apps-success-a-guide-to-kpis-and-outcomes>
- Yardley L, et al. on effective engagement. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8726056/>
