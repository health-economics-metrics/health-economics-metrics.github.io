# Markova kohortas simulācija

Markova kohortas modelis ir standarta HTA modelēšanas paņēmiens intervencēm, kuru efekti izvēršas vairākos laika periodos (ciklos), nevis vienā šāvienā. Hipotētiska kohorta sākumā pilnībā atrodas vienā veselības stāvoklī, un katrā ciklā fiksēta pārejas varbūtību kopa pārvieto kohortas daļas starp stāvokļiem; izmaksas un QALY katrā ciklā uzkrājas proporcionāli tam, cik liela kohortas daļa ir katrā stāvoklī, un tiek diskontētas uz pašreizējo vērtību. Jebkurš programmatūras inženieris, kas modelē daudzgadu digitālās veselības biznesa pamatojumu — kur lietotāji vai pacienti laika gaitā pāriet starp tādiem stāvokļiem kā "iesaistīts", "pazudis" vai "aizgājis" —, būvē to pašu struktūru.

## Kāpēc tas ir svarīgi

Lielākā daļa reālu veselības tehnoloģiju lēmumu nav viena perioda izmaksu un iznākuma vienreizēji salīdzinājumi. Hronisks stāvoklis progresē, atjaunojas, reaģē uz ārstēšanu vai nogalina gadu gaitā — un viena perioda [izmaksu efektivitātes analīze](../izmaksu-efektivitātes-analīze/) to nevar attēlot. NICE, ICER un CADTH pieteikumus hronisku slimību intervencēm, ko vērtē ar [veselības tehnoloģiju novērtējumu](../veselības-tehnoloģiju-novērtējums/), gandrīz vienmēr būvē kā Markova kohortas modeļus ar mūža laika horizontu, jo alternatīva — modelēt katra atsevišķā pacienta iespējamo ceļu — mērogā ir neiespējama. Kohortas līmeņa Markova modelis upurē daļu individuālā reālisma (tas nevar viegli attēlot iepriekšējo stāvokļu atmiņu, tāpēc "Markova": nākotne atkarīga tikai no pašreizējā stāvokļa), lai iegūtu modeli, kas ir caurspīdīgs, auditējams un pietiekami ātrs, lai [varbūtīgajā jutīguma analīzē](../varbūtīgā-jutīguma-analīze/) palaistu tūkstošiem reižu.

## Matemātika

```
One cycle's cohort update (row-vector x transition matrix):
  new_state[j] = sum_i state[i] * transition_matrix[i][j]

One cycle's cost:
  cycle_cost = sum_s state[s] * cost_per_cycle[s]

One cycle's QALYs:
  cycle_qalys = sum_s state[s] * utility[s] * cycle_length_years

Full simulation over `cycles` cycles, discounted at `discount_rate`:
  total_discounted_cost  = sum_{t=0}^{cycles-1} cycle_cost(state_t)  / (1 + discount_rate)^t
  total_discounted_qalys = sum_{t=0}^{cycles-1} cycle_qalys(state_t) / (1 + discount_rate)^t
  where state_0 = initial_distribution, state_{t+1} = advance_cohort(state_t, transition_matrix)
```

Katra cikla diskontēšanai uz pašreizējo vērtību lieto tieši [diskontēšanas un laika preferences](../diskontēšana-un-laika-preference/) formulu, piemērotu pa cikliem, nevis pa gadiem.

## Izstrādāts piemērs

**Klīnisks**: 2 stāvokļu modelis — `Well` un `Dead` —, kur 10% kohortas mirst katrā ciklā un `Dead` ir absorbējošs (tā pašpārejas varbūtība ir 1,0; izlaižot šo pašcilpu, kohortas masa pēc viena cikla stāvoklī `Dead` pazustu). Kohorta sākumā pilnībā ir `Well`, stāvoklī `Well` maksā £1 000 ciklā (£0, kad ir `Dead`) un gadā iegūst 0,8 QALY, kamēr ir `Well`. Simulēta 3 gada ciklus ar NICE 3,5% diskonta likmi:

```
Cycle 0: state = [1.00, 0.00] (100% Well)
  cost = £1,000.00, qalys = 0.800, discount factor = 1.000000
  discounted: cost = £1,000.00, qalys = 0.8000

Cycle 1: state = [0.90, 0.10] (90% Well, 10% Dead)
  cost = £900.00, qalys = 0.720, discount factor = 0.966184
  discounted: cost = £869.57, qalys = 0.6957

Cycle 2: state = [0.81, 0.19] (81% Well, 19% Dead)
  cost = £810.00, qalys = 0.648, discount factor = 0.933511
  discounted: cost = £756.14, qalys = 0.6049

Total discounted cost  ≈ £2,625.71
Total discounted QALYs ≈ 2.1006
```

