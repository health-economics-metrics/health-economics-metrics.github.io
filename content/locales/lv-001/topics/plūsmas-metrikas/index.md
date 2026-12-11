# Plūsmas metrikas

Plūsmas metrikas mēra, kā darbs virzās caur piegādes sistēmu: cikla laiks, izpildes laiks, caurlaide, darbā esošie darbi (WIP) un plūsmas efektivitāte. Tās pārvalda Litla likums — tā pati rindošanās matemātika, kas pārvalda slimnīcu gultas un gaidīšanas sarakstus.

## Kāpēc tas ir svarīgi

Lielākā daļa piegādes laika nav darbs — tā ir gaidīšana. Zināšanu darba plūsmas efektivitātes pētījumi regulāri atrod, ka ar vienumiem aktīvi strādā tikai **5–15%** no to pagājušā laika; pārējais ir rindas. Tāpēc lētākais paātrinājums ir rindu noņemšana, nevis pieņemšana darbā — tieši atziņa, ko slimnīcu pacientu plūsmas programmas atklāja par gultām. Visam, kam ir [kavējuma izmaksas](../kavējuma-izmaksas/), plūsmas metrikas parāda, kur kavējuma izmaksas uzkrājas.

## Matemātika

```
Cycle time      = t(finished) − t(started)
Lead time       = t(delivered) − t(requested)     (includes pre-work queue)
Throughput      = items completed / period
WIP             = items started but unfinished
Flow efficiency = active time / (active + wait time) × 100

Little's Law:  average WIP = throughput × average cycle time
               (equivalently: cycle time = WIP / throughput)
```

Litla likums ir svira: pie fiksētas caurlaides WIP samazināšana proporcionāli saīsina cikla laiku. Tas darbina arī slimnīcas: `beds occupied = admissions/day × length of stay`.

## Izstrādāts piemērs

Komandai darbā ir 40 vienumi, un tā pabeidz 10 nedēļā: cikla laiks = 40/10 = 4 nedēļas. Tā ievieš WIP ierobežojumus, samazinot WIP līdz 15: cikla laiks = 15/10 = **1,5 nedēļas** — tie paši cilvēki, tā pati caurlaide, par 62% ātrāka piegāde, tikai no rindas disciplīnas.

Ar CoD cenu: ja vienumiem ir vidēji £3 000 kavējuma izmaksu nedēļā, katrs vienums tagad rindā pavada par 2,5 nedēļām mazāk: 10 vienumi nedēļā × 2,5 × 3 000 = **novērstas £75 000 kavējuma izmaksas nedēļā** — no politikas izmaiņas, kas neko nemaksā.

Slimnīcas spogulis: 40 uzņemšanas dienā × 6,0 dienas LOS = 240 gultas; samazinot neklīnisko gaidīšanu LOS iekšienē līdz 5,6 dienām, atbrīvojas 16 gultas ([uzturēšanās ilgums](../uzturēšanās-ilgums/)) — tas pats likums, tā pati svira.

## Saistība ar programmatūras inženieriju

Plūsmas metrikas ir piegādes inženierijas un veselības darbības kopējā valoda:

- **PR apakšposmu atskaites punkti** (LinearB, ~8 milj. PR): elites paņemšanas laiks &lt; 7 h, recenzija &lt; 6 h, kopējais cikls &lt; ~26 h — paņemšanas laiks ir tīra rinda, pirmais, kam uzbrukt.
- **[Gaidīšanas saraksti](../ietekme-uz-gaidīšanas-sarakstu/)** ir uzkrājumi; **[RTT](../no-nosūtījuma-līdz-ārstēšanai/)** ir izpildes laiks; **[gultu noslodze](../ietaupītās-gultasdienas/)** ir WIP. Uzlabojumi pārnesami abos virzienos: WIP ierobežojumi ↔ uzņemšanas izlīdzināšana; rindas laika instrumentācija ↔ ceļa posmu izsekošana.
- Plūsmas efektivitāte zem 15% ir normāla abās jomās, un abas to slēpj, jo *cilvēki* ir aizņemti, kamēr *darbs* gaida — mēriet darba pulksteni, nevis darbinieku.

## Biežākās kļūdas

- **Noslodzes pielūgšana**: darbinieku noslodzes tuvināšana 100% rindu laikus nelineāri uzsprādzina (M/M/1: gaidīšana ∝ ρ/(1−ρ)) — tāpēc 95% aizņemtas slimnīcas sastrēgst un 95% noslogotas komandas apstājas.
- **Vidējie šķībiem sadalījumiem**: cikla laikiem ir smagas astes; prognozējiet ar procentilēm (p85), nevis vidējiem.
- **WIP samazināšana, noraidot darbu augšgalā** un saucot to par plūsmas uzlabojumu — pieprasījums nepazuda, tas sastājās rindā ārpus mērījuma robežas (slimnīcas versija: ātrās palīdzības mašīnas gaida pie neatliekamās nodaļas).

## Avoti

- Little's Law and flow metrics overviews. <https://agility-at-scale.com/safe/lpm/flow-metrics/> ; <https://getdx.com/blog/flow-metrics/>
- LinearB engineering benchmarks. <https://linearb.io/resources/engineering-benchmarks>
- Reinertsen DG, *The Principles of Product Development Flow*.
