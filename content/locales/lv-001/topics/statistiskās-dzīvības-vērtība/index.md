# Statistiskās dzīvības vērtība (VSL)

Statistiskās dzīvības vērtība (VSL) — Apvienotās Karalistes lietojumā "novērsta nāves gadījuma vērtība" (VPF) — ir summa, ko *populācija* kopā ir gatava maksāt, lai samazinātu vienas statistiskas nāves risku, iegūta no algas un riska kompromisa pētījumiem (cik lielu piemaksu darbinieki prasa par bīstamāku darbu) un izteikto preferenču aptaujām. Tā nav neviena konkrēta cilvēka dzīvības cena; tā ir populācijas riska konstrukcija, un programmatūras inženierim, kas būvē riska mazināšanas sistēmas — šķirošanas algoritmus, ātrās palīdzības dispečerēšanu, drošības uzraudzību —, jāzina, ka tā nāk no citas teorētiskas tradīcijas nekā [gatavības maksāt sliekšņi](../gatavības-maksāt-sliekšņi/).

## Kāpēc tas ir svarīgi

VSL/VPF ir standarta rīks mirstības riska samazinājumu izteikšanai naudā regulatīvā izmaksu-ieguvumu analīzē: transporta drošība, vides regulējums un dažas sabiedrības veselības intervences savus biznesa pamatojumus virza caur to. HM Treasury Green Book publicē VPF skaitli, kas atvasināts no Apvienotās Karalistes darba tirgus un aptauju pierādījumiem, un Transporta departaments to tieši lieto ceļu drošības novērtējumos. Tā ir patiesi atšķirīga vērtēšanas tradīcija nekā QALY × gatavības maksāt sliekšņa metodoloģija: sliekšņa pieeja veselības ieguvumus vērtē pret to, ko veselības *budžets* pašlaik saražo robežā, bet VSL/VPF riska samazinājumu vērtē pret to, ko darba tirgū vai aptaujā cilvēki atklāj, ka maksātu. Abi ietvari ne vienmēr ir saskaņojami, un abu lietošana vienā pamatojumā bez atzīšanas ir izplatīta analītiska kļūda.

## Matemātika

```
Deaths averted = population × risk_reduction_per_person
  (risk_reduction_per_person is a probability, e.g. 0.000001 = 1-in-a-million
   reduction in annual mortality risk)

Monetized mortality benefit = deaths_averted × value_of_prevented_fatality
```

## Izstrādāts piemērs

800 000 iedzīvotāju reģions gūst labumu no ceļu drošības digitālās dispečerēšanas un šķirošanas intervences, kas katra cilvēka gada mirstības risku samazina par 1 miljonā (0,000001):

```
Deaths averted = 800,000 × 0.000001 = 0.8
```

Lietojot Apvienotās Karalistes novērsta nāves gadījuma vērtību, £2 180 000 (HM Treasury/DfT skaitlis 2023/24 cenās — Green Book to atjaunina katru gadu, pirms citēšanas reālā analīzē pārbaudiet no jauna):

```
Monetized mortality benefit = 0.8 × £2,180,000 = £1,744,000/year
```

Nedaudz mazāk par £1,75 miljoniem gadā naudā izteikta mirstības ieguvuma, no riska samazinājuma, ko lielākā daļa skarto iedzīvotāju individuāli nekad nemanītu.

## Saistība ar programmatūras inženieriju

Drošībai kritiskas programmatūras komandas — medicīnas ierīču aparātprogrammatūra, autonomo transportlīdzekļu programmatūra, rūpnieciskās vadības sistēmas — saskaras tieši ar šo cenu problēmu, veidojot drošības investīcijas izmaksu-ieguvumu pamatojumu: kā novērtēt "novērst vienu katastrofālu atteici", ja atteice ir reta, smaga un izkliedēta lielā lietotāju populācijā? VSL/VPF ir gadu desmitiem sens, publiski dokumentēts reālas pasaules precedents, kā retam, smagam, populācijas līmeņa riska samazinājumam piešķirt skaitli — tāda paša formas arguments kā SRE investīcijas vērtēšana pret retu katastrofālu pārtraukumu, tikai ar mirstības iznākumu, nevis dīkstāves iznākumu.

## Biežākās kļūdas

- **VSL uztveršana par "konkrētas dzīvības cenu"**: tā nav. VSL/VPF ir populācijas statistiska konstrukcija, kas atvasināta no daudzu cilvēku riska samazināšanas kompromisiem, nevis kāda konkrēta cilvēka dzīvības vai nāves vērtējums.
- **Dubulta uzskaite pret QALY balstītu neto monetārā ieguvuma aprēķinu**: VSL/VPF skaitļa un atsevišķa QALY × sliekšņa aprēķina lietošana vienā pamatojumā bez saskaņošanas klusi divreiz skaita vienu un to pašu novērsto nāvju vērtību. Katram pamatojumam izvēlieties vienu ietvaru.
- **VSL novērtējuma pārstādīšana starp kontekstiem bez koriģēšanas**: no vienas valsts darba tirgus vai darbspējas vecuma algas un riska datiem atvasināta VSL, piemērota bez korekcijas citam ienākumu kontekstam vai citai populācijai (bērniem, pensionāriem), ir ilgstošs, patiesi strīdīgs metodoloģijas jautājums, nevis atrisināts.

## Avoti

- HM Treasury, The Green Book: Central Government Guidance on Appraisal and Evaluation — Value of a Prevented Fatality supplementary guidance (2023/24 prices; Green Book values are updated annually). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government>
- US EPA, "Mortality Risk Valuation" (for the US VSL tradition, cited for contrast with the UK VPF figure above). <https://www.epa.gov/environmental-economics/mortality-risk-valuation>
- Viscusi WK, Aldy JE. "The Value of a Statistical Life: A Critical Review of Market Estimates Throughout the World." J Risk Uncertain. 2003;27(1):5-76.