Katra cikla stāvoklis ir iepriekšējā cikla stāvoklis, kas pārnests caur pārejas matricu — 90% no 90%, kas 1. ciklā joprojām ir `Well`, 2. ciklā paliek `Well` (0,9 × 0,9 = 0,81), bet pārējie 19% ir miruši (0,9 × 0,1 + 0,1 × 1,0 = 0,19). Ievērojiet, ka kohorta nekad pilnībā neiztukšo `Well`: ar pastāvīgu 10% mirstību ciklā un bez atgriešanās `Well` daļa sarūk ģeometriski, nevis sasniedz nulli kādā galīgā ciklu skaitā.

## Saistība ar programmatūras inženieriju

Par to, kā daudzciklu HTA modeli lieto reālā novērtējumā, skatiet [veselības tehnoloģiju novērtējumu](../veselības-tehnoloģiju-novērtējums/) — atsauces gadījumu, kas nosaka, kura diskonta likme, lietderības avots un laika horizonts iesniegtam Markova modelim jālieto.

Markova kohortas modelis strukturāli ir stāvokļu mašīna ar varbūtīgām pārejām, kas darbināta fiksētu soļu skaitu, diskontējot katra soļa vērtību. Tā pati forma simulē lietotāju kohortas noturēšanu un stāvokļu pārejas laikā — skatiet [DORA metrikas](../dora-metrikas/) par darbības uzticamības versiju jautājumam "kāda sistēmas daļa šajā periodā ir degradētā stāvoklī un cik tas maksā". Konkrēti:

- **Noturēšanas/aiziešanas modelēšana** ir Markova kohortas modelis ar stāvokļiem "aktīvs", "risks", "aizgājis": fiksēta mēneša pārejas matrica, palaista 12 vai 24 mēneša ciklus, pasaka sagaidāmo aktīvo lietotāju skaitu (un ienākumus) jebkurā nākotnes mēnesī, tāpat kā `Well`/`Dead` pasaka sagaidāmos izdzīvojušos.
- **Uzticamības un incidentu ekonomika**: sistēmas stāvokļus (vesela, degradēta, nedarbojas) var modelēt tāpat, ar dīkstāves kaitējuma "izmaksām ciklā", kas uzkrājas, kamēr sistēma ir degradētā vai nedarbojošā stāvoklī — incidentu biežuma argumentu pārvēršot diskontētu izmaksu argumentā, ko var salīdzināt ar tā uzticamības darba izmaksām, kas mainītu pārejas varbūtības.
- **Absorbējoši stāvokļi kā beigu stāvokļi**: `Dead` klīniskā modelī ir tieši "atcelts abonements" vai "pastāvīgi bezsaistē" programmatūras modelī — abiem vajag skaidru pašpārejas varbūtību 1,0, citādi simulācija klusi zaudē masu.

## Biežākās kļūdas

- **Pārejas varbūtības, kas pa rindām nesummējas līdz 1.** Rinda, kuras summa ir lielāka vai mazāka par 1, klusi liek kohortai katrā ciklā "noplūst" vai "augt" — pirms uzticēties modeļa izvadei, vienmēr pārbaudiet rindu summas, jo modeļa struktūra kļūdu pati neatklāj.
- **Cikla garums pārāk rupjš slimības reālajai dinamikai.** Gada cikls stāvoklim, kas nozīmīgi maina stāvokli nedēļu laikā, par zemu novērtē pārejas cikla vidū; izvēlieties cikla garumu, kas ir īss salīdzinājumā ar modelētā procesa ātrumu.
- **Absorbējošā stāvokļa pašcilpas aizmiršana.** Absorbējošam stāvoklim (nāve, pastāvīga pārtraukšana) vajag pašpārejas varbūtību tieši 1,0. Izlaidiet to, un kohortas masa tajā stāvoklī pēc viena cikla iztvaiko, par zemu novērtējot kumulatīvās izmaksas vai QALY zudumu.
- **Modeļa uztveršana par validētu, jo tas darbojas.** Markova kohortas modelis ar ticami izskatīgām pārejas varbūtībām var būt strukturāli nepareizs (trūkstoši stāvokļi, nepareiza absorbēšana); pirms uzticēties rezultātam, validējiet pret zināmiem epidemioloģiskiem atskaites punktiem (piem., vai modelētā 5 gadu dzīvildze sakrīt ar publicētajām dzīvildzes līknēm).

## Avoti

- Sonnenberg FA, Beck JR. "Markov models in medical decision making: a practical guide." Medical Decision Making. 1993;13(4):322-38. <https://pubmed.ncbi.nlm.nih.gov/8246705/>
- Briggs A, Sculpher M. "An introduction to Markov modelling for economic evaluation." PharmacoEconomics. 1998;13(4):397-409. <https://pubmed.ncbi.nlm.nih.gov/10178664/>
