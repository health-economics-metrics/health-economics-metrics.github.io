# Nepieciešamais skrīninga apjoms (NNS)

NNS ir cilvēku skaits, kam jāiziet skrīnings — ne tikai ārstēšana —, lai noteiktā novērošanas periodā novērstu **vienu** nelabvēlīgu iznākumu, ņemot vērā populācijas bāzes risku un agrīnās atklāšanas un ārstēšanas panākto relatīvā riska samazinājumu. Tas ir NNT analogs skrīninga programmas līmenī: NNT jautā, cik jāārstē, lai novērstu vienu iznākumu; NNS jautā, cik jāiziet viss *skrīnē un tad ārstē* ceļš.

## Kāpēc tas ir svarīgi

Rembolds NNS ieviesa 1998. gadā tieši tāpēc, lai skrīninga programmas varētu salīdzināt uz tā paša pamata kā ārstēšanas, jo skrīninga testa virsraksta relatīvā riska samazinājums slēpj divas lietas, ko ārstēšanas gadījumā neslēpj: faktiski uz skrīningu aicinātās populācijas bāzes risku un to, ka testa izmaksas un viltus pozitīvu slogu nes visi skrīnētie, ne tikai mazākums, kas gūst labumu. Apvienotās Karalistes Nacionālās skrīninga komitejas rentabilitātes vārts (skatiet [skrīninga ekonomiku](../skrīninga-ekonomika/)) ir būvēts tieši uz šīs atšķirības — skrīninga programmai ar iespaidīgu relatīvā riska samazinājumu zema bāzes riska populācijā NNS joprojām var būt tūkstošos, un tad īstais jautājums kļūst par programmas izmaksām uz novērstu iznākumu.

## Matemātika

```
NNS = 1 / (baseline_risk × relative_risk_reduction)

baseline_risk           = probability of the outcome in the screened
                           population over the follow-up period (0–1)
relative_risk_reduction = proportional risk reduction achieved by
                           screening-enabled early treatment (0–1)

Program cost per outcome prevented = NNS × cost_per_screen
```

Salīdziniet tieši ar [NNT](../ārstējamo-skaits-viena-ieguvumam/): NNS vienā skaitlī iekļauj visas skrīnings → diagnoze → ārstēšana piltuves efektivitāti, kamēr NNT jau pieņem, ka pacients ir diagnosticēts un sāk ārstēšanu.

## Izstrādāts piemērs

Skrīninga programmas mērķa populācijai pētījuma periodā ir 2% bāzes notikuma risks (`baseline_risk = 0.02`), un agrīna atklāšana panāk 25% relatīvā riska samazinājumu (`relative_risk_reduction = 0.25`):

```
NNS = 1 / (0.02 × 0.25) = 1 / 0.005 = 200

200 people must be screened to prevent one outcome.

At £50 per screen:
Programme cost per outcome prevented = 200 × £50 = £10,000
```

Šis £10 000 skaitlis jāsver pret paša iznākuma izmaksām un QALY, ko tas būtu prasījis — tas pats salīdzinājums, ko [profilakses ekonomika](../profilakses-ekonomika/) veic profilakses programmām vispār.

## Saistība ar programmatūras inženieriju

NNS ir "cik lietotāju, notikumu vai pieprasījumu jāizlaiž caur atklāšanas vai šķirošanas plūsmu, lai noķertu vienu īstu pozitīvu, pēc kura vērts rīkoties" — tieši saistīts ar brīdinājumos balstītu uzraudzību un šķirošanas sistēmām, kur zemas izplatības mērķa stāvoklis uzpūš NNS tāpat, kā sagrauj pozitīvo paredzošo vērtību (skatiet [skrīninga ekonomiku](../skrīninga-ekonomika/) un [klīniskā MI novērtējumu](../klīniskā-mi-novērtēšana/)). Uzraudzības likumu, kam uz katru īsto ķērienu jāapstrādā 200 notikumi, ir vērts darbināt tikai tad, ja ķēriens vērts vismaz 200 reizes viena notikuma šķirošanas izmaksas — identiska aritmētika kā veselības piemērā iepriekš.

## Biežākās kļūdas

- **Atkarības no bāzes riska ignorēšana**: vienam un tam pašam skrīninga testam vai programmai NNS — un rentabilitāte — augsta riska un zema riska populācijā ļoti atšķiras. Nekad neciējiet NNS, nenorādot populāciju, kurai tas aprēķināts.
- **Nepareiza saucēja skaitīšana**: NNS skaita *skrīnētos*, nevis pozitīvi testētos vai ārstēšanu sākušos — tas jau ietver visas piltuves efektivitāti, tāpēc to nekad nesalīdziniet ar metriku, kas skaitīta tikai pozitīvajiem.
- **Salīdzināšana starp novērošanas periodiem**: īsāks novērošanas periods parasti uzpūš NNS, jo logā novēro mazāk notikumu. NNS skaitļi salīdzināmi tikai tad, ja aprēķināti vienam novērošanas ilgumam.

## Avoti

- Rembold CM. "Number needed to screen: development of a statistic for disease screening." BMJ. 1998;317(7154):307-12.
