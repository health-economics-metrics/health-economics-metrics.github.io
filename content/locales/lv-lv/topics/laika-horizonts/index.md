# Laika horizonts

Laika horizonts ir periods, kurā analīze skaita izmaksas un efektus. Tam jābūt pietiekami garam, lai aptvertu visas būtiskās atšķirības starp salīdzināmajām iespējām.

## Kāpēc tas ir svarīgi

Izvēlieties īsu horizontu, un pazaudēsiet vēlus ieguvumus (profilaksi) un vēlas izmaksas (uzturēšanu). Izvēlieties pārlieku garu, un viss noslīks nenoteiktībā. Veselības tehnoloģiju novērtējumā bieži lieto **mūža** horizontu ārstēšanai ar ietekmi uz mirstību; [budžeta ietekmes analīze](../budžeta-ietekmes-analīze/) apzināti lieto īsu **1–5 gadu** horizontu, jo tās jautājums ir pieejamība budžetam, nevis vērtība. Horizonts ir paziņota modelēšanas izvēle, un nesaskanīgi horizonti ir klasisks veids, kā spēlēties ar salīdzinājumu.

## Matemātika

Horizonts ir summēšanas augšējā robeža jebkurā novērtējumā:

```
Net present value = Σ (t = 0 … T) [ (Benefits_t − Costs_t) / (1 + r)^t ]

T = time horizon (years)
r = discount rate (see discounting-and-time-preference.md)
```

Rezultātus ziņo ar norādītu horizontu un ideālā gadījumā parāda vairākos horizontos.

## Izstrādāts piemērs

Elektroniskā recepšu izrakstīšanas sistēma maksā £2 miljonus ieviešanā un £200 000 gadā uzturēšanā. Tā novērš medikamentu kļūdas, kas gadā vērtas £600 000 (novērsta kaitējuma ārstēšanas izmaksas).

Neto ieguvums pēc horizonta (nediskontēts, skaidrības labad):

```
Horizon 1 year:  −2,000,000 − 200,000 + 600,000  = −£1,600,000
Horizon 3 years: −2,000,000 + 3 × 400,000        = −£800,000
Horizon 5 years: −2,000,000 + 5 × 400,000        =  £0
Horizon 10 years:−2,000,000 + 10 × 400,000       = +£2,000,000
```

Sistēma "izgāžas" jebkurā horizontā, kas īsāks par 5 gadiem, un "izdodas" 10 gados. Neviena nav patiesā atbilde; godīgā atskaitē norāda atmaksāšanās punktu un pamato horizontu ar sistēmas kalpošanas laiku (cik ilgi līdz nomaiņai?).

## Saistība ar programmatūras inženieriju

- **Rīku novērtējumi, ko mēra vienā sprintā**, sistemātiski pazaudē mācīšanās līknes kritumu (izmaksas priekšā) un ilgtermiņa uzturēšanu (izmaksas aizmugurē). MI kodēšanas asistenta pilotprojekti, ko mēra 2. nedēļā, noķer jaunuma maksimumu, nevis stabilu stāvokli.
- **Līguma garums ≠ ieguvumu horizonts.** 1 gada SaaS līgumu joprojām var novērtēt 5 gadiem, ja reāli sagaidāt pagarinājumu — bet to pasakiet.
- **Mantoto sistēmu nomaiņas pamatojumiem** jāsniedzas līdz ticamajam vecās sistēmas dzīves beigām, nevis līdz patvaļīgam apaļam skaitlim.

## Biežākās kļūdas

- **Horizonta iepirkšanās**: izvēlēties to horizontu, kurā uzvar jūsu variants. Horizontu reģistrējiet iepriekš, pirms rēķināt rezultātus.
- **Atšķirīgi horizonti dažādiem variantiem** vienā salīdzinājumā.
- **Mūža horizonti bez diskontēšanas vai nenoteiktības analīzes** — 30. gada ieguvumi pēc nominālvērtības ir fikcija. Garus horizontus apvienojiet ar [jutīguma analīzi](../jutīguma-analīze/).

## Avoti

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- Sullivan SD, et al. "Budget Impact Analysis — Principles of Good Practice: Report of the ISPOR 2012 Budget Impact Analysis Good Practice II Task Force." Value in Health 2014;17(1):5–14. <https://pubmed.ncbi.nlm.nih.gov/24438712/>
