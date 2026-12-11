# Skrīninga ekonomika

Skrīninga ekonomika nosaka, cik vērts ir testēt asimptomātiskas populācijas. Galvenais matemātiskais fakts: **pie zemas slimības izplatības pat izcili testi galvenokārt dod viltus pozitīvus rezultātus** — un to izsekošanas lejupējās izmaksas var noslīcināt īsto atradumu ieguvumu.

## Kāpēc tas ir svarīgi

Kopš 1968. gada PVO Wilson–Jungner kritēriji nosaka latiņu populācijas skrīningam: stāvoklim jābūt svarīgam, testam pieņemamam un precīzam, jāpastāv efektīvai ārstēšanai, un ekonomikai jāsakrīt. Apvienotās Karalistes Nacionālā skrīninga komiteja pirms jebkuras nacionālās programmas apstiprināšanas piemēro formālu rentabilitātes analīzi — un noraida lielāko daļu priekšlikumu. Katra "MI pārbaudīs visus uz visu" ideja ietriecas šajā mehānismā un parasti zaudē zemāk esošajai aritmētikai.

## Matemātika

Pozitīva paredzošā vērtība (PPV) — varbūtība, ka pozitīvs rezultāts ir īsts — pie zemas izplatības sabrūk:

```
PPV = (sens × prev) / [sens × prev + (1 − spec) × (1 − prev)]

Example: sensitivity 90%, specificity 95%, prevalence 0.5%:
PPV = (0.9 × 0.005) / (0.9 × 0.005 + 0.05 × 0.995)
    = 0.0045 / (0.0045 + 0.04975) ≈ 8.3%
```

Vienpadsmit no divpadsmit pozitīvajiem ir viltus. Visas programmas ekonomika:

```
Cost per true case found = (screening cost + workup cost × all positives) / true positives
Then: is finding a case worth that? (earlier-intervention value per case,
      minus overdiagnosis harm — cases found that would never have mattered)
```

## Izstrādāts piemērs

MI tīklenes skrīnings retam stāvoklim, 100 000 cilvēku, izplatība 0,5%, jutība 90%, specifiskums 95%, skenējums £15, apstiprinošā izmeklēšana £400:

```
True positives:  100,000 × 0.005 × 0.90 = 450
False positives: 100,000 × 0.995 × 0.05 = 4,975
Cost = 100,000 × 15 + (450 + 4,975) × 400 = 1.5M + 2.17M = £3.67M
Cost per true case ≈ £8,156
```

Ja agrīna ārstēšana uz gadījumu ietaupa £20 000 + 1 QALY, programma viegli iziet cauri. Palieliniet specifiskumu līdz 99% (mazāk viltus trauksmju): izmeklēšanas izmaksas samazinās līdz (450 + 995) × 400 = £0,58 milj., kopā £2,08 milj., izmaksas uz gadījumu ≈ **£4 622** — pie zemas izplatības skrīninga ekonomiku uzvar specifiskums, nevis jutība.

## Saistība ar programmatūras inženieriju

Statiskā analīze, drošības skenēšana un anomāliju noteikšana ir skrīninga programmas kodu bāzēs un telemetrijā, kur patieso defektu izplatība bieži krietni zem 1% uz brīdinājuma iespēju. Identiska matemātika izskaidro brīdinājumu nogurumu: 95% specifisks skeneris zemas izplatības kodā noslīcina komandas viltus pozitīvos, un katrs viltus pozitīvs maksā uzmanību un grauj uzticību, līdz īstus brīdinājumus ignorē (klīniskais termins ir *skrīninga kaitējums*; inženierijas termins — *peidžera nejūtīgums*). Zāles pārnesamas no veselības: vispirms paaugstiniet specifiskumu, tad jutību, skrīnējiet augstākas izplatības apakšpopulācijas (uz risku balstīta mērķēšana ↔ tikai mainītā koda skenēšana) un šķirošanas izmaksas ieskaitiet rīka ekonomikā — skatiet [NNT](../ārstējamo-skaits-viena-ieguvumam/) un [klīniskā MI novērtējumu](../klīniskā-mi-novērtēšana/). Visas skrīninga programmas, nevis viena testa apjomam skatiet [nepieciešamo skrīninga apjomu](../nepieciešamais-skrīninga-apjoms/) — cik cilvēkiem jāiziet viss skrīnē-un-ārstē ceļš, lai novērstu vienu iznākumu.

## Biežākās kļūdas

- **Jutības un specifiskuma citēšana bez izplatības** — precizitāte bez PPV ir mārketings.
- **Pārdiagnosticēšanas ignorēšana**: lēni progresējošas "slimības" atrašana, kas nekad nebūtu kaitējusi, izraisa reālas ārstēšanas izmaksas un kaitējumu.
- **Apsteigšanas laika nobīde**: agrāka atklāšana bez iznākumu maiņas uzpūš šķietamo dzīvildzi — skatiet [agrāku iejaukšanos](../agrāka-iejaukšanās/).

## Avoti

- Wilson JMG, Jungner G. "Principles and practice of screening for disease." WHO 1968. <https://apps.who.int/iris/handle/10665/37650>
- UK National Screening Committee. <https://www.gov.uk/government/groups/uk-national-screening-committee-uk-nsc>
