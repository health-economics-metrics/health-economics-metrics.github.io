# SPACE un DevEx

SPACE (apmierinātība un labbūtība, sniegums, aktivitāte, komunikācija un sadarbība, efektivitāte un plūsma) un DevEx (atgriezeniskās saites cilpas, kognitīvā slodze, plūsmas stāvoklis) ir ietvari izstrādātāju produktivitātes mērīšanai **daudzās dimensijās** — nozares atbilde atklājumam, ka neviena atsevišķa metrika nepārdzīvo saskari ar realitāti.

## Kāpēc tas ir svarīgi

Abi ietvari kodē to pašu grūti iegūto mācību, ko veselības iznākumu pētījumi guva desmitiem gadu agrāk: viens skaitlis (koda rindas; asinsspiediens) sagroza daudzdimensionālu realitāti, un tā optimizēšana rada spēles, nevis uzlabojumu. SPACE prasa apvienot metrikas vismaz no trim dimensijām, sajaucot telemetriju ar pašnovērtējumu — strukturāli identiski tam, kā [EQ-5D](../eq-5d/) profilē piecas dimensijas, pirms rēķina jebkādu indeksu, un kāpēc [PROM](../pacientu-ziņotie-iznākumi/) pastāv līdzās klīniskajiem mēriem. Apmierinātība un labbūtība nav arī mīksta garnitūra: tā baro [darbaspēka noturēšanas](../darbaspēka-noturēšana/) ekonomiku, kur aiziešanu mēra pilnās algas mēnešos.

## Matemātika

Neviens no ietvariem nav formula; abi ir mērījumu dizaini:

```
SPACE rule: ≥ 3 dimensions, ≥ 1 perceptual (survey) + ≥ 1 system (telemetry) metric

DevEx dimensions and example pairings:
  feedback loops  → CI duration (telemetry) + "waiting feels slow" (survey)
  cognitive load  → docs findability, onboarding time + perceived effort
  flow state      → meeting/interrupt density + self-reported focus

Derived indices (e.g., DX's DXI) map survey composites to time:
vendor claim ≈ 13 min/dev/week per index point — treat as a vendor
benchmark to validate locally, not a constant of nature.
```

## Izstrādāts piemērs

Platformas komanda pamato DevEx investīciju (CI paātrinājums + dokumentācijas pārbūve) 300 izstrādātājiem:

```
Baseline: CI p75 = 28 min; survey "I lose focus waiting for builds": 62% agree
After:    CI p75 = 9 min;  agreement 24%

Time reclaimed (telemetry): 6 builds/day × 19 min × 0.4 usable = ~45 min/day/dev
Capacity value: 300 × 0.75h × 220d × £60/h ≈ £2.97M/year (non-cash-releasing —
see cash-releasing-vs-non-cash-releasing.md; the 0.4 usability factor is the
fragmentation discount from practitioner-time.md)
Perceptual corroboration is what makes the telemetry claim credible — either
alone is gameable; together they triangulate.
```

## Saistība ar programmatūras inženieriju

Šī tēma *ir* programmatūras puse; pārnesums iet uz veselības ekonomiku. "Kvalitātei koriģēts inženiera gads" — laiks, svērts ar standartizētu pieredzes indeksu — ir [QALY](../kvalitātei-koriģēts-dzīves-gads/) konstrukcija, piemērota inženierijas jaudai, un tas manto QALY likumus: svari no validēta instrumenta (konsekventa aptauja, publicēta punktēšana), noskaidroti *pirms* salīdzinājuma, nekad nepieskaņoti, lai glaimotu iecienītam rīkam. Der arī [SF-6D pret EQ-5D](../eq-5d/) mācība: dažādi instrumenti dod sistemātiski atšķirīgus skaitļus, tāpēc nekad nesalīdziniet DevEx indeksus starp piegādātāju instrumentiem.

## Biežākās kļūdas

- **Sabrukums vienā metrikā**: paneļi, kas SPACE samazina līdz vienam punktu skaitam, atjauno problēmu, ko ietvars pastāv, lai novērstu.
- **Aktivitātes metrikas kā iznākumi**: iesniegumi, PR un story punkti ir aktivitāte — dimensija, par kuru SPACE skaidri brīdina, ka tā visvieglāk manipulējama (veselības analogs: procedūru, nevis atveseļošanos skaitīšana).
- **Aptauju nogurums un Hotorna efekti**: ceturkšņa viegli instrumenti ir labāki par iknedēļas nopratināšanu.
- **Komandu salīdzināšana**: kā slimnīcu līgas tabulas bez gadījumu sastāva korekcijas — dominē konteksta atšķirības (joma, mantotā slodze, dežūras).

## Avoti

- Forsgren N, et al. "The SPACE of Developer Productivity." ACM Queue 2021. <https://queue.acm.org/detail.cfm?id=3454124>
- Noda A, Forsgren N, Storey MA, Greiler M. "DevEx: What Actually Drives Productivity." ACM Queue 2023. <https://queue.acm.org/detail.cfm?id=3595878>
