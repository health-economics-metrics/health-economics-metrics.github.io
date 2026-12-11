# DORA metrikas

DORA (DevOps Research and Assessment) metrikas ir četri programmatūras piegādes snieguma mēri — izvietošanas biežums, izmaiņu izpildes laiks, izmaiņu neveiksmes rādītājs un atkopšanās laiks pēc neveiksmīga izvietojuma — plus uzticamība kā piektais. Tie ir nozares visvairāk validētie piegādes atskaites punkti, un katram ir tieša veselības ekonomikas nozīme.

## Kāpēc tas ir svarīgi

DORA desmit gadu pētījumi saista šīs metrikas ar organizācijas sniegumu. 2024. gada ziņojuma klasteri: **elites** komandas izvieto pēc pieprasījuma (vairākas reizes dienā), no koda iesniegšanas līdz produkcijai mazāk par dienu, neveiksme ~5% izmaiņu, atkopjas mazāk nekā stundā; **zema** snieguma komandas izvieto reizi mēnesī vai retāk, vajag mēnešus, neveiksme ~40% izmaiņu, atkopjas nedēļās. Veselības sistēmā tie nav IT iedomības skaitļi: tie nosaka, cik ātri klīniskā vērtība nonāk pie pacientiem un cik liels risks katrai izmaiņai.

## Matemātika

```
Deployment frequency    = production deployments / time
Lead time for changes   = t(deploy) − t(commit), median
Change failure rate     = failed changes / total changes × 100
Recovery time (MTTR)    = t(restored) − t(failure), median
Reliability             = SLO attainment (availability, latency, correctness)
```

Veselības ekonomikas tulkojumi:

```
Lead time     → cost-of-delay.md: weeks in the pipeline × CoD (£ or QALYs/week)
Failure rate  → adverse-event rate of software change: CFR × cost per incident
Recovery time → downtime harm: MTTR × (lost clinical activity + safety exposure)/hr
Reliability   → benefit discount: a service at 99% availability delivers ≈ 0.99
                of its modelled benefit — the software analogue of adherence
```

## Izstrādāts piemērs

Tresta pacientu plūsmas programmatūras komanda pirms un pēc investīcijas piegādes inženierijā:

```
                    Before      After
Deploys             monthly     weekly
Lead time           6 weeks     4 days
CFR                 25%         8%
MTTR                2 days      2 hours
```

Komanda gadā piegādā ~30 uzlabojumus ar vidējo vērtību £4 000 nedēļā uz uzlabojumu ([CoD](../kavējuma-izmaksas/)). Izpildes laika samazinājums par ~5,4 nedēļām katra uzlabojuma ieguvumu plūsmu pavelk uz priekšu: 30 × 5,4 × 4 000 ≈ **£648 000 gadā** ātrāk piegādātas vērtības. Neveiksmes rādītāja uzlabojums: 30 × (0,25 − 0,08) = ~5 mazāk neveiksmīgu izmaiņu gadā × £15 000 vidējās incidenta izmaksas (klīniskās sistēmas dīkstāve, labošana) = **£76 500 gadā**. Piegādes investīcija tiek vērtēta tajā pašā valūtā kā jebkura klīniska intervence.

## Saistība ar programmatūras inženieriju

Šī *ir* programmatūras puse — vērts nosaukt apgriezto kartējumu: DORA metrikas ir slimnīcas darbības metrikas citās drēbēs. Izpildes laiks ↔ [no nosūtījuma līdz ārstēšanai](../no-nosūtījuma-līdz-ārstēšanai/); izmaiņu neveiksmes rādītājs ↔ [atkārtotas hospitalizācijas rādītājs](../atkārtotas-hospitalizācijas-rādītājs/) (darbs, kas atsitās atpakaļ); atkopšanās laiks ↔ neatliekamā reaģēšana; izvietošanas biežums ↔ klīniku caurlaide. Uzlabošanas metodes pārnesamas abos virzienos, jo abas ir rindošanās sistēmas ar drošības ierobežojumiem. Ņemiet vērā arī DORA 2025 MI atklājumu: MI ieviešana tagad korelē ar lielāku caurlaidi, bet *sliktāku* stabilitāti — intervence ar efektivitāti un blakusparādībām, kas prasa tieši to neto ieguvuma analīzi, ko māca šis repozitorijs (skatiet [MI izstrādātāju produktivitāti](../mi-izstrādātāju-produktivitāte/)).

## Biežākās kļūdas

- **Spēles ar metrikām**: izvietojumu skaits uzpūsts ar tukšiem laidieniem; neveiksmes rādītājs samazināts, neskaitot steidzamos labojumus. Definējiet notikumus precīzi, kā HTA definē galapunktus.
- **Komandu līgas tabulas**: DORA klasteri salīdzina prakses, nevis komandas ar dažādiem riska profiliem; klīnisko sistēmu komanda "augstā" līmenī var būt optimāla tur, kur "elite" būtu neapdomība.
- **Vienas metrikas optimizēšana**: ātrums bez neveiksmes rādītāja un uzticamības ir caurlaides un nestabilitātes kompromiss — vienmēr ziņojiet visas četras kopā (tās ir [izmaksu-seku tabula](../izmaksu-seku-analīze/), nevis punktu skaits).

## Avoti

- DORA research and reports. <https://dora.dev/>
- 2024 DORA benchmarks summary. <https://octopus.com/devops/metrics/dora-metrics/>
- DORA 2025 State of AI-assisted Software Development. <https://dora.dev/dora-report-2025/>
